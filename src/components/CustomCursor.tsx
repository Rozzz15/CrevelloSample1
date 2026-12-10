import React, { useEffect, useRef, useState } from 'react';
import { gsap, isFinePointer, prefersReducedMotion } from '../lib/motion';

export const CustomCursor: React.FC = () => {
  const cursorRef = useRef<HTMLDivElement>(null);
  const [enabled, setEnabled] = useState(false);
  const [label, setLabel] = useState<string>('');
  const [surface, setSurface] = useState<'dark' | 'gold'>('dark');
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const check = () => {
      setEnabled(isFinePointer() && !prefersReducedMotion());
    };
    check();

    const mqPointer = window.matchMedia('(pointer: fine)');
    const mqMotion = window.matchMedia('(prefers-reduced-motion: reduce)');
    mqPointer.addEventListener('change', check);
    mqMotion.addEventListener('change', check);
    return () => {
      mqPointer.removeEventListener('change', check);
      mqMotion.removeEventListener('change', check);
    };
  }, []);

  useEffect(() => {
    if (!enabled || !cursorRef.current) return;

    const el = cursorRef.current;
    const xTo = gsap.quickTo(el, 'x', { duration: 0.28, ease: 'power3.out' });
    const yTo = gsap.quickTo(el, 'y', { duration: 0.28, ease: 'power3.out' });

    const onMove = (e: MouseEvent) => {
      setVisible(true);
      xTo(e.clientX);
      yTo(e.clientY);

      const target = e.target as HTMLElement | null;
      if (!target) return;

      const cursorNode = target.closest('[data-cursor]') as HTMLElement | null;
      const nextLabel = cursorNode?.getAttribute('data-cursor') || '';
      setLabel(nextLabel);

      const surfaceNode = target.closest('[data-surface]') as HTMLElement | null;
      const nextSurface = (surfaceNode?.getAttribute('data-surface') as 'dark' | 'gold') || 'dark';
      setSurface(nextSurface);
    };

    const onLeave = () => {
      setVisible(false);
      setLabel('');
    };

    window.addEventListener('mousemove', onMove, { passive: true });
    document.documentElement.addEventListener('mouseleave', onLeave);

    return () => {
      window.removeEventListener('mousemove', onMove);
      document.documentElement.removeEventListener('mouseleave', onLeave);
    };
  }, [enabled]);

  if (!enabled) return null;

  const isActive = Boolean(label);
  const onGold = surface === 'gold';

  return (
    <div
      ref={cursorRef}
      aria-hidden="true"
      className="fixed top-0 left-0 z-[120] pointer-events-none select-none will-change-transform -translate-x-1/2 -translate-y-1/2"
      style={{ opacity: visible ? 1 : 0, transition: 'opacity 220ms ease' }}
    >
      <div
        className={`flex items-center justify-center rounded-full transition-all duration-300 ease-[cubic-bezier(0.16,1,0.3,1)] ${
          isActive
            ? `px-4 py-2 min-w-[68px] h-[68px] ${
                onGold
                  ? 'bg-[#141516] text-[#F7F7F7] border border-[#141516]'
                  : 'bg-[#C9A85C] text-[#141516] border border-[#C9A85C]'
              }`
            : `w-2.5 h-2.5 ${
                onGold ? 'bg-[#141516]/80' : 'bg-[#C9A85C]/90'
              }`
        }`}
      >
        {isActive && (
          <span className="font-display text-[10px] font-bold uppercase tracking-[0.18em] whitespace-nowrap">
            {label}
          </span>
        )}
      </div>
    </div>
  );
};
