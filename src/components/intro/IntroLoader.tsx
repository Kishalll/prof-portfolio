import { useEffect, useRef, useState } from 'react';
import { globalLenis } from '../../hooks/useLenis';

const ZOOM_EASE = 'cubic-bezier(.7,0,.2,1)';
const STAGES = ['Data', 'Train', 'Deploy'];
const NODE_X = [40, 150, 260]; // node centres in the 300×80 viewBox
const LINE_LEN = NODE_X[2] - NODE_X[0];

/** Resolves when the hero photo has loaded (or failed), so the hero appears complete. */
function heroImageReady(): Promise<void> {
  const img = document.querySelector<HTMLImageElement>('#hero img');
  if (!img || img.complete) return Promise.resolve();
  return new Promise((resolve) => {
    img.addEventListener('load', () => resolve(), { once: true });
    img.addEventListener('error', () => resolve(), { once: true });
  });
}

/** Plays on every page load, except for visitors who asked the OS for reduced motion. */
const shouldShow = () => !window.matchMedia('(prefers-reduced-motion: reduce)').matches;

/**
 * First-visit loading screen, "pipeline pulse": three nodes (Data → Train → Deploy) light up as a
 * line connects them, a pulse runs down the line, then — once fonts and the hero photo are
 * ready — the pipeline zooms toward the viewer and fades while the black backdrop dissolves into
 * the hero. Plays on every load; any click/key skips it, and reduced-motion visitors never see it.
 */
export const IntroLoader = () => {
  const [show, setShow] = useState(shouldShow);
  const rootRef = useRef<HTMLDivElement>(null);
  const svgRef = useRef<SVGSVGElement>(null);

  useEffect(() => {
    const root = rootRef.current;
    const svg = svgRef.current;
    if (!show || !root || !svg) return;

    const line = svg.querySelector<SVGPathElement>('.pl-line')!;
    const nodes = Array.from(svg.querySelectorAll<SVGCircleElement>('.pl-node'));
    const pulse = svg.querySelector<SVGCircleElement>('.pl-pulse')!;

    let finished = false;
    const html = document.documentElement;
    globalLenis?.stop();
    html.style.overflow = 'hidden';

    const finish = () => {
      if (finished) return;
      finished = true;
      globalLenis?.start();
      html.style.overflow = '';
      setShow(false);
    };
    const skip = () => {
      if (finished) return;
      root.animate([{ opacity: 1 }, { opacity: 0 }], { duration: 250, fill: 'forwards' }).finished.then(finish);
    };
    window.addEventListener('pointerdown', skip);
    window.addEventListener('keydown', skip);

    // Never hold the visitor longer than this, even on a slow connection
    const ready = Promise.race([
      Promise.all([document.fonts?.ready, heroImageReady()]),
      new Promise((r) => setTimeout(r, 2500)),
    ]);

    (async () => {
      // 1. The line connects the nodes; each node lights up as the line reaches it
      line.animate([{ strokeDashoffset: LINE_LEN }, { strokeDashoffset: 0 }], {
        duration: 1000,
        easing: 'linear',
        fill: 'forwards',
      });
      nodes.forEach((node, i) =>
        node.animate(
          [
            { fill: '#050505', stroke: '#3f3f46' },
            { fill: '#CCFF00', stroke: '#CCFF00' },
          ],
          { duration: 200, delay: 60 + i * 480, fill: 'forwards' }
        )
      );
      await new Promise((r) => setTimeout(r, 1100));
      if (finished) return;

      // 2. A pulse runs from Data to Deploy
      await pulse.animate(
        [
          { transform: 'translateX(0)', opacity: 1 },
          { transform: `translateX(${LINE_LEN}px)`, opacity: 1 },
        ],
        { duration: 500, easing: 'ease-in-out', fill: 'forwards' }
      ).finished;
      await ready;
      if (finished) return;

      // 3. Zoom through the pipeline into the hero
      svg.animate(
        [
          { transform: 'scale(1)', opacity: 1 },
          { transform: 'scale(6)', opacity: 0 },
        ],
        { duration: 700, easing: ZOOM_EASE, fill: 'forwards' }
      );
      await root.animate([{ backgroundColor: '#000' }, { backgroundColor: 'rgba(0,0,0,0)' }], {
        duration: 600,
        delay: 100,
        easing: 'ease-out',
        fill: 'forwards',
      }).finished;
      finish();
    })();

    return () => {
      window.removeEventListener('pointerdown', skip);
      window.removeEventListener('keydown', skip);
      if (!finished) {
        globalLenis?.start();
        html.style.overflow = '';
      }
      finished = true; // a re-run (React dev double effect) must not let this run finish the new one
    };
  }, [show]);

  if (!show) return null;

  return (
    // Above the page and header (z-40), below the custom cursor (z-50)
    <div ref={rootRef} className="fixed inset-0 z-[48] flex items-center justify-center bg-black" aria-hidden="true">
      <svg ref={svgRef} viewBox="0 0 300 80" className="w-[min(300px,80vw)] h-auto overflow-visible">
        <path d={`M${NODE_X[0]} 40H${NODE_X[2]}`} stroke="#1f2a10" strokeWidth="2" />
        <path
          className="pl-line"
          d={`M${NODE_X[0]} 40H${NODE_X[2]}`}
          stroke="#CCFF00"
          strokeWidth="2"
          strokeDasharray={LINE_LEN}
          strokeDashoffset={LINE_LEN}
        />
        {STAGES.map((label, i) => (
          <g key={label}>
            <circle className="pl-node" cx={NODE_X[i]} cy="40" r="8" fill="#050505" stroke="#3f3f46" strokeWidth="2" />
            <text x={NODE_X[i]} y="66" textAnchor="middle" fill="#a1a1aa" fontSize="10" fontFamily='"JetBrains Mono", monospace'>
              {label}
            </text>
          </g>
        ))}
        <circle className="pl-pulse" cx={NODE_X[0]} cy="40" r="4" fill="#0D99FF" opacity="0" />
      </svg>
    </div>
  );
};
