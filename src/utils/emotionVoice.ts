import type { EmotionId } from '../data/slides';

export interface SpeechTuning {
  rate: number;
  pitch: number;
  volume: number;
}

export const BROWSER_SPEECH_TUNING: Record<EmotionId, SpeechTuning> = {
  joy: { rate: 1.08, pitch: 1.24, volume: 1 },
  anger: { rate: 1.04, pitch: 0.72, volume: 1 },
  disgust: { rate: 0.98, pitch: 1.06, volume: 0.98 },
  sadness: { rate: 0.84, pitch: 0.82, volume: 0.92 },
  fear: { rate: 1.18, pitch: 1.28, volume: 0.95 },
  anxiety: { rate: 1.26, pitch: 1.2, volume: 1 },
  envy: { rate: 1.12, pitch: 1.38, volume: 1 },
};

const ORB_CHIME_NOTES: Record<EmotionId, number[]> = {
  joy: [523.25, 659.25, 783.99],
  anger: [220, 261.63, 196],
  disgust: [392, 440, 349.23],
  sadness: [329.63, 293.66, 261.63],
  fear: [440, 466.16, 523.25],
  anxiety: [587.33, 698.46, 587.33],
  envy: [659.25, 783.99, 987.77],
};

let sharedAudioCtx: AudioContext | null = null;

function getAudioCtx(): AudioContext | null {
  if (typeof window === 'undefined') return null;
  const Ctx = window.AudioContext || (window as unknown as { webkitAudioContext: typeof AudioContext }).webkitAudioContext;
  if (!Ctx) return null;
  if (!sharedAudioCtx) {
    sharedAudioCtx = new Ctx();
  }
  return sharedAudioCtx;
}

/**
 * Plays a gentle crystal memory-orb chime tuned to the slide's emotion.
 */
export function playEmotionChime(emotion: EmotionId) {
  try {
    const ctx = getAudioCtx();
    if (!ctx) return;
    if (ctx.state === 'suspended') {
      void ctx.resume();
    }
    const notes = ORB_CHIME_NOTES[emotion];
    const now = ctx.currentTime;

    notes.forEach((freq, index) => {
      const osc = ctx.createOscillator();
      const gain = ctx.createGain();
      osc.type = emotion === 'anger' ? 'triangle' : 'sine';
      osc.frequency.setValueAtTime(freq, now + index * 0.055);
      gain.gain.setValueAtTime(0.0001, now + index * 0.055);
      gain.gain.exponentialRampToValueAtTime(0.045, now + index * 0.055 + 0.02);
      gain.gain.exponentialRampToValueAtTime(0.0001, now + index * 0.055 + 0.28);
      osc.connect(gain);
      gain.connect(ctx.destination);
      osc.start(now + index * 0.055);
      osc.stop(now + index * 0.055 + 0.3);
    });
  } catch {
    // AudioContext may be blocked until first user gesture.
  }
}

export function base64ToObjectUrl(base64: string, mimeType = 'audio/wav'): string {
  const binary = window.atob(base64);
  const bytes = new Uint8Array(binary.length);
  for (let i = 0; i < binary.length; i++) {
    bytes[i] = binary.charCodeAt(i);
  }
  const blob = new Blob([bytes], { type: mimeType });
  return URL.createObjectURL(blob);
}

export function speakWithBrowserVoice(
  text: string,
  emotion: EmotionId,
  onEnd: () => void,
  onError: (msg: string) => void
): boolean {
  if (typeof window === 'undefined' || !('speechSynthesis' in window)) {
    onError('Browser ini belum mendukung suara perangkat.');
    return false;
  }
  try {
    window.speechSynthesis.cancel();
    const utterance = new SpeechSynthesisUtterance(text);
    const tuning = BROWSER_SPEECH_TUNING[emotion];
    utterance.lang = 'id-ID';
    utterance.rate = tuning.rate;
    utterance.pitch = tuning.pitch;
    utterance.volume = tuning.volume;

    const voices = window.speechSynthesis.getVoices();
    const idVoice =
      voices.find((v) => v.lang.toLowerCase().startsWith('id')) ||
      voices.find((v) => v.lang.toLowerCase().includes('ms')) ||
      null;
    if (idVoice) {
      utterance.voice = idVoice;
    }

    utterance.onend = onEnd;
    utterance.onerror = () => onEnd();
    window.speechSynthesis.speak(utterance);
    return true;
  } catch {
    onError('Tidak dapat memutar suara perangkat.');
    return false;
  }
}
