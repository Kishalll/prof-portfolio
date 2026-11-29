import React, { useEffect, useLayoutEffect, useRef, useState } from 'react';
import { 
  Github, 
  ExternalLink,
} from 'lucide-react';
import { gsap, ScrollTrigger, waitForFontsAndLayout } from '../../animation/motionUtils';
import { buildText, buildBlock, createTargetTrigger } from '../../animation/builders';
import { useChoreographer } from '../../animation/ChoreographerContext';
import { useSectionChoreographer, ChoreographerLayer } from '../../animation/CursorChoreographer';
import { GuideLines } from '../canvas/overlays';

interface ProjectsCanvasProps {
  buildKey?: number;
}

interface ProjectData {
  id: string;
  name: string;
  tagline: string;
  /** One or two sentences: the only paragraph on the card */
  overview: string;
  /** Pipeline stages: short label on the node, text shown when the stage is active */
  details: { label: string; text: string }[];
  /** Key features: short bold title + one sentence */
  features?: { title: string; text: string }[];
  /** Headline numbers shown as stat tiles */
  metrics?: { value: string; label: string }[];
  tech: string[];
  link?: string;
  isExternal?: boolean;
  /** Button text for external links (defaults to "Web Store") */
  linkLabel?: string;
  span?: string;
  actionLabel: string;
}

const PROJECTS_DATA: ProjectData[] = [
  {
    id: 'ai-trains-ai',
    name: 'AI-Trains-AI',
    tagline: 'Role-Locked AI Assistant Framework: Synthetic Training, Layered Defenses, Local RAG',
    overview: "Turns small open models (Qwen2.5 1.5B/3B) into assistants locked to a single role. A teacher model writes the training data, LoRA fine-tunes the student, and every message passes a layered defense stack before anything reaches the user.",
    details: [
      { label: "Guards", text: "Input guardrails reject overlong input, regional scripts, transliterated slang, jailbreak and DAN patterns, and off-topic questions, with an instant refusal that never reaches the model." },
      { label: "Reflex", text: "A System-1 engine matches the message against embedded intent examples in under 20ms, handling greetings and policy refusals without generating anything." },
      { label: "Student", text: "The LoRA fine-tuned Qwen2.5 model answers in character, refuses what slipped past the filters, and emits structured tool calls when it needs live data." },
      { label: "RAG", text: "A per-role ChromaDB store injects matching document chunks under strict distance cut-offs, and the model is told to refuse anything the sources don't support." },
      { label: "Filter", text: "The output filter redacts system-prompt leaks, replaces made-up phone numbers, and enforces role-specific blocklists." },
      { label: "Stream", text: "FastAPI streams the answer over SSE. If a tool call is detected, the first pass is held back, the tool runs, and only the final answer streams." },
    ],
    features: [
      { title: "Teacher → student training", text: "Teacher models (Ollama, NVIDIA NIM, Gemini, OpenAI) generate QA, refusal and jailbreak examples to train on." },
      { title: "Hardware-aware fine-tuning", text: "4-bit QLoRA on CUDA GPUs, float32 oneDNN LoRA on CPU to avoid bfloat16 slowdowns." },
      { title: "KV-cache pre-warming", text: "Documents and prompts are preloaded into Ollama, cutting the first CPU reply from ~8s to under 2s (0.4s on GPU)." },
      { title: "Built-in pentest suite", text: "Fires 50+ adversarial attack patterns at every defense layer and reports what got through." },
    ],
    metrics: [
      { value: '8s → <2s', label: 'first reply on CPU' },
      { value: '<20ms', label: 'reflex layer' },
      { value: '50+', label: 'attacks in pentest suite' },
    ],
    tech: ['Python', 'PyTorch', 'LoRA/QLoRA', 'Ollama', 'ChromaDB', 'FastAPI', 'Qwen2.5', 'SQLite'],
    link: 'https://github.com/Kishalll/ai-trains-ai',
    span: 'md:col-span-2',
    actionLabel: 'Train AI Weights',
  },
  {
    id: 'bookfair',
    name: 'Official BookFair Portal',
    tagline: "VIT Chennai's Official Book-Fair Platform: Security, Deployment & Testing",
    overview: "VIT Chennai's official book-fair platform, used by 400+ students and staff. I owned its security, networking, deployment and testing.",
    details: [
      { label: "Edge", text: "Caddy terminates HTTPS and separates a public portal from a campus-only staff portal, with a strict Content Security Policy." },
      { label: "Bots", text: "Cloudflare Turnstile stops automated sign-ups and form spam." },
      { label: "Limits", text: "IPv4/IPv6 rate limiting plus defenses against slow-request attacks and Excel zip bombs in uploads." },
      { label: "Auth", text: "Login lockouts, session timeouts and account-enumeration protection, with every auth event audit-logged." },
      { label: "Ops", text: "Runs as NSSM services with startup safety checks and nightly PostgreSQL backups." },
    ],
    features: [
      { title: "Tested like an attacker", text: "11 security and end-to-end test files (~5.9K lines) cover load, timing, race conditions and Playwright flows." },
      { title: "Fails safe", text: "Startup safety checks keep a misconfigured server from booting, and every auth event is audit-logged." },
    ],
    metrics: [
      { value: '400+', label: 'active users' },
      { value: '2.1K+', label: 'book requests' },
      { value: '5.9K', label: 'lines of security tests' },
    ],
    tech: ['Node.js', 'PostgreSQL', 'Caddy', 'React', 'Cloudflare Turnstile', 'Playwright'],
    span: 'col-span-1',
    actionLabel: 'Harden Deployment',
  },
  {
    id: 'hyprpilot',
    name: 'HyprPilot',
    tagline: 'Offline Terminal AI Assistant & Coding Agent for Hyprland',
    overview: "A fully offline terminal assistant for Hyprland. It answers config questions from real docs and dotfiles, and can safely edit configs, write scripts and run commands.",
    details: [
      { label: "Route", text: "Each query is classified twice, Hyprland or coding (100+ keywords) and question or action, with /agent, /chat, /hypr and /code overrides." },
      { label: "Retrieve", text: "Hyprland queries pull context from a FAISS index over the Hyprland wiki and HyDE, end-4 and ML4W dotfiles, ranked by source priority." },
      { label: "Agent", text: "In agent mode a local qwen2.5-coder:3b works through a tool-call loop: read files, write files, run commands, one step at a time." },
      { label: "Guard", text: "No blind writes: it must look up the window class and read the config before editing, and every write or command waits for your OK." },
      { label: "Validate", text: "New code is syntax-checked before it runs: Python, C, C++, JavaScript, Go, Rust, Bash, JSON and YAML." },
    ],
    features: [
      { title: "Grounded answers", text: "Replies use real config syntax from curated docs instead of hallucinated options." },
      { title: "Mode-filtered memory", text: "Agent history never leaks into Q&A mode, and readline history persists across sessions." },
    ],
    metrics: [
      { value: '100%', label: 'offline after setup' },
      { value: '4', label: 'curated datasets' },
      { value: '9', label: 'languages syntax-checked' },
    ],
    tech: ['Python', 'Bash', 'Ollama', 'FAISS', 'sentence-transformers', 'Linux'],
    link: 'https://github.com/Kishalll/hypr-pilot',
    span: 'col-span-1',
    actionLabel: 'Assemble CLI Agent',
  },
  {
    id: 'threatlens',
    name: 'ThreatLens',
    tagline: 'Cryptographic Image Verification, AI Scam Detection & Breach Alerts',
    overview: "An Android safety app that proves whether a photo was edited and who signed it, scans incoming messages for scams, and watches for your accounts in data breaches.",
    details: [
      { label: "Identity", text: "On first launch the phone creates a P-256 ECDSA key pair, and a Cloudflare Workers + D1 registry issues it a device certificate, like HTTPS but for phones." },
      { label: "Hash", text: "Protecting a photo computes a SHA-256 hash of its pixels and a perceptual dHash of what it looks like." },
      { label: "Mark", text: "A 128-bit watermark (lookup ID + perceptual hash) is hidden in the image's DCT frequency data. It's invisible and survives JPEG saves." },
      { label: "Sign", text: "The device signs the hashes, certificate and timestamp, then uploads the payload to the cloud image registry." },
      { label: "Verify", text: "Five checks (watermark, tamper, master cert, signature, revocation) return a verdict like AUTHENTIC, TAMPERED, CLONE_APP or REVOKED." },
    ],
    features: [
      { title: "Background scam scanner", text: "Reads WhatsApp, SMS, Telegram and Gmail notifications even when closed; NVIDIA NIM flags scams tuned for UPI, OTP and KYC fraud in Indian languages." },
      { title: "Breach monitor", text: "XposedOrNot and LeakCheck checks every 6–24 hours, with AI-written recovery steps." },
    ],
    metrics: [
      { value: '5', label: 'checks per verification' },
      { value: '128-bit', label: 'invisible watermark' },
      { value: '4', label: 'message apps scanned' },
    ],
    tech: ['TypeScript', 'React Native', 'Expo', 'Cloudflare Workers', 'D1', 'NVIDIA NIM', 'SQLite'],
    link: 'https://github.com/Kishalll/threat-lens',
    span: 'col-span-1',
    actionLabel: 'Verify Threat Model',
  },
  {
    id: 'fastfrwd',
    name: 'FastFrwd',
    tagline: 'AI Tutor for Entire YouTube Playlists and Your Documents',
    overview: "Paste a YouTube playlist (100+ videos) plus your PDFs, and an AI tutor teaches you the material, naming the video or document behind every answer.",
    details: [
      { label: "Fetch", text: "yt-dlp lists the playlist and downloads subtitles only, no video, then parses and de-duplicates the captions." },
      { label: "Parse", text: "PDF, DOCX, TXT and Markdown are parsed too, telling searchable, scanned and empty PDFs apart." },
      { label: "Chunk", text: "A recursive splitter cuts text into ~512-token chunks with ~100-token overlap, each tagged with its source." },
      { label: "Embed", text: "Chunks are embedded in batches with NVIDIA nv-embedqa-e5-v5 and stored locally, so answers stay fast." },
      { label: "Teach", text: "Each question pulls the top 8 chunks by cosine similarity and Llama 3.3 70B streams a step-by-step lesson in the student's language." },
    ],
    features: [
      { title: "Teaches, not just answers", text: "Explains from the basics, asks check-in questions and works through practice problems." },
      { title: "Resilient indexing", text: "Cancel mid-way, retry failed videos, and duplicate videos are never indexed twice." },
      { title: "Free and local", text: "Runs on your machine with your own NVIDIA key, and the index is stored locally." },
    ],
    metrics: [
      { value: '100+', label: 'videos per playlist' },
      { value: '70B', label: 'Llama 3.3 tutor' },
      { value: '4', label: 'document formats' },
    ],
    tech: ['Node.js', 'Express', 'Vite', 'SSE', 'NVIDIA NIM', 'yt-dlp', 'RAG'],
    link: 'https://github.com/Kishalll/fastfrwd',
    span: 'col-span-1',
    actionLabel: 'Mount Vector RAG',
  },
  {
    id: 'promptwars',
    name: 'PromptWars',
    tagline: 'Real-Time Multiplayer Prompt Battles Scored by a Local LLM',
    overview: "Two players get the same hidden target and 30 seconds to describe it. A local model scores whose prompt comes closest, round after round.",
    details: [
      { label: "Queue", text: "Players join a matchmaking queue and the first two are paired into a match over Socket.IO." },
      { label: "Target", text: "Both players get the same target subject, such as 'a futuristic city'." },
      { label: "Round", text: "A synchronized 30-second server timer runs, ends early once both submit, and handles disconnects and timeouts." },
      { label: "Score", text: "nomic-embed-text compares each prompt to the target by cosine similarity, with a qwen2.5:3b judge as fallback; similarity maps to 0–50 points." },
      { label: "Rank", text: "Scores broadcast live to both players and persist in a SQLite leaderboard." },
    ],
    features: [
      { title: "LAN party ready", text: "Host on one machine and anyone on the same network can join from a browser." },
    ],
    metrics: [
      { value: '30s', label: 'per round' },
      { value: '0–50', label: 'points per prompt' },
      { value: '100%', label: 'local scoring' },
    ],
    tech: ['Next.js 15', 'Node.js', 'Express', 'Socket.IO', 'SQLite', 'Ollama'],
    link: 'https://github.com/Kishalll/PromptWars',
    span: 'col-span-1',
    actionLabel: 'Build Arena Layout',
  },
  {
    id: 'egateway',
    name: 'eGateway Extension',
    tagline: 'Automatic Library-Proxy Access to Research Portals for VIT Chennai',
    overview: "A published Chrome extension: open a paper on IEEE Xplore, ScienceDirect, JSTOR or 12 other portals and it routes you through the VIT Chennai library proxy automatically.",
    details: [
      { label: "Detect", text: "The webNavigation API catches visits to 15 supported research portals before the page loads." },
      { label: "Rewrite", text: "A conversion engine rewrites the URL into its eGateway proxy form and keeps the target across proxy sub-domains." },
      { label: "Login", text: "If you aren't signed in, you go through the institutional login once and land straight on the paper." },
      { label: "Alive", text: "A Chrome alarm pings the session every 5 minutes and re-checks after sleep or long idle." },
      { label: "Expiry", text: "Cookie diffing catches expired sessions and ghost logins, and shows a notification instead of a broken page." },
    ],
    features: [
      { title: "Zero extra clicks", text: "Nothing to open or toggle: click a paper link as usual and it opens through the library." },
    ],
    metrics: [
      { value: 'Live', label: 'on the Chrome Web Store' },
      { value: '15', label: 'research portals' },
      { value: '5 min', label: 'session keep-alive' },
    ],
    tech: ['JavaScript', 'Manifest V3', 'webNavigation', 'Alarms API', 'Storage API'],
    link: 'https://chromewebstore.google.com/detail/ajapkokgpikmgcoehejlhccjjgmhfblp?utm_source=item-share-cb',
    isExternal: true,
    span: 'col-span-1',
    actionLabel: 'Mount Proxy Engine',
  },
];

/**
 * Animated architecture strip: one node per stage, a data dot flowing along the track, and the
 * active stage's explanation underneath. It steps through the stages on its own until the visitor
 * picks one (hover, focus or tap), so the card explains itself without a wall of text.
 */
const ProjectPipeline: React.FC<{ id: string; stages: { label: string; text: string }[] }> = ({ id, stages }) => {
  const { prefersReducedMotion } = useChoreographer();
  const [active, setActive] = useState(0);
  const [pinned, setPinned] = useState(false);
  const n = stages.length;

  useEffect(() => {
    if (pinned || prefersReducedMotion) return;
    const t = window.setInterval(() => setActive((a) => (a + 1) % n), 2800);
    return () => window.clearInterval(t);
  }, [pinned, prefersReducedMotion, n]);

  const pick = (i: number) => {
    setActive(i);
    setPinned(true);
  };
  // Track runs between the first and last node centres
  const inset = `${50 / n}%`;
  const progress = n > 1 ? (active / (n - 1)) * 100 : 0;

  return (
    <div>
      <div className="relative grid gap-1.5" style={{ gridTemplateColumns: `repeat(${n}, minmax(0, 1fr))` }}>
        <div className="absolute top-1/2 -translate-y-1/2 h-px bg-ice/30" style={{ left: inset, right: inset }} aria-hidden="true">
          <div className="absolute inset-y-0 left-0 bg-kiwi transition-[width] duration-500 ease-out" style={{ width: `${progress}%` }} />
          <span className="absolute top-1/2 -translate-y-1/2 -translate-x-1/2 w-1.5 h-1.5 rounded-full bg-kiwi motion-safe:animate-pipe-flow motion-reduce:hidden" />
        </div>
        {stages.map((st, i) => {
          const on = i === active;
          const done = i < active;
          return (
            <button
              key={st.label}
              type="button"
              onMouseEnter={() => pick(i)}
              onFocus={() => pick(i)}
              onClick={() => pick(i)}
              aria-pressed={on}
              aria-controls={`${id}-stage`}
              className={`relative z-10 h-8 rounded-lg border font-mono text-[11px] font-medium transition-colors duration-300 truncate px-1 ${
                on
                  ? 'bg-kiwi text-black border-kiwi'
                  : done
                    ? 'bg-black text-kiwi border-kiwi/50'
                    : 'bg-black text-zinc-400 border-ice/40 hover:text-white hover:border-ice'
              }`}
            >
              <span className="sm:hidden">{String(i + 1).padStart(2, '0')}</span>
              <span className="hidden sm:inline">{st.label}</span>
            </button>
          );
        })}
      </div>
      <div id={`${id}-stage`} aria-live="polite" className="mt-3 grid text-sm text-zinc-300 leading-relaxed">
        {stages.map((st, i) => (
          <p
            key={st.label}
            aria-hidden={i !== active}
            className={`[grid-area:1/1] transition-opacity duration-300 ${i === active ? 'visible opacity-100' : 'invisible opacity-0'}`}
          >
            <span className="font-mono text-[11px] uppercase tracking-wider text-ice mr-2">
              {String(i + 1).padStart(2, '0')} · {st.label}
            </span>
            {st.text}
          </p>
        ))}
      </div>
    </div>
  );
};

export const ProjectsCanvas: React.FC<ProjectsCanvasProps> = ({ buildKey = 0 }) => {
  const containerRef = useRef<HTMLElement>(null);
  const { isMobile, skipBuild, rebuildOnReentry } = useChoreographer();

  // Header Elements
  const headerTitleRef = useRef<HTMLHeadingElement>(null);
  const headerDescRef = useRef<HTMLParagraphElement>(null);

  // One ref per project card (keep in sync with PROJECTS_DATA)
  const cardRefs = [
    useRef<HTMLDivElement>(null),
    useRef<HTMLDivElement>(null),
    useRef<HTMLDivElement>(null),
    useRef<HTMLDivElement>(null),
    useRef<HTMLDivElement>(null),
    useRef<HTMLDivElement>(null),
    useRef<HTMLDivElement>(null),
  ];

  // Pool-managed autonomous cursor choreographer
  const { agents, assign, releaseAll } = useSectionChoreographer(isMobile);

  const initialStyle = skipBuild ? undefined : { opacity: 0, visibility: 'hidden' as const };

  useLayoutEffect(() => {
    if (skipBuild) return;
    const container = containerRef.current;
    if (!container) return;

    const ctx = gsap.context(() => {
      gsap.set(
        [
          headerTitleRef.current,
          headerDescRef.current,
          ...cardRefs.map((r) => r.current),
        ].filter(Boolean),
        { autoAlpha: 0 }
      );
      agents.forEach((agent) => {
        if (agent.cursorRef.current) gsap.set(agent.cursorRef.current, { autoAlpha: 0 });
        if (agent.boxRef.current) gsap.set(agent.boxRef.current, { autoAlpha: 0 });
      });
    }, container);

    return () => ctx.revert();
  }, [buildKey, skipBuild]);

  useEffect(() => {
    const container = containerRef.current;
    if (!container) return;

    let isCancelled = false;

    const ctx = gsap.context(() => {
      const initScrollBuild = async () => {
        await waitForFontsAndLayout();
        if (isCancelled || !container) return;

        const allContentElements = [
          headerTitleRef.current,
          headerDescRef.current,
          ...cardRefs.map((r) => r.current),
        ].filter(Boolean) as HTMLElement[];

        if (skipBuild) {
          gsap.set(allContentElements, { autoAlpha: 1, y: 0, scale: 1 });
          return;
        }

        ctx.add(() => {
          // 0. Red Ruler onToggle
          const rulerEl = container.querySelector('.bg-\\[\\#FF3B30\\]');
          if (rulerEl) {
            gsap.set(rulerEl, { scaleY: 0, transformOrigin: 'top center', autoAlpha: 0 });
            ScrollTrigger.create({
              trigger: container,
              start: 'top bottom',
              end: 'bottom top',
              onToggle: (self) => {
                gsap.to(rulerEl, {
                  scaleY: self.isActive ? 1 : 0,
                  autoAlpha: self.isActive ? 0.85 : 0,
                  duration: 0.6,
                  ease: 'power2.out',
                });
              },
            });
          }

          // 1. Target: Header Title (SplitText typing)
          if (headerTitleRef.current) {
            const agent = assign({ target: headerTitleRef.current, label: 'Type Title', isHeadline: true, isIBeam: true });
            const tl = gsap.timeline({ paused: true });
            const { reset } = buildText(tl, {
              containerEl: container,
              targetEl: headerTitleRef.current,
              agent,
              agentIndex: 0,
              isHeadline: true,
              isMobile,
            });
            createTargetTrigger(headerTitleRef.current, tl, reset, {
              rebuildOnReentry,
              staggerDelay: 0.08,
            });
          }

          // 2. Target: Header Desc (SplitText typing)
          if (headerDescRef.current) {
            const agent = assign({ target: headerDescRef.current, label: 'Format Bio', isParagraph: true, isIBeam: true });
            const tl = gsap.timeline({ paused: true });
            const { reset } = buildText(tl, {
              containerEl: container,
              targetEl: headerDescRef.current,
              agent,
              agentIndex: 1,
              isParagraph: true,
              isMobile,
            });
            createTargetTrigger(headerDescRef.current, tl, reset, {
              rebuildOnReentry,
              staggerDelay: 0.14,
            });
          }

          // 3. Targets: 5 Project Cards
          cardRefs.forEach((cRef, idx) => {
            const cardEl = cRef.current;
            if (!cardEl) return;
            const proj = PROJECTS_DATA[idx];
            const agent = assign({ target: cardEl, label: proj.actionLabel });
            const tl = gsap.timeline({ paused: true });
            const { reset } = buildBlock(tl, {
              containerEl: container,
              targetEl: cardEl,
              agent,
              agentIndex: 2 + (idx % 5),
              isMobile,
            });

            createTargetTrigger(cardEl, tl, reset, {
              rebuildOnReentry,
              staggerDelay: (idx % 2) * 0.08,
            });
          });
        });

        ScrollTrigger.refresh();
      };

      initScrollBuild();
    }, container);

    return () => {
      isCancelled = true;
      releaseAll();
      ctx.revert();
    };
  }, [buildKey, skipBuild, isMobile, rebuildOnReentry]);

  return (
    <section 
      ref={containerRef}
      className="relative pt-2 pb-4 sm:pt-4 sm:pb-6 w-full scroll-mt-16" 
      id="projects"
    >
      {/* 1. GUIDELINES OVERLAY LAYER */}
      <GuideLines
        showRuler={!isMobile}
        rulerOffset={isMobile ? 12 : 28}
      />

      {/* 2. POOL-MANAGED AUTONOMOUS CURSOR & SELECTION BOX OVERLAYS */}
      <ChoreographerLayer agents={agents} />

      {/* 4. MAIN CONTENT DOM (Kept in layout; measured then revealed) */}
      <div className="flex flex-col gap-8 relative z-10">
        
        {/* SECTION HEADER */}
        <div className="space-y-3 max-w-3xl">
          <h2 
            ref={headerTitleRef}
            style={initialStyle}
            className="text-3xl sm:text-5xl font-bold tracking-tight text-white leading-tight inline-block"
          >
            Featured Projects
          </h2>

          <p 
            ref={headerDescRef}
            style={initialStyle}
            className="text-zinc-300 text-sm sm:text-base leading-relaxed"
          >
            Systems software, local AI tools, mobile security applications, and browser extensions built for real-world use.
          </p>
        </div>

        {/* PROJECTS GRID */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-5 pt-2">
          {PROJECTS_DATA.map((project, idx) => {
            return (
              <div 
                key={project.id}
                ref={cardRefs[idx]}
                style={initialStyle}
                className={`relative ${project.span || 'col-span-1'}`}
              >
                <div className="relative p-6 sm:p-7 rounded-2xl bg-kiwi-surface/85 border border-kiwi-border hover:border-kiwi/50 transition-all duration-300 flex flex-col gap-5 shadow-xl overflow-hidden h-full group">
                  
                  {/* ARCHITECTURE HEADER */}
                  <div className="flex items-start justify-between gap-4">
                    <h3 className="text-xl sm:text-2xl font-bold text-white tracking-tight group-hover:text-kiwi transition-colors self-center">
                      {project.name}
                    </h3>

                    {/* Action link */}
                    {project.link && (
                    <a
                      href={project.link}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="p-2.5 rounded-xl bg-black/80 border border-kiwi-border text-zinc-400 hover:text-black hover:bg-kiwi hover:border-kiwi transition-all duration-200 shrink-0 shadow-md flex items-center gap-1.5 text-xs font-semibold relative"
                      aria-label={`Open ${project.name} ${project.isExternal ? 'site' : 'repository'}`}
                    >
                      {project.isExternal ? (
                        <>
                          <span className="hidden sm:inline">{project.linkLabel ?? 'Web Store'}</span>
                          <ExternalLink size={15} />
                        </>
                      ) : (
                        <>
                          <span className="hidden sm:inline">Source</span>
                          <Github size={15} />
                        </>
                      )}
                    </a>
                    )}
                  </div>

                  {/* PITCH: tagline, one short paragraph, headline numbers */}
                  <div className="space-y-3">
                    <p className="text-xs sm:text-[13px] font-mono font-medium text-kiwi/90 leading-snug">
                      {project.tagline}
                    </p>
                    <p className="text-sm sm:text-[15px] text-zinc-300 leading-relaxed">{project.overview}</p>
                    {project.metrics && (
                      <dl className="grid grid-cols-1 sm:grid-cols-3 gap-2 pt-1">
                        {project.metrics.map((m) => (
                          <div key={m.label} className="flex items-baseline gap-3 sm:block rounded-xl bg-black/70 border border-zinc-800/80 px-3 py-2.5">
                            <dt className="sr-only">{m.label}</dt>
                            <dd className="font-display text-lg sm:text-2xl font-bold text-white leading-none tracking-tight whitespace-nowrap">{m.value}</dd>
                            <dd className="sm:mt-1.5 text-[11px] font-mono text-zinc-500 leading-tight">{m.label}</dd>
                          </div>
                        ))}
                      </dl>
                    )}
                  </div>

                  {/* HOW IT WORKS: animated architecture */}
                  <div>
                    <p className="mb-2.5 text-[11px] font-mono uppercase tracking-wider text-zinc-500">How it works</p>
                    <ProjectPipeline id={project.id} stages={project.details} />
                  </div>

                  {/* HIGHLIGHTS: the features worth knowing about */}
                  {project.features && (
                    <div>
                      <p className="mb-2.5 text-[11px] font-mono uppercase tracking-wider text-zinc-500">Highlights</p>
                      <ul className={`grid gap-x-6 gap-y-2.5 ${project.span === 'md:col-span-2' ? 'md:grid-cols-2' : ''}`}>
                        {project.features.map((f) => (
                          <li key={f.title} className="flex gap-2.5 text-sm leading-relaxed">
                            <span className="mt-[0.55rem] w-1.5 h-1.5 shrink-0 rounded-full bg-kiwi" aria-hidden="true" />
                            <span className="text-zinc-400">
                              <span className="font-semibold text-white">{f.title}.</span> {f.text}
                            </span>
                          </li>
                        ))}
                      </ul>
                    </div>
                  )}

                  {/* TECH STACK TAGS */}
                  <div className="mt-auto flex flex-wrap items-center gap-1.5 pt-3 border-t border-kiwi-border/60 relative">
                    {project.tech.map((t) => (
                      <span 
                        key={t}
                        className="px-2 py-0.5 text-[11px] font-mono rounded bg-black/90 border border-zinc-800 text-zinc-300 font-medium shadow-sm hover:border-kiwi hover:text-white transition-colors"
                      >
                        {t}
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
