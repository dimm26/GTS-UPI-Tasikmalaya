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
    const hasSheetWebhook = Boolean((process.env.GOOGLE_SHEETS_WEBHOOK_URL || '').trim());
    const hasGoogleForm = Boolean(
      (process.env.GOOGLE_FORM_RESPONSE_URL || '').trim() &&
        (process.env.GOOGLE_FORM_QUESTION_ENTRY || '').trim()
    );
    res.json({
      ok: true,
      ttsConfigured: Boolean(process.env.GEMINI_API_KEY),
      qaConfigured: hasSheetWebhook || hasGoogleForm,
    });
  });

  app.post('/api/qa', async (req, res) => {
    const rawAuthor = typeof req.body?.author === 'string' ? req.body.author.trim() : '';
    const rawQuestion = typeof req.body?.question === 'string' ? req.body.question.trim() : '';
    const rawEmotion =
      typeof req.body?.emotion === 'string' ? req.body.emotion.trim().toLowerCase() : 'joy';

    if (rawQuestion.length < 6) {
      res.status(400).json({ error: 'Tulis pertanyaan minimal 6 karakter ya.' });
      return;
    }

    if (rawQuestion.length > 1000) {
      res.status(400).json({ error: 'Pertanyaan terlalu panjang (maksimal 1000 karakter).' });
      return;
    }

    if (rawAuthor.length > 120) {
      res.status(400).json({ error: 'Nama / asal sekolah terlalu panjang (maksimal 120 karakter).' });
      return;
    }

    const author = rawAuthor || 'Peserta GTS 2027';
    const emotion: EmotionKey =
      rawEmotion in VOICE_PROFILES ? (rawEmotion as EmotionKey) : 'joy';
    const submittedAt = new Date().toISOString();

    const webhookUrl = (process.env.GOOGLE_SHEETS_WEBHOOK_URL || '').trim();
    const formUrl = (process.env.GOOGLE_FORM_RESPONSE_URL || '').trim();
    const normalizeEntry = (v: string) => {
      const t = v.trim();
      if (!t) return '';
      return t.startsWith('entry.') ? t : `entry.${t}`;
    };
    const formQuestionEntry = normalizeEntry(process.env.GOOGLE_FORM_QUESTION_ENTRY || '');
    const formAuthorEntry = normalizeEntry(process.env.GOOGLE_FORM_AUTHOR_ENTRY || '');
    const formEmotionEntry = normalizeEntry(process.env.GOOGLE_FORM_EMOTION_ENTRY || '');

    const hasSheetWebhook = Boolean(webhookUrl);
    const hasGoogleForm = Boolean(formUrl && formQuestionEntry);

    if (!hasSheetWebhook && !hasGoogleForm) {
      res.status(503).json({
        error:
          'Tujuan Google Sheets / Google Form belum diatur di server. Tambahkan GOOGLE_SHEETS_WEBHOOK_URL di environment server.',
      });
      return;
    }

    const isAllowedWebhook = (urlStr: string) => {
      try {
        const parsed = new URL(urlStr);
        return (
          parsed.protocol === 'https:' &&
          parsed.hostname === 'script.google.com' &&
          parsed.pathname.startsWith('/macros/s/')
        );
      } catch {
        return false;
      }
    };

    const isAllowedForm = (urlStr: string) => {
      try {
        const parsed = new URL(urlStr);
        return (
          parsed.protocol === 'https:' &&
          parsed.hostname === 'docs.google.com' &&
          parsed.pathname.startsWith('/forms/') &&
          parsed.pathname.endsWith('/formResponse')
        );
      } catch {
        return false;
      }
    };

    const controller = new AbortController();
    const timeoutId = setTimeout(() => controller.abort(), 10000);

    try {
      if (hasSheetWebhook) {
        if (!isAllowedWebhook(webhookUrl)) {
          res.status(503).json({
            error:
              'Format GOOGLE_SHEETS_WEBHOOK_URL tidak valid. Pastikan memakai URL Web App dari script.google.com/macros/s/...',
          });
          return;
        }
        const upstream = await fetch(webhookUrl, {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({
            submittedAt,
            author,
            question: rawQuestion,
            emotion,
            source: 'GTS 2027 Website',
          }),
          redirect: 'follow',
          signal: controller.signal,
        });
        if (!upstream.ok && (upstream.status < 200 || upstream.status >= 400)) {
          console.error('[Q&A Sheet error]', upstream.status);
          res.status(502).json({
            error: 'Gagal mengirim pertanyaan ke Google Sheets panitia. Silakan coba lagi sebentar.',
          });
          return;
        }
        res.json({
          ok: true,
          destination: 'google_sheets',
          message: 'Pertanyaan berhasil dikirim ke Google Sheets panitia IMT UPI.',
        });
        return;
      }

      if (!isAllowedForm(formUrl)) {
        res.status(503).json({
          error:
            'Format GOOGLE_FORM_RESPONSE_URL tidak valid. Pastikan diakhiri /formResponse dari docs.google.com/forms/...',
        });
        return;
      }
      const params = new URLSearchParams();
      params.set(formQuestionEntry, rawQuestion);
      if (formAuthorEntry) params.set(formAuthorEntry, author);
      if (formEmotionEntry) params.set(formEmotionEntry, emotion);

      const upstream = await fetch(formUrl, {
        method: 'POST',
        headers: { 'Content-Type': 'application/x-www-form-urlencoded' },
        body: params.toString(),
        redirect: 'follow',
        signal: controller.signal,
      });
      if (!upstream.ok && (upstream.status < 200 || upstream.status >= 400)) {
        console.error('[Q&A Form error]', upstream.status);
        res.status(502).json({
          error: 'Gagal mengirim pertanyaan ke Google Form panitia. Silakan coba lagi sebentar.',
        });
        return;
      }
      res.json({
        ok: true,
        destination: 'google_form',
        message: 'Pertanyaan berhasil dikirim ke Google Form panitia IMT UPI.',
      });
    } catch (err: unknown) {
      const message = err instanceof Error ? err.message : String(err);
      console.error('[Q&A upstream error]', message);
      res.status(502).json({
        error: 'Koneksi ke Google Sheets / Form sedang terkendala. Silakan coba lagi beberapa saat.',
      });
    } finally {
      clearTimeout(timeoutId);
    }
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
