import React from 'react';
import { 
  Terminal, 
  Brain, 
  Server, 
  Layout
} from 'lucide-react';


interface SkillTrayData {
  id: string;
  title: string;
  description: string;
  skills: string[];
  icon: React.ElementType;
  color: string;
  actionLabel: string;
}

const SKILL_TRAYS: SkillTrayData[] = [
  {
    id: 'systems-tray',
    title: 'Systems, Shell & Languages',
    description: 'Low-level system languages, shell scripting, strict typing, and relational databases.',
    skills: ['Linux / Bash', 'Python', 'C++', 'TypeScript', 'JavaScript', 'SQL', 'Git & GitHub'],
    icon: Terminal,
    color: '#DFFF00',
    actionLabel: 'Inspect Kernel & Shell',
  },
  {
    id: 'ai-tray',
    title: 'AI/ML, RAG & Local Models',
    description: 'Local model fine-tuning, vector search, dense retrieval, and multi-layer agent orchestration.',
    skills: ['PyTorch', 'LoRA / PEFT', 'Ollama', 'ChromaDB', 'FAISS RAG', 'NVIDIA NIM', 'FastAPI', 'Hugging Face'],
    icon: Brain,
    color: '#CCFF00',
    actionLabel: 'Deploy Model Pipeline',
  },
  {
    id: 'devops-tray',
    title: 'Systems Deployment & DevOps',
    description: 'Reverse proxy routing, containerization, serverless edge functions, and deployment pipelines.',
    skills: ['Nginx', 'Caddy', 'Docker', 'Linux Server', 'Cloudflare Workers & D1', 'PostgreSQL', 'SQLite', 'AWS (EC2)', 'Playwright'],
    icon: Server,
    color: '#FFFF00',
    actionLabel: 'Verify Deployment',
  },
  {
    id: 'frontend-tray',
    title: 'Full-Stack & Mobile',
    description: 'Web and mobile apps end to end: React front ends, Node.js APIs and real-time streaming.',
    skills: ['React.js', 'React Native', 'Next.js', 'Vite', 'Expo', 'Tailwind CSS', 'Node.js / Express', 'REST APIs', 'SSE / WebSockets'],
    icon: Layout,
    color: '#CCFF00',
    actionLabel: 'Render Client Tree',
  },
];

export const SkillsCanvas: React.FC = () => {

  // Header Elements






  return (
    <section
      className="relative pt-2 pb-4 sm:pt-4 sm:pb-6 w-full scroll-mt-16" 
      id="skills"
    >

      {/* 4. MAIN CONTENT DOM (Kept in layout; measured then revealed) */}
      <div className="flex flex-col gap-8 relative z-10">
        
        {/* SECTION HEADER */}
        <div className="space-y-3 max-w-3xl">
          <h2
            className="reveal text-3xl sm:text-5xl font-bold tracking-tight text-white leading-tight inline-block"
          >
            Technologies &amp; Tools
          </h2>

          <p
            className="reveal text-zinc-300 text-sm sm:text-base leading-relaxed"
          >
            Languages, frameworks, and developer tools I work with across systems engineering, AI pipelines, and application development.
          </p>
        </div>

        {/* SKILL TRAYS GRID */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-5 pt-2">
          {SKILL_TRAYS.map((tray) => {
            const Icon = tray.icon;
            return (
              <div 
                key={tray.id}
                className="reveal-tilt relative"
              >
                <div className="relative p-6 sm:p-7 rounded-2xl bg-kiwi-surface/85 border border-kiwi-border hover:border-kiwi/50 transition-colors duration-300 flex flex-col gap-4 shadow-xl overflow-hidden h-full group">
                  
                  {/* TRAY HEADER */}
                  <div className="flex items-start gap-4">
                    <div 
                      className="w-10 h-10 rounded-xl bg-black border flex items-center justify-center shrink-0 shadow-md"
                      style={{ borderColor: `${tray.color}40` }}
                    >
                      <Icon size={18} style={{ color: tray.color }} />
                    </div>

                    <div className="flex-1 min-w-0">
                      <h3 className="text-lg sm:text-xl font-bold text-white tracking-tight group-hover:text-kiwi transition-colors">
                        {tray.title}
                      </h3>
                    </div>
                  </div>

                  {/* TRAY SPEC */}
                  <div>
                    <p className="text-xs sm:text-sm text-zinc-400 leading-relaxed font-normal">
                      {tray.description}
                    </p>
                  </div>

                  {/* AUTO-LAYOUT SKILL PILLS */}
                  <div className="mt-auto flex flex-wrap items-center gap-2 pt-3 border-t border-kiwi-border/60 relative">
                    {tray.skills.map((skill) => (
                      <span 
                        key={skill}
                        className="px-2.5 py-1 text-xs font-mono rounded-lg bg-black/90 border border-zinc-800 text-zinc-300 font-medium shadow-sm hover:border-kiwi hover:text-white transition-colors"
                      >
                        {skill}
                      </span>
                    ))}
                  </div>

                </div>
              </div>
            );
          })}
        </div>

      </div>
    </section>
  );
};
