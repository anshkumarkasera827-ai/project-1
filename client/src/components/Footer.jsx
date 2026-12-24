export default function Footer() {
  return (
    <footer className="site-footer">
      <div className="container">
        <div className="footer-grid">
          <div className="footer-brand-col">
            <a className="brand" href="#/" aria-label="DocuEase AI Home">
              <div className="brand-mark" style={{ background: '#14213D' }}>
                <svg width="22" height="22" viewBox="0 0 24 24" fill="none" aria-hidden="true">
                  <path d="M6 3h8l4 4v14H6V3z" fill="#ffffff" />
                  <path d="M14 3v4h4" fill="#cbd5e1" />
                  <path d="M9 13.5l2 2 4-4" stroke="#2563eb" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" />
                </svg>
              </div>
              <span className="brand-name" style={{ color: '#ffffff' }}>DocuEase AI</span>
            </a>
            <p className="footer-brand-desc">
              Every government form, all in one place. Find, understand, and reach official public service portals with ease.
            </p>
            <div className="social-row">
              <a className="social-btn" href="https://services.india.gov.in/" target="_blank" rel="noopener noreferrer" aria-label="India.gov.in National Portal">
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                  <circle cx="12" cy="12" r="10" /><line x1="2" y1="12" x2="22" y2="12" /><path d="M12 2a15.3 15.3 0 0 1 4 10 15.3 15.3 0 0 1-4 10 15.3 15.3 0 0 1-4-10 15.3 15.3 0 0 1 4-10z" />
                </svg>
              </a>
              <a className="social-btn" href="#/ai" aria-label="Open AI Assistant">
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                  <path d="M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z" />
                </svg>
              </a>
              <a className="social-btn" href="#/contact" aria-label="Contact DocuEase AI">
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                  <path d="M4 4h16c1.1 0 2 .9 2 2v12c0 1.1-.9 2-2 2H4c-1.1 0-2-.9-2-2V6c0-1.1.9-2 2-2z" /><polyline points="22,6 12,13 2,6" />
                </svg>
              </a>
            </div>
          </div>

          <div>
            <div className="footer-col-title">Services</div>
            <ul className="footer-links">
              <li><a href="#/categories">Categories</a></li>
              <li><a href="#/service/caste-certificate">Popular Services</a></li>
              <li><a href="#/ai">AI Assistant</a></li>
            </ul>
          </div>

          <div>
            <div className="footer-col-title">Company</div>
            <ul className="footer-links">
              <li><a href="#/about">About Us</a></li>
              <li><a href="#/contact">Contact &amp; Feedback</a></li>
            </ul>
          </div>

          <div>
            <div className="footer-col-title">Legal</div>
            <ul className="footer-links">
              <li><a href="#/legal/privacy">Privacy Policy</a></li>
              <li><a href="#/legal/terms">Terms &amp; Conditions</a></li>
              <li><a href="#/legal/disclaimer">Official Disclaimer</a></li>
            </ul>
          </div>
        </div>

        <hr className="footer-rule" />
        <p className="footer-footnote">
          All service information is for guidance only. Always verify details, fees, and eligibility on the official government portal before applying.
        </p>
        <p className="footer-legal">© 2026 DocuEase AI. Independent Citizen Guidance Platform.</p>
      </div>
    </footer>
  );
}
