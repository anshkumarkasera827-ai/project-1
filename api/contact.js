import { validateContactPayload } from '../lib/api-core.js';

export async function POST(request) {
  let body;
  try {
    body = await request.json();
  } catch (error) {
    console.error('[api/contact] Invalid JSON payload:', error instanceof Error ? error.message : 'unknown');
    return Response.json(
      { error: 'Invalid JSON body' },
      { status: 400, headers: { 'Cache-Control': 'no-store' } }
    );
  }

  const { error, data } = validateContactPayload(body);
  if (error) {
    return Response.json(
      { error },
      { status: 400, headers: { 'Cache-Control': 'no-store' } }
    );
  }

  // Vercel Functions run on an ephemeral filesystem; log non-PII submission metrics instead of writing disk files.
  console.info('[api/contact] Feedback accepted:', {
    nameLength: data.name.length,
    messageLength: data.message.length,
    createdAt: new Date().toISOString()
  });

  return Response.json(
    {
      ok: true,
      message: 'Thank you! Your feedback has been received.'
    },
    { status: 201, headers: { 'Cache-Control': 'no-store' } }
  );
}
