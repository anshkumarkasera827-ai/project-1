import { useState } from 'react';
import SpotlightCard from '../components/react-bits/SpotlightCard.jsx';
import StatusMark from '../components/react-bits/StatusMark.jsx';
import { CATEGORIES, DISTRICTS_BY_STATE, SERVICES } from '../data/services.js';
import { resolvePortalInfo } from '../utils/storage.js';

export function CategoriesPage({ theme = 'light' }) {
  const isDark = theme === 'dark';
  const [filterQuery, setFilterQuery] = useState('');
  const q = filterQuery.trim().toLowerCase();

  const keys = Object.keys(CATEGORIES).filter((key) => {
    const c = CATEGORIES[key];
    if (!q) return true;
    const matchCat = c.name.toLowerCase().includes(q) || c.desc.toLowerCase().includes(q);
    const matchSrv = c.services.some((sKey) => SERVICES[sKey]?.title.toLowerCase().includes(q));
    return matchCat || matchSrv;
  });

  return (
    <section id="view-categories" className="subpage-view active" aria-label="All Service Categories">
      <div className="container">
        <div className="breadcrumb-bar">
          <div className="breadcrumbs">
            <a href="#/">Home</a> / <span>Categories</span>
          </div>
          <a className="btn-back" href="#/">← Back to Home</a>
        </div>
        <div className="subpage-hero-card">
          <h1 className="section-title" style={{ textAlign: 'left' }}>All Service Categories</h1>
          <p className="section-sub" style={{ textAlign: 'left', maxWidth: 640 }}>
            Explore {Object.keys(CATEGORIES).length} organized public service categories with interactive document checklists and official portal guidance.
          </p>
        </div>
        <div className="filter-toolbar">
          <input
            type="search"
            id="categories-filter-input"
            value={filterQuery}
            onChange={(e) => setFilterQuery(e.target.value)}
            placeholder="Filter categories or services (e.g., Scholarship, Passport, Ayushman)..."
            aria-label="Filter categories or services"
          />
        </div>
        {keys.length > 0 ? (
          <div className="categories-grid" id="all-categories-grid">
            {keys.map((key) => {
              const c = CATEGORIES[key];
              return (
                <SpotlightCard
                  key={key}
                  theme={isDark ? 'dark' : 'light'}
                  spotlightColor="#eab308"
                  intensity={0.12}
                  borderGlow={0.75}
                  className="category-card spotlight-category-card"
                  style={{ background: 'var(--surface-card)', border: '1px solid var(--border-input)' }}
                >
                  <a href={`#/category/${key}`} className="category-card-inner">
                    <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', width: '100%' }}>
                      <span style={{ fontSize: 12.5, fontWeight: 600, color: 'var(--accent-text)', background: 'var(--ground-ice)', padding: '4px 10px', borderRadius: 999 }}>
                        {c.services.length} Services
                      </span>
                    </div>
                    <h2 className="category-card-title">{c.name}</h2>
                    <p className="category-card-desc">{c.desc}</p>
                    <span style={{ marginTop: 16, fontSize: 13.5, fontWeight: 600, color: 'var(--accent-text)' }}>Explore Services →</span>
                  </a>
                </SpotlightCard>
              );
            })}
          </div>
        ) : (
          <p id="categories-empty" style={{ marginTop: 24, color: 'var(--muted)', textAlign: 'center' }}>
            No matching categories or services found. Try a different keyword.
          </p>
        )}
      </div>
    </section>
  );
}

export function CategoryDetailPage({ categorySlug, selectedState, selectedDistrict, theme = 'light' }) {
  const isDark = theme === 'dark';
  const cat = CATEGORIES[categorySlug] || CATEGORIES.janseva;
  const locationLabel = !selectedState
    ? 'All India (No state selected)'
    : selectedDistrict
      ? `${selectedDistrict}, ${selectedState}`
      : selectedState;

  return (
    <section id="view-category-detail" className="subpage-view active" aria-label="Category Services">
      <div className="container">
        <div className="breadcrumb-bar">
          <div className="breadcrumbs">
            <a href="#/">Home</a> /{' '}
            <a href="#/categories">Categories</a> /{' '}
            <span id="cat-detail-crumb">{cat.name}</span>
          </div>
          <a className="btn-back" href="#/categories">← All Categories</a>
        </div>
        <div className="subpage-hero-card">
          <h1 className="section-title" id="cat-detail-title" style={{ textAlign: 'left' }}>{cat.name}</h1>
          <p className="section-sub" id="cat-detail-desc" style={{ textAlign: 'left', maxWidth: 640 }}>{cat.desc}</p>
          <div className="state-context-bar">
            <span>Active location context: <strong id="cat-location-label">{locationLabel}</strong></span>
          </div>
        </div>
        <div className="cat-services-grid" id="cat-detail-services">
          {cat.services.map((srvKey) => {
            const s = SERVICES[srvKey];
            if (!s) return null;
            return (
              <SpotlightCard
                key={srvKey}
                theme={isDark ? 'dark' : 'light'}
                spotlightColor="#eab308"
                intensity={0.13}
                borderGlow={0.75}
                className="service-card spotlight-service-card"
              >
                <a href={`#/service/${srvKey}`} className="service-card-inner">
                  <div className="service-card-title" style={{ marginTop: 0, fontSize: 16.5 }}>{s.title}</div>
                  <p className="service-card-desc">{s.subtitle}</p>
                  <div className="service-card-meta" style={{ justifyContent: 'space-between', width: '100%' }}>
                    <span>{s.timeline}</span>
                    <span style={{ color: 'var(--accent-text)', fontWeight: 600 }}>View Details →</span>
                  </div>
                </a>
              </SpotlightCard>
            );
          })}
        </div>
      </div>
    </section>
  );
}

export function ServiceDetailPage({
  serviceSlug,
  selectedState,
  selectedDistrict,
  checkedDocs,
  onLocationChange,
  onToggleDoc,
  onResetChecklist
}) {
  const safeKey = SERVICES[serviceSlug] ? serviceSlug : 'caste-certificate';
  const s = SERVICES[safeKey];
  const portal = resolvePortalInfo(s, selectedState, selectedDistrict);
  const serviceChecks = checkedDocs[safeKey] || {};
  const doneCount = s.docs.filter((_, i) => Boolean(serviceChecks[i])).length;
  const totalCount = s.docs.length;
  const progressRatio = totalCount > 0 ? doneCount / totalCount : 0;
  const checklistStatus = doneCount === 0 ? 'pending' : doneCount === totalCount ? 'done' : 'running';

  return (
    <section id="view-service-detail" className="subpage-view active" aria-label="Service Details">
      <div className="container">
        <div className="breadcrumb-bar">
          <div className="breadcrumbs">
            <a href="#/">Home</a> /{' '}
            <a href="#/categories">Categories</a> /{' '}
            <a id="srv-category-link" href={`#/category/${s.categoryKey}`}>{s.category}</a> /{' '}
            <span id="srv-detail-crumb">{s.title}</span>
          </div>
          <a className="btn-back" href="#/">← Back to Home</a>
        </div>

        <div className="subpage-hero-card">
          <span className="demo-badge">GUIDANCE OVERVIEW · ALWAYS VERIFY ON OFFICIAL PORTAL</span>
          <h1 className="section-title" id="srv-title" style={{ textAlign: 'left' }}>{s.title}</h1>
          <p className="section-sub" id="srv-subtitle" style={{ textAlign: 'left', maxWidth: 680 }}>{s.subtitle}</p>
          <div className="state-context-bar">
            <label htmlFor="srv-state-select" style={{ fontWeight: 600 }}>State Portal Context:</label>
            <select
              id="srv-state-select"
              aria-label="Select State for portal link"
              value={selectedState}
              onChange={(e) => onLocationChange(e.target.value, '')}
            >
              <option value="">Select State (All India)</option>
              {Object.keys(DISTRICTS_BY_STATE).map((st) => (
                <option key={st} value={st}>{st}</option>
              ))}
            </select>
          </div>
        </div>

        <div className="detail-grid">
          <div>
            <div className="detail-card">
              <h2>A. Service Overview</h2>
              <p id="srv-overview" style={{ color: 'var(--muted)', fontSize: 15, lineHeight: '24px' }}>{s.overview}</p>
              <p id="srv-eligibility" style={{ marginTop: 12, color: 'var(--text-primary)', fontSize: 14.5, lineHeight: '23px' }}>{s.eligibility}</p>
            </div>

            <div className="detail-card">
              <div className="checklist-header">
                <h2 style={{ marginBottom: 0 }}>B. Required Documents</h2>
                <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
                  <span className="checklist-progress" id="srv-checklist-progress" style={{ display: 'inline-flex', alignItems: 'center', gap: 8 }}>
                    <StatusMark
                      status={checklistStatus}
                      progress={checklistStatus === 'running' ? progressRatio : undefined}
                      size={16}
                      fontSize={13}
                      strike={false}
                      label={`${doneCount} of ${totalCount} ready`}
                      doneColor="#16a34a"
                    />
                  </span>
                  <button
                    type="button"
                    id="srv-checklist-reset"
                    className="lang-chip"
                    onClick={() => onResetChecklist(safeKey)}
                  >
                    Reset
                  </button>
                </div>
              </div>
              <p style={{ fontSize: 13.5, color: 'var(--muted-light)', marginBottom: 14 }}>
                Tick off documents you have ready (saved automatically in this browser):
              </p>
              <ul className="checklist" id="srv-checklist">
                {s.docs.map((doc, idx) => {
                  const checked = Boolean(serviceChecks[idx]);
                  return (
                    <li key={doc} className={checked ? 'checked' : ''}>
                      <label>
                        <input
                          type="checkbox"
                          checked={checked}
                          onChange={(e) => onToggleDoc(safeKey, idx, e.target.checked)}
                        />
                        <span>{doc}</span>
                      </label>
                    </li>
                  );
                })}
              </ul>
            </div>

            <div className="detail-card">
              <h2>E. Application Process</h2>
              <ol className="steps-list" id="srv-steps">
                {s.steps.map((st) => (
                  <li key={st}><span>{st}</span></li>
                ))}
              </ol>
            </div>
          </div>

          <div>
            <div className="detail-card">
              <h2>C. Fees &amp; Charges</h2>
              <table className="fee-table" id="srv-fees">
                <tbody>
                  {s.fees.map((row) => (
                    <tr key={row[0]}>
                      <td>{row[0]}</td>
                      <td>{row[1]}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
              <p style={{ marginTop: 12, fontSize: 13, color: 'var(--muted-light)' }}>
                Government fees are separate from CSC / Jan Seva Kendra charges. Always verify exact fees on the official portal.
              </p>
            </div>

            <div className="detail-card">
              <h2>D. Estimated Processing Time</h2>
              <p id="srv-time" style={{ fontSize: 15.5, fontWeight: 600, color: 'var(--text-primary)' }}>{s.time}</p>
              <p style={{ marginTop: 8, fontSize: 14, color: 'var(--muted)' }}>
                Estimate only. Actual timelines depend on official verification and document clarity.
              </p>
            </div>

            <div className="detail-card" style={{ background: 'var(--surface-navy)', color: '#ffffff' }}>
              <h2 style={{ color: '#ffffff' }}>F. Official Application Portal</h2>
              <p id="srv-portal-note" style={{ fontSize: 14, color: 'var(--muted-on-dark)', marginBottom: 18, lineHeight: '22px' }}>
                {portal.note}
              </p>
              <a
                id="srv-portal-link"
                href={portal.url}
                target="_blank"
                rel="noopener noreferrer"
                className="btn-primary"
                style={{ width: '100%', height: 48 }}
              >
                Visit {portal.name} →
              </a>
            </div>

            <div className="detail-card">
              <h2>G. Important Information</h2>
              <p id="srv-notes" style={{ fontSize: 14, lineHeight: '22px', color: 'var(--muted)' }}>{s.notes}</p>
              <p style={{ marginTop: 12, fontSize: 12.5, fontWeight: 600, color: 'var(--text-primary)' }}>
                Independent guidance · Verify on official .gov.in portal
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
