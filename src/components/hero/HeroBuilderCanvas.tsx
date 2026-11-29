import React from 'react';
import { 
  ArrowUpRight,
  FileText, 
  Github
} from 'lucide-react';
import { HeroPhoto } from './HeroPhoto';
import { GitHubGraph } from './GitHubGraph';
import { useContributions } from '../../hooks/useGithubContributions';


export const HeroBuilderCanvas: React.FC = () => {

  const { data: contribData, status: contribStatus } = useContributions();






  return (
    <section
      className="relative pt-6 pb-8 sm:pt-10 sm:pb-10 min-h-[580px] w-full scroll-mt-16" 
      id="hero"
    >

      {/* 4. MAIN CONTENT DOM (Kept in layout; measured then revealed) */}
      <div className="flex flex-col gap-8 relative z-10">
        
        {/* PORTRAIT: top right (md+), small above the headline on mobile. Swap the picture in HeroPhoto.tsx */}
        <div className="relative">
        <HeroPhoto />

        {/* ROW 2: HEADLINE & BIO */}
        <div className="space-y-4 max-w-3xl md:max-w-none md:w-[calc(100%-250px)] lg:w-[calc(100%-290px)] min-h-[140px]">
          <div>
            <h1
              className="text-4xl sm:text-6xl md:text-7xl font-extrabold tracking-tight text-white leading-[1.05] inline-block"
            >
              Systems &amp; <span className="text-ice">Applied AI</span> Engineer
            </h1>

            <div className="mt-4 min-h-[60px]">
              <p
                className="text-zinc-300 text-base sm:text-lg md:text-xl leading-relaxed max-w-2xl font-normal inline-block"
              >
                Hey, <span className="text-kiwi selection:bg-white selection:text-black">I'm Kishal</span>. I build local AI that stays on-task, and the infrastructure that keeps it running.
              </p>
            </div>
          </div>
        </div>
        </div>

        {/* ROW 3: CTAS (Leaf target) */}
        <div className="flex flex-wrap items-center gap-3 min-h-[44px]">
          {/* Primary CTA */}
          <div className="relative inline-flex">
            <a
              href="#projects"
              className="inline-flex items-center gap-2 px-5 py-2.5 rounded-lg bg-kiwi text-black font-semibold text-xs transition-all hover:bg-kiwi/90 shadow-kiwi-glow hover:scale-[1.02]"
            >
              <span>Explore Selected Works</span>
              <ArrowUpRight size={15} />
            </a>
          </div>

          {/* Secondary CTA */}
          <div className="relative inline-flex">
            <a
              href="https://github.com/Kishalll"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 px-4 py-2.5 rounded-lg bg-black/80 border border-kiwi-border text-white text-xs font-medium hover:border-kiwi/50 hover:bg-kiwi-surface transition-all"
            >
              <Github size={15} className="text-zinc-400" />
              <span>github.com/Kishalll</span>
            </a>
          </div>

          {/* Resume */}
          <div className="relative inline-flex">
            <a
              href="/Resume-Kishal.pdf"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 px-4 py-2.5 rounded-lg bg-black/80 border border-kiwi-border text-white text-xs font-medium hover:border-kiwi/50 hover:bg-kiwi-surface transition-all"
            >
              <FileText size={15} className="text-zinc-400" />
              <span>Resume</span>
            </a>
          </div>

          {/* Availability Status Badge */}
          <div className="relative hidden sm:inline-flex">
            <div className="inline-flex items-center gap-1.5 px-3 py-2 rounded-lg bg-black/60 border border-zinc-800 text-zinc-300 font-mono text-[11px]">
              <span className="w-1.5 h-1.5 rounded-full bg-kiwi" />
              <span>Available for Internships</span>
            </div>
          </div>
        </div>

        {/* ROW 4: GitHub contribution graph (Leaf target; absent when the API isn't configured) */}
        {contribStatus !== 'error' && <GitHubGraph data={contribData} />}

      </div>
    </section>
  );
};
