export async function GET() {
  const geminiKey = process.env.GEMINI_API_KEY || '';
  const geminiModel = process.env.GEMINI_MODEL || 'gemini-3.5-flash-lite';

  return Response.json(
    {
      status: 'ok',
      geminiConfigured: Boolean(geminiKey),
      geminiModel
    },
    { headers: { 'Cache-Control': 'no-store' } }
  );
}
