import { useLenis } from './hooks/useLenis';
import { CanvasHeader } from './components/navigation/CanvasHeader';
import { BottomTabBar } from './components/navigation/BottomTabBar';
import { HeroBuilderCanvas } from './components/hero/HeroBuilderCanvas';
import { AboutCanvas } from './components/about/AboutCanvas';
import { ProjectsCanvas } from './components/projects/ProjectsCanvas';
import { SkillsCanvas } from './components/skills/SkillsCanvas';
import { ContactCanvas } from './components/contact/ContactCanvas';
import { VisitorCursor } from './components/canvas/VisitorCursor';
import { IntroLoader } from './components/intro/IntroLoader';
import { BackgroundField } from './components/canvas/BackgroundField';

export default function App() {
  useLenis();

  return (
    // overflow-x-clip (not hidden): no sideways scroll, and the sticky header still works
    <div className="relative min-h-screen overflow-x-clip bg-black text-white font-sans selection:bg-kiwi selection:text-black">
      {/* The visitor's own cursor (replaces the native pointer on mouse devices) */}
      <VisitorCursor />

      {/* First-visit loading screen: Data → Train → Deploy pipeline pulse, then zooms into the hero */}
      <IntroLoader />

      {/* Background Dot-Matrix Canvas Grid */}
      <div 
        className="fixed inset-0 pointer-events-none bg-dot-matrix bg-dot-grid opacity-60 z-0"
        aria-hidden="true"
      />

      {/* Animated background (waves or honeycomb): set VITE_BACKGROUND_STYLE in .env */}
      <BackgroundField />

      {/* Subtle Ambient Radial Lighting */}
      <div 
        className="fixed top-0 left-1/2 -translate-x-1/2 w-[700px] h-[350px] bg-kiwi/5 blur-[120px] pointer-events-none rounded-full z-0"
        aria-hidden="true"
      />


      {/* TOP NAVIGATION */}
      <CanvasHeader />

      {/* Phone navigation (hidden from tablet width up) */}
      <BottomTabBar />

      {/* MAIN CANVAS BODY */}
      <main className="relative z-10 max-w-5xl mx-auto px-4 sm:px-6 flex flex-col gap-8 pt-6 pb-2 md:pt-8 md:pb-2">
        {/* HERO SECTION */}
        <HeroBuilderCanvas />

        {/* ABOUT & ENGINEERING SPEC */}
        <AboutCanvas />

        {/* PROJECTS SHOWCASE */}
        <ProjectsCanvas />

        {/* SKILLS AUTO-LAYOUT TRAYS */}
        <SkillsCanvas />

        {/* COLLABORATIVE CONTACT BOARD */}
        <ContactCanvas />
      </main>

      {/* FOOTER */}
      <footer className="border-t border-kiwi-border/60 pt-6 pb-28 md:pb-6 px-6 text-center text-xs font-mono text-zinc-500 mt-6">
        <div className="max-w-6xl mx-auto flex flex-col sm:flex-row items-center justify-between gap-3">
          <span>&copy; {new Date().getFullYear()} Kishal P</span>
          <div className="flex items-center gap-4">
            <a href="https://github.com/Kishalll" target="_blank" rel="noopener noreferrer" className="inline-flex items-center min-h-11 px-1 hover:text-white transition-colors">GitHub</a>
            <a href="https://www.linkedin.com/in/kishal-p-0a13842b9/" target="_blank" rel="noopener noreferrer" className="inline-flex items-center min-h-11 px-1 hover:text-white transition-colors">LinkedIn</a>
            <a href="mailto:kishal2007@gmail.com" className="inline-flex items-center min-h-11 px-1 hover:text-white transition-colors">Email</a>
          </div>
        </div>
      </footer>
    </div>
  );
}
