import http from 'node:http';
import fs from 'node:fs/promises';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const PUBLIC_DIR = path.join(__dirname, 'public');
const DATA_DIR = path.join(__dirname, 'data');
const FEEDBACK_FILE = path.join(DATA_DIR, 'feedback.json');

async function loadDotEnv() {
  try {
    const raw = await fs.readFile(path.join(__dirname, '.env'), 'utf8');
    for (const line of raw.split(/\r?\n/)) {
      const trimmed = line.trim();
      if (!trimmed || trimmed.startsWith('#')) continue;
      const eqIdx = trimmed.indexOf('=');
      if (eqIdx === -1) continue;
      const key = trimmed.slice(0, eqIdx).trim();
      let val = trimmed.slice(eqIdx + 1).trim();
      if ((val.startsWith('"') && val.endsWith('"')) || (val.startsWith("'") && val.endsWith("'"))) {
        val = val.slice(1, -1);
      }
      if (!process.env[key]) {
        process.env[key] = val;
      }
    }
  } catch {
    // .env is optional
  }
}

await loadDotEnv();

const PORT = Number(process.env.PORT) || 3000;
const GEMINI_API_KEY = process.env.GEMINI_API_KEY || '';
const GEMINI_MODEL = process.env.GEMINI_MODEL || 'gemini-3.5-flash-lite';

const MIME_TYPES = {
  '.html': 'text/html; charset=utf-8',
  '.css': 'text/css; charset=utf-8',
  '.js': 'application/javascript; charset=utf-8',
  '.json': 'application/json; charset=utf-8',
  '.svg': 'image/svg+xml',
  '.jpg': 'image/jpeg',
  '.jpeg': 'image/jpeg',
  '.png': 'image/png',
  '.webp': 'image/webp',
  '.woff2': 'font/woff2',
  '.woff': 'font/woff',
  '.txt': 'text/plain; charset=utf-8',
  '.xml': 'application/xml; charset=utf-8'
};

function sendJson(res, statusCode, payload) {
  res.writeHead(statusCode, {
    'Content-Type': 'application/json; charset=utf-8',
    'Cache-Control': 'no-store'
  });
  res.end(JSON.stringify(payload));
}

function readJsonBody(req, maxBytes = 32 * 1024) {
  return new Promise((resolve, reject) => {
    let size = 0;
    const chunks = [];
    req.on('data', (chunk) => {
      size += chunk.length;
      if (size > maxBytes) {
        reject(new Error('Payload too large'));
        req.destroy();
        return;
      }
      chunks.push(chunk);
    });
    req.on('end', () => {
      try {
        const raw = Buffer.concat(chunks).toString('utf8');
        resolve(raw ? JSON.parse(raw) : {});
      } catch {
        reject(new Error('Invalid JSON body'));
      }
    });
    req.on('error', reject);
  });
}

function detectServiceSlug(question) {
  const q = question.toLowerCase();
  if (q.includes('caste') || q.includes('jati')) return 'caste-certificate';
  if (q.includes('income') || q.includes('aay')) return 'income-certificate';
  if (q.includes('domicile') || q.includes('niwas')) return 'domicile-certificate';
  if (q.includes('pan')) return 'pan-card';
  if (q.includes('birth')) return 'birth-certificate';
  if (q.includes('aadhaar') || q.includes('aadhar')) return 'aadhaar-update';
  if (q.includes('passport')) return 'passport-seva';
  if (q.includes('voter') || q.includes('epic')) return 'voter-id';
  if (q.includes('ayushman')) return 'ayushman-card';
  if (q.includes('abha')) return 'abha-health-id';
  if (q.includes('scholarship') || q.includes('nsp')) return 'scholarship';
  if (q.includes('train') || q.includes('irctc') || q.includes('pnr')) return 'railway-ticket';
  if (q.includes('ration')) return 'ration-card';
  return null;
}

function buildFallbackReply(question, lang, state, district) {
  const q = question.toLowerCase();
  const loc = state ? (district ? ` (${district}, ${state})` : ` (${state})`) : '';
  const serviceSlug = detectServiceSlug(question);

  if (lang === 'hi') {
    if (q.includes('pan')) {
      return {
        reply: `PAN Card${loc} ke liye Form 49A (Protean NSDL / UTIITSL) ya Income Tax Instant e-PAN portal use karein. Aadhaar, janm tithi aur address proof zaroori hota hai.`,
        serviceSlug: 'pan-card',
        mode: 'demo'
      };
    }
    if (q.includes('income') || q.includes('aay')) {
      return {
        reply: `Income Certificate${loc} ke liye Aadhaar, passport photo, address proof aur self-declaration zaroori hota hai. Sarkari fee aur CSC charge alag hote hain—apne rajya ke e-District portal par check karein.`,
        serviceSlug: 'income-certificate',
        mode: 'demo'
      };
    }
    if (q.includes('caste') || q.includes('jati')) {
      return {
        reply: `Caste Certificate${loc} ke liye state e-District portal ya Jan Seva Kendra par apply karein. Aadhaar, niwas praman, photo aur Swaghosna Patra taiyar rakhein.`,
        serviceSlug: 'caste-certificate',
        mode: 'demo'
      };
    }
    if (q.includes('ayushman')) {
      return {
        reply: `Ayushman Bharat Card${loc} ke liye beneficiary.nha.gov.in par mobile OTP aur Aadhaar/Ration Card se eligibility check karein.`,
        serviceSlug: 'ayushman-card',
        mode: 'demo'
      };
    }
    return {
      reply: `Dhanyavaad!${loc} Sahi documents, fees aur official portal link dekhne ke liye neeche diye service guide ko kholen ya apna sawal thoda aur spasht likhein.`,
      serviceSlug,
      mode: 'demo'
    };
  }

  if (q.includes('pan')) {
    return {
      reply: `To apply for a PAN Card${loc}, visit the Income Tax Instant e-PAN portal or Protean (NSDL) / UTIITSL with Form 49A. Keep Aadhaar, Date of Birth proof, and address proof ready.`,
      serviceSlug: 'pan-card',
      mode: 'demo'
    };
  }
  if (q.includes('income') || q.includes('fee')) {
    return {
      reply: `For an Income Certificate${loc}, keep Aadhaar, a photo, residence proof, and a signed income self-declaration ready. Official government fees are separate from CSC charges—verify on your state e-District portal.`,
      serviceSlug: 'income-certificate',
      mode: 'demo'
    };
  }
  if (q.includes('caste')) {
    return {
      reply: `Apply for a Caste Certificate${loc} on your state e-District portal or nearest Jan Seva Kendra with Aadhaar, residence proof, photo, and self-declaration.`,
      serviceSlug: 'caste-certificate',
      mode: 'demo'
    };
  }
  if (q.includes('passport')) {
    return {
      reply: `Normal Passport processing${loc} typically takes 15–30 days after police verification (estimate only). Always book appointments directly at passportindia.gov.in.`,
      serviceSlug: 'passport-seva',
      mode: 'demo'
    };
  }
  if (q.includes('ayushman')) {
    return {
      reply: `Check Ayushman Bharat PM-JAY eligibility${loc} on beneficiary.nha.gov.in using your mobile number, Ration Card, or Aadhaar.`,
      serviceSlug: 'ayushman-card',
      mode: 'demo'
    };
  }
  return {
    reply: `You can ask about Caste, Income, or Domicile Certificates, PAN Card, Aadhaar Updates, Passport, Ayushman Card, or Scholarships${loc}. Open the checklist below or browse Categories to inspect official portals.`,
    serviceSlug,
    mode: 'demo'
  };
}

async function handleAiChat(req, res) {
  let body;
  try {
    body = await readJsonBody(req);
  } catch (err) {
    return sendJson(res, 400, { error: err.message });
  }

  const question = typeof body.question === 'string' ? body.question.trim() : '';
  const lang = body.lang === 'hi' ? 'hi' : 'en';
  const state = typeof body.state === 'string' ? body.state.trim().slice(0, 60) : '';
  const district = typeof body.district === 'string' ? body.district.trim().slice(0, 60) : '';

  if (!question) {
    return sendJson(res, 400, { error: 'Question is required.' });
  }
  if (question.length > 500) {
    return sendJson(res, 400, { error: 'Question is too long (max 500 characters).' });
  }

  const serviceSlug = detectServiceSlug(question);

  if (GEMINI_API_KEY) {
    try {
      const systemPrompt = [
        'You are DocuEase AI, a helpful Indian public-service guidance assistant.',
        'Explain required documents, official portal steps, and remind users to verify exact fees on the official .gov.in/.nic.in portal.',
        'Never invent exact fee figures if unsure; advise checking the official portal.',
        `Respond concisely (2-4 sentences) in ${lang === 'hi' ? 'simple conversational Hindi (Roman/Hinglish or Devanagari)' : 'clear simple English'}.`,
        state ? `User location context: ${district ? `${district}, ` : ''}${state}, India.` : ''
      ].join(' ');

      const endpoint = `https://generativelanguage.googleapis.com/v1beta/models/${encodeURIComponent(GEMINI_MODEL)}:generateContent`;
      const apiRes = await fetch(endpoint, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          'x-goog-api-key': GEMINI_API_KEY
        },
        body: JSON.stringify({
          systemInstruction: { parts: [{ text: systemPrompt }] },
          contents: [{ role: 'user', parts: [{ text: question }] }],
          generationConfig: { maxOutputTokens: 280 }
        }),
        signal: AbortSignal.timeout(30000)
      });

      if (!apiRes.ok) {
        console.error(`[Gemini] API request failed with HTTP ${apiRes.status}.`);
        return sendJson(res, 502, {
          error: `Gemini API request failed (HTTP ${apiRes.status}). Check the API key, model name, and API access.`
        });
      }

      const data = await apiRes.json();
      const text = data?.candidates?.[0]?.content?.parts
        ?.map((part) => typeof part.text === 'string' ? part.text : '')
        .join('')
        .trim();

      if (text) {
        return sendJson(res, 200, { reply: text, serviceSlug, mode: 'gemini' });
      }
      console.error('[Gemini] API returned a successful response without text.');
      return sendJson(res, 502, {
        error: 'Gemini returned no text. Try rephrasing your question or check the model response.'
      });
    } catch (error) {
      console.error(
        '[Gemini] Request could not be completed:',
        error instanceof Error ? error.message : 'unknown error'
      );
      return sendJson(res, 502, {
        error: 'Could not complete the Gemini request. Check the server network and Gemini configuration.'
      });
    }
  }

  return sendJson(res, 200, buildFallbackReply(question, lang, state, district));
}

async function handleContact(req, res) {
  let body;
  try {
    body = await readJsonBody(req);
  } catch (err) {
    return sendJson(res, 400, { error: err.message });
  }

  const name = typeof body.name === 'string' ? body.name.trim() : '';
  const email = typeof body.email === 'string' ? body.email.trim() : '';
  const message = typeof body.message === 'string' ? body.message.trim() : '';

  if (name.length < 2 || name.length > 100) {
    return sendJson(res, 400, { error: 'Please provide a valid name (2–100 characters).' });
  }
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email) || email.length > 160) {
    return sendJson(res, 400, { error: 'Please provide a valid email address.' });
  }
  if (message.length < 5 || message.length > 1500) {
    return sendJson(res, 400, { error: 'Please provide a message (5–1500 characters).' });
  }

  try {
    await fs.mkdir(DATA_DIR, { recursive: true });
    let list = [];
    try {
      const existing = await fs.readFile(FEEDBACK_FILE, 'utf8');
      const parsed = JSON.parse(existing);
      if (Array.isArray(parsed)) list = parsed;
    } catch {
      // Start fresh array if file does not exist yet
    }
    list.push({
      id: Date.now(),
      name,
      email,
      message,
      createdAt: new Date().toISOString()
    });
    await fs.writeFile(FEEDBACK_FILE, JSON.stringify(list, null, 2), 'utf8');
    return sendJson(res, 201, {
      ok: true,
      message: 'Thank you! Your feedback has been saved.'
    });
  } catch {
    return sendJson(res, 500, { error: 'Unable to save feedback right now.' });
  }
}

async function serveStatic(req, res, urlPath) {
  const safePath = path.normalize(urlPath === '/' ? '/index.html' : urlPath).replace(/^(\.\.[/\\])+/, '');
  let filePath = path.join(PUBLIC_DIR, safePath);

  if (!filePath.startsWith(PUBLIC_DIR)) {
    res.writeHead(403);
    res.end('Forbidden');
    return;
  }

  try {
    const stat = await fs.stat(filePath);
    if (stat.isDirectory()) {
      filePath = path.join(filePath, 'index.html');
    }
    const content = await fs.readFile(filePath);
    const ext = path.extname(filePath).toLowerCase();
    res.writeHead(200, { 'Content-Type': MIME_TYPES[ext] || 'application/octet-stream' });
    res.end(content);
  } catch {
    // Fallback to index.html for unknown non-file routes
    if (!path.extname(filePath)) {
      try {
        const html = await fs.readFile(path.join(PUBLIC_DIR, 'index.html'));
        res.writeHead(200, { 'Content-Type': 'text/html; charset=utf-8' });
        res.end(html);
        return;
      } catch {
        // Ignore
      }
    }
    res.writeHead(404, { 'Content-Type': 'text/plain; charset=utf-8' });
    res.end('Not found');
  }
}

const server = http.createServer(async (req, res) => {
  const url = new URL(req.url || '/', `http://${req.headers.host || 'localhost'}`);

  if (req.method === 'GET' && url.pathname === '/api/health') {
    return sendJson(res, 200, {
      status: 'ok',
      geminiConfigured: Boolean(GEMINI_API_KEY),
      geminiModel: GEMINI_MODEL
    });
  }

  if (req.method === 'POST' && url.pathname === '/api/ai-chat') {
    return handleAiChat(req, res);
  }

  if (req.method === 'POST' && url.pathname === '/api/contact') {
    return handleContact(req, res);
  }

  if (req.method === 'GET' || req.method === 'HEAD') {
    return serveStatic(req, res, decodeURIComponent(url.pathname));
  }

  res.writeHead(405, { 'Content-Type': 'text/plain; charset=utf-8' });
  res.end('Method Not Allowed');
});

server.listen(PORT, () => {
  console.log(`DocuEase AI server running at http://localhost:${PORT}`);
  console.log(`Gemini: ${GEMINI_API_KEY ? 'configured' : 'not configured'} (model: ${GEMINI_MODEL})`);
});
