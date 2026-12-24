import { SERVICES } from '../data/services.js';

function getLocalAssistantReply(question, lang, selectedState, selectedDistrict) {
  const q = question.toLowerCase();
  const statePrefix = selectedState
    ? `(${selectedState}${selectedDistrict ? ` · ${selectedDistrict}` : ''}) `
    : '';

  if (q.includes('pan')) {
    return {
      reply:
        lang === 'hi'
          ? `${statePrefix}PAN Card (Form 49A) ke liye aap Protean (NSDL), UTIITSL ya Income Tax Instant e-PAN portal use kar sakte hain. Aadhaar, Date of Birth proof aur address proof zaroori hota hai.`
          : `${statePrefix}To apply for a PAN Card, use the Income Tax Instant e-PAN portal or Protean (NSDL) / UTIITSL with Form 49A. Keep Aadhaar, Date of Birth proof, and address proof ready.`,
      serviceSlug: 'pan-card'
    };
  }
  if (q.includes('income') || q.includes('aay')) {
    return {
      reply:
        lang === 'hi'
          ? `${statePrefix}Income Certificate ke liye Aadhaar card, passport photo, address proof aur signed self-declaration lagta hai. Sarkari portal fee aur CSC charge alag hote hain — apne rajya ke e-District portal par check karein.`
          : `${statePrefix}For an Income Certificate, prepare your Aadhaar, passport photo, address proof, and signed income self-declaration. Official government fees differ from CSC charges—verify on your state e-District portal.`,
      serviceSlug: 'income-certificate'
    };
  }
  if (q.includes('caste') || q.includes('jati') || q.includes('जाति')) {
    return {
      reply:
        lang === 'hi'
          ? `${statePrefix}Caste Certificate ke liye apne rajya ke e-District portal ya Jan Seva Kendra se apply karein. Aadhaar, niwas praman, photo aur Swaghosna Patra (self-declaration) zaroori hota hai.`
          : `${statePrefix}Apply for a Caste Certificate through your state e-District portal or nearest Jan Seva Kendra. You will need Aadhaar, residence proof, a photo, and a signed self-declaration.`,
      serviceSlug: 'caste-certificate'
    };
  }
  if (q.includes('domicile') || q.includes('niwas') || q.includes('residence')) {
    return {
      reply:
        lang === 'hi'
          ? `${statePrefix}Domicile (Niwas) Certificate ke liye Aadhaar, lagatar niwas ka praman (electricity bill/ration card/school TC) aur self-declaration chahiye hota hai.`
          : `${statePrefix}For a Domicile Certificate, prepare Aadhaar, proof of continuous residence (electricity bill, ration card, or school TC), and a self-declaration.`,
      serviceSlug: 'domicile-certificate'
    };
  }
  if (q.includes('passport')) {
    return {
      reply:
        lang === 'hi'
          ? `${statePrefix}Normal Passport processing mein police verification ke baad lagbhag 15–30 din lagte hain (anumanit). Seedhe passportindia.gov.in par slot book karein.`
          : `${statePrefix}Normal Passport processing typically takes 15–30 days after police verification (estimate only). Book appointments directly at passportindia.gov.in.`,
      serviceSlug: 'passport-seva'
    };
  }
  if (q.includes('aadhaar') || q.includes('aadhar')) {
    return {
      reply:
        lang === 'hi'
          ? `${statePrefix}Aadhaar address update aap myaadhaar.uidai.gov.in par OTP login se online kar sakte hain. Name, DoB ya biometric badalne ke liye Aadhaar Seva Kendra jaana hota hai.`
          : `${statePrefix}You can update your Aadhaar address online at myaadhaar.uidai.gov.in using OTP login. Name, DoB, or biometric updates require visiting an Aadhaar Seva Kendra.`,
      serviceSlug: 'aadhaar-update'
    };
  }
  if (q.includes('scholarship') || q.includes('nsp')) {
    return {
      reply:
        lang === 'hi'
          ? `${statePrefix}Scholarship ke liye scholarships.gov.in par OTR (One-Time Registration) karein. Previous marksheet, income certificate, aur Aadhaar-seeded bank passbook saath rakhein.`
          : `${statePrefix}Complete One-Time Registration (OTR) at scholarships.gov.in. Keep your previous marksheet, income certificate, and Aadhaar-seeded bank details ready.`,
      serviceSlug: 'scholarship'
    };
  }
  if (q.includes('ayushman') || q.includes('health') || q.includes('abha')) {
    return {
      reply:
        lang === 'hi'
          ? `${statePrefix}Ayushman Bharat Card ki eligibility beneficiary.nha.gov.in par mobile OTP aur Ration/Aadhaar se check kar sakte hain.`
          : `${statePrefix}Check Ayushman Bharat PM-JAY eligibility and complete e-KYC directly on beneficiary.nha.gov.in using your mobile number and Aadhaar/Ration Card.`,
      serviceSlug: 'ayushman-card'
    };
  }

  return {
    reply:
      lang === 'hi'
        ? `${statePrefix}Aap Caste Certificate, Income Certificate, Domicile, PAN Card, Aadhaar Update, Passport ya Scholarship ke baare mein pooch sakte hain.`
        : `${statePrefix}You can ask about Caste, Income, or Domicile Certificates, PAN Card, Aadhaar Updates, Passport, Ayushman Card, or Scholarships.`,
    serviceSlug: null
  };
}

export async function askDocuEaseAI({ question, lang, selectedState, selectedDistrict }) {
  try {
    const res = await fetch('/api/ai-chat', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        question,
        lang,
        state: selectedState,
        district: selectedDistrict
      })
    });
    const data = await res.json().catch(() => null);
    if (!res.ok) {
      // Static hosts without backend routes return HTML 404 for /api/ai-chat
      if (!data && res.status === 404) {
        const local = getLocalAssistantReply(question, lang, selectedState, selectedDistrict);
        return { ...local, mode: 'demo' };
      }
      throw new Error(data?.error || 'Unable to get an AI response right now.');
    }
    if (data && typeof data.reply === 'string' && data.reply.trim()) {
      return {
        reply: data.reply,
        serviceSlug: data.serviceSlug && SERVICES[data.serviceSlug] ? data.serviceSlug : null,
        mode: data.mode || 'assistant'
      };
    }
    throw new Error('Assistant returned an empty response.');
  } catch (err) {
    // Only fall back to local demo guidance when backend is unreachable (e.g. static hosting without server)
    if (err instanceof TypeError) {
      const local = getLocalAssistantReply(question, lang, selectedState, selectedDistrict);
      return { ...local, mode: 'demo' };
    }
    throw err;
  }
}
