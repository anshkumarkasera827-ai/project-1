import ChatWidget from '../components/ChatWidget.jsx';
import ContactForm from '../components/ContactForm.jsx';

export function AiAssistantPage({ selectedState, selectedDistrict }) {
  return (
    <section id="view-ai" className="subpage-view active" aria-label="AI Assistant">
      <div className="container">
        <div className="breadcrumb-bar">
          <div className="breadcrumbs">
            <a href="#/">Home</a> / <span>AI Assistant</span>
          </div>
          <a className="btn-back" href="#/">← Back to Home</a>
        </div>

        <div className="subpage-hero-card">
          <span className="demo-badge">BILINGUAL SERVICE GUIDE · GEMINI API READY VIA SERVER</span>
          <h1 className="section-title" style={{ textAlign: 'left' }}>Confused About Any Government Form?</h1>
          <p className="section-sub" style={{ textAlign: 'left', maxWidth: 620 }}>
            Ask DocuEase AI and understand government services in simple Hindi or English.
          </p>
        </div>

        <ChatWidget
          variant="page"
          selectedState={selectedState}
          selectedDistrict={selectedDistrict}
        />
      </div>
    </section>
  );
}

export function AboutPage() {
  return (
    <section id="view-about" className="subpage-view active" aria-label="About DocuEase AI">
      <div className="container">
        <div className="breadcrumb-bar">
          <div className="breadcrumbs">
            <a href="#/">Home</a> / <span>About Us</span>
          </div>
          <a className="btn-back" href="#/">← Back to Home</a>
        </div>
        <div className="subpage-hero-card">
          <span className="demo-badge">INDEPENDENT INFORMATION PLATFORM</span>
          <h1 className="section-title" style={{ textAlign: 'left' }}>About DocuEase AI</h1>
          <p className="section-sub" style={{ textAlign: 'left', maxWidth: 720 }}>
            DocuEase AI is an independent citizen-guidance platform created to simplify how people discover government forms, documents, indicative fees, and official portals. It is NOT affiliated with any government department.
          </p>
        </div>
        <div className="benefits-grid">
          <div className="detail-card">
            <h2>Problems We Solve</h2>
            <p style={{ color: 'var(--muted)', fontSize: 15, lineHeight: '24px' }}>
              Citizens often struggle with scattered state and central portals, unclear document lists, and confusion around service-centre charges. DocuEase AI organizes everything into one clear checklist before you apply.
            </p>
          </div>
          <div className="detail-card">
            <h2>Bilingual &amp; State-Aware Guidance</h2>
            <p style={{ color: 'var(--muted)', fontSize: 15, lineHeight: '24px' }}>
              With Gemini AI integration on the server and state-aware portal routing, DocuEase AI explains public forms in plain Hindi and English while sending you directly to official .gov.in portals.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}

export function ContactPage() {
  return (
    <section id="view-contact" className="subpage-view active" aria-label="Contact and Feedback">
      <div className="container">
        <div className="breadcrumb-bar">
          <div className="breadcrumbs">
            <a href="#/">Home</a> / <span>Contact &amp; Feedback</span>
          </div>
          <a className="btn-back" href="#/">← Back to Home</a>
        </div>
        <div className="subpage-hero-card" style={{ maxWidth: 720 }}>
          <h1 className="section-title" style={{ textAlign: 'left' }}>Contact &amp; Feedback</h1>
          <p className="section-sub" style={{ textAlign: 'left' }}>
            Report outdated portal links, suggest a new state service, or share your feedback.
          </p>
          <ContactForm />
        </div>
      </div>
    </section>
  );
}

const LEGAL_CONTENT = {
  disclaimer: {
    title: 'Official Disclaimer',
    body: [
      'DocuEase AI is an independent citizen-guidance and public-service discovery platform. It is NOT a government website and has no affiliation, partnership, or endorsement from any central or state government department.',
      'All document checklists, fee estimates, and processing timelines shown on this site are for informational guidance only. Exact eligibility, fees, and timelines are governed solely by the respective official government portal.',
      'Always verify details on the official .gov.in or .nic.in portal before submitting personal documents or paying any fee.'
    ]
  },
  privacy: {
    title: 'Privacy Policy',
    body: [
      'DocuEase AI does not ask for Aadhaar numbers, PAN numbers, passwords, OTPs, or sensitive identity documents to browse guides.',
      'Your selected State/District and document checklist progress are stored locally in your browser via localStorage so you can track readiness across visits.',
      'If you submit feedback via the Contact form, only the name, email, and message you provide are sent to our feedback handler for review.'
    ]
  },
  terms: {
    title: 'Terms & Conditions',
    body: [
      'By using DocuEase AI, you acknowledge that all applications and official fee payments must be completed directly on the official government portals linked from each service page.',
      'DocuEase AI is not responsible for delays, rejections, or policy updates on external government portals.',
      'Please report outdated links or fee changes via the Contact & Feedback page so we can keep guides accurate.'
    ]
  }
};

export function LegalPage({ tabSlug }) {
  const activeKey = LEGAL_CONTENT[tabSlug] ? tabSlug : 'disclaimer';
  const content = LEGAL_CONTENT[activeKey];

  return (
    <section id="view-legal" className="subpage-view active" aria-label="Legal and Disclaimer">
      <div className="container">
        <div className="breadcrumb-bar">
          <div className="breadcrumbs">
            <a href="#/">Home</a> / <span>Legal &amp; Disclaimer</span>
          </div>
          <a className="btn-back" href="#/">← Back to Home</a>
        </div>
        <div className="subpage-hero-card" style={{ maxWidth: 860 }}>
          <div className="legal-tabs" role="tablist">
            {[
              { key: 'disclaimer', label: 'Official Disclaimer' },
              { key: 'privacy', label: 'Privacy Policy' },
              { key: 'terms', label: 'Terms & Conditions' }
            ].map((t) => (
              <button
                key={t.key}
                type="button"
                className={`legal-tab${activeKey === t.key ? ' active' : ''}`}
                role="tab"
                aria-selected={activeKey === t.key}
                onClick={() => { window.location.hash = `#/legal/${t.key}`; }}
              >
                {t.label}
              </button>
            ))}
          </div>
          <h1 className="section-title" id="legal-content-title" style={{ textAlign: 'left', fontSize: 34, marginBottom: 18 }}>
            {content.title}
          </h1>
          <div id="legal-content-body">
            {content.body.map((p) => (
              <p key={p} style={{ color: 'var(--muted)', fontSize: 15.5, lineHeight: '25px', marginBottom: 14 }}>
                {p}
              </p>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
