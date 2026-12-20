import 'dotenv/config';
import express from 'express';
import path from 'path';
import { fileURLToPath } from 'url';
import { GoogleGenAI } from '@google/genai';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const PORT = Number(process.env.PORT) || 3000;
const isProd = process.env.NODE_ENV === 'production';

// Dedicated module-scope audio client using v1beta (required for Gemini 3.8 TTS).
const audioAi = new GoogleGenAI({
  apiKey: process.env.GEMINI_API_KEY,
  apiVersion: 'v1beta',
  httpOptions: {
    headers: {
      'User-Agent': 'aistudio-build',
    },
  },
});

type EmotionKey =
  | 'joy'
  | 'anger'
  | 'disgust'
  | 'sadness'
  | 'fear'
  | 'anxiety'
  | 'envy';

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

// Simple bounded in-memory cache so replaying the same slide voice is instant.
const voiceCache = new Map<string, string>();
const MAX_CACHE_ENTRIES = 60;

function setVoiceCache(key: string, audioBase64: string) {
  if (voiceCache.size >= MAX_CACHE_ENTRIES) {
    const oldestKey = voiceCache.keys().next().value;
    if (oldestKey) voiceCache.delete(oldestKey);
  }
  voiceCache.set(key, audioBase64);
}

async function startServer() {
  const app = express();
  app.use(express.json({ limit: '128kb' }));

  app.get('/api/health', (_req, res) => {
    res.json({ ok: true, ttsConfigured: Boolean(process.env.GEMINI_API_KEY) });
  });

  app.post('/api/voice', async (req, res) => {
    const rawText = typeof req.body?.text === 'string' ? req.body.text.trim() : '';
    const rawEmotion =
      typeof req.body?.emotion === 'string' ? req.body.emotion.toLowerCase() : 'joy';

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
        error: 'Layanan suara belum dikonfigurasi di server. Gunakan suara perangkat sebagai alternatif.',
      });
      return;
    }

    const emotion: EmotionKey =
      rawEmotion in VOICE_PROFILES ? (rawEmotion as EmotionKey) : 'joy';
    const profile = VOICE_PROFILES[emotion];
    const cacheKey = `${emotion}::${rawText}`;

    const cached = voiceCache.get(cacheKey);
    if (cached) {
      res.json({ audio: cached, mimeType: 'audio/wav', cached: true, emotion });
      return;
    }

    try {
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
      res.json({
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
          error: 'Kunci layanan suara tidak valid. Silakan periksa pengaturan di panel Secrets.',
        });
        return;
      }
      console.error('[TTS error]', message);
      res.status(502).json({
        error: 'Gagal membuat suara karakter emosi saat ini. Kamu tetap bisa menggunakan suara perangkat.',
      });
    }
  });

  if (isProd) {
    const distPath = path.resolve(__dirname, 'dist');
    app.use(express.static(distPath));
    app.get(/.*/, (_req, res) => {
      res.sendFile(path.join(distPath, 'index.html'));
    });
  } else {
    const { createServer: createViteServer } = await import('vite');
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: 'spa',
    });
    app.use(vite.middlewares);
  }

  app.listen(PORT, '0.0.0.0', () => {
    console.log(`Server listening on http://localhost:${PORT}`);
  });
}

startServer().catch((err) => {
  console.error('Failed to start server:', err);
  process.exit(1);
});
