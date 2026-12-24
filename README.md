# DocuEase AI — Every Government Form, All in One Place

DocuEase AI is an independent citizen-guidance web application built with **React + Vite**, **React Bits (`@react-bits`)**, and a zero-dependency **Node.js** API server (`server.js`). It helps citizens discover Indian central and state government services, review interactive document checklists, compare indicative fees, and navigate directly to official `.gov.in` / `.nic.in` portals.

## Features Implemented

- **5.6s Solid-Color Opening Intro (`OpeningIntro`):** Portal Orbit canvas animation connecting 6 service nodes into the central DocuEase hub, dual solid curtain wipe into the homepage, `Skip Intro →` / `Escape` support, deep-link bypass, and `prefers-reduced-motion` support.
- **React Bits Visual & Interaction Upgrade (`@react-bits` `-JS-CSS`):**
  - `DotGrid`: Interactive precision civic dot field behind the hero section.
  - `SplitText`: Word-level masked hero headline reveal (`Every Government Form, All in One Place.`).
  - `SpotlightCard`: Interactive pointer spotlight & border response on service and category cards.
  - `FadeContent`: GSAP ScrollTrigger section and card reveals.
  - `CountUp`: Animated catalog counters (`8` categories, `24+` service guides, `10` state portals).
  - `SignalOrb`: Live WebGL assistant orb in the AI widget responding to `idle` / `thinking` / `speaking` states.
  - `StatusMark`: Determinate checklist readiness indicator (`X of Y ready`) and form/chat request status indicator.
- **State & District Portal Context:** Persisted in `localStorage`, dynamically routing state-level services (Caste, Income, Domicile, EWS, Ration Card, Electricity) to official state e-District / ServicePlus portals.
- **Bilingual AI Assistant (English & Hindi):** Connected to `POST /api/ai-chat` (Gemini API server-side via `.env`, with built-in demo fallback when unconfigured) and clickable checklist links.
- **Validated Contact & Feedback Forms:** Client-side and server-side validation via `POST /api/contact`, storing submissions in `data/feedback.json`.

## Tech Stack

- **Frontend:** React 19, Vite, GSAP (`gsap`, `@gsap/react`), Motion (`motion`), React Bits (`-JS-CSS`), custom CSS tokens.
- **Backend & Hosting:** Zero-dependency Node.js HTTP server (`server.js`), Firebase Hosting (`firebase.json` pointing to `public/`), and Cloud Run container (`Dockerfile`).

## Project Structure

```text
├── client/
│   ├── public/                  # Static images, favicon, robots.txt, sitemap.xml
│   ├── src/
│   │   ├── components/
│   │   │   ├── react-bits/      # Official React Bits -JS-CSS components + LICENSE.md
│   │   │   ├── ChatWidget.jsx
│   │   │   ├── ContactForm.jsx
│   │   │   ├── Footer.jsx
│   │   │   ├── Navbar.jsx
│   │   │   └── OpeningIntro.jsx
│   │   ├── data/services.js     # 8 categories, 10 state portals, 24 services
│   │   ├── pages/
│   │   │   ├── HomePage.jsx
│   │   │   ├── CatalogPages.jsx
│   │   │   └── SecondaryPages.jsx
│   │   ├── styles/              # tokens.css & main.css
│   │   ├── utils/               # storage.js & ai.js
│   │   ├── App.jsx
│   │   └── main.jsx
│   └── index.html
├── public/                      # Vite production build output (served by server.js & Firebase)
├── server.js                    # Static server + /api/ai-chat + /api/contact + /api/health
├── vite.config.js               # Vite config building to public/ with /api proxy
├── package.json
├── .env.example
└── README.md
```

## Setup & Running Locally

1. Install dependencies:
   ```bash
   npm install
   ```
2. Optional: copy `.env.example` to `.env` and set `GEMINI_API_KEY` (and `GEMINI_MODEL`) for live Gemini responses on `/api/ai-chat`.
3. Build the React frontend into `public/` and run the production server:
   ```bash
   npm run build
   npm start
   ```
   Open `http://localhost:3000`.
4. For hot-reloading frontend development alongside the API server:
   - Terminal 1: `npm run server`
   - Terminal 2: `npm run dev` (proxies `/api` to `http://localhost:3000`)
