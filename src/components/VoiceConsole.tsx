import { useCallback, useEffect, useRef, useState } from 'react';
import { motion } from 'framer-motion';
import { Loader2, Play, Square, Volume2, VolumeX } from 'lucide-react';
import type { DeckSlide } from '../data/slides';
import { EMOTIONS } from '../data/slides';
import {
  base64ToObjectUrl,
  playEmotionChime,
  speakWithBrowserVoice,
} from '../utils/emotionVoice';

interface VoiceConsoleProps {
  slide: DeckSlide;
  autoSpeak: boolean;
  onToggleAutoSpeak: () => void;
  compact?: boolean;
}

type VoiceStatus = 'idle' | 'loading' | 'playing-ai' | 'playing-device' | 'error';

// Shared across all mounted VoiceConsole instances so cached audio and the
// browser-unlocked HTMLAudioElement survive slide transitions (App keys slides by id).
const sharedAudioUrlCache = new Map<string, string>();
let sharedAudioElement: HTMLAudioElement | null = null;
const MAX_CLIENT_AUDIO_CACHE = 40;

function getSharedAudio(): HTMLAudioElement {
  if (!sharedAudioElement) {
    sharedAudioElement = new Audio();
  }
  return sharedAudioElement;
}

function setSharedAudioCache(key: string, objectUrl: string) {
  if (sharedAudioUrlCache.size >= MAX_CLIENT_AUDIO_CACHE) {
    const oldestKey = sharedAudioUrlCache.keys().next().value;
    if (oldestKey) {
      const oldestUrl = sharedAudioUrlCache.get(oldestKey);
      if (oldestUrl) URL.revokeObjectURL(oldestUrl);
      sharedAudioUrlCache.delete(oldestKey);
    }
  }
  sharedAudioUrlCache.set(key, objectUrl);
}

async function fetchVoiceWithRetry(
  body: { text: string; emotion: string; slideId: string },
  signal: AbortSignal
): Promise<{
  ok: boolean;
  status: number;
  payload: { audio?: string; mimeType?: string; error?: string };
}> {
  const maxAttempts = 2;
  for (let attempt = 1; attempt <= maxAttempts; attempt += 1) {
    const response = await fetch('/api/voice', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(body),
      signal,
    });
    const payload = (await response.json().catch(() => ({}))) as {
      audio?: string;
      mimeType?: string;
      error?: string;
    };

    const isRetryable =
      response.status === 502 || response.status === 503 || response.status === 504;

    if (response.ok || !isRetryable || attempt === maxAttempts) {
      return { ok: response.ok, status: response.status, payload };
    }

    // Brief backoff before retrying a transient serverless cold-start/upstream hiccup.
    await new Promise<void>((resolve, reject) => {
      const timer = window.setTimeout(resolve, 650);
      signal.addEventListener(
        'abort',
        () => {
          window.clearTimeout(timer);
          reject(new DOMException('Aborted', 'AbortError'));
        },
        { once: true }
      );
    });
  }

  return { ok: false, status: 502, payload: {} };
}

export function VoiceConsole({
  slide,
  autoSpeak,
  onToggleAutoSpeak,
  compact = false,
}: VoiceConsoleProps) {
  const emotionMeta = EMOTIONS[slide.emotion];
  const [status, setStatus] = useState<VoiceStatus>('idle');
  const [errorMsg, setErrorMsg] = useState<string | null>(null);
  const [showTranscript, setShowTranscript] = useState(false);

  const statusRef = useRef<VoiceStatus>('idle');
  const requestIdRef = useRef(0);
  const abortControllerRef = useRef<AbortController | null>(null);
  const lastAutoSlideIdRef = useRef<string | null>(null);

  const updateStatus = useCallback((next: VoiceStatus) => {
    statusRef.current = next;
    setStatus(next);
  }, []);

  const stopPlayback = useCallback(() => {
    requestIdRef.current += 1;
    if (abortControllerRef.current) {
      abortControllerRef.current.abort();
      abortControllerRef.current = null;
    }
    if (sharedAudioElement) {
      sharedAudioElement.onended = null;
      sharedAudioElement.onerror = null;
      sharedAudioElement.pause();
      sharedAudioElement.currentTime = 0;
    }
    if (typeof window !== 'undefined' && 'speechSynthesis' in window) {
      window.speechSynthesis.cancel();
    }
    updateStatus('idle');
  }, [updateStatus]);

  const playDeviceFallback = useCallback(() => {
    setErrorMsg(null);
    const ok = speakWithBrowserVoice(
      slide.voiceLine,
      slide.emotion,
      () => updateStatus('idle'),
      (msg) => {
        setErrorMsg(msg);
        updateStatus('error');
      }
    );
    if (ok) {
      updateStatus('playing-device');
      setShowTranscript(true);
    }
  }, [slide.emotion, slide.voiceLine, updateStatus]);

  const playEmotionVoice = useCallback(
    async (options?: { forceStart?: boolean; fromAuto?: boolean }) => {
      const forceStart = Boolean(options?.forceStart);
      const fromAuto = Boolean(options?.fromAuto);

      if (
        !forceStart &&
        (statusRef.current === 'playing-ai' ||
          statusRef.current === 'playing-device' ||
          statusRef.current === 'loading')
      ) {
        stopPlayback();
        return;
      }

      if (forceStart) {
        stopPlayback();
      }

      const reqId = ++requestIdRef.current;
      const controller = new AbortController();
      abortControllerRef.current = controller;

      setErrorMsg(null);
      setShowTranscript(true);
      if (!fromAuto) {
        playEmotionChime(slide.emotion);
      }

      const cacheKey = `${slide.id}::${slide.emotion}`;
      const cachedUrl = sharedAudioUrlCache.get(cacheKey);
      if (cachedUrl) {
        const audio = getSharedAudio();
        audio.src = cachedUrl;
        audio.onended = () => updateStatus('idle');
        audio.onerror = () => {
          setErrorMsg('Gagal memutar audio tersimpan.');
          updateStatus('error');
        };
        try {
          updateStatus('playing-ai');
          await audio.play();
        } catch {
          if (requestIdRef.current !== reqId) return;
          setErrorMsg('Putar otomatis diblokir browser. Tekan tombol Suara sekali lagi.');
          updateStatus('error');
        }
        return;
      }

      updateStatus('loading');
      try {
        const { ok, status: httpStatus, payload } = await fetchVoiceWithRetry(
          {
            text: slide.voiceLine,
            emotion: slide.emotion,
            slideId: slide.id,
          },
          controller.signal
        );

        if (requestIdRef.current !== reqId) return;

        if (!ok || !payload.audio) {
          if (httpStatus === 404) {
            setErrorMsg(
              'Endpoint suara (/api/voice) belum aktif di server hosting. Pastikan folder api/ ikut ter-deploy.'
            );
          } else {
            setErrorMsg(payload.error || 'Suara karakter belum dapat dimuat saat ini.');
          }
          updateStatus('error');
          return;
        }

        const objectUrl = base64ToObjectUrl(payload.audio, payload.mimeType || 'audio/wav');
        setSharedAudioCache(cacheKey, objectUrl);

        const audio = getSharedAudio();
        audio.src = objectUrl;
        audio.onended = () => updateStatus('idle');
        audio.onerror = () => {
          setErrorMsg('Gagal memutar berkas audio.');
          updateStatus('error');
        };
        try {
          updateStatus('playing-ai');
          await audio.play();
        } catch {
          if (requestIdRef.current !== reqId) return;
          setErrorMsg(
            'Audio sudah siap, tetapi putar otomatis diblokir browser. Tekan tombol Suara untuk memutar.'
          );
          updateStatus('error');
        }
      } catch (err: unknown) {
        if (err instanceof DOMException && err.name === 'AbortError') return;
        if (requestIdRef.current !== reqId) return;
        setErrorMsg('Koneksi ke layanan suara terputus. Kamu bisa memakai suara perangkat.');
        updateStatus('error');
      } finally {
        if (abortControllerRef.current === controller) {
          abortControllerRef.current = null;
        }
      }
    },
    [slide.emotion, slide.id, slide.voiceLine, stopPlayback, updateStatus]
  );

  // Stop previous slide's audio cleanly when switching slides and handle auto-speak.
  useEffect(() => {
    stopPlayback();
    setErrorMsg(null);
    if (autoSpeak && lastAutoSlideIdRef.current !== slide.id) {
      lastAutoSlideIdRef.current = slide.id;
      const timer = window.setTimeout(() => {
        void playEmotionVoice({ forceStart: true, fromAuto: true });
      }, 280);
      return () => window.clearTimeout(timer);
    }
    return undefined;
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [slide.id, autoSpeak]);

  // Stop active playback when this VoiceConsole instance unmounts, while preserving
  // the shared client audio cache and unlocked HTMLAudioElement across slides.
  useEffect(() => {
    return () => {
      stopPlayback();
    };
  }, [stopPlayback]);

  const isPlaying = status === 'playing-ai' || status === 'playing-device';
  const isLoading = status === 'loading';

  return (
    <div
      className={`rounded-2xl border border-white/15 bg-[#120b27]/95 ${
        compact ? 'px-3.5 py-2.5' : 'px-4 py-3'
      }`}
    >
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div className="flex items-center gap-3 min-w-0">
          <button
            type="button"
            onClick={() => void playEmotionVoice()}
            aria-label={
              isPlaying
                ? `Hentikan suara ${emotionMeta.name}`
                : `Putar suara karakter ${emotionMeta.name} untuk halaman ${slide.shortTitle}`
            }
            className="inline-flex items-center justify-center gap-2 px-4 py-2 rounded-xl font-bold text-xs sm:text-sm transition-transform active:scale-95 whitespace-nowrap shrink-0 cursor-pointer"
            style={{
              backgroundColor: emotionMeta.surfaceHex,
              color: emotionMeta.inkHex,
            }}
          >
            {isLoading ? (
              <Loader2 className="w-4 h-4 animate-spin" />
            ) : isPlaying ? (
              <Square className="w-3.5 h-3.5 fill-current" />
            ) : (
              <Play className="w-3.5 h-3.5 fill-current" />
            )}
            {isLoading
              ? 'Menyiapkan...'
              : isPlaying
              ? 'Hentikan'
              : `Suara ${emotionMeta.name}`}
          </button>

          {/* Animated waveform equalizer */}
          <div className="flex items-center gap-1 h-5" aria-hidden="true">
            {[0.4, 0.9, 0.6, 1, 0.5, 0.8].map((peak, i) => (
              <motion.span
                key={i}
                className="w-1 rounded-full"
                style={{ backgroundColor: emotionMeta.surfaceHex }}
                animate={
                  isPlaying
                    ? {
                        height: [4, 18 * peak + 2, 6, 14 * peak + 2, 4],
                        opacity: 1,
                      }
                    : { height: 5, opacity: 0.4 }
                }
                transition={
                  isPlaying
                    ? {
                        duration: 0.72 + i * 0.08,
                        repeat: Infinity,
                        ease: 'easeInOut',
                      }
                    : { duration: 0.2 }
                }
              />
            ))}
          </div>

          <div className="min-w-0 hidden sm:block">
            <p className="text-xs font-semibold text-white truncate">
              {emotionMeta.name} · {emotionMeta.voiceLabel}
            </p>
            <p className="text-[11px] text-white/65 truncate">
              {isPlaying
                ? status === 'playing-device'
                  ? 'Memutar lewat suara perangkat'
                  : 'Sedang menceritakan halaman ini'
                : isLoading
                ? 'Menghasilkan audio karakter emosi...'
                : 'Klik untuk dengarkan narasi halaman'}
            </p>
          </div>
        </div>

        <div className="flex items-center gap-2 shrink-0">
          <button
            type="button"
            onClick={() => setShowTranscript((prev) => !prev)}
            className="px-2.5 py-1.5 rounded-lg text-xs font-medium text-white/75 hover:text-white hover:bg-white/10 transition-colors whitespace-nowrap shrink-0 cursor-pointer"
          >
            {showTranscript ? 'Sembunyi Teks' : 'Lihat Teks'}
          </button>

          <button
            type="button"
            onClick={onToggleAutoSpeak}
            aria-pressed={autoSpeak}
            aria-label={autoSpeak ? 'Matikan suara otomatis saat ganti halaman' : 'Aktifkan suara otomatis saat ganti halaman'}
            className={`inline-flex items-center gap-1.5 px-2.5 py-1.5 rounded-lg text-xs font-semibold transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
              autoSpeak
                ? 'bg-white/15 text-[#f6dc35]'
                : 'bg-white/5 text-white/65 hover:text-white hover:bg-white/10'
            }`}
          >
            {autoSpeak ? (
              <Volume2 className="w-3.5 h-3.5" />
            ) : (
              <VolumeX className="w-3.5 h-3.5" />
            )}
            <span>Otomatis</span>
          </button>
        </div>
      </div>

      {/* Transcript line */}
      {showTranscript && (
        <p className="mt-2.5 pt-2.5 border-t border-white/10 text-xs sm:text-sm text-white/85 leading-relaxed">
          “{slide.voiceLine}”
        </p>
      )}

      {/* Clear error + explicit user-triggered fallback */}
      {status === 'error' && errorMsg && (
        <div className="mt-2.5 pt-2.5 border-t border-red-400/25 flex flex-wrap items-center justify-between gap-2 text-xs">
          <span className="text-red-200">{errorMsg}</span>
          <button
            type="button"
            onClick={playDeviceFallback}
            className="px-3 py-1 rounded-lg bg-white/12 text-white font-semibold hover:bg-white/20 transition-colors whitespace-nowrap shrink-0 cursor-pointer"
          >
            Pakai Suara Perangkat
          </button>
        </div>
      )}
    </div>
  );
}
