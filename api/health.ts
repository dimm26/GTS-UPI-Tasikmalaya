interface VercelLikeResponse {
  status: (code: number) => VercelLikeResponse;
  json: (payload: Record<string, unknown>) => void;
}

export default function handler(_req: unknown, res: VercelLikeResponse) {
  res.status(200).json({
    ok: true,
    ttsConfigured: Boolean(process.env.GEMINI_API_KEY),
  });
}
