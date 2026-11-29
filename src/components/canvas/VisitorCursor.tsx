import { useEffect, useLayoutEffect, useRef, useState } from 'react';
import gsap from 'gsap';

/**
 * The visitor's own cursor.
 *
 * On mouse devices the native pointer is hidden (see index.css) and this neon arrow takes its
 * place, so there is only ever one cursor. It glides after the mouse with a light spring, grows
 * over links/buttons, presses in on click, and steps aside over text fields (where the native
 * I-beam is shown). Touch devices keep their normal behaviour and never see it.
 */
const FIELD_SELECTOR = 'input, textarea, select, [contenteditable="true"]';
const CLICKABLE_SELECTOR = 'a, button, [role="button"], summary, label';

/** Word shown next to the cursor: an explicit data-cursor, else a sensible default for links. */
function labelFor(target: Element): string {
  const tagged = target.closest<HTMLElement>('[data-cursor]');
  if (tagged) return tagged.dataset.cursor || '';
  const link = target.closest<HTMLAnchorElement>('a[href]');
  if (!link) return '';
  const href = link.getAttribute('href') || '';
  if (href.startsWith('mailto:')) return 'Email';
  if (href.startsWith('#')) return 'Go';
  if (href.endsWith('.pdf')) return 'Open';
  return link.target === '_blank' ? 'Open' : '';
}

export const VisitorCursor = () => {
  const [isVisible, setIsVisible] = useState(false);
  const [isHovered, setIsHovered] = useState(false);
  const [isPressed, setIsPressed] = useState(false);
  const [isOverField, setIsOverField] = useState(false);
  const [label, setLabel] = useState('');
  const visibleRef = useRef(false);
  const elRef = useRef<HTMLDivElement>(null);
  const pos = useRef({ x: 0, y: 0 });

  useEffect(() => {
    // Only for real mouse / trackpad pointers
    if (!window.matchMedia('(hover: hover) and (pointer: fine)').matches) return;

    let firstMove = true;

    const handleMouseMove = (e: MouseEvent) => {
      pos.current = { x: e.clientX, y: e.clientY };
      if (firstMove) {
        // Start at the pointer instead of gliding in from the corner
        if (elRef.current) gsap.set(elRef.current, pos.current);
        firstMove = false;
      } else if (elRef.current) {
        gsap.to(elRef.current, { ...pos.current, duration: 0.12, ease: 'power3.out', overwrite: 'auto' });
      }
      if (!visibleRef.current) {
        visibleRef.current = true;
        setIsVisible(true);
      }

      const target = e.target as Element | null;
      if (target && target.closest) {
        setIsOverField(target.closest(FIELD_SELECTOR) !== null);
        setIsHovered(target.closest(CLICKABLE_SELECTOR) !== null);
        setLabel(labelFor(target));
      }
    };

    const handleMouseLeave = () => {
      visibleRef.current = false;
      setIsVisible(false);
    };
    const handleMouseDown = () => setIsPressed(true);
    const handleMouseUp = () => setIsPressed(false);

    window.addEventListener('mousemove', handleMouseMove, { passive: true });
    window.addEventListener('mousedown', handleMouseDown, { passive: true });
    window.addEventListener('mouseup', handleMouseUp, { passive: true });
    document.addEventListener('mouseleave', handleMouseLeave);

    return () => {
      window.removeEventListener('mousemove', handleMouseMove);
      window.removeEventListener('mousedown', handleMouseDown);
      window.removeEventListener('mouseup', handleMouseUp);
      document.removeEventListener('mouseleave', handleMouseLeave);
    };
  }, []);

  // Element mounts on first move: place it at the pointer before paint
  useLayoutEffect(() => {
    if (isVisible && elRef.current) gsap.set(elRef.current, pos.current);
  }, [isVisible]);

  if (!isVisible) return null;

  return (
    <div
      ref={elRef}
      className="fixed top-0 left-0 pointer-events-none z-50 select-none"
      style={{
        marginLeft: '-2px',
        marginTop: '-2px',
        opacity: isOverField ? 0 : 1,
      }}
      aria-hidden="true"
    >
      <svg
        className={`w-5 h-5 origin-top-left transition-transform duration-150 drop-shadow-[0_2px_10px_rgba(204,255,0,0.6)] ${
          isPressed ? 'scale-90' : isHovered ? 'scale-125' : 'scale-100'
        }`}
        viewBox="0 0 24 24"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
      >
        <path
          d="M3 1L21 13.5L13.5 15L9.5 23L6.5 21.5L10.5 14L3 1Z"
          fill="#CCFF00"
          stroke="#000000"
          strokeWidth="1.5"
          strokeLinejoin="round"
        />
      </svg>
      {/* Context label: what a click will do here */}
      <span
        className={`absolute left-5 top-4 px-2 py-0.5 rounded-md bg-kiwi text-black font-mono text-[10px] font-semibold whitespace-nowrap origin-top-left transition-[opacity,transform] duration-150 ${
          label ? 'opacity-100 scale-100' : 'opacity-0 scale-75'
        }`}
      >
        {label}
      </span>
    </div>
  );
};
