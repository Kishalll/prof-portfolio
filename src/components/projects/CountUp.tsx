import React, { useEffect, useRef, useState } from 'react';
import { usePrefersReducedMotion } from '../../hooks/usePrefersReducedMotion';

interface CountPlan {
  from: number;
  to: number;
  render: (n: number) => string;
}

const fmt = (n: number, sample: string) => n.toFixed((sample.split('.')[1] || '').length);

/**
 * How to animate a metric string, keeping its prefix/suffix:
 *  "400+" → 0..400, "2.1K+" → 0.0..2.1, "<20ms" → 0..20,
 *  "8s → <2s" → the right side counts DOWN from the left number (8 → 2).
 * Strings without a usable number ("Live", "0–50") stay static.
 */
export function planCount(value: string): CountPlan | null {
  const arrow = value.match(/^(.*→\s*)(\D*)(\d+(?:\.\d+)?)(.*)$/);
  if (arrow) {
    const from = parseFloat(value);
    if (Number.isNaN(from)) return null;
    return { from, to: parseFloat(arrow[3]), render: (n) => `${arrow[1]}${arrow[2]}${fmt(n, arrow[3])}${arrow[4]}` };
  }
  const m = value.match(/^(\D*)(\d+(?:\.\d+)?)(.*)$/);
  if (!m) return null;
  const to = parseFloat(m[2]);
  if (!to) return null;
  return { from: 0, to, render: (n) => `${m[1]}${fmt(n, m[2])}${m[3]}` };
}

/** A metric value that counts up (or down) once, the first time it scrolls into view. */
export const CountUp: React.FC<{ value: string }> = ({ value }) => {
  const ref = useRef<HTMLSpanElement>(null);
  const reduced = usePrefersReducedMotion();
  const [text, setText] = useState(value);

  useEffect(() => {
    const el = ref.current;
    const plan = planCount(value);
    if (!el || reduced || !plan) return;

    setText(plan.render(plan.from));
    let raf = 0;
    const io = new IntersectionObserver(
      ([entry]) => {
        if (!entry.isIntersecting) return;
        io.disconnect();
        const t0 = performance.now();
        const step = (now: number) => {
          const p = Math.min(1, (now - t0) / 1200);
          const eased = 1 - Math.pow(1 - p, 3);
          setText(plan.render(plan.from + (plan.to - plan.from) * eased));
          if (p < 1) raf = requestAnimationFrame(step);
        };
        raf = requestAnimationFrame(step);
      },
      { threshold: 0.6 }
    );
    io.observe(el);
    return () => {
      io.disconnect();
      cancelAnimationFrame(raf);
      setText(value);
    };
  }, [value, reduced]);

  return (
    <>
      <span className="sr-only">{value}</span>
      <span ref={ref} aria-hidden="true">
        {text}
      </span>
    </>
  );
};
