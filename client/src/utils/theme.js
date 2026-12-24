import { flushSync } from 'react-dom';

const THEME_STORAGE_KEY = 'docuease_theme_v1';
const MODE_STORAGE_KEY = 'docuease_transition_v1';

let activeViewTransition = null;
let fallbackTimer = null;

export function loadTheme() {
  try {
    const val = localStorage.getItem(THEME_STORAGE_KEY);
    return val === 'dark' ? 'dark' : 'light';
  } catch {
    return 'light';
  }
}

export function saveTheme(theme) {
  try {
    localStorage.setItem(THEME_STORAGE_KEY, theme);
  } catch {
    // Ignore storage quota errors
  }
}

export function loadTransitionMode() {
  try {
    const val = localStorage.getItem(MODE_STORAGE_KEY);
    return val === 'circle' ? 'circle' : 'fade';
  } catch {
    return 'fade';
  }
}

export function saveTransitionMode(mode) {
  try {
    localStorage.setItem(MODE_STORAGE_KEY, mode);
  } catch {
    // Ignore storage quota errors
  }
}

export function applyThemeAttribute(theme) {
  document.documentElement.setAttribute('data-theme', theme);
}

function getToggleOrigin(triggerEl) {
  if (triggerEl && typeof triggerEl.getBoundingClientRect === 'function') {
    const rect = triggerEl.getBoundingClientRect();
    if (rect.width > 0 && rect.height > 0) {
      return {
        x: rect.left + rect.width / 2,
        y: rect.top + rect.height / 2
      };
    }
  }
  return {
    x: window.innerWidth / 2,
    y: window.innerHeight / 2
  };
}

function runFallbackFade(nextTheme, applyReactTheme) {
  const root = document.documentElement;
  if (fallbackTimer) {
    clearTimeout(fallbackTimer);
    fallbackTimer = null;
  }
  root.classList.remove('vt-active', 'vt-circle', 'vt-fade');
  root.classList.add('theme-fade-fallback');
  applyThemeAttribute(nextTheme);
  applyReactTheme(nextTheme);

  fallbackTimer = setTimeout(() => {
    root.classList.remove('theme-fade-fallback');
    fallbackTimer = null;
  }, 400);
}

export function toggleThemeWithTransition({
  currentTheme,
  transitionMode,
  triggerEl,
  applyReactTheme
}) {
  const nextTheme = currentTheme === 'dark' ? 'light' : 'dark';
  saveTheme(nextTheme);

  const root = document.documentElement;
  const reducedMotion =
    typeof window !== 'undefined' &&
    window.matchMedia &&
    window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  // Cancel any in-flight transition cleanly so transitions never compete
  if (activeViewTransition) {
    try {
      activeViewTransition.skipTransition?.();
    } catch {
      // Ignore already-finished transition errors
    }
    activeViewTransition = null;
  }
  if (fallbackTimer) {
    clearTimeout(fallbackTimer);
    fallbackTimer = null;
  }
  root.classList.remove('vt-active', 'vt-circle', 'vt-fade', 'theme-fade-fallback');

  if (reducedMotion) {
    applyThemeAttribute(nextTheme);
    applyReactTheme(nextTheme);
    return;
  }

  const supportsVT = typeof document.startViewTransition === 'function';
  if (!supportsVT) {
    runFallbackFade(nextTheme, applyReactTheme);
    return;
  }

  const modeClass = transitionMode === 'circle' ? 'vt-circle' : 'vt-fade';
  const origin = getToggleOrigin(triggerEl);
  const endRadius = Math.hypot(
    Math.max(origin.x, window.innerWidth - origin.x),
    Math.max(origin.y, window.innerHeight - origin.y)
  );

  root.classList.add('vt-active', modeClass);

  try {
    const vt = document.startViewTransition(() => {
      flushSync(() => {
        applyThemeAttribute(nextTheme);
        applyReactTheme(nextTheme);
      });
    });

    activeViewTransition = vt;

    vt.ready
      .then(() => {
        if (activeViewTransition !== vt) return;
        if (transitionMode === 'circle') {
          root.animate(
            {
              clipPath: [
                `circle(0px at ${origin.x}px ${origin.y}px)`,
                `circle(${endRadius}px at ${origin.x}px ${origin.y}px)`
              ]
            },
            {
              duration: 750,
              easing: 'cubic-bezier(0.22, 1, 0.36, 1)',
              pseudoElement: '::view-transition-new(root)'
            }
          );
        } else {
          root.animate(
            {
              opacity: [0, 1]
            },
            {
              duration: 380,
              easing: 'ease-in-out',
              pseudoElement: '::view-transition-new(root)'
            }
          );
        }
      })
      .catch(() => {
        // Fallback silently if pseudo-element animation fails
      });

    vt.finished
      .catch(() => {})
      .finally(() => {
        if (activeViewTransition === vt) {
          activeViewTransition = null;
        }
        root.classList.remove('vt-active', 'vt-circle', 'vt-fade');
      });
  } catch {
    runFallbackFade(nextTheme, applyReactTheme);
  }
}
