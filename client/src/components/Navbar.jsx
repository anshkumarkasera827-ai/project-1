import { useCallback, useEffect, useLayoutEffect, useRef, useState } from 'react';

function ThemeIcon({ theme }) {
  if (theme === 'dark') {
    return (
      <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
        <circle cx="12" cy="12" r="4" />
        <path d="M12 2v2" />
        <path d="M12 20v2" />
        <path d="m4.93 4.93 1.41 1.41" />
        <path d="m17.66 17.66 1.41 1.41" />
        <path d="M2 12h2" />
        <path d="M20 12h2" />
        <path d="m6.34 17.66-1.41 1.41" />
        <path d="m19.07 4.93-1.41 1.41" />
      </svg>
    );
  }
  return (
    <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <path d="M21 12.79A9 9 0 1 1 11.21 3 7 7 0 0 0 21 12.79z" />
    </svg>
  );
}

function TransitionModeSwitch({ transitionMode, onChangeTransitionMode }) {
  return (
    <div className="transition-mode-switch" role="group" aria-label="Theme transition animation">
      <button
        type="button"
        className={`transition-mode-btn${transitionMode === 'fade' ? ' is-active' : ''}`}
        aria-pressed={transitionMode === 'fade'}
        title="Smooth Fade transition"
        onClick={() => onChangeTransitionMode?.('fade')}
      >
        Fade
      </button>
      <button
        type="button"
        className={`transition-mode-btn${transitionMode === 'circle' ? ' is-active' : ''}`}
        aria-pressed={transitionMode === 'circle'}
        title="Circular Reveal transition from toggle button"
        onClick={() => onChangeTransitionMode?.('circle')}
      >
        Circle
      </button>
    </div>
  );
}

export default function Navbar({
  activeNav,
  theme = 'light',
  transitionMode = 'fade',
  onToggleTheme,
  onChangeTransitionMode
}) {
  const pillRef = useRef(null);
  const sliderRef = useRef(null);
  const navRefs = useRef({});
  const [hoveredNav, setHoveredNav] = useState(null);
  const [openDropdown, setOpenDropdown] = useState(null);
  const [mobileOpen, setMobileOpen] = useState(false);

  const highlightTarget = openDropdown || hoveredNav || (['home', 'categories', 'services', 'ai'].includes(activeNav) ? activeNav : null);

  const syncSlider = useCallback(() => {
    const slider = sliderRef.current;
    if (!slider) return;
    if (!highlightTarget) {
      slider.style.opacity = '0';
      slider.style.width = '0px';
      return;
    }
    const el = navRefs.current[highlightTarget];
    if (!el || !el.offsetWidth) return;
    const wrap = el.parentElement;
    const x = wrap ? wrap.offsetLeft + el.offsetLeft : el.offsetLeft;
    slider.style.opacity = '1';
    slider.style.width = `${el.offsetWidth}px`;
    slider.style.transform = `translateX(${x}px)`;
  }, [highlightTarget]);

  useLayoutEffect(() => {
    syncSlider();
  }, [syncSlider]);

  useEffect(() => {
    window.addEventListener('resize', syncSlider);
    return () => window.removeEventListener('resize', syncSlider);
  }, [syncSlider]);

  useEffect(() => {
    setOpenDropdown(null);
    setMobileOpen(false);
    setHoveredNav(null);
  }, [activeNav]);

  useEffect(() => {
    const onDocClick = (e) => {
      if (pillRef.current && !pillRef.current.contains(e.target)) {
        setOpenDropdown(null);
      }
    };
    const onKeyDown = (e) => {
      if (e.key === 'Escape') {
        setOpenDropdown(null);
        setHoveredNav(null);
      }
    };
    document.addEventListener('click', onDocClick);
    document.addEventListener('keydown', onKeyDown);
    return () => {
      document.removeEventListener('click', onDocClick);
      document.removeEventListener('keydown', onKeyDown);
    };
  }, []);

  const isPillActive = (key) => highlightTarget === key;

  return (
    <>
      <header className="nav-bar">
        <a className="brand" href="#/" aria-label="DocuEase AI Home">
          <div className="brand-mark">
            <svg width="22" height="22" viewBox="0 0 24 24" fill="none" aria-hidden="true">
              <path d="M6 3h8l4 4v14H6V3z" fill="#ffffff" />
              <path d="M14 3v4h4" fill="#cbd5e1" />
              <path d="M9 13.5l2 2 4-4" stroke="#eab308" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" />
            </svg>
          </div>
          <span className="brand-name">DocuEase AI</span>
        </a>

        <nav
          className="nav-pill"
          id="nav-pill"
          ref={pillRef}
          aria-label="Main navigation"
          onMouseLeave={() => setHoveredNav(null)}
        >
          <div className="nav-slider" id="nav-slider" ref={sliderRef} />

          <div className="nav-item-wrap">
            <a
              ref={(el) => { navRefs.current.home = el; }}
              className={`nav-link${isPillActive('home') ? ' is-active' : ''}`}
              data-nav="home"
              href="#/"
              onMouseEnter={() => setHoveredNav('home')}
            >
              Home
            </a>
          </div>

          <div className={`nav-item-wrap${openDropdown === 'categories' ? ' dropdown-open' : ''}`} data-has-dropdown>
            <button
              type="button"
              ref={(el) => { navRefs.current.categories = el; }}
              className={`nav-link${isPillActive('categories') ? ' is-active' : ''}`}
              data-nav="categories"
              aria-expanded={openDropdown === 'categories'}
              aria-haspopup="true"
              onMouseEnter={() => setHoveredNav('categories')}
              onClick={() => setOpenDropdown((cur) => (cur === 'categories' ? null : 'categories'))}
            >
              Categories
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                <polyline points="6 9 12 15 18 9" />
              </svg>
            </button>
            <div className="nav-dropdown" role="menu" aria-label="Service categories">
              <a className="nav-dropdown-link" href="#/category/janseva" onClick={() => setOpenDropdown(null)}><span>Jan Seva &amp; Certificates</span><span className="nav-dropdown-meta">5</span></a>
              <a className="nav-dropdown-link" href="#/category/identity" onClick={() => setOpenDropdown(null)}><span>Identity &amp; Personal Docs</span><span className="nav-dropdown-meta">4</span></a>
              <a className="nav-dropdown-link" href="#/category/banking" onClick={() => setOpenDropdown(null)}><span>Banking &amp; Finance</span><span className="nav-dropdown-meta">3</span></a>
              <a className="nav-dropdown-link" href="#/category/railway" onClick={() => setOpenDropdown(null)}><span>Railway Services</span><span className="nav-dropdown-meta">3</span></a>
              <a className="nav-dropdown-link" href="#/category/education" onClick={() => setOpenDropdown(null)}><span>Education &amp; Scholarships</span><span className="nav-dropdown-meta">3</span></a>
              <a className="nav-dropdown-link" href="#/category/health" onClick={() => setOpenDropdown(null)}><span>Health &amp; Medical</span><span className="nav-dropdown-meta">3</span></a>
              <div className="nav-dropdown-footer">
                <a className="nav-dropdown-link" href="#/categories" onClick={() => setOpenDropdown(null)} style={{ color: 'var(--accent-text)', fontWeight: 600 }}>
                  Browse All 8 Categories →
                </a>
              </div>
            </div>
          </div>

          <div className={`nav-item-wrap${openDropdown === 'services' ? ' dropdown-open' : ''}`} data-has-dropdown>
            <button
              type="button"
              ref={(el) => { navRefs.current.services = el; }}
              className={`nav-link${isPillActive('services') ? ' is-active' : ''}`}
              data-nav="services"
              aria-expanded={openDropdown === 'services'}
              aria-haspopup="true"
              onMouseEnter={() => setHoveredNav('services')}
              onClick={() => setOpenDropdown((cur) => (cur === 'services' ? null : 'services'))}
            >
              Services
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                <polyline points="6 9 12 15 18 9" />
              </svg>
            </button>
            <div className="nav-dropdown" role="menu" aria-label="Popular services">
              <a className="nav-dropdown-link" href="#/service/caste-certificate" onClick={() => setOpenDropdown(null)}><span>Caste Certificate</span><span className="nav-dropdown-meta">7–15 Days</span></a>
              <a className="nav-dropdown-link" href="#/service/income-certificate" onClick={() => setOpenDropdown(null)}><span>Income Certificate</span><span className="nav-dropdown-meta">7–15 Days</span></a>
              <a className="nav-dropdown-link" href="#/service/domicile-certificate" onClick={() => setOpenDropdown(null)}><span>Domicile Certificate</span><span className="nav-dropdown-meta">7–15 Days</span></a>
              <a className="nav-dropdown-link" href="#/service/pan-card" onClick={() => setOpenDropdown(null)}><span>PAN Card</span><span className="nav-dropdown-meta">7–15 Days</span></a>
              <a className="nav-dropdown-link" href="#/service/aadhaar-update" onClick={() => setOpenDropdown(null)}><span>Aadhaar Address Update</span><span className="nav-dropdown-meta">5–15 Days</span></a>
              <a className="nav-dropdown-link" href="#/service/ayushman-card" onClick={() => setOpenDropdown(null)}><span>Ayushman Bharat Card</span><span className="nav-dropdown-meta">1–5 Days</span></a>
            </div>
          </div>

          <div className="nav-item-wrap">
            <a
              ref={(el) => { navRefs.current.ai = el; }}
              className={`nav-link${isPillActive('ai') ? ' is-active' : ''}`}
              data-nav="ai"
              href="#/ai"
              onMouseEnter={() => setHoveredNav('ai')}
            >
              AI Assistant
            </a>
          </div>
        </nav>

        <div className="nav-right">
          <a className={`nav-text-link${activeNav === 'about' ? ' is-active' : ''}`} href="#/about">About Us</a>
          <a className={`btn-light-nav${activeNav === 'contact' ? ' is-active' : ''}`} href="#/contact">Contact</a>
          <div className="theme-control-group">
            <TransitionModeSwitch
              transitionMode={transitionMode}
              onChangeTransitionMode={onChangeTransitionMode}
            />
            <button
              type="button"
              className="theme-toggle-btn"
              id="theme-toggle-btn"
              aria-label={theme === 'dark' ? 'Switch to light mode' : 'Switch to dark mode'}
              title={theme === 'dark' ? 'Switch to light mode' : 'Switch to dark mode'}
              onClick={(e) => onToggleTheme?.(e.currentTarget)}
            >
              <ThemeIcon theme={theme} />
            </button>
          </div>
        </div>

        <div className="mobile-nav-actions">
          <button
            type="button"
            className="theme-toggle-btn"
            id="mobile-theme-toggle-btn"
            aria-label={theme === 'dark' ? 'Switch to light mode' : 'Switch to dark mode'}
            title={theme === 'dark' ? 'Switch to light mode' : 'Switch to dark mode'}
            onClick={(e) => onToggleTheme?.(e.currentTarget)}
          >
            <ThemeIcon theme={theme} />
          </button>
          <button
            type="button"
            className="mobile-menu-btn"
            id="mobile-menu-btn"
            aria-label="Toggle Menu"
            aria-expanded={mobileOpen}
            onClick={() => setMobileOpen((v) => !v)}
          >
            <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
              <line x1="3" y1="6" x2="21" y2="6" /><line x1="3" y1="12" x2="21" y2="12" /><line x1="3" y1="18" x2="21" y2="18" />
            </svg>
          </button>
        </div>
      </header>

      <div className={`mobile-drawer${mobileOpen ? ' open' : ''}`} id="mobile-drawer">
        <a href="#/" onClick={() => setMobileOpen(false)}>Home</a>
        <a href="#/categories" onClick={() => setMobileOpen(false)}>Categories</a>
        <a href="#/service/caste-certificate" onClick={() => setMobileOpen(false)}>Popular Services</a>
        <a href="#/ai" onClick={() => setMobileOpen(false)}>AI Assistant</a>
        <a href="#/about" onClick={() => setMobileOpen(false)}>About Us</a>
        <a href="#/contact" onClick={() => setMobileOpen(false)}>Contact &amp; Feedback</a>
        <div
          className="mobile-theme-row"
          style={{
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'space-between',
            paddingTop: 10,
            marginTop: 6,
            borderTop: '1px solid var(--border-input)'
          }}
        >
          <span style={{ fontSize: 13.5, fontWeight: 500, color: 'var(--muted)' }}>Theme Animation</span>
          <TransitionModeSwitch
            transitionMode={transitionMode}
            onChangeTransitionMode={onChangeTransitionMode}
          />
        </div>
      </div>
    </>
  );
}
