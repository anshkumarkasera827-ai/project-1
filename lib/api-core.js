const DEFAULT_GEMINI_MODEL = 'gemini-3.5-flash-lite';

export function detectServiceSlug(question) {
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

export function buildFallbackReply(question, lang, state, district) {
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

export async function handleAiChatPayload(body, { apiKey = '', model = DEFAULT_GEMINI_MODEL } = {}) {
  const question = typeof body?.question === 'string' ? body.question.trim() : '';
  const lang = body?.lang === 'hi' ? 'hi' : 'en';
  const state = typeof body?.state === 'string' ? body.state.trim().slice(0, 60) : '';
  const district = typeof body?.district === 'string' ? body.district.trim().slice(0, 60) : '';

  if (!question) {
    return { status: 400, payload: { error: 'Question is required.' } };
  }
  if (question.length > 500) {
    return { status: 400, payload: { error: 'Question is too long (max 500 characters).' } };
  }

  const serviceSlug = detectServiceSlug(question);

  if (apiKey) {
    try {
      const systemPrompt = [
        'You are DocuEase AI, a helpful Indian public-service guidance assistant.',
        'Explain required documents, official portal steps, and remind users to verify exact fees on the official .gov.in/.nic.in portal.',
        'Never invent exact fee figures if unsure; advise checking the official portal.',
        `Respond concisely (2-4 sentences) in ${lang === 'hi' ? 'simple conversational Hindi (Roman/Hinglish or Devanagari)' : 'clear simple English'}.`,
        state ? `User location context: ${district ? `${district}, ` : ''}${state}, India.` : ''
      ].join(' ');

      const effectiveModel = model || DEFAULT_GEMINI_MODEL;
      const endpoint = `https://generativelanguage.googleapis.com/v1beta/models/${encodeURIComponent(effectiveModel)}:generateContent`;
      const apiRes = await fetch(endpoint, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          'x-goog-api-key': apiKey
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
        return {
          status: 502,
          payload: {
            error: `Gemini API request failed (HTTP ${apiRes.status}). Check the API key, model name, and API access.`
          }
        };
      }

      const data = await apiRes.json();
      const text = data?.candidates?.[0]?.content?.parts
        ?.map((part) => (typeof part.text === 'string' ? part.text : ''))
        .join('')
        .trim();

      if (text) {
        return { status: 200, payload: { reply: text, serviceSlug, mode: 'gemini' } };
      }

      console.error('[Gemini] API returned a successful response without text.');
      return {
        status: 502,
        payload: {
          error: 'Gemini returned no text. Try rephrasing your question or check the model response.'
        }
      };
    } catch (error) {
      console.error(
        '[Gemini] Request could not be completed:',
        error instanceof Error ? error.message : 'unknown error'
      );
      return {
        status: 502,
        payload: {
          error: 'Could not complete the Gemini request. Check the server network and Gemini configuration.'
        }
      };
    }
  }

  return { status: 200, payload: buildFallbackReply(question, lang, state, district) };
}

export function validateContactPayload(body) {
  const name = typeof body?.name === 'string' ? body.name.trim() : '';
  const email = typeof body?.email === 'string' ? body.email.trim() : '';
  const message = typeof body?.message === 'string' ? body.message.trim() : '';

  if (name.length < 2 || name.length > 100) {
    return { error: 'Please provide a valid name (2–100 characters).' };
  }
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email) || email.length > 160) {
    return { error: 'Please provide a valid email address.' };
  }
  if (message.length < 5 || message.length > 1500) {
    return { error: 'Please provide a message (5–1500 characters).' };
  }

  return { data: { name, email, message } };
}
