import React from 'react';
import { 
  Terminal, 
  Layers, 
  Cpu
} from 'lucide-react';


const PILLARS_DATA = [
  {
    id: 'linux-pillar',
    number: '01',
    title: 'Systems & Deployment',
    description: 'Reverse proxy routing, TLS orchestration, Docker containerization, and production Linux server deployment workflows.',
    icon: Terminal,
    color: '#DFFF00',
    actionLabel: 'Configure Deployment',
  },
  {
    id: 'ai-pillar',
    number: '02',
    title: 'Applied AI & Local LLMs',
    description: 'End-to-end AI pipelines: synthetic data generation, LoRA fine-tuning (PyTorch/PEFT), local LLM inference (Ollama), ChromaDB/FAISS RAG, and multi-layer guardrails.',
    icon: Cpu,
    color: '#CCFF00',
    actionLabel: 'Deploy AI Pipeline',
  },
  {
    id: 'fullstack-pillar',
    number: '03',
    title: 'Full-Stack & Practical Tools',
    description: 'Responsive web and mobile applications with real-time streaming (SSE/WebSockets), scam/phishing detection, session management, and clean user experience.',
    icon: Layers,
    color: '#FFFF00',
    actionLabel: 'Build Full-Stack UX',
  },
];

export const AboutCanvas: React.FC = () => {







  return (
    <section
      className="relative pt-2 pb-4 sm:pt-4 sm:pb-6 w-full scroll-mt-16" 
      id="about"
    >

      {/* 4. MAIN CONTENT DOM (Kept in layout; measured then revealed) */}
      <div className="flex flex-col gap-8 relative z-10">
        
        {/* HEADER & BIO SUMMARY */}
        <div className="space-y-3 max-w-3xl">
          <h2
            className="reveal text-3xl sm:text-5xl font-bold tracking-tight text-white leading-tight inline-block"
          >
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-kiwi via-kiwi-yellow to-kiwi-chartreuse">
              Bridging Low-Level Systems with Practical AI Engineering
            </span>
          </h2>

          <div className="mt-2">
            <p className="reveal text-zinc-300 text-sm sm:text-base md:text-lg leading-relaxed inline-block">
              I'm a 3rd-year CSE student at VIT Chennai. Most of my work sits where systems meet AI: fine-tuning small models until they stay in role, grounding them with RAG, and running them on hardware people actually have, from a CPU-only laptop to a hardened Linux server behind Caddy. I care about the unglamorous parts that make software trustworthy: guardrails, rate limits, tests and clean deployments. I'm also Vice Chairperson of the Zero Bugs Club at VIT Chennai, where I've organised tech events with 170+ participants.
            </p>
          </div>
        </div>

        {/* THE 3 CONTENT PILLAR BOXES */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4 pt-2">
          {PILLARS_DATA.map((pillar) => {
            const Icon = pillar.icon;
            return (
              <div
                key={pillar.id}
                className="reveal-tilt relative p-5 rounded-xl bg-kiwi-surface/80 border border-kiwi-border hover:border-kiwi/40 transition-colors flex flex-col gap-3 shadow-lg group"
              >
                <div className="flex items-center justify-between text-xs font-mono">
                  <div className="flex items-center gap-1.5 font-semibold" style={{ color: pillar.color }}>
                    <Icon size={15} />
                    <span>{pillar.title}</span>
                  </div>

                  <span className="text-[11px] text-zinc-500 font-mono">
                    {pillar.number}
                  </span>
                </div>

                <div className="mt-1">
                  <p className="text-xs text-zinc-300 leading-relaxed">
                    {pillar.description}
                  </p>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
};
