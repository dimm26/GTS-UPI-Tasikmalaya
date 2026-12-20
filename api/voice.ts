import { GoogleGenAI } from '@google/genai';

type EmotionKey =
  | 'joy'
  | 'anger'
  | 'disgust'
  | 'sadness'
  | 'fear'
  | 'anxiety'
  | 'envy';

interface VercelLikeRequest {
  method?: string;
  body?: {
    text?: unknown;
    emotion?: unknown;
    slideId?: unknown;
  } | string;
}

interface VercelLikeResponse {
  setHeader: (name: string, value: string) => void;
  status: (code: number) => VercelLikeResponse;
  json: (payload: Record<string, unknown>) => void;
  end: () => void;
}

const VOICE_PROFILES: Record<
  EmotionKey,
  { voice: 'Zephyr' | 'Fenrir' | 'Kore' | 'Charon' | 'Puck'; style: string }
> = {
  joy: {
    voice: 'Zephyr',
    style:
      'Sangat ceria, hangat, antusias, optimis, seperti pemandu acara muda yang bersemangat menyambut calon mahasiswa baru.',
  },
  anger: {
    voice: 'Fenrir',
    style:
      'Tegas, berapi-api, penuh semangat dramatis dan sedikit gemas, tetapi tetap ramah, lucu, dan memotivasi siswa.',
  },
  disgust: {
    voice: 'Kore',
    style:
      'Ekspresif, percaya diri, sedikit sassy dan jenaka, gaya bicara cerdas dan tajam seperti karakter film animasi.',
  },
  sadness: {
    voice: 'Charon',
    style:
      'Lembut, pelan, penuh empati, sedikit melankolis namun hangat dan menyentuh hati.',
  },
  fear: {
    voice: 'Puck',
    style:
      'Sedikit gugup, hati-hati, nada cepat namun tetap manis dan sangat perhatian memastikan semua informasi penting tidak terlewat.',
  },
  anxiety: {
    voice: 'Puck',
    style:
      'Berbicara cepat, penuh energi, perfeksionis, sangat terstruktur dan bersemangat merencanakan masa depan agar tidak ada jadwal yang terlewat.',
  },
  envy: {
    voice: 'Zephyr',
    style:
      'Terkagum-kagum, menggemaskan, penuh rasa ingin tahu dan antusiasme tinggi melihat hal-hal keren.',
  },
};

const voiceCache = new Map<string, string>();
const MAX_CACHE_ENTRIES = 40;

function setVoiceCache(key: string, audioBase64: string) {
  if (voiceCache.size >= MAX_CACHE_ENTRIES) {
    const oldestKey = voiceCache.keys().next().value;
    if (oldestKey) voiceCache.delete(oldestKey);
  }
  voiceCache.set(key, audioBase64);
}

// Reused across warm Vercel serverless invocations.
let cachedAudioAi: GoogleGenAI | null = null;
function getAudioClient(): GoogleGenAI {
  if (!cachedAudioAi) {
    cachedAudioAi = new GoogleGenAI({
      apiKey: process.env.GEMINI_API_KEY,
      apiVersion: 'v1beta',
      httpOptions: {
        headers: {
          'User-Agent': 'aistudio-build',
        },
      },
    });
  }
  return cachedAudioAi;
}

export default async function handler(req: VercelLikeRequest, res: VercelLikeResponse) {
  res.setHeader('Content-Type', 'application/json');

  if (req.method === 'OPTIONS') {
    res.status(204).end();
    return;
  }

  if (req.method !== 'POST') {
    res.setHeader('Allow', 'POST, OPTIONS');
    res.status(405).json({ error: 'Metode tidak didukung. Gunakan POST.' });
    return;
  }

  let parsedBody: { text?: unknown; emotion?: unknown } = {};
  if (typeof req.body === 'string') {
    try {
      parsedBody = JSON.parse(req.body) as { text?: unknown; emotion?: unknown };
    } catch {
      res.status(400).json({ error: 'Format JSON tidak valid.' });
      return;
    }
  } else if (req.body && typeof req.body === 'object') {
    parsedBody = req.body;
  }

  const rawText = typeof parsedBody.text === 'string' ? parsedBody.text.trim() : '';
  const rawEmotion =
    typeof parsedBody.emotion === 'string' ? parsedBody.emotion.toLowerCase() : 'joy';

  if (!rawText) {
    res.status(400).json({ error: 'Teks narasi suara tidak boleh kosong.' });
    return;
  }

  if (rawText.length > 900) {
    res.status(400).json({ error: 'Teks narasi terlalu panjang (maksimal 900 karakter).' });
    return;
  }

  if (!process.env.GEMINI_API_KEY) {
    res.status(503).json({
      error:
        'GEMINI_API_KEY belum diatur di environment server (mis. Vercel Settings > Environment Variables). Gunakan suara perangkat sebagai alternatif.',
    });
    return;
  }

  const emotion: EmotionKey =
    rawEmotion in VOICE_PROFILES ? (rawEmotion as EmotionKey) : 'joy';
  const profile = VOICE_PROFILES[emotion];
  const cacheKey = `${emotion}::${rawText}`;

  const cached = voiceCache.get(cacheKey);
  if (cached) {
    res.status(200).json({ audio: cached, mimeType: 'audio/wav', cached: true, emotion });
    return;
  }

  try {
    const audioAi = getAudioClient();
    const interaction = await audioAi.interactions.create({
      model: 'gemini-3.8-flash-lite-tts',
      input: [
        {
          type: 'text',
          text: rawText,
          annotations: [
            {
              type: 'speech_metadata',
              style: profile.style,
            },
          ],
        },
      ],
      response_format: { type: 'audio' },
      generation_config: {
        speech_config: [
          {
            language: 'id-ID',
            voice: profile.voice,
          },
        ],
      },
      store: false,
    });

    const audioData = interaction.output_audio?.data;
    if (!audioData) {
      res.status(502).json({
        error: 'Model suara tidak mengembalikan data audio. Silakan coba lagi atau pakai suara perangkat.',
      });
      return;
    }

    setVoiceCache(cacheKey, audioData);
    res.status(200).json({
      audio: audioData,
      mimeType: 'audio/wav',
      cached: false,
      emotion,
    });
  } catch (err: unknown) {
    const message = err instanceof Error ? err.message : String(err);
    const isQuota = /429|RESOURCE_EXHAUSTED|quota/i.test(message);
    const isAuth = /401|403|API_KEY_INVALID|PERMISSION_DENIED/i.test(message);

    if (isQuota) {
      res.status(429).json({
        error: 'Batas kuota suara sedang penuh. Coba beberapa saat lagi atau gunakan suara perangkat.',
      });
      return;
    }
    if (isAuth) {
      res.status(403).json({
        error: 'GEMINI_API_KEY tidak valid atau belum memiliki akses. Periksa kembali di Environment Variables.',
      });
      return;
    }
    console.error('[Vercel TTS error]', message);
    res.status(502).json({
      error: 'Gagal membuat suara karakter emosi saat ini. Kamu tetap bisa menggunakan suara perangkat.',
    });
  }
}
