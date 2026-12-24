import { useEffect, useRef, useState } from 'react';

const NODE_COORDS = [
  { id: 'intro-sat-0', x: 23, y: 24, label: 'Certificates', bg: '#f97316', stroke: '#082747', packet: '#f97316',
    svg: (<><path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z"/><polyline points="14 2 14 8 20 8"/></>) },
  { id: 'intro-sat-1', x: 77, y: 24, label: 'Railway', bg: '#facc15', stroke: '#082747', packet: '#facc15',
    svg: (<><rect x="4" y="3" width="16" height="16" rx="2"/><path d="M4 11h16M12 3v8"/></>) },
  { id: 'intro-sat-2', x: 16, y: 45, label: 'Banking', bg: '#2563eb', stroke: '#ffffff', packet: '#60a5fa',
    svg: (<><path d="M3 21h18M3 10h18M5 6l7-3 7 3"/></>) },
  { id: 'intro-sat-3', x: 84, y: 45, label: 'Scholarships', bg: '#ffffff', stroke: '#082747', packet: '#ffffff',
    svg: (<><path d="M22 10v6M2 10l10-5 10 5-10 5z"/></>) },
  { id: 'intro-sat-4', x: 23, y: 66, label: 'Ayushman', bg: '#16a34a', stroke: '#ffffff', packet: '#4ade80',
    svg: (<><path d="M12 6v12M6 12h12"/><rect x="3" y="3" width="18" height="18" rx="3"/></>) },
  { id: 'intro-sat-5', x: 77, y: 66, label: 'PAN & ID', bg: '#38bdf8', stroke: '#082747', packet: '#38bdf8',
    svg: (<><rect x="3" y="4" width="18" height="16" rx="2"/><circle cx="9" cy="10" r="2"/></>) }
];

const EXIT_AT_MS = 4700;
const CLEANUP_AT_MS = 5650;

export default function OpeningIntro({ active, onExitStart, onComplete }) {
  const layerRef = useRef(null);
  const canvasRef = useRef(null);
  const progressRef = useRef(null);
  const [step, setStep] = useState(0);
  const [visibleNodes, setVisibleNodes] = useState(() => new Set());
  const [lockedNodes, setLockedNodes] = useState(() => new Set());
  const [exiting, setExiting] = useState(false);
  const finishedRef = useRef(false);
  const onExitStartRef = useRef(onExitStart);
  const onCompleteRef = useRef(onComplete);
  onExitStartRef.current = onExitStart;
  onCompleteRef.current = onComplete;

  useEffect(() => {
    if (!active) {
      document.documentElement.classList.remove('intro-active');
      return undefined;
    }

    const layer = layerRef.current;
    const canvas = canvasRef.current;
    if (!layer || !canvas) return undefined;

    let running = true;
    let rafId = null;
    const timers = [];
    const ctx = canvas.getContext('2d');
    let W = window.innerWidth || 1280;
    let H = window.innerHeight || 720;

    function sizeCanvas() {
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      W = layer.clientWidth || window.innerWidth || 1280;
      H = layer.clientHeight || window.innerHeight || 720;
      canvas.width = W * dpr;
      canvas.height = H * dpr;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    }

    sizeCanvas();
    window.addEventListener('resize', sizeCanvas);

    const bgStars = Array.from({ length: 44 }, (_, idx) => ({
      rx: Math.random(),
      ry: Math.random(),
      size: idx % 3 === 0 ? 2.5 : 1.5,
      phase: Math.random() * Math.PI * 2,
      speed: 0.002 + Math.random() * 0.003
    }));

    function finishAll() {
      running = false;
      timers.forEach((id) => clearTimeout(id));
      timers.length = 0;
      if (rafId) cancelAnimationFrame(rafId);
      window.removeEventListener('resize', sizeCanvas);
      document.documentElement.classList.remove('intro-active');
      onCompleteRef.current?.();
    }

    function triggerExit(immediate) {
      if (finishedRef.current) return;
      finishedRef.current = true;
      setExiting(true);
      onExitStartRef.current?.();
      timers.push(setTimeout(finishAll, immediate ? 880 : CLEANUP_AT_MS - EXIT_AT_MS));
    }

    const onKeyDown = (e) => {
      if (e.key === 'Escape') {
        triggerExit(true);
      }
    };
    document.addEventListener('keydown', onKeyDown);

    const startTime = performance.now();

    function renderFrame(now) {
      if (!running) return;
      const elapsed = now - startTime;

      if (progressRef.current) {
        progressRef.current.style.width = `${Math.min(100, (elapsed / EXIT_AT_MS) * 100)}%`;
      }

      const cx = W * 0.5;
      const cy = H * 0.45;
      const ringRadius = Math.min(W, H) < 560 ? 44 : 54;

      ctx.clearRect(0, 0, W, H);

      bgStars.forEach((s, idx) => {
        const sx = s.rx * W;
        const sy = s.ry * H;
        const alpha = 0.18 + 0.34 * (0.5 + 0.5 * Math.sin(elapsed * s.speed + s.phase));
        ctx.fillStyle = `rgba(147, 197, 253, ${alpha.toFixed(2)})`;
        if (idx % 5 === 0) {
          ctx.fillRect(sx - 3, sy - 0.5, 6, 1);
          ctx.fillRect(sx - 0.5, sy - 3, 1, 6);
        } else {
          ctx.beginPath();
          ctx.arc(sx, sy, s.size, 0, Math.PI * 2);
          ctx.fill();
        }
      });

      NODE_COORDS.forEach((n, i) => {
        const beamStart = 1350 + i * 160;
        if (elapsed < beamStart) return;

        const nx = (n.x / 100) * W;
        const ny = (n.y / 100) * H;
        const beamProgress = Math.min(1, (elapsed - beamStart) / 650);
        const curX = nx + (cx - nx) * beamProgress;
        const curY = ny + (cy - ny) * beamProgress;

        ctx.strokeStyle = 'rgba(59, 130, 246, 0.42)';
        ctx.lineWidth = 1.8;
        ctx.beginPath();
        ctx.moveTo(nx, ny);
        ctx.lineTo(curX, curY);
        ctx.stroke();

        if (beamProgress >= 1 && elapsed < EXIT_AT_MS) {
          const loopT = ((elapsed - (beamStart + 650)) % 1200) / 1200;
          const px = nx + (cx - nx) * loopT;
          const py = ny + (cy - ny) * loopT;

          ctx.fillStyle = n.packet;
          ctx.beginPath();
          ctx.arc(px, py, 4, 0, Math.PI * 2);
          ctx.fill();

          ctx.strokeStyle = '#ffffff';
          ctx.lineWidth = 1.2;
          ctx.stroke();
        }
      });

      if (elapsed >= 2350) {
        const arcSweep = Math.min(1, (elapsed - 2350) / 900);
        ctx.strokeStyle = elapsed >= 3100 ? '#16a34a' : '#2563eb';
        ctx.lineWidth = 3.2;
        ctx.lineCap = 'round';
        ctx.beginPath();
        ctx.arc(cx, cy, ringRadius, -Math.PI / 2, -Math.PI / 2 + Math.PI * 2 * arcSweep);
        ctx.stroke();
      }

      if (elapsed >= 3100 && elapsed <= 4350) {
        const t = (elapsed - 3100) / 1250;
        const shockRadius = ringRadius + t * Math.min(W, H) * 0.36;
        const shockAlpha = Math.max(0, 0.85 * (1 - t));
        ctx.strokeStyle = `rgba(96, 165, 250, ${shockAlpha.toFixed(2)})`;
        ctx.lineWidth = 2;
        ctx.beginPath();
        ctx.arc(cx, cy, shockRadius, 0, Math.PI * 2);
        ctx.stroke();
      }

      if (elapsed < CLEANUP_AT_MS) {
        rafId = requestAnimationFrame(renderFrame);
      }
    }

    rafId = requestAnimationFrame(renderFrame);

    timers.push(setTimeout(() => setStep(1), 120));

    NODE_COORDS.forEach((n, idx) => {
      timers.push(
        setTimeout(() => {
          setVisibleNodes((prev) => new Set(prev).add(n.id));
        }, 850 + idx * 120)
      );
      timers.push(
        setTimeout(() => {
          setLockedNodes((prev) => new Set(prev).add(n.id));
        }, 2000 + idx * 130)
      );
    });

    timers.push(setTimeout(() => setStep(3), 3100));
    timers.push(setTimeout(() => setStep(4), 3650));
    timers.push(setTimeout(() => triggerExit(false), EXIT_AT_MS));

    layer.dataset.triggerExit = 'ready';
    layer._skipIntro = () => triggerExit(true);

    return () => {
      running = false;
      timers.forEach((id) => clearTimeout(id));
      if (rafId) cancelAnimationFrame(rafId);
      document.removeEventListener('keydown', onKeyDown);
      window.removeEventListener('resize', sizeCanvas);
    };
  }, [active]);

  if (!active) return null;

  const layerClasses = [
    'intro-layer',
    step >= 1 ? 'step-1' : '',
    step >= 3 ? 'step-3' : '',
    step >= 4 ? 'step-4' : ''
  ]
    .filter(Boolean)
    .join(' ');

  return (
    <div
      id="site-intro"
      className={`site-intro${exiting ? ' exit-active' : ''}`}
      role="dialog"
      aria-modal="true"
      aria-label="DocuEase AI opening animation"
    >
      <div className="intro-curtain-accent" aria-hidden="true" />
      <div className={layerClasses} id="intro-layer" ref={layerRef}>
        <canvas ref={canvasRef} id="intro-orbit-canvas" className="intro-orbit-canvas" aria-hidden="true" />

        <button
          type="button"
          id="intro-skip-btn"
          className="intro-skip-btn"
          onClick={() => layerRef.current?._skipIntro?.()}
        >
          Skip Intro →
        </button>

        <div className="intro-ring intro-ring-outer" aria-hidden="true" />
        <div className="intro-ring intro-ring-mid" aria-hidden="true" />
        <div className="intro-ring intro-ring-inner" aria-hidden="true" />

        {NODE_COORDS.map((n) => (
          <div
            key={n.id}
            id={n.id}
            className={`intro-sat-node${visibleNodes.has(n.id) ? ' show' : ''}${lockedNodes.has(n.id) ? ' locked' : ''}`}
            style={{ left: `${n.x}%`, top: `${n.y}%` }}
          >
            <span className="intro-sat-icon" style={{ background: n.bg, color: n.stroke }}>
              <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                {n.svg}
              </svg>
            </span>
            <span className="intro-sat-label">{n.label}</span>
          </div>
        ))}

        <div className="intro-center-hub">
          <div className="intro-verified-pill">✓ VERIFIED HUB</div>
          <div className="intro-hub-box">
            <svg width="42" height="42" viewBox="0 0 24 24" fill="none" aria-hidden="true">
              <path d="M6 3h8l4 4v14H6V3z" fill="#082747" />
              <path d="M14 3v4h4" fill="#cbd5e1" />
              <path className="intro-check-stroke" d="M9 13.5l2 2 4-4" stroke="#2563eb" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" />
            </svg>
          </div>
        </div>

        <div className="intro-brand-lockup">
          <div className="intro-brand-title">DocuEase AI</div>
          <div className="intro-brand-tagline">Every Government Form, All in One Place.</div>
        </div>

        <div className="intro-progress-wrap" aria-hidden="true">
          <div className="intro-progress-solid" ref={progressRef} />
        </div>
      </div>
    </div>
  );
}
