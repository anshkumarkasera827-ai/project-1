import { useRef, useState } from 'react';
import gsap from 'gsap';
import { useGSAP } from '@gsap/react';

gsap.registerPlugin(useGSAP);

// Edit this constant to update the animated wordmark text (keep the wordmark accessible).
export const WORDMARK_TEXT = 'DocuEase AI';
const INTRO_STORAGE_KEY = 'docuease_intro_played_v1';

function readPlayedFlag() {
  try {
    return sessionStorage.getItem(INTRO_STORAGE_KEY) === 'played';
  } catch {
    return false;
  }
}

function writePlayedFlag() {
  try {
    sessionStorage.setItem(INTRO_STORAGE_KEY, 'played');
  } catch {
    // Ignore storage quota or private browsing errors
  }
}

function Cube3D({ id, variant, sizeExpr }) {
  return (
    <div id={id} className={`intro3d-cube-wrap intro3d-cube-${variant}`} style={{ '--s': sizeExpr }}>
      <div className="intro3d-cube-face f-front" />
      <div className="intro3d-cube-face f-back" />
      <div className="intro3d-cube-face f-right" />
      <div className="intro3d-cube-face f-left" />
      <div className="intro3d-cube-face f-top" />
      <div className="intro3d-cube-face f-bottom" />
    </div>
  );
}

const DUST_SPECKS = Array.from({ length: 18 }, (_, i) => ({
  id: i,
  size: 2 + (i % 3),
  left: `${((i * 53 + 17) % 92) + 4}%`,
  top: `${((i * 37 + 11) % 88) + 6}%`
}));

export default function IntroAnimation({ active = true, onExitStart, onComplete }) {
  const [visible, setVisible] = useState(() => Boolean(active) && !readPlayedFlag());
  const overlayRef = useRef(null);
  const tlRef = useRef(null);
  const exitingRef = useRef(false);
  const onExitStartRef = useRef(onExitStart);
  const onCompleteRef = useRef(onComplete);
  onExitStartRef.current = onExitStart;
  onCompleteRef.current = onComplete;

  function triggerFadeOut(fast = false) {
    if (exitingRef.current) return;
    exitingRef.current = true;
    writePlayedFlag();
    onExitStartRef.current?.();

    const el = overlayRef.current;
    if (!el) {
      document.documentElement.classList.remove('intro-active');
      setVisible(false);
      onCompleteRef.current?.();
      return;
    }

    tlRef.current?.pause();
    gsap.to(el, {
      autoAlpha: 0,
      duration: fast ? 0.28 : 0.45,
      ease: 'power2.inOut',
      onComplete: () => {
        document.documentElement.classList.remove('intro-active');
        setVisible(false);
        onCompleteRef.current?.();
      }
    });
  }

  useGSAP(
    () => {
      if (!visible) {
        document.documentElement.classList.remove('intro-active');
        onCompleteRef.current?.();
        return undefined;
      }

      const root = overlayRef.current;
      if (!root) return undefined;

      const bgEl = root.querySelector('.intro3d-bg');
      const whiteCubeScene = root.querySelector('#intro3d-scene-white-cube');
      const whiteCube = root.querySelector('#intro3d-white-cube');
      const pillarScene = root.querySelector('#intro3d-scene-pillar');
      const pillarBody = root.querySelector('#intro3d-pillar-body');
      const armLeft = root.querySelector('#intro3d-arm-left');
      const armRight = root.querySelector('#intro3d-arm-right');
      const navyCubesScene = root.querySelector('#intro3d-scene-navy-cubes');
      const nc0 = root.querySelector('#intro3d-nc-0');
      const nc1 = root.querySelector('#intro3d-nc-1');
      const nc2 = root.querySelector('#intro3d-nc-2');
      const gridLayer = root.querySelector('#intro3d-grid-layer');
      const gridTile = root.querySelector('#intro3d-grid-tile');
      const yellowDot = root.querySelector('#intro3d-yellow-dot');
      const wipeOffwhite = root.querySelector('#intro3d-wipe-offwhite');
      const swingWhite = [
        root.querySelector('#intro3d-sw-0'),
        root.querySelector('#intro3d-sw-1'),
        root.querySelector('#intro3d-sw-2')
      ];
      const swingNavy = [
        root.querySelector('#intro3d-sn-0'),
        root.querySelector('#intro3d-sn-1'),
        root.querySelector('#intro3d-sn-2')
      ];
      const sparkles = [
        root.querySelector('#intro3d-sp-0'),
        root.querySelector('#intro3d-sp-1'),
        root.querySelector('#intro3d-sp-2'),
        root.querySelector('#intro3d-sp-3')
      ];
      const dustNodes = Array.from(root.querySelectorAll('.intro3d-dust-speck'));
      const wordmarkEl = root.querySelector('#intro3d-wordmark');
      const charSpans = Array.from(root.querySelectorAll('.intro3d-wm-char'));
      const aSlashEl = root.querySelector('#intro3d-a-slash');
      const slashLen = aSlashEl ? aSlashEl.getTotalLength() : 60;

      if (aSlashEl) {
        gsap.set(aSlashEl, { strokeDasharray: slashLen, strokeDashoffset: slashLen, autoAlpha: 0 });
      }

      const tl = gsap.timeline({
        paused: true,
        onComplete: () => triggerFadeOut(false)
      });
      tlRef.current = tl;

      // Initial states (t = 0)
      tl.set(bgEl, { backgroundColor: '#FACC15' }, 0);
      tl.set(whiteCubeScene, { autoAlpha: 1 }, 0);
      tl.set(
        whiteCube,
        { x: '-44cqw', y: '-12cqw', rotationX: -125, rotationY: 165, rotationZ: -38, scale: 0.9, autoAlpha: 1 },
        0
      );
      tl.set(pillarScene, { autoAlpha: 0 }, 0);
      tl.set(pillarBody, { scaleY: 0.28, scaleX: 1.15 }, 0);
      tl.set(armLeft, { rotation: -56, scaleX: 0.01 }, 0);
      tl.set(armRight, { rotation: 56, scaleX: 0.01 }, 0);
      tl.set(navyCubesScene, { autoAlpha: 0 }, 0);
      tl.set([nc0, nc1, nc2], { scale: 0.35, autoAlpha: 0 }, 0);
      tl.set(gridLayer, { autoAlpha: 0 }, 0);
      tl.set(gridTile, { scale: 0.05, borderRadius: '50%', backgroundColor: '#CA8A04' }, 0);
      tl.set(yellowDot, { scale: 0, autoAlpha: 0 }, 0);
      tl.set(wipeOffwhite, { autoAlpha: 0, clipPath: 'circle(0% at 50% 50%)' }, 0);
      tl.set(sparkles, { scale: 0, autoAlpha: 0 }, 0);
      tl.set(wordmarkEl, { color: '#14213D', autoAlpha: 0 }, 0);
      tl.set(charSpans, { x: 0, y: 0, rotationX: 0, rotationY: 0, rotationZ: 0, scale: 1 }, 0);

      // Beat 1: 0.00–0.80s · White 3D cube enters from left edge and settles near center-right
      tl.to(
        whiteCube,
        {
          x: '5cqw',
          y: '9cqw',
          rotationX: 30,
          rotationY: 40,
          rotationZ: -16,
          scale: 1.04,
          duration: 0.62,
          ease: 'power3.out'
        },
        0.0
      );
      tl.to(whiteCube, { rotationZ: -10, scale: 1.02, duration: 0.14, ease: 'power2.inOut' }, 0.62);

      // 0.76s: Hard cut to off-white
      tl.set(bgEl, { backgroundColor: '#FAFAF7' }, 0.76);
      tl.set(whiteCubeScene, { autoAlpha: 0 }, 0.76);
      tl.set(pillarScene, { autoAlpha: 1 }, 0.76);

      // Beat 2: 0.80–1.20s · Blue horizontal bar grows upward into pillar + T-shape flare
      tl.to(pillarBody, { scaleY: 1, scaleX: 1, duration: 0.28, ease: 'power3.out' }, 0.82);
      tl.to(armLeft, { rotation: -52, scaleX: 1, duration: 0.12, ease: 'power3.out' }, 0.96);
      tl.to(armRight, { rotation: 52, scaleX: 1, duration: 0.12, ease: 'power3.out' }, 0.96);
      tl.to([armLeft, armRight], { rotation: 0, duration: 0.16, ease: 'power3.out' }, 1.08);
      tl.set(pillarScene, { autoAlpha: 0 }, 1.28);

      // Beat 3: 1.20–2.40s · Small navy cubes tumble in, gather, and drift apart
      tl.set(navyCubesScene, { autoAlpha: 1 }, 1.18);
      tl.set(nc0, { x: '-26cqw', y: '-34cqw', rotationX: -140, rotationY: 110, rotationZ: -35, scale: 0.28, autoAlpha: 1 }, 1.18);
      tl.set(nc1, { x: '2cqw', y: '-42cqw', rotationX: 160, rotationY: -95, rotationZ: 45, scale: 0.25, autoAlpha: 1 }, 1.18);
      tl.set(nc2, { x: '30cqw', y: '-30cqw', rotationX: -90, rotationY: -150, rotationZ: 28, scale: 0.30, autoAlpha: 1 }, 1.18);

      tl.to(nc0, { x: '-25cqw', y: '18cqw', rotationX: 18, rotationY: -22, rotationZ: 26, scale: 1, duration: 0.36, ease: 'power3.out' }, 1.20);
      tl.to(nc1, { x: '2cqw', y: '-6cqw', rotationX: -24, rotationY: 20, rotationZ: -14, scale: 1, duration: 0.38, ease: 'power3.out' }, 1.20);
      tl.to(nc2, { x: '28cqw', y: '22cqw', rotationX: 20, rotationY: 26, rotationZ: 15, scale: 1, duration: 0.40, ease: 'power3.out' }, 1.20);

      tl.to(nc0, { x: '-22cqw', y: '10cqw', rotationX: 30, rotationY: -10, rotationZ: 34, duration: 0.52, ease: 'power2.inOut' }, 1.60);
      tl.to(nc1, { x: '4cqw', y: '-12cqw', rotationX: -12, rotationY: 32, rotationZ: -8, duration: 0.52, ease: 'power2.inOut' }, 1.60);
      tl.to(nc2, { x: '24cqw', y: '12cqw', rotationX: 10, rotationY: 16, rotationZ: 20, duration: 0.52, ease: 'power2.inOut' }, 1.60);

      tl.to(nc0, { x: '-36cqw', y: '-6cqw', scaleX: 0.55, scaleY: 1.45, rotationZ: -20, duration: 0.28, ease: 'power2.inOut' }, 2.18);
      tl.to(nc1, { x: '-6cqw', y: '-22cqw', scaleX: 0.60, scaleY: 1.50, rotationZ: -26, duration: 0.28, ease: 'power2.inOut' }, 2.18);
      tl.to(nc2, { x: '32cqw', y: '8cqw', scaleX: 1.45, scaleY: 0.62, rotationZ: 22, duration: 0.28, ease: 'power2.inOut' }, 2.18);
      tl.set(navyCubesScene, { autoAlpha: 0 }, 2.48);

      // Beat 4: 2.50–3.00s · Perspective grid tile + swinging letters + 2.80 yellow pop -> 3.00 yellow tile
      tl.set(gridLayer, { autoAlpha: 1 }, 2.42);
      tl.to(gridTile, { scale: 1.04, borderRadius: '44%', duration: 0.26, ease: 'power3.out' }, 2.42);
      tl.set(bgEl, { backgroundColor: '#CA8A04' }, 2.66);

      const swingStart = [
        { x: '-27cqw', y: '-8cqw', rotationZ: -24, rotationY: 22, rotationX: 8, scale: 1 },
        { x: '-2cqw', y: '-14cqw', rotationZ: -20, rotationY: -18, rotationX: -12, scale: 1 },
        { x: '22cqw', y: '8cqw', rotationZ: 52, rotationY: 14, rotationX: 10, scale: 1 }
      ];
      const swingMid = [
        { x: '-28cqw', y: '-3cqw', rotationZ: -18, rotationY: 12, rotationX: -6 },
        { x: '-3cqw', y: '-7cqw', rotationZ: -22, rotationY: -10, rotationX: 8 },
        { x: '21cqw', y: '6cqw', rotationZ: -12, rotationY: 10, rotationX: -6 }
      ];
      const swingTilt = [
        { x: '-26cqw', y: '-6cqw', rotationZ: -16, rotationX: 16, rotationY: -22, scale: 1.04 },
        { x: '-2cqw', y: '-10cqw', rotationZ: -20, rotationX: -14, rotationY: 20, scale: 1.02 },
        { x: '21cqw', y: '6cqw', rotationZ: -14, rotationX: 14, rotationY: -24, scale: 1.05 }
      ];

      [swingWhite, swingNavy].forEach((pair) => {
        pair.forEach((el, idx) => {
          tl.set(el, { xPercent: -50, yPercent: -50, ...swingStart[idx] }, 2.48);
          tl.to(el, { ...swingMid[idx], duration: 0.56, ease: 'power2.inOut' }, 2.52);
          tl.to(el, { ...swingTilt[idx], duration: 0.72, ease: 'power2.inOut' }, 3.22);
        });
      });

      tl.set(yellowDot, { autoAlpha: 1, scale: 0.04 }, 2.76);
      tl.to(yellowDot, { scale: 1, duration: 0.24, ease: 'power3.out' }, 2.76);

      tl.set(gridTile, { backgroundColor: '#FACC15' }, 3.00);
      tl.set(yellowDot, { autoAlpha: 0 }, 3.00);

      // Beat 5: 3.20–3.40s · Dual-layer off-white circle wipe turns crossing letters navy
      tl.set(wipeOffwhite, { autoAlpha: 1, clipPath: 'circle(0% at 50% 50%)' }, 3.16);
      tl.to(wipeOffwhite, { clipPath: 'circle(110% at 50% 50%)', duration: 0.26, ease: 'power3.out' }, 3.16);
      tl.set(bgEl, { backgroundColor: '#FAFAF7' }, 3.42);
      tl.set(gridLayer, { autoAlpha: 0 }, 3.42);
      tl.set(wipeOffwhite, { backgroundColor: 'transparent', clipPath: 'circle(125% at 50% 50%)' }, 3.42);

      // Beat 6: 3.40–4.00s · Navy 3D tilt + blue/yellow 4-point sparkle stars
      const starPos = [
        { x: '-36cqw', y: '-19cqw', rot: -12 },
        { x: '-14cqw', y: '-26cqw', rot: 14 },
        { x: '22cqw', y: '-16cqw', rot: 18 },
        { x: '-22cqw', y: '8cqw', rot: -18 }
      ];
      sparkles.forEach((sp, i) => {
        const startT = 3.36 + i * 0.08;
        tl.set(sp, { x: starPos[i].x, y: starPos[i].y, rotation: starPos[i].rot, scale: 0, autoAlpha: 1 }, startT);
        tl.to(sp, { scale: 1.08, duration: 0.20, ease: 'power3.out' }, startT);
        tl.to(sp, { scale: 0, autoAlpha: 0, duration: 0.22, ease: 'power2.inOut' }, startT + 0.44);
      });

      // Beat 7: 4.00–4.60s · Letters fly apart + drifting dust specks
      swingNavy.forEach((el, idx) => {
        const targets = [
          { x: '-62cqw', y: '44cqw', rotationZ: -44, scale: 1.35 },
          { x: '-18cqw', y: '48cqw', rotationZ: -38, scale: 1.45 },
          { x: '58cqw', y: '-34cqw', rotationZ: 34, scale: 1.25 }
        ];
        tl.to(el, { ...targets[idx], autoAlpha: 0, duration: 0.36, ease: 'power2.inOut' }, 3.98);
      });
      tl.set(wipeOffwhite, { autoAlpha: 0 }, 4.35);

      dustNodes.forEach((d, idx) => {
        const driftX = (idx % 2 === 0 ? 1 : -1) * (12 + (idx % 5) * 4);
        const driftY = (idx % 3 === 0 ? -1 : 1) * (8 + (idx % 4) * 3);
        tl.to(d, { opacity: 0.45, duration: 0.16 }, 3.96);
        tl.to(d, { x: driftX, y: driftY, duration: 0.85, ease: 'none' }, 3.96);
        tl.to(d, { opacity: 0, duration: 0.15 }, 4.82);
      });

      // Beat 8: 4.30–5.00s · Individual DocuEase AI letters converge into navy wordmark
      tl.set(wordmarkEl, { autoAlpha: 1, color: '#14213D' }, 4.24);
      charSpans.forEach((sp, idx) => {
        const spreadX = ((idx - (charSpans.length - 1) / 2) * 8.5).toFixed(1);
        const offsetY = idx % 2 === 0 ? '-14cqw' : '12cqw';
        const rotZ = idx % 2 === 0 ? -18 : 16;
        const rotY = idx % 3 === 0 ? 36 : -32;
        const settleDelay = idx === 3 ? 0.14 : 0;

        tl.set(
          sp,
          { x: `${spreadX}cqw`, y: offsetY, rotationZ: rotZ, rotationY: rotY, rotationX: 22, scale: 1.25, autoAlpha: 0 },
          4.24
        );
        tl.to(sp, { autoAlpha: 1, duration: 0.10, ease: 'none' }, 4.24);
        tl.to(
          sp,
          {
            x: 0,
            y: 0,
            rotationZ: idx === 3 ? -8 : 0,
            rotationY: 0,
            rotationX: 0,
            scale: 1,
            duration: 0.56,
            ease: 'power3.out'
          },
          4.26 + idx * 0.012 + settleDelay
        );
      });

      // 5.00s: Hard cut -> yellow bg + navy letters, settled by 5.30s
      tl.set(bgEl, { backgroundColor: '#FACC15' }, 5.00);
      tl.set(wordmarkEl, { color: '#14213D' }, 5.00);
      if (charSpans[3]) {
        tl.to(charSpans[3], { rotationZ: 0, y: 0, duration: 0.24, ease: 'power2.inOut' }, 5.04);
      }

      // Beat 9: 5.40–7.90s · Hold steady; 5.60–6.20s yellow slash draws onto "A" of "AI"
      if (aSlashEl) {
        tl.set(aSlashEl, { autoAlpha: 1, strokeDashoffset: slashLen }, 5.60);
        tl.to(aSlashEl, { strokeDashoffset: 0, duration: 0.58, ease: 'power2.inOut' }, 5.60);
      }

      // Beat 10: 8.00–8.50s · Trailing rightward exit on blue background
      tl.to(
        charSpans,
        {
          x: '115cqw',
          duration: 0.28,
          ease: 'power3.in',
          stagger: { each: 0.012, from: 'end' }
        },
        7.96
      );

      const prefersReduced =
        typeof window !== 'undefined' &&
        window.matchMedia &&
        window.matchMedia('(prefers-reduced-motion: reduce)').matches;

      let reducedTimer = null;
      const onKeyDown = (e) => {
        if (e.key === 'Escape') {
          triggerFadeOut(true);
        }
      };
      document.addEventListener('keydown', onKeyDown);

      if (prefersReduced) {
        tl.pause(6.5);
        reducedTimer = setTimeout(() => triggerFadeOut(true), 1000);
      } else {
        // Play immediately from 0.00s so geometry scenes start cleanly while Poppins loads
        tl.play(0);
      }

      return () => {
        document.removeEventListener('keydown', onKeyDown);
        if (reducedTimer) clearTimeout(reducedTimer);
        tl.kill();
      };
    },
    { scope: overlayRef, dependencies: [visible] }
  );

  if (!visible) return null;

  let seenSpace = false;
  let slashAttached = false;
  const characters = Array.from(WORDMARK_TEXT).map((ch, idx) => {
    if (ch === ' ') {
      seenSpace = true;
      return (
        <span key={`sp-${idx}`} className="intro3d-wm-char intro3d-wm-space" aria-hidden="true">
          &nbsp;
        </span>
      );
    }
    const attachSlash = seenSpace && ch === 'A' && !slashAttached;
    if (attachSlash) slashAttached = true;

    return (
      <span key={`ch-${idx}`} className="intro3d-wm-char" aria-hidden="true">
        {ch}
        {attachSlash && (
          <svg viewBox="0 0 100 100" className="intro3d-a-slash-svg" aria-hidden="true">
            <path id="intro3d-a-slash" className="intro3d-a-slash-path" d="M 18 70 L 60 30" />
          </svg>
        )}
      </span>
    );
  });

  return (
    <div
      ref={overlayRef}
      id="site-intro"
      className="intro3d-overlay"
      role="dialog"
      aria-modal="true"
      aria-label="DocuEase AI intro animation"
    >
      <div className="intro3d-bg" />

      <button
        type="button"
        id="intro-skip-btn"
        className="intro3d-skip-btn"
        onClick={() => triggerFadeOut(true)}
      >
        Skip →
      </button>

      {/* Full-viewport perspective grid tile */}
      <div className="intro3d-grid-layer" id="intro3d-grid-layer" aria-hidden="true">
        <div className="intro3d-grid-tile" id="intro3d-grid-tile">
          <div className="intro3d-yellow-dot" id="intro3d-yellow-dot" />
          <div className="intro3d-perspective-grid" />
        </div>
        <div className="intro3d-stage-box">
          <div className="intro3d-swing-wrap">
            <span className="intro3d-swing-letter intro3d-swing-white" id="intro3d-sw-0">D</span>
            <span className="intro3d-swing-letter intro3d-swing-white" id="intro3d-sw-1">E</span>
            <span className="intro3d-swing-letter intro3d-swing-white" id="intro3d-sw-2">A</span>
          </div>
        </div>
      </div>

      {/* Full-viewport dual-layer off-white circle wipe */}
      <div className="intro3d-wipe-offwhite" id="intro3d-wipe-offwhite" aria-hidden="true">
        <div className="intro3d-stage-box">
          <div className="intro3d-swing-wrap">
            <span className="intro3d-swing-letter intro3d-swing-navy" id="intro3d-sn-0">D</span>
            <span className="intro3d-swing-letter intro3d-swing-navy" id="intro3d-sn-1">E</span>
            <span className="intro3d-swing-letter intro3d-swing-navy" id="intro3d-sn-2">A</span>
          </div>
        </div>
      </div>

      {/* Fine dust specks */}
      <div className="intro3d-dust-layer" aria-hidden="true">
        {DUST_SPECKS.map((d) => (
          <span
            key={d.id}
            className="intro3d-dust-speck"
            style={{ width: d.size, height: d.size, left: d.left, top: d.top }}
          />
        ))}
      </div>

      {/* Centered proportional 1:1 stage for 3D cubes, T-pillar, sparkles & wordmark */}
      <div className="intro3d-stage-box">
        <div className="intro3d-scene-layer" id="intro3d-scene-white-cube" aria-hidden="true">
          <Cube3D id="intro3d-white-cube" variant="white" sizeExpr="20cqw" />
        </div>

        <div className="intro3d-scene-layer" id="intro3d-scene-pillar" aria-hidden="true">
          <div className="intro3d-pillar-group">
            <div className="intro3d-pillar-arms">
              <div className="intro3d-pillar-arm intro3d-arm-left" id="intro3d-arm-left" />
              <div className="intro3d-pillar-arm intro3d-arm-right" id="intro3d-arm-right" />
            </div>
            <div className="intro3d-pillar-body" id="intro3d-pillar-body" />
          </div>
        </div>

        <div className="intro3d-scene-layer" id="intro3d-scene-navy-cubes" aria-hidden="true">
          <Cube3D id="intro3d-nc-0" variant="navy" sizeExpr="18cqw" />
          <Cube3D id="intro3d-nc-1" variant="navy" sizeExpr="13.5cqw" />
          <Cube3D id="intro3d-nc-2" variant="navy" sizeExpr="22cqw" />
        </div>

        <div className="intro3d-sparkles-layer" aria-hidden="true">
          <svg className="intro3d-sparkle" id="intro3d-sp-0" style={{ '--star-size': '6cqw' }} viewBox="0 0 64 64">
            <path fill="#CA8A04" d="M32 0 C34 22 42 30 64 32 C42 34 34 42 32 64 C30 42 22 34 0 32 C22 30 30 22 32 0 Z" />
          </svg>
          <svg className="intro3d-sparkle" id="intro3d-sp-1" style={{ '--star-size': '6.5cqw' }} viewBox="0 0 64 64">
            <path fill="#FACC15" d="M32 0 C34 22 42 30 64 32 C42 34 34 42 32 64 C30 42 22 34 0 32 C22 30 30 22 32 0 Z" />
          </svg>
          <svg className="intro3d-sparkle" id="intro3d-sp-2" style={{ '--star-size': '13cqw' }} viewBox="0 0 64 64">
            <path fill="#CA8A04" d="M32 0 C34 22 42 30 64 32 C42 34 34 42 32 64 C30 42 22 34 0 32 C22 30 30 22 32 0 Z" />
          </svg>
          <svg className="intro3d-sparkle" id="intro3d-sp-3" style={{ '--star-size': '5cqw' }} viewBox="0 0 64 64">
            <path fill="#FACC15" d="M32 0 C34 22 42 30 64 32 C42 34 34 42 32 64 C30 42 22 34 0 32 C22 30 30 22 32 0 Z" />
          </svg>
        </div>

        <div className="intro3d-wordmark-layer">
          <div className="intro3d-wordmark" id="intro3d-wordmark" aria-label={WORDMARK_TEXT}>
            {characters}
          </div>
        </div>
      </div>
    </div>
  );
}
