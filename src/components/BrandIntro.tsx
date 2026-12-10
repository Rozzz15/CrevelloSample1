import React, { useEffect, useRef, useState } from 'react';
import { gsap, prefersReducedMotion, MOTION } from '../lib/motion';

interface BrandIntroProps {
  onComplete: () => void;
}

const SESSION_KEY = 'crevello_intro_seen_v2';

export const BrandIntro: React.FC<BrandIntroProps> = ({ onComplete }) => {
  const [shouldRender, setShouldRender] = useState<boolean>(() => {
    if (typeof window === 'undefined') return false;
    if (prefersReducedMotion()) return false;
    try {
      return sessionStorage.getItem(SESSION_KEY) !== '1';
    } catch {
      return true;
    }
  });

  const rootRef = useRef<HTMLDivElement>(null);
  const wordmarkRef = useRef<HTMLSpanElement>(null);
  const subRef = useRef<HTMLSpanElement>(null);
  const lineRef = useRef<HTMLDivElement>(null);
  const goldSweepRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!shouldRender) {
      onComplete();
      return;
    }

    try {
      sessionStorage.setItem(SESSION_KEY, '1');
    } catch {
      // Ignore storage errors in restricted environments
    }

    const ctx = gsap.context(() => {
      const tl = gsap.timeline({
        onComplete: () => {
          setShouldRender(false);
        },
      });

      // Step 1: Wordmark rises through mask
      tl.fromTo(
        wordmarkRef.current,
        { yPercent: 110, opacity: 0.9 },
        { yPercent: 0, opacity: 1, duration: 0.48, ease: MOTION.ease.sharp },
        0.05
      )
        .fromTo(
          subRef.current,
          { yPercent: 100, opacity: 0 },
          { yPercent: 0, opacity: 1, duration: 0.36, ease: MOTION.ease.primary },
          0.18
        )
        // Step 2: Thin signature gold hairline draws across
        .fromTo(
          lineRef.current,
          { scaleX: 0 },
          { scaleX: 1, duration: 0.44, ease: MOTION.ease.expo, transformOrigin: 'left center' },
          0.26
        )
        // Trigger hero animation slightly before curtain lifts for continuous flow
        .call(() => {
          onComplete();
        }, undefined, 0.72)
        // Step 3: Gold directional band sweeps upward, revealing hero
        .to(
          [wordmarkRef.current, subRef.current],
          { yPercent: -110, opacity: 0, duration: 0.32, ease: MOTION.ease.smooth },
          0.74
        )
        .fromTo(
          goldSweepRef.current,
          { scaleY: 0, transformOrigin: 'bottom center' },
          { scaleY: 1, duration: 0.34, ease: MOTION.ease.smooth },
          0.76
        )
        .to(
          rootRef.current,
          {
            clipPath: 'inset(0% 0% 100% 0%)',
            duration: 0.46,
            ease: MOTION.ease.sharp,
          },
          0.96
        );
    }, rootRef);

    // Safety fail-safe so the overlay can never remain visible
    const fallbackTimer = window.setTimeout(() => {
      onComplete();
      setShouldRender(false);
    }, 1850);

    return () => {
      window.clearTimeout(fallbackTimer);
      ctx.revert();
    };
  }, [shouldRender, onComplete]);

  if (!shouldRender) return null;

  return (
    <div
      ref={rootRef}
      aria-hidden="true"
      className="fixed inset-0 z-[200] bg-[#141516] flex flex-col items-center justify-center overflow-hidden pointer-events-none"
      style={{ clipPath: 'inset(0% 0% 0% 0%)' }}
    >
      <div className="relative z-10 flex flex-col items-center px-6 w-full max-w-xl">
        <span className="mask-line">
          <span
            ref={wordmarkRef}
            className="mask-line-inner font-display text-[clamp(2rem,5.5vw,4.25rem)] font-bold tracking-[0.22em] text-[#F7F7F7] uppercase"
          >
            CREVELLO
          </span>
        </span>

        <div
          ref={lineRef}
          className="w-full max-w-[280px] h-[1px] bg-[#C9A85C] my-4 origin-left scale-x-0"
        />

        <span className="mask-line">
          <span
            ref={subRef}
            className="mask-line-inner font-editorial italic text-[clamp(1rem,1.6vw,1.25rem)] text-[#C9A85C] tracking-[0.04em]"
          >
            The Crevello Advantage
          </span>
        </span>
      </div>

      {/* Directional gold curtain accent */}
      <div
        ref={goldSweepRef}
        className="absolute inset-0 bg-[#C9A85C] scale-y-0 origin-bottom pointer-events-none"
      />
    </div>
  );
};
