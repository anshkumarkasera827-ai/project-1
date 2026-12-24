import { handleAiChatPayload } from '../lib/api-core.js';

export async function POST(request) {
  let body;
  try {
    body = await request.json();
  } catch (error) {
    console.error('[api/ai-chat] Invalid JSON payload:', error instanceof Error ? error.message : 'unknown');
    return Response.json(
      { error: 'Invalid JSON body' },
      { status: 400, headers: { 'Cache-Control': 'no-store' } }
    );
  }

  const result = await handleAiChatPayload(body, {
    apiKey: process.env.GEMINI_API_KEY || '',
    model: process.env.GEMINI_MODEL || 'gemini-3.5-flash-lite'
  });

  return Response.json(result.payload, {
    status: result.status,
    headers: { 'Cache-Control': 'no-store' }
  });
}
