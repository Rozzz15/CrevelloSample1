import React, { useEffect, useRef } from 'react';
import { gsap, prefersReducedMotion, MOTION } from '../lib/motion';

export const KineticStatement: React.FC = () => {
  const sectionRef = useRef<HTMLElement>(null);
  const trackOneRef = useRef<HTMLDivElement>(null);
  const trackTwoRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!sectionRef.current || prefersReducedMotion()) return;

    const ctx = gsap.context(() => {
      // Opposing slow, deliberate scroll-synchronized kinetic typography tracks.
      // Scrubbed directly to viewport scroll so zero continuous animation runs off-screen.
      gsap.fromTo(
        trackOneRef.current,
        { xPercent: 0 },
        {
          xPercent: -14,
          ease: MOTION.ease.linear,
          scrollTrigger: {
            trigger: sectionRef.current,
            start: 'top bottom',
            end: 'bottom top',
            scrub: 0.5,
            invalidateOnRefresh: true,
          },
        }
      );

      gsap.fromTo(
        trackTwoRef.current,
        { xPercent: -12 },
        {
          xPercent: 0,
          ease: MOTION.ease.linear,
          scrollTrigger: {
            trigger: sectionRef.current,
            start: 'top bottom',
            end: 'bottom top',
            scrub: 0.5,
          },
        }
      );
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  return (
    <section
      ref={sectionRef}
      id="crevello-statement"
      data-surface="gold"
      aria-label="Crevello brand statement: Strategy, Digital, Growth"
      className="relative z-10 surface-gold py-20 sm:py-28 lg:py-36 overflow-hidden border-t border-b border-[#141516]/20"
    >
      <div className="crevello-container mb-8 sm:mb-12 flex items-center justify-between gap-4">
        <span className="type-label text-[#141516]/80">09 / Brand Statement</span>
        <span className="type-label text-[#141516]/80">The Crevello Advantage</span>
      </div>

      {/* Track 01 — Bold Display Sans */}
      <div
        ref={trackOneRef}
        aria-hidden="true"
        className="w-max whitespace-nowrap will-change-transform select-none py-1"
      >
        <p className="font-display font-extrabold uppercase text-[clamp(3.2rem,9.8vw,9.5rem)] leading-[0.92] tracking-[-0.04em] text-[#141516]">
          CREVELLO &mdash; CREVELLO &mdash; CREVELLO &mdash; CREVELLO &mdash;
        </p>
      </div>

      <div className="crevello-container my-6 sm:my-8">
        <div className="w-full h-[1px] bg-[#141516]/25" />
      </div>

      {/* Track 02 — Opposing Editorial Serif Italic using approved founder statement */}
      <div
        ref={trackTwoRef}
        className="w-max whitespace-nowrap will-change-transform select-none py-1"
      >
        <p className="font-editorial italic font-normal text-[clamp(2.8rem,8.4vw,8.2rem)] leading-[0.95] tracking-[-0.02em] text-[#141516]">
          You may own the vision &mdash; never build it alone &mdash; Built for momentum &mdash;
          You may own the vision
        </p>
      </div>

      <div className="crevello-container mt-10 sm:mt-14 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
        <span className="type-label text-[11px] text-[#141516]/80">
          Business Advisory &middot; Digital Solutions &middot; Marketing &amp; Lead Generation
        </span>
        <span className="type-label text-[11px] text-[#141516]/80">
          Greater Toronto Area, Canada
        </span>
      </div>
    </section>
  );
};
