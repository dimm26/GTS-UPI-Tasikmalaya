type EmotionKey =
  | 'joy'
  | 'anger'
  | 'disgust'
  | 'sadness'
  | 'fear'
  | 'anxiety'
  | 'envy';

const ALLOWED_EMOTIONS: ReadonlySet<EmotionKey> = new Set([
  'joy',
  'anger',
  'disgust',
  'sadness',
  'fear',
  'anxiety',
  'envy',
]);

interface VercelLikeRequest {
  method?: string;
  body?:
    | {
        author?: unknown;
        question?: unknown;
        emotion?: unknown;
      }
    | string;
}

interface VercelLikeResponse {
  setHeader: (name: string, value: string) => void;
  status: (code: number) => VercelLikeResponse;
  json: (payload: Record<string, unknown>) => void;
  end: () => void;
}

function isAllowedGoogleSheetWebhook(urlStr: string): boolean {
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
}

function isAllowedGoogleFormUrl(urlStr: string): boolean {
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
}

function normalizeEntryId(raw: string): string {
  const trimmed = raw.trim();
  if (!trimmed) return '';
  return trimmed.startsWith('entry.') ? trimmed : `entry.${trimmed}`;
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

  let parsedBody: { author?: unknown; question?: unknown; emotion?: unknown } = {};
  if (typeof req.body === 'string') {
    try {
      parsedBody = JSON.parse(req.body) as {
        author?: unknown;
        question?: unknown;
        emotion?: unknown;
      };
    } catch {
      res.status(400).json({ error: 'Format JSON tidak valid.' });
      return;
    }
  } else if (req.body && typeof req.body === 'object') {
    parsedBody = req.body;
  }

  const rawAuthor = typeof parsedBody.author === 'string' ? parsedBody.author.trim() : '';
  const rawQuestion = typeof parsedBody.question === 'string' ? parsedBody.question.trim() : '';
  const rawEmotion =
    typeof parsedBody.emotion === 'string' ? parsedBody.emotion.trim().toLowerCase() : 'joy';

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
  const emotion: EmotionKey = ALLOWED_EMOTIONS.has(rawEmotion as EmotionKey)
    ? (rawEmotion as EmotionKey)
    : 'joy';
  const submittedAt = new Date().toISOString();

  const webhookUrl = (process.env.GOOGLE_SHEETS_WEBHOOK_URL || '').trim();
  const formUrl = (process.env.GOOGLE_FORM_RESPONSE_URL || '').trim();
  const formQuestionEntry = normalizeEntryId(process.env.GOOGLE_FORM_QUESTION_ENTRY || '');
  const formAuthorEntry = normalizeEntryId(process.env.GOOGLE_FORM_AUTHOR_ENTRY || '');
  const formEmotionEntry = normalizeEntryId(process.env.GOOGLE_FORM_EMOTION_ENTRY || '');

  const hasSheetWebhook = Boolean(webhookUrl);
  const hasGoogleForm = Boolean(formUrl && formQuestionEntry);

  if (!hasSheetWebhook && !hasGoogleForm) {
    res.status(503).json({
      error:
        'Tujuan Google Sheets / Google Form belum diatur di server. Tambahkan GOOGLE_SHEETS_WEBHOOK_URL di Environment Variables Vercel lalu redeploy.',
    });
    return;
  }

  const controller = new AbortController();
  const timeoutId = setTimeout(() => controller.abort(), 10000);

  try {
    if (hasSheetWebhook) {
      if (!isAllowedGoogleSheetWebhook(webhookUrl)) {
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
        console.error('[Vercel Q&A Sheet error]', upstream.status);
        res.status(502).json({
          error: 'Gagal mengirim pertanyaan ke Google Sheets panitia. Silakan coba lagi sebentar.',
        });
        return;
      }

      res.status(200).json({
        ok: true,
        destination: 'google_sheets',
        message: 'Pertanyaan berhasil dikirim ke Google Sheets panitia IMT UPI.',
      });
      return;
    }

    if (!isAllowedGoogleFormUrl(formUrl)) {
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
      console.error('[Vercel Q&A Form error]', upstream.status);
      res.status(502).json({
        error: 'Gagal mengirim pertanyaan ke Google Form panitia. Silakan coba lagi sebentar.',
      });
      return;
    }

    res.status(200).json({
      ok: true,
      destination: 'google_form',
      message: 'Pertanyaan berhasil dikirim ke Google Form panitia IMT UPI.',
    });
  } catch (err: unknown) {
    const message = err instanceof Error ? err.message : String(err);
    console.error('[Vercel Q&A upstream error]', message);
    res.status(502).json({
      error: 'Koneksi ke Google Sheets / Form sedang terkendala. Silakan coba lagi beberapa saat.',
    });
  } finally {
    clearTimeout(timeoutId);
  }
}
