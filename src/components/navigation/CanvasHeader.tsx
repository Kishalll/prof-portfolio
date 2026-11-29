import React from 'react';
import { Github, Linkedin, Mail } from 'lucide-react';
import { useActiveSection } from '../../hooks/useActiveSection';


const NAV_ITEMS = [
  { id: 'hero', label: 'Overview' },
  { id: 'about', label: 'About' },
  { id: 'projects', label: 'Projects' },
  { id: 'skills', label: 'Skills' },
  { id: 'contact', label: 'Contact' },
] as const;
const NAV_IDS = NAV_ITEMS.map((i) => i.id);

export const CanvasHeader: React.FC = () => {



  // Scroll-spy: which section the visitor is currently in (highlighted in the nav)
  const activeId = useActiveSection(NAV_IDS);




  return (
    <header 
      className="sticky top-0 z-40 backdrop-blur-md bg-black/85 border-b border-kiwi-border px-4 py-1.5 md:px-6 md:py-5 relative"
    >

      <div className="max-w-6xl mx-auto flex items-center justify-between relative z-10">
        {/* Left: Brand Identity */}
        <div className="flex-1">
          <a href="#hero" className="font-display text-xl md:text-2xl font-bold tracking-tight text-white whitespace-nowrap leading-none" aria-label="Kishal P, back to top">
            Kishal P<span className="text-kiwi">.</span>
          </a>
        </div>

        {/* Center: Clean Navigation */}
        <nav className="hidden md:flex items-center gap-9 text-sm font-medium text-zinc-400">
          {NAV_ITEMS.map((item) => {
            const active = activeId === item.id;
            return (
              <a
                key={item.id}
                href={`#${item.id}`}
                aria-current={active ? 'true' : undefined}
                className={`relative py-1 transition-colors after:content-[''] after:absolute after:left-0 after:-bottom-1 after:h-[2px] after:w-full after:rounded-full after:bg-kiwi after:origin-left after:transition-transform after:duration-300 ${
                  active
                    ? 'text-kiwi after:scale-x-100 [text-shadow:0_0_14px_rgba(204,255,0,0.45)]'
                    : 'hover:text-white after:scale-x-0'
                }`}
              >
                {item.label}
              </a>
            );
          })}
        </nav>

        {/* Right: Actions */}
        <div className="flex-1 flex items-center justify-end gap-1 md:gap-3.5">
          <a
            href="https://github.com/Kishalll"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center justify-center w-11 h-11 md:w-auto md:h-auto md:p-2 text-zinc-400 hover:text-white hover:bg-kiwi-surface rounded-md transition-colors"
            aria-label="GitHub Profile"
          >
            <Github size={19} />
          </a>
          <a
            href="https://www.linkedin.com/in/kishal-p-0a13842b9/"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center justify-center w-11 h-11 md:w-auto md:h-auto md:p-2 text-zinc-400 hover:text-white hover:bg-kiwi-surface rounded-md transition-colors"
            aria-label="LinkedIn Profile"
          >
            <Linkedin size={19} />
          </a>
          <a
            href="mailto:kishal2007@gmail.com"
            className="hidden sm:inline-flex items-center gap-1.5 px-4 py-2 text-sm font-semibold text-black bg-kiwi rounded-md hover:bg-kiwi/90 transition-colors shadow-kiwi-glow-sm"
          >
            <Mail size={15} />
            <span>Contact</span>
          </a>
        </div>
      </div>
    </header>
  );
};
