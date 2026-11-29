import React, { createContext, useContext, useState, useEffect, useCallback, useRef } from 'react';
import { ChoreographerContextValue, AgentPersona } from './types';
import { DEFAULT_PERSONA_POOL } from './personas';
import { globalLenis } from '../hooks/useLenis';
import { ScrollTrigger } from './motionUtils';

const ChoreographerContext = createContext<ChoreographerContextValue | null>(null);

interface ChoreographerProviderProps {
  children: React.ReactNode;
  rebuildOnReentry?: boolean;
}

export const ChoreographerProvider: React.FC<ChoreographerProviderProps> = ({
  children,
  rebuildOnReentry = true,
}) => {
  const [replayKey, setReplayKey] = useState<number>(0);

  // Synchronous lazy initializers so section effects never double-run on initial page load
  const [isMobile, setIsMobile] = useState<boolean>(() => {
    if (typeof window !== 'undefined') {
      return window.innerWidth < 768;
    }
    return false;
  });

  const [prefersReducedMotion, setPrefersReducedMotion] = useState<boolean>(() => {
    if (typeof window !== 'undefined' && 'matchMedia' in window) {
      return window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    }
    return false;
  });

  // Build animation plays once per tab session; a click or key press skips it.
  const [buildSkipped, setBuildSkipped] = useState<boolean>(() => {
    try {
      return sessionStorage.getItem('introSeen') === '1';
    } catch {
      return false;
    }
  });

  // Skipping is only offered while the first build is running
  const [skipWindowOpen, setSkipWindowOpen] = useState(!buildSkipped);

  useEffect(() => {
    try {
      sessionStorage.setItem('introSeen', '1');
    } catch {
      // storage blocked: intro just plays every load
    }
  }, []);

  useEffect(() => {
    if (buildSkipped || !skipWindowOpen) return;
    // shortcut: fixed window instead of tracking when every section finished building
    const timer = setTimeout(() => setSkipWindowOpen(false), 9000);
    const skip = (e: Event) => {
      // Modifier shortcuts (ctrl+c, cmd+tab...) shouldn't count as "skip"
      if (e instanceof KeyboardEvent && (e.metaKey || e.ctrlKey || e.altKey)) return;
      setBuildSkipped(true);
      setSkipWindowOpen(false);
    };
    window.addEventListener('pointerdown', skip);
    window.addEventListener('keydown', skip);
    return () => {
      clearTimeout(timer);
      window.removeEventListener('pointerdown', skip);
      window.removeEventListener('keydown', skip);
    };
  }, [buildSkipped, skipWindowOpen]);

  const isMobileRef = useRef(isMobile);
  isMobileRef.current = isMobile;

  useEffect(() => {
    if (typeof window === 'undefined') return;

    let debounceTimer: ReturnType<typeof setTimeout> | null = null;

    const handleResize = () => {
      if (debounceTimer) clearTimeout(debounceTimer);
      debounceTimer = setTimeout(() => {
        const currentlyMobile = window.innerWidth < 768;
        // Only update if the mobile breakpoint actually flipped
        if (currentlyMobile !== isMobileRef.current) {
          setIsMobile(currentlyMobile);
        }
        ScrollTrigger.refresh();
      }, 200);
    };

    const motionQuery = window.matchMedia('(prefers-reduced-motion: reduce)');
    const handleMotionChange = (e: MediaQueryListEvent) => {
      setPrefersReducedMotion(e.matches);
    };

    window.addEventListener('resize', handleResize, { passive: true });
    motionQuery.addEventListener('change', handleMotionChange);

    return () => {
      if (debounceTimer) clearTimeout(debounceTimer);
      window.removeEventListener('resize', handleResize);
      motionQuery.removeEventListener('change', handleMotionChange);
    };
  }, []);

  const triggerReplay = useCallback(() => {
    if (globalLenis) {
      globalLenis.scrollTo(0, { immediate: false, duration: 1.0 });
    } else {
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }

    setBuildSkipped(false);
    setSkipWindowOpen(true);
    setReplayKey((prev) => prev + 1);

    setTimeout(() => {
      ScrollTrigger.refresh();
    }, 120);
  }, []);

  const activePersonaPool: AgentPersona[] = isMobile
    ? DEFAULT_PERSONA_POOL.slice(0, 4)
    : DEFAULT_PERSONA_POOL;

  const value: ChoreographerContextValue = {
    replayKey,
    triggerReplay,
    rebuildOnReentry,
    isMobile,
    prefersReducedMotion,
    skipBuild: prefersReducedMotion || buildSkipped,
    canSkipIntro: skipWindowOpen && !prefersReducedMotion,
    personaPool: activePersonaPool,
  };

  return (
    <ChoreographerContext.Provider value={value}>
      {children}
    </ChoreographerContext.Provider>
  );
};

export function useChoreographer(): ChoreographerContextValue {
  const context = useContext(ChoreographerContext);
  if (!context) {
    throw new Error('useChoreographer must be used within a ChoreographerProvider');
  }
  return context;
}
