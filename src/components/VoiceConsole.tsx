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

  const audioRef = useRef<HTMLAudioElement | null>(null);
  const urlCacheRef = useRef<Map<string, string>>(new Map());
  const requestIdRef = useRef(0);
  const lastAutoSlideIdRef = useRef<string | null>(null);

  const stopPlayback = useCallback(() => {
    requestIdRef.current += 1;
    if (audioRef.current) {
      audioRef.current.pause();
      audioRef.current.currentTime = 0;
    }
    if (typeof window !== 'undefined' && 'speechSynthesis' in window) {
      window.speechSynthesis.cancel();
    }
    setStatus('idle');
  }, []);

  const playDeviceFallback = useCallback(() => {
    setErrorMsg(null);
    const ok = speakWithBrowserVoice(
      slide.voiceLine,
      slide.emotion,
      () => setStatus('idle'),
      (msg) => {
        setErrorMsg(msg);
        setStatus('error');
      }
    );
    if (ok) {
      setStatus('playing-device');
      setShowTranscript(true);
    }
  }, [slide.emotion, slide.voiceLine]);

  const playEmotionVoice = useCallback(async () => {
    if (status === 'playing-ai' || status === 'playing-device' || status === 'loading') {
      stopPlayback();
      return;
    }

    const reqId = ++requestIdRef.current;
    setErrorMsg(null);
    setShowTranscript(true);
    playEmotionChime(slide.emotion);

    const cacheKey = `${slide.id}::${slide.emotion}`;
    const cachedUrl = urlCacheRef.current.get(cacheKey);
    if (cachedUrl) {
      if (!audioRef.current) {
        audioRef.current = new Audio();
      }
      audioRef.current.src = cachedUrl;
      audioRef.current.onended = () => setStatus('idle');
      audioRef.current.onerror = () => {
        setErrorMsg('Gagal memutar audio tersimpan.');
        setStatus('error');
      };
      try {
        setStatus('playing-ai');
        await audioRef.current.play();
      } catch {
        setErrorMsg('Putar otomatis diblokir browser. Tekan tombol Putar sekali lagi.');
        setStatus('error');
      }
      return;
    }

    setStatus('loading');
    try {
      const response = await fetch('/api/voice', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          text: slide.voiceLine,
          emotion: slide.emotion,
          slideId: slide.id,
        }),
      });
      const payload = (await response.json().catch(() => ({}))) as {
        audio?: string;
        mimeType?: string;
        error?: string;
      };

      if (requestIdRef.current !== reqId) return;

      if (!response.ok || !payload.audio) {
        if (response.status === 404) {
          setErrorMsg(
            'Endpoint suara (/api/voice) belum aktif di server hosting. Pastikan folder api/ ikut ter-deploy.'
          );
        } else {
          setErrorMsg(
            payload.error || 'Suara karakter belum dapat dimuat saat ini.'
          );
        }
        setStatus('error');
        return;
      }

      const objectUrl = base64ToObjectUrl(payload.audio, payload.mimeType || 'audio/wav');
      urlCacheRef.current.set(cacheKey, objectUrl);

      if (!audioRef.current) {
        audioRef.current = new Audio();
      }
      audioRef.current.src = objectUrl;
      audioRef.current.onended = () => setStatus('idle');
      audioRef.current.onerror = () => {
        setErrorMsg('Gagal memutar berkas audio.');
        setStatus('error');
      };
      setStatus('playing-ai');
      await audioRef.current.play();
    } catch {
      if (requestIdRef.current !== reqId) return;
      setErrorMsg('Koneksi ke layanan suara terputus. Kamu bisa memakai suara perangkat.');
      setStatus('error');
    }
  }, [slide.emotion, slide.id, slide.voiceLine, status, stopPlayback]);

  // Stop previous slide's audio cleanly when switching slides.
  useEffect(() => {
    stopPlayback();
    setErrorMsg(null);
    if (autoSpeak && lastAutoSlideIdRef.current !== slide.id) {
      lastAutoSlideIdRef.current = slide.id;
      const timer = window.setTimeout(() => {
        void playEmotionVoice();
      }, 280);
      return () => window.clearTimeout(timer);
    }
    return undefined;
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [slide.id, autoSpeak]);

  // Revoke object URLs on unmount to keep memory clean.
  useEffect(() => {
    const cache = urlCacheRef.current;
    return () => {
      if (audioRef.current) {
        audioRef.current.pause();
      }
      if (typeof window !== 'undefined' && 'speechSynthesis' in window) {
        window.speechSynthesis.cancel();
      }
      for (const url of cache.values()) {
        URL.revokeObjectURL(url);
      }
      cache.clear();
    };
  }, []);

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
