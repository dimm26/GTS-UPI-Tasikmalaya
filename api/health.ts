interface VercelLikeResponse {
  status: (code: number) => VercelLikeResponse;
  json: (payload: Record<string, unknown>) => void;
}

export default function handler(_req: unknown, res: VercelLikeResponse) {
  const hasSheetWebhook = Boolean((process.env.GOOGLE_SHEETS_WEBHOOK_URL || '').trim());
  const hasGoogleForm = Boolean(
    (process.env.GOOGLE_FORM_RESPONSE_URL || '').trim() &&
      (process.env.GOOGLE_FORM_QUESTION_ENTRY || '').trim()
  );

  res.status(200).json({
    ok: true,
    ttsConfigured: Boolean(process.env.GEMINI_API_KEY),
    qaConfigured: hasSheetWebhook || hasGoogleForm,
  });
}
