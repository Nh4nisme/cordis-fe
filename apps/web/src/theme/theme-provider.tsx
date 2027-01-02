import {
  useCallback,
  useEffect,
  useMemo,
  useRef,
  useState,
  useSyncExternalStore,
  type ReactNode,
} from 'react';
import { flushSync } from 'react-dom';
import {
  LiquidDropOverlay,
  type DropOrigin,
  type LiquidRippleEvent,
} from './liquid-drop-overlay';
import { ThemeContext, type ThemeContextValue } from './theme-context';
import {
  THEME_STORAGE_KEY,
  type ResolvedTheme,
  type ThemePreference,
} from './tokens';

type ViewTransitionHandle = {
  ready: Promise<void>;
  finished: Promise<void>;
};

const listeners = new Set<() => void>();
let memoryPreference: ThemePreference = 'system';

function emitChange() {
  listeners.forEach((listener) => listener());
}

function readStoredPreference(): ThemePreference {
  if (typeof window === 'undefined') return 'system';
  try {
    const raw = window.localStorage.getItem(THEME_STORAGE_KEY);
    if (raw === 'light' || raw === 'dark') {
      memoryPreference = raw;
      return raw;
    }
    memoryPreference = 'system';
    return 'system';
  } catch {
    return memoryPreference;
  }
}

function getSystemTheme(): ResolvedTheme {
  if (typeof window === 'undefined') return 'light';
  return window.matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light';
}

function prefersReducedMotion(): boolean {
  if (typeof window === 'undefined') return true;
  return window.matchMedia('(prefers-reduced-motion: reduce)').matches;
}

function subscribePreference(onStoreChange: () => void) {
  listeners.add(onStoreChange);
  const onStorage = (event: StorageEvent) => {
    if (event.key === null || event.key === THEME_STORAGE_KEY) {
      readStoredPreference();
      onStoreChange();
    }
  };
  window.addEventListener('storage', onStorage);
  return () => {
    listeners.delete(onStoreChange);
    window.removeEventListener('storage', onStorage);
  };
}

function subscribeSystemTheme(onStoreChange: () => void) {
  const media = window.matchMedia('(prefers-color-scheme: dark)');
  media.addEventListener('change', onStoreChange);
  return () => media.removeEventListener('change', onStoreChange);
}

function applyThemeToDocument(preference: ThemePreference, resolved: ResolvedTheme) {
  const root = document.documentElement;
  const meta = document.querySelector<HTMLMetaElement>('meta[name="color-scheme"]');
  const themeChanged = root.classList.contains('dark') !== (resolved === 'dark');

  if (themeChanged) {
    root.classList.add('theme-switching');
  }

  if (preference === 'system') {
    root.removeAttribute('data-theme');
    if (meta) meta.content = 'light dark';
  } else {
    root.setAttribute('data-theme', preference);
    if (meta) meta.content = preference;
  }

  root.classList.toggle('dark', resolved === 'dark');

  if (themeChanged) {
    void root.offsetHeight;
    root.classList.remove('theme-switching');
  }
}

export function ThemeProvider({ children }: { children: ReactNode }) {
  const preference = useSyncExternalStore<ThemePreference>(
    subscribePreference,
    readStoredPreference,
    () => 'system',
  );
  const systemTheme = useSyncExternalStore<ResolvedTheme>(
    subscribeSystemTheme,
    getSystemTheme,
    () => 'light',
  );

  const resolvedTheme: ResolvedTheme =
    preference === 'system' ? systemTheme : preference;

  const [ripple, setRipple] = useState<LiquidRippleEvent | null>(null);
  const rippleTimerRef = useRef<number | null>(null);
  const rippleSeqRef = useRef(0);

  useEffect(() => {
    const livePref = readStoredPreference();
    const liveResolved = livePref === 'system' ? getSystemTheme() : livePref;
    applyThemeToDocument(livePref, liveResolved);
  }, [preference, resolvedTheme]);

  useEffect(() => {
    return () => {
      if (rippleTimerRef.current !== null) {
        window.clearTimeout(rippleTimerRef.current);
      }
    };
  }, []);

  const setPreference = useCallback((next: ThemePreference, origin?: DropOrigin) => {
    const prevPref = readStoredPreference();
    const prevResolved: ResolvedTheme =
      prevPref === 'system' ? getSystemTheme() : prevPref;
    const nextResolved: ResolvedTheme =
      next === 'system' ? getSystemTheme() : next;

    const persistAndCommit = () => {
      memoryPreference = next;
      try {
        if (next === 'system') {
          window.localStorage.removeItem(THEME_STORAGE_KEY);
        } else {
          window.localStorage.setItem(THEME_STORAGE_KEY, next);
        }
      } catch {
        // Theme still applies via memoryPreference when storage is blocked.
      }
      applyThemeToDocument(next, nextResolved);
      emitChange();
    };

    const themeChanged = prevResolved !== nextResolved;

    if (!themeChanged || prefersReducedMotion() || typeof window === 'undefined') {
      persistAndCommit();
      return;
    }

    const x = origin?.x ?? window.innerWidth / 2;
    const y = origin?.y ?? 36;
    const radius = Math.hypot(
      Math.max(x, window.innerWidth - x),
      Math.max(y, window.innerHeight - y),
    );

    if (rippleTimerRef.current !== null) {
      window.clearTimeout(rippleTimerRef.current);
    }

    const scheduleRippleClear = () => {
      rippleTimerRef.current = window.setTimeout(() => {
        setRipple(null);
        rippleTimerRef.current = null;
      }, 950);
    };

    const doc = document as Document & {
      startViewTransition?: (cb: () => void) => ViewTransitionHandle;
    };
    const startVT =
      typeof doc.startViewTransition === 'function'
        ? doc.startViewTransition
        : undefined;

    if (startVT) {
      rippleSeqRef.current += 1;
      const nextRipple: LiquidRippleEvent = {
        id: rippleSeqRef.current,
        x,
        y,
        radius,
        targetTheme: nextResolved,
      };

      const vt = startVT.call(document, () => {
        flushSync(() => {
          persistAndCommit();
          setRipple(nextRipple);
        });
      });

      vt.ready
        .then(() => {
          scheduleRippleClear();
          document.documentElement.animate(
            {
              clipPath: [
                `circle(0px at ${x}px ${y}px)`,
                `circle(${radius}px at ${x}px ${y}px)`,
              ],
            },
            {
              duration: 760,
              easing: 'cubic-bezier(0.22, 1, 0.36, 1)',
              pseudoElement: '::view-transition-new(root)',
            },
          );
        })
        .catch(() => {
          scheduleRippleClear();
        });
      return;
    }

    rippleSeqRef.current += 1;
    setRipple({
      id: rippleSeqRef.current,
      x,
      y,
      radius,
      targetTheme: nextResolved,
      fallbackWash: true,
    });
    scheduleRippleClear();
    persistAndCommit();
  }, []);

  const toggleTheme = useCallback(
    (origin?: DropOrigin) => {
      const target: ResolvedTheme = resolvedTheme === 'dark' ? 'light' : 'dark';
      const currentSystem = getSystemTheme();
      setPreference(target === currentSystem ? 'system' : target, origin);
    },
    [resolvedTheme, setPreference],
  );

  const value = useMemo<ThemeContextValue>(
    () => ({ preference, resolvedTheme, setPreference, toggleTheme }),
    [preference, resolvedTheme, setPreference, toggleTheme],
  );

  return (
    <ThemeContext.Provider value={value}>
      {children}
      <LiquidDropOverlay event={ripple} />
    </ThemeContext.Provider>
  );
}
