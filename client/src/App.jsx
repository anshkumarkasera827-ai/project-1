import { useEffect, useState } from 'react';
import IntroAnimation from './components/IntroAnimation.jsx';
import Navbar from './components/Navbar.jsx';
import Footer from './components/Footer.jsx';
import HomePage, { HeroSection } from './pages/HomePage.jsx';
import { CategoriesPage, CategoryDetailPage, ServiceDetailPage } from './pages/CatalogPages.jsx';
import { AboutPage, AiAssistantPage, ContactPage, LegalPage } from './pages/SecondaryPages.jsx';
import { CATEGORIES, SERVICES } from './data/services.js';
import { loadAppState, normalizeLocation, saveAppState } from './utils/storage.js';
import {
  applyThemeAttribute,
  loadTheme,
  loadTransitionMode,
  saveTransitionMode,
  toggleThemeWithTransition
} from './utils/theme.js';

function parseRoute() {
  const rawHash = window.location.hash || '#/';
  const path = rawHash.replace(/^#\/?/, '').trim();
  if (!path) return { view: 'home' };

  const parts = path.split('/').filter(Boolean);
  if (parts[0] === 'categories') return { view: 'categories' };
  if (parts[0] === 'category') return { view: 'category-detail', param: parts[1] || 'janseva' };
  if (parts[0] === 'service') return { view: 'service-detail', param: parts[1] || 'caste-certificate' };
  if (parts[0] === 'ai') return { view: 'ai' };
  if (parts[0] === 'about') return { view: 'about' };
  if (parts[0] === 'contact') return { view: 'contact' };
  if (parts[0] === 'legal') return { view: 'legal', param: parts[1] || 'disclaimer' };
  return { view: 'home' };
}

function getTitleForRoute(route) {
  if (route.view === 'categories') return 'All Service Categories — DocuEase AI';
  if (route.view === 'category-detail') return `${(CATEGORIES[route.param] || CATEGORIES.janseva).name} — DocuEase AI`;
  if (route.view === 'service-detail') return `${(SERVICES[route.param] || SERVICES['caste-certificate']).title} — DocuEase AI`;
  if (route.view === 'ai') return 'AI Assistant — DocuEase AI';
  if (route.view === 'about') return 'About Us — DocuEase AI';
  if (route.view === 'contact') return 'Contact & Feedback — DocuEase AI';
  if (route.view === 'legal') return 'Legal & Official Disclaimer — DocuEase AI';
  return 'DocuEase AI — Every Government Form, All in One Place';
}

export default function App() {
  const [route, setRoute] = useState(parseRoute);
  const [appState, setAppState] = useState(loadAppState);
  const [theme, setTheme] = useState(loadTheme);
  const [transitionMode, setTransitionMode] = useState(loadTransitionMode);
  const [introActive, setIntroActive] = useState(() => document.documentElement.classList.contains('intro-active'));
  const [heroReady, setHeroReady] = useState(() => !document.documentElement.classList.contains('intro-active'));
  const [heroRevealKey, setHeroRevealKey] = useState(0);

  useEffect(() => {
    applyThemeAttribute(theme);
  }, [theme]);

  function handleToggleTheme(triggerEl) {
    toggleThemeWithTransition({
      currentTheme: theme,
      transitionMode,
      triggerEl,
      applyReactTheme: setTheme
    });
  }

  function handleChangeTransitionMode(mode) {
    const safeMode = mode === 'circle' ? 'circle' : 'fade';
    saveTransitionMode(safeMode);
    setTransitionMode(safeMode);
  }

  useEffect(() => {
    const reduced = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (!reduced) {
      document.documentElement.classList.add('anim-ready');
    }
    const onHashChange = () => {
      const next = parseRoute();
      setRoute(next);
      window.scrollTo({ top: 0, behavior: 'auto' });
    };
    window.addEventListener('hashchange', onHashChange);
    return () => window.removeEventListener('hashchange', onHashChange);
  }, []);

  useEffect(() => {
    document.title = getTitleForRoute(route);
  }, [route]);

  function handleLocationChange(stateName, districtName = '') {
    const loc = normalizeLocation(stateName, districtName);
    setAppState((prev) => {
      const next = { ...prev, ...loc };
      saveAppState(next);
      return next;
    });
  }

  function handleToggleDoc(serviceSlug, docIndex, checked) {
    setAppState((prev) => {
      const next = {
        ...prev,
        checkedDocs: {
          ...prev.checkedDocs,
          [serviceSlug]: {
            ...(prev.checkedDocs[serviceSlug] || {}),
            [docIndex]: Boolean(checked)
          }
        }
      };
      saveAppState(next);
      return next;
    });
  }

  function handleResetChecklist(serviceSlug) {
    setAppState((prev) => {
      const nextDocs = { ...prev.checkedDocs };
      delete nextDocs[serviceSlug];
      const next = { ...prev, checkedDocs: nextDocs };
      saveAppState(next);
      return next;
    });
  }

  const activeNav =
    route.view === 'category-detail'
      ? 'categories'
      : route.view === 'service-detail'
        ? 'services'
        : route.view;

  return (
    <>
      <IntroAnimation
        active={introActive}
        onExitStart={() => {
          setHeroReady(true);
          setHeroRevealKey((k) => k + 1);
        }}
        onComplete={() => {
          setIntroActive(false);
          setHeroReady(true);
        }}
      />

      <div className="hero-wrapper">
        <Navbar
          activeNav={activeNav}
          theme={theme}
          transitionMode={transitionMode}
          onToggleTheme={handleToggleTheme}
          onChangeTransitionMode={handleChangeTransitionMode}
        />
        {route.view === 'home' && (
          <HeroSection
            heroReady={heroReady}
            heroRevealKey={heroRevealKey}
            selectedState={appState.selectedState}
            selectedDistrict={appState.selectedDistrict}
            onLocationChange={handleLocationChange}
            theme={theme}
          />
        )}
      </div>

      {route.view === 'home' && (
        <HomePage
          selectedState={appState.selectedState}
          selectedDistrict={appState.selectedDistrict}
          theme={theme}
        />
      )}

      {route.view === 'categories' && <CategoriesPage theme={theme} />}

      {route.view === 'category-detail' && (
        <CategoryDetailPage
          categorySlug={route.param}
          selectedState={appState.selectedState}
          selectedDistrict={appState.selectedDistrict}
          theme={theme}
        />
      )}

      {route.view === 'service-detail' && (
        <ServiceDetailPage
          serviceSlug={route.param}
          selectedState={appState.selectedState}
          selectedDistrict={appState.selectedDistrict}
          checkedDocs={appState.checkedDocs}
          onLocationChange={handleLocationChange}
          onToggleDoc={handleToggleDoc}
          onResetChecklist={handleResetChecklist}
        />
      )}

      {route.view === 'ai' && (
        <AiAssistantPage
          selectedState={appState.selectedState}
          selectedDistrict={appState.selectedDistrict}
        />
      )}

      {route.view === 'about' && <AboutPage />}
      {route.view === 'contact' && <ContactPage />}
      {route.view === 'legal' && <LegalPage tabSlug={route.param} />}

      <Footer />
    </>
  );
}
