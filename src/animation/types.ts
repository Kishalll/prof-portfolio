export interface AgentPersona {
  id: string;
  name: string;
  role: string;
  color: string;
}

export interface ChoreographerContextValue {
  replayKey: number;
  triggerReplay: () => void;
  rebuildOnReentry: boolean;
  isMobile: boolean;
  prefersReducedMotion: boolean;
  /** True when section build animations should be skipped (reduced motion, already seen, or skipped). */
  skipBuild: boolean;
  /** True while the first build is running and can still be skipped. */
  canSkipIntro: boolean;
  personaPool: AgentPersona[];
}

