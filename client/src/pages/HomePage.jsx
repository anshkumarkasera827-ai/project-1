import { useEffect, useRef, useState } from 'react';
import DotGrid from '../components/react-bits/DotGrid.jsx';
import SplitText from '../components/react-bits/SplitText.jsx';
import SpotlightCard from '../components/react-bits/SpotlightCard.jsx';
import FadeContent from '../components/react-bits/FadeContent.jsx';
import CountUp from '../components/react-bits/CountUp.jsx';
import ChatWidget from '../components/ChatWidget.jsx';
import CitizenBentoSection from '../components/CitizenBentoSection.jsx';
import ContactForm from '../components/ContactForm.jsx';
import { CATEGORIES, DISTRICTS_BY_STATE, SERVICES, STATE_PORTALS } from '../data/services.js';

const POPULAR_ITEMS = [
  {
    slug: 'caste-certificate',
    title: 'Caste Certificate',
    desc: 'Apply for a caste certificate to prove your social category for government schemes and reservations.',
    timeline: '7–15 Days',
    icon: (<><path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z" /><polyline points="14 2 14 8 20 8" /><line x1="16" y1="13" x2="8" y2="13" /><line x1="16" y1="17" x2="8" y2="17" /></>)
  },
  {
    slug: 'income-certificate',
    title: 'Income Certificate',
    desc: "Get an income certificate to prove your family's annual income for scholarships and welfare schemes.",
    timeline: '7–15 Days',
    icon: (<><rect x="2" y="6" width="20" height="12" rx="2" /><circle cx="12" cy="12" r="2" /><path d="M6 12h.01M18 12h.01" /></>)
  },
  {
    slug: 'domicile-certificate',
    title: 'Domicile Certificate',
    desc: 'Obtain a domicile certificate to verify your state residence for education and job benefits.',
    timeline: '7–15 Days',
    icon: (<><rect x="3" y="4" width="18" height="16" rx="2" /><circle cx="9" cy="10" r="2" /><path d="M15 8h2M15 12h2M7 16h10" /></>)
  },
  {
    slug: 'pan-card',
    title: 'PAN Card',
    desc: 'Apply for a Permanent Account Number (PAN) card, essential for tax filing and financial services.',
    timeline: '7–15 Days',
    icon: (<><rect x="2" y="5" width="20" height="14" rx="2" /><line x1="2" y1="10" x2="22" y2="10" /></>)
  },
  {
    slug: 'birth-certificate',
    title: 'Birth Certificate',
    desc: 'Register a birth or obtain a birth certificate required for school admission and passports.',
    timeline: '7–21 Days',
    icon: (<><path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z" /><polyline points="14 2 14 8 20 8" /></>)
  },
  {
    slug: 'railway-ticket',
    title: 'Railway Services',
    desc: 'Book train tickets, check live PNR status, and access railway refund & TDR rules.',
    timeline: 'Instant Online',
    icon: (<><rect x="4" y="3" width="16" height="16" rx="2" /><path d="M4 11h16M12 3v8M8 19l-2 3M16 19l2 3" /><circle cx="8" cy="15" r="1" /><circle cx="16" cy="15" r="1" /></>)
  }
];

const CATEGORY_CARDS = [
  { key: 'banking', tileClass: 'tile-white', icon: (<path d="M3 21h18M3 10h18M5 6l7-3 7 3M4 10v11M20 10v11M8 14v3M12 14v3M16 14v3" />) },
  { key: 'railway', tileClass: 'tile-yellow', icon: (<><rect x="4" y="3" width="16" height="16" rx="2" /><path d="M4 11h16M12 3v8M8 19l-2 3M16 19l2 3" /><circle cx="8" cy="15" r="1" /><circle cx="16" cy="15" r="1" /></>) },
  { key: 'janseva', tileClass: 'tile-orange', isJanseva: true, icon: (<><path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z" /><polyline points="14 2 14 8 20 8" /><line x1="16" y1="13" x2="8" y2="13" /><line x1="16" y1="17" x2="8" y2="17" /></>) },
  { key: 'education', tileClass: 'tile-white', icon: (<><path d="M22 10v6M2 10l10-5 10 5-10 5z" /><path d="M6 12v5c3 3 9 3 12 0v-5" /></>) },
  { key: 'health', tileClass: 'tile-white', icon: (<><path d="M12 6v12M6 12h12" /><rect x="3" y="3" width="18" height="18" rx="3" /></>) },
  { key: 'identity', tileClass: 'tile-white', icon: (<><rect x="3" y="4" width="18" height="16" rx="2" /><circle cx="9" cy="10" r="2" /><path d="M15 8h2M15 12h2M7 16h10" /></>) },
  { key: 'employment', tileClass: 'tile-white', icon: (<><rect x="2" y="7" width="20" height="14" rx="2" /><path d="M16 21V5a2 2 0 0 0-2-2h-4a2 2 0 0 0-2 2v16" /></>) },
  { key: 'other', tileClass: 'tile-white', icon: (<><circle cx="12" cy="12" r="3" /><path d="M19.4 15a1.65 1.65 0 0 0 .33 1.82l.06.06a2 2 0 1 1-2.83 2.83l-.06-.06a1.65 1.65 0 0 0-1.82-.33 1.65 1.65 0 0 0-1 1.51V21a2 2 0 1 1-4 0v-.09A1.65 1.65 0 0 0 9 19.4a1.65 1.65 0 0 0-1.82.33l-.06.06a2 2 0 1 1-2.83-2.83l.06-.06a1.65 1.65 0 0 0 .33-1.82 1.65 1.65 0 0 0-1.51-1H3a2 2 0 1 1 0-4h.09A1.65 1.65 0 0 0 4.6 9a1.65 1.65 0 0 0-.33-1.82l-.06-.06a2 2 0 1 1 2.83-2.83l.06.06a1.65 1.65 0 0 0 1.82.33H9a1.65 1.65 0 0 0 1-1.51V3a2 2 0 1 1 4 0v.09a1.65 1.65 0 0 0 1 1.51 1.65 1.65 0 0 0 1.82-.33l.06-.06a2 2 0 1 1 2.83 2.83l-.06.06a1.65 1.65 0 0 0-.33 1.82V9a1.65 1.65 0 0 0 1.51 1H21a2 2 0 1 1 0 4h-.09a1.65 1.65 0 0 0-1.51 1z" /></>) }
];

const FAQS = [
  {
    q: 'What is DocuEase AI?',
    a: 'DocuEase AI is an independent public-service discovery and guidance platform that helps citizens find the right government forms, understand required documents, check indicative fees, and reach official portals.'
  },
  {
    q: 'Is DocuEase AI a government website?',
    a: 'No. DocuEase AI is NOT a government website and is not affiliated with any government department. We provide clear guidance and direct links to official government portals.'
  },
  {
    q: 'How can I apply for a government service?',
    a: 'Search or browse to your required service, select your State, review the interactive document checklist, fees, and steps, and then click the official portal link to submit your application directly on the genuine portal.'
  }
];

export function HeroSection({
  heroReady,
  heroRevealKey,
  selectedState,
  selectedDistrict,
  onLocationChange,
  theme = 'light'
}) {
  const isDark = theme === 'dark';
  const [searchQuery, setSearchQuery] = useState('');
  const [dropdownOpen, setDropdownOpen] = useState(false);
  const searchBoxRef = useRef(null);

  const districts = DISTRICTS_BY_STATE[selectedState] || [];
  const trimmedQ = searchQuery.trim().toLowerCase();
  const matches = trimmedQ
    ? Object.keys(SERVICES).filter(
        (k) =>
          SERVICES[k].title.toLowerCase().includes(trimmedQ) ||
          SERVICES[k].category.toLowerCase().includes(trimmedQ) ||
          SERVICES[k].subtitle.toLowerCase().includes(trimmedQ)
      )
    : [];

  useEffect(() => {
    const onDocClick = (e) => {
      if (searchBoxRef.current && !searchBoxRef.current.contains(e.target)) {
        setDropdownOpen(false);
      }
    };
    const onEsc = (e) => {
      if (e.key === 'Escape') setDropdownOpen(false);
    };
    document.addEventListener('click', onDocClick);
    document.addEventListener('keydown', onEsc);
    return () => {
      document.removeEventListener('click', onDocClick);
      document.removeEventListener('keydown', onEsc);
    };
  }, []);

  function handleSearchSubmit(e) {
    e.preventDefault();
    setDropdownOpen(false);
    if (matches.length > 0) {
      window.location.hash = `#/service/${matches[0]}`;
    } else {
      window.location.hash = '#/categories';
    }
  }

  const locationLabel = selectedDistrict ? `${selectedDistrict}, ${selectedState}` : selectedState;

  return (
    <section className="hero-grid" id="hero-section">
      <div className="hero-dot-bg" aria-hidden="true">
        <DotGrid
          dotSize={3}
          gap={24}
          baseColor={isDark ? '#1e293b' : '#cbd5e1'}
          activeColor={isDark ? '#facc15' : '#eab308'}
          proximity={130}
          strength={0.65}
          swell={0.5}
          stretch={0.2}
          glow={0}
          fade={0.82}
          opacity={0.48}
          intro={false}
          clickShock={false}
          dpr={1}
        />
      </div>

      <div className="hero-left" style={{ position: 'relative', zIndex: 2 }}>
        {heroReady ? (
          <SplitText
            key={heroRevealKey}
            text="Every Government Form, All in One Place."
            tag="h1"
            className="hero-headline"
            splitType="words"
            textAlign="left"
            delay={55}
            duration={0.65}
            effect="rise"
            mask
            trigger="load"
          />
        ) : (
          <h1 className="hero-headline">Every Government Form, All in One Place.</h1>
        )}

        <p className={`hero-sub hero-rise${heroReady ? ' in' : ''}`}>
          Find the right service, understand the documents, check estimated costs and reach the official application portal — all from one platform.
        </p>

        <form
          className={`hero-search hero-rise${heroReady ? ' in' : ''}`}
          id="hero-search-box"
          ref={searchBoxRef}
          role="search"
          onSubmit={handleSearchSubmit}
        >
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
            <circle cx="11" cy="11" r="8" /><line x1="21" y1="21" x2="16.65" y2="16.65" />
          </svg>
          <input
            type="text"
            id="hero-search-input"
            value={searchQuery}
            onChange={(e) => {
              setSearchQuery(e.target.value);
              setDropdownOpen(Boolean(e.target.value.trim()));
            }}
            onFocus={() => {
              if (searchQuery.trim()) setDropdownOpen(true);
            }}
            placeholder="Search any government service (e.g. Caste, PAN, Ayushman)..."
            autoComplete="off"
            aria-label="Search any government service"
          />
          <button type="submit" className="btn-primary btn-search">Search</button>

          <div className={`search-dropdown${dropdownOpen ? ' open' : ''}`} id="search-dropdown" role="listbox" aria-label="Matching services">
            {matches.length === 0 ? (
              <div style={{ padding: '10px 12px', fontSize: 13.5, color: 'var(--muted)' }}>
                No matching service found. Try "Caste", "Income", "PAN", or "Ayushman".
              </div>
            ) : (
              matches.slice(0, 7).map((k) => (
                <a
                  key={k}
                  className="search-result-item"
                  href={`#/service/${k}`}
                  onClick={() => setDropdownOpen(false)}
                >
                  <span>{SERVICES[k].title}</span>
                  <span className="search-result-cat">{SERVICES[k].category}</span>
                </a>
              ))
            )}
          </div>
        </form>

        <div className={`hero-selectors hero-rise${heroReady ? ' in' : ''}`} id="hero-selectors">
          <div className="selector-box">
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
              <polyline points="6 9 12 15 18 9" />
            </svg>
            <select
              id="state-select"
              aria-label="Select State"
              value={selectedState}
              onChange={(e) => onLocationChange(e.target.value, '')}
            >
              <option value="">Select State</option>
              {Object.keys(DISTRICTS_BY_STATE).map((st) => (
                <option key={st} value={st}>{st}</option>
              ))}
            </select>
          </div>
          <div className="selector-box">
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
              <path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z" /><circle cx="12" cy="10" r="3" />
            </svg>
            <select
              id="district-select"
              aria-label="Select District"
              value={selectedDistrict}
              disabled={districts.length === 0}
              onChange={(e) => onLocationChange(selectedState, e.target.value)}
            >
              <option value="">Select District</option>
              {districts.map((d) => (
                <option key={d} value={d}>{d}</option>
              ))}
            </select>
          </div>
        </div>

        {selectedState && (
          <div className="hero-location-pill">
            <span>Portal guidance tailored for <strong>{locationLabel}</strong></span>
            <button type="button" onClick={() => onLocationChange('', '')}>Clear</button>
          </div>
        )}

        <a className={`btn-primary btn-explore hero-rise${heroReady ? ' in' : ''}`} id="hero-explore" href="#/categories">
          Explore Services
        </a>
      </div>

      <div className="hero-right" style={{ position: 'relative', zIndex: 2 }}>
        <div className="collage">
          <div className={`collage-photo collage-photo-left${heroReady ? ' in' : ''}`}>
            <img src="/assets/images/photo-0.jpg" alt="Citizen checking public form requirements on a tablet" width="226" height="304" />
          </div>
          <div className={`collage-photo collage-photo-right${heroReady ? ' in' : ''}`}>
            <img src="/assets/images/photo-1.jpg" alt="Two citizens reviewing application papers together at a desk" width="216" height="292" />
          </div>
          <div className={`collage-photo collage-photo-back${heroReady ? ' in' : ''}`}>
            <img src="/assets/images/photo-2.jpg" alt="Citizen holding a smartphone displaying a service form" width="138" height="132" />
          </div>

          <SpotlightCard
            theme={isDark ? 'dark' : 'light'}
            spotlightColor="#eab308"
            intensity={0.14}
            borderGlow={0.85}
            className={`cert-card spotlight-cert-card${heroReady ? ' in' : ''}`}
          >
            <a href="#/service/caste-certificate" className="cert-card-link">
              <span className={`verified-pill${heroReady ? ' in' : ''}`}>
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                  <polyline points="20 6 9 17 4 12" />
                </svg>
                Official Guide
              </span>
              <div className="cert-tile">
                <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                  <path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z" /><polyline points="14 2 14 8 20 8" /><line x1="16" y1="13" x2="8" y2="13" /><line x1="16" y1="17" x2="8" y2="17" />
                </svg>
              </div>
              <h2 className="cert-title">Caste<br />Certificate</h2>
              <p className="cert-desc">Apply for a caste certificate to verify your social category for scholarships and schemes.</p>
            </a>
          </SpotlightCard>
        </div>
      </div>
    </section>
  );
}

export default function HomePage({ selectedState, selectedDistrict, theme = 'light' }) {
  const [openFaq, setOpenFaq] = useState(null);
  const isDark = theme === 'dark';

  const categoryCount = Object.keys(CATEGORIES).length;
  const serviceCount = Object.keys(SERVICES).length;
  const portalCount = Object.keys(STATE_PORTALS).length;

  return (
    <main id="view-home" className="home-view">
      {/* POPULAR SERVICES */}
      <section className="popular-section">
        <div className="container">
          <FadeContent trigger="scroll" once duration={0.6} threshold={0.1}>
            <div className="section-header">
              <h2 className="section-title">Popular Services</h2>
              <p className="section-sub">
                Quickly access the most common government services.<br />Find everything you need in one place.
              </p>
            </div>
          </FadeContent>

          <FadeContent trigger="scroll" once duration={0.55} stagger={0.06} threshold={0.1} className="services-grid">
            {POPULAR_ITEMS.map((item) => (
              <SpotlightCard
                key={item.slug}
                theme={isDark ? 'dark' : 'light'}
                spotlightColor="#eab308"
                intensity={0.13}
                borderGlow={0.75}
                className="service-card spotlight-service-card"
              >
                <a href={`#/service/${item.slug}`} className="service-card-inner">
                  <div className="icon-tile">
                    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                      {item.icon}
                    </svg>
                  </div>
                  <div className="service-card-title">{item.title}</div>
                  <p className="service-card-desc">{item.desc}</p>
                  <div className="service-card-meta">
                    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                      <circle cx="12" cy="12" r="10" /><polyline points="12 6 12 12 16 14" />
                    </svg>
                    {item.timeline}
                  </div>
                </a>
              </SpotlightCard>
            ))}
          </FadeContent>
        </div>
      </section>

      {/* ACETERNITY BENTO GRID CITIZEN TOOLKIT */}
      <CitizenBentoSection />

      {/* ICE-BLUE BAND */}
      <div className="ice-band">
        <div className="container">
          {/* BROWSE BY CATEGORY */}
          <section>
            <FadeContent trigger="scroll" once duration={0.6} threshold={0.1}>
              <div className="section-header">
                <h2 className="section-title">Browse by Category</h2>
                <p className="section-sub">
                  Government services organized by category.<br />Find exactly what you need, faster.
                </p>
              </div>
            </FadeContent>

            <FadeContent trigger="scroll" once duration={0.55} stagger={0.05} threshold={0.08} className="categories-grid">
              {CATEGORY_CARDS.map((card) => {
                const cat = CATEGORIES[card.key];
                return (
                  <SpotlightCard
                    key={card.key}
                    theme={isDark ? 'dark' : 'light'}
                    spotlightColor="#eab308"
                    intensity={0.12}
                    borderGlow={0.7}
                    className="category-card spotlight-category-card"
                  >
                    <a href={`#/category/${card.key}`} className="category-card-inner">
                      <div className={`cat-icon-tile ${card.tileClass}`}>
                        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                          {card.icon}
                        </svg>
                      </div>
                      <h3 className={`category-card-title${card.isJanseva ? ' is-janseva' : ''}`}>{cat.name}</h3>
                      <p className="category-card-desc">{cat.desc}</p>
                      <span className="category-card-count">{cat.services.length} Services →</span>
                    </a>
                  </SpotlightCard>
                );
              })}
            </FadeContent>
          </section>

          {/* HOW IT WORKS */}
          <section className="how-section">
            <FadeContent trigger="scroll" once duration={0.6} threshold={0.1}>
              <div className="section-header">
                <h2 className="section-title">How It Works</h2>
                <p className="section-sub">Get any government service in four simple steps.</p>
              </div>
            </FadeContent>

            <FadeContent trigger="scroll" once duration={0.6} stagger={0.09} threshold={0.1} className="steps-grid" id="steps-grid">
              <div className="step-col in">
                <div className="step-rule" />
                <div className="step-content">
                  <span className="step-num">01</span>
                  <div className="step-tile step-tile-blue">
                    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="M12 3l1.9 5.8L20 11l-6.1 2.2L12 19l-1.9-5.8L4 11l6.1-2.2L12 3z" /></svg>
                  </div>
                  <h3 className="step-title">Search or<span>Browse</span></h3>
                  <p className="step-desc">Type what you need or explore by category to find the right service quickly.</p>
                </div>
              </div>

              <div className="step-col in">
                <div className="step-rule" />
                <div className="step-content">
                  <span className="step-num">02</span>
                  <div className="step-tile step-tile-yellow">
                    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z" /><polyline points="9 12 11 14 15 10" /></svg>
                  </div>
                  <h3 className="step-title">Review<span>Details</span></h3>
                  <p className="step-desc">Check required documents, estimated fees, and processing time before you apply.</p>
                </div>
              </div>

              <div className="step-col in">
                <div className="step-rule" />
                <div className="step-content">
                  <span className="step-num">03</span>
                  <div className="step-tile step-tile-orange">
                    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z" /><polyline points="14 2 14 8 20 8" /></svg>
                  </div>
                  <h3 className="step-title">Apply<span>Online</span></h3>
                  <p className="step-desc">Prepare your checklist and jump straight to the official state or central portal.</p>
                </div>
              </div>

              <div className="step-col in">
                <div className="step-rule" />
                <div className="step-content">
                  <span className="step-num">04</span>
                  <div className="step-tile step-tile-navy">
                    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><circle cx="12" cy="12" r="10" /><polyline points="12 6 12 12 16 14" /></svg>
                  </div>
                  <h3 className="step-title">Track<span>Status</span></h3>
                  <p className="step-desc">Keep your application reference number ready to monitor progress until completion.</p>
                </div>
              </div>
            </FadeContent>
          </section>

          {/* WHY CHOOSE DOCUEASE AI */}
          <section className="why-section">
            <FadeContent trigger="scroll" once duration={0.6} threshold={0.1}>
              <div className="section-header">
                <h2 className="section-title">Why Choose DocuEase AI?</h2>
              </div>
            </FadeContent>

            <div className="why-grid">
              <FadeContent trigger="scroll" once duration={0.55} stagger={0.07} className="benefits-grid">
                <div className="benefit-card">
                  <div className="step-tile step-tile-blue">
                    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z" /><polyline points="9 12 11 14 15 10" /></svg>
                  </div>
                  <h3 className="benefit-title">Official Portal Links</h3>
                  <p className="benefit-desc">Direct navigation to verified .gov.in and .nic.in portals so you avoid lookalike third-party sites.</p>
                </div>

                <div className="benefit-card">
                  <div className="icon-tile">
                    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><rect x="2" y="6" width="20" height="12" rx="2" /><circle cx="12" cy="12" r="2" /><path d="M6 12h.01M18 12h.01" /></svg>
                  </div>
                  <h3 className="benefit-title">Transparent Costs</h3>
                  <p className="benefit-desc">Government fees are explained separately from CSC / Jan Seva Kendra facilitation charges.</p>
                </div>

                <div className="benefit-card">
                  <div className="icon-tile">
                    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z" /><polyline points="14 2 14 8 20 8" /></svg>
                  </div>
                  <h3 className="benefit-title">Step-by-Step Guidance</h3>
                  <p className="benefit-desc">Interactive document checklists remember your progress before you start your application.</p>
                </div>

                <div className="benefit-card">
                  <div className="icon-tile">
                    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><circle cx="12" cy="12" r="10" /><polyline points="12 6 12 12 16 14" /></svg>
                  </div>
                  <h3 className="benefit-title">Time-Saving</h3>
                  <p className="benefit-desc">Avoid repeated office visits by verifying required papers and state rules ahead of time.</p>
                </div>
              </FadeContent>

              <div className="why-card">
                <div>
                  <h3 className="why-card-title">Why DocuEase AI?</h3>
                  <p className="why-card-copy">
                    DocuEase AI brings public-service instructions together in clear Hindi and English. Search, prepare your document checklist, and open the right official portal without guesswork.
                  </p>

                  <div className="why-stats-row">
                    <div className="why-stat">
                      <div className="why-stat-num">
                        <CountUp to={categoryCount} duration={1.1} />
                      </div>
                      <div className="why-stat-label">Categories</div>
                    </div>
                    <div className="why-stat">
                      <div className="why-stat-num">
                        <CountUp to={serviceCount} duration={1.4} suffix="+" />
                      </div>
                      <div className="why-stat-label">Service Guides</div>
                    </div>
                    <div className="why-stat">
                      <div className="why-stat-num">
                        <CountUp to={portalCount} duration={1.2} />
                      </div>
                      <div className="why-stat-label">State Portals</div>
                    </div>
                  </div>
                </div>
                <a className="btn-white" href="#/categories">Browse Categories</a>
              </div>
            </div>
          </section>

          {/* BLUE AI PANEL */}
          <FadeContent trigger="scroll" once duration={0.65} threshold={0.12}>
            <section className="ai-blue-panel" id="ai-blue-panel">
              <div>
                <h2 className="ai-blue-title">Simplify Government<br />Services with AI</h2>
                <p className="ai-blue-desc">
                  Ask anything about government services — from required documents to application steps. Get instant, clear guidance.
                </p>
                <a className="btn-white" href="#/ai">Try AI Assistant</a>
              </div>

              <ChatWidget
                variant="home"
                selectedState={selectedState}
                selectedDistrict={selectedDistrict}
              />
            </section>
          </FadeContent>
        </div>
      </div>

      {/* CITIZEN USE-CASE STORIES */}
      <section className="testimonials-section">
        <div className="container">
          <FadeContent trigger="scroll" once duration={0.6} threshold={0.1}>
            <div className="section-header">
              <h2 className="section-title">How Citizens Use DocuEase AI</h2>
              <p className="section-sub">Illustrative everyday scenarios showing how clear checklists help citizens apply faster.</p>
            </div>
          </FadeContent>

          <FadeContent trigger="scroll" once duration={0.7} stagger={0.1} threshold={0.1} className="testimonials-grid" id="testimonials-grid">
            <div className="testimonial-frame t-frame-1 in">
              <img src="/assets/images/photo-3.jpg" alt="Student checking application checklist on mobile phone" width="380" height="390" loading="lazy" />
              <div className="testimonial-caption">
                <p className="testimonial-quote">“Checking the Scholarship &amp; Income Certificate checklist beforehand saves multiple trips to the Jan Seva Kendra.”</p>
                <p className="testimonial-meta">Illustrative Use Case · College Scholarship Prep</p>
              </div>
            </div>
            <div className="testimonial-frame t-frame-2 in">
              <img src="/assets/images/photo-4.jpg" alt="Two citizens reviewing printed government application documents together" width="380" height="432" loading="lazy" />
              <div className="testimonial-caption">
                <p className="testimonial-quote">“Having state e-District links and Aadhaar update instructions in simple Hindi helps families apply together.”</p>
                <p className="testimonial-meta">Illustrative Use Case · Family Document Updates</p>
              </div>
            </div>
            <div className="testimonial-frame t-frame-3 in">
              <img src="/assets/images/photo-5.jpg" alt="Applicant checking passport and PAN status on smartphone" width="380" height="390" loading="lazy" />
              <div className="testimonial-caption">
                <p className="testimonial-quote">“Knowing the difference between official portal fees and agent charges makes first-time applications stress-free.”</p>
                <p className="testimonial-meta">Illustrative Use Case · First-Time PAN &amp; Passport</p>
              </div>
            </div>
          </FadeContent>
        </div>
      </section>

      {/* NAVY AI ASSISTANT PANEL */}
      <div className="navy-ai-wrapper">
        <FadeContent trigger="scroll" once duration={0.65} threshold={0.12}>
          <section className="navy-ai-panel">
            <h2 className="navy-ai-title">AI Assistant</h2>
            <p className="navy-ai-desc">
              Confused about any government form? Ask DocuEase AI and get instant guidance in Hindi or English — simple, accurate, and fast.
            </p>
            <a className="btn-white" href="#/ai">Chat with AI</a>
          </section>
        </FadeContent>
      </div>

      {/* NAVY ABOUT BLOCK */}
      <section className="about-section">
        <div className="container about-grid">
          <h2 className="about-title">About Us</h2>
          <div className="about-copy">
            <p>
              DocuEase AI is a centralized government services discovery platform designed to make public services accessible, transparent, and easy to navigate for every citizen.
            </p>
            <p>
              Our mission is to bridge the information gap between citizens and government services by providing clear guidance on required documents, indicative fees, processing timelines, and official application portals — all in one place.
            </p>
            <a className="btn-white" href="#/about">Learn More</a>
          </div>
        </div>
      </section>

      {/* CONTACT & FEEDBACK */}
      <section className="contact-section">
        <div className="container contact-grid">
          <div>
            <h2 className="contact-title">Contact &amp; Feedback</h2>
            <p className="contact-sub">Have a question, broken portal link, or suggestion? We'd love to hear from you.</p>
            <hr className="contact-rule" />
            <ContactForm compact />
          </div>

          <div>
            <h3 className="faq-title">FAQ</h3>
            <div className="faq-list">
              {FAQS.map((item, idx) => {
                const isOpen = openFaq === idx;
                return (
                  <div key={item.q} className={`faq-item${isOpen ? ' open' : ''}`}>
                    <button
                      type="button"
                      className="faq-trigger"
                      aria-expanded={isOpen}
                      onClick={() => setOpenFaq((cur) => (cur === idx ? null : idx))}
                    >
                      {item.q}
                      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                        <polyline points="6 9 12 15 18 9" />
                      </svg>
                    </button>
                    <div className="faq-answer">{item.a}</div>
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      </section>
    </main>
  );
}
