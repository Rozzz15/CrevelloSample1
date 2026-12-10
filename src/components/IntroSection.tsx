import React, { useEffect, useRef } from 'react';
import { BRAND } from '../data/content';
import { gsap, prefersReducedMotion, MOTION } from '../lib/motion';

const INTRO_WORDS = BRAND.metaDescription.split(' ');

export const IntroSection: React.FC = () => {
  const sectionRef = useRef<HTMLElement>(null);
  const dividerRef = useRef<HTMLDivElement>(null);
  const svgPathRef = useRef<SVGPathElement>(null);

  useEffect(() => {
    if (!sectionRef.current || prefersReducedMotion()) return;

    const ctx = gsap.context(() => {
      // Signature curtain rise over the preceding dark hero
      gsap.fromTo(
        sectionRef.current,
        { clipPath: 'inset(6% 0% 0% 0%)' },
        {
          clipPath: 'inset(0% 0% 0% 0%)',
          ease: MOTION.ease.linear,
          scrollTrigger: {
            trigger: sectionRef.current,
            start: 'top bottom',
            end: 'top 42%',
            scrub: true,
          },
        }
      );

      // Divider draw
      gsap.fromTo(
        dividerRef.current,
        { scaleX: 0 },
        {
          scaleX: 1,
          duration: MOTION.duration.line,
          ease: MOTION.ease.expo,
          transformOrigin: 'left center',
          scrollTrigger: {
            trigger: sectionRef.current,
            start: MOTION.trigger.start,
            toggleActions: MOTION.trigger.toggleOnce,
          },
        }
      );

      // Headline line-by-line mask reveal
      gsap.fromTo(
        '.intro-headline-line',
        { yPercent: 108 },
        {
          yPercent: 0,
          duration: MOTION.duration.text,
          stagger: MOTION.stagger.line,
          ease: MOTION.ease.sharp,
          scrollTrigger: {
            trigger: '.intro-headline-wrap',
            start: MOTION.trigger.start,
            toggleActions: MOTION.trigger.toggleOnce,
          },
        }
      );

      // Scroll-controlled word opacity and subtle vertical movement
      gsap.fromTo(
        '.intro-word',
        { opacity: 0.28, y: 12 },
        {
          opacity: 1,
          y: 0,
          stagger: 0.04,
          ease: MOTION.ease.primary,
          scrollTrigger: {
            trigger: '.intro-copy-wrap',
            start: 'top 86%',
            end: 'bottom 58%',
            scrub: true,
          },
        }
      );

      // Subtle SVG connector line drawing down toward the next dark section
      if (svgPathRef.current) {
        const len = svgPathRef.current.getTotalLength();
        gsap.set(svgPathRef.current, {
          strokeDasharray: len,
          strokeDashoffset: len,
        });
        gsap.to(svgPathRef.current, {
          strokeDashoffset: 0,
          ease: MOTION.ease.linear,
          scrollTrigger: {
            trigger: svgPathRef.current,
            start: 'top 88%',
            end: 'bottom 45%',
            scrub: true,
          },
        });
      }
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  return (
    <section
      ref={sectionRef}
      id="introduction"
      data-surface="gold"
      aria-labelledby="intro-heading"
      className="relative z-10 surface-gold crevello-section pb-0 overflow-hidden -mt-px"
    >
      <div className="crevello-container">
        {/* Top Editorial Meta */}
        <div className="flex items-center justify-between gap-4 pb-5">
          <span className="type-label text-[#141516] tabular-nums">01 / Introduction</span>
          <span className="type-label text-[#141516]/75 uppercase">The Crevello Advantage</span>
        </div>

        <div ref={dividerRef} className="w-full h-[1px] bg-[#141516]/30 mb-14 sm:mb-20 lg:mb-28" />

        {/* Oversized Asymmetric Heading (Direct on Gold Canvas — zero white cards) */}
        <div className="intro-headline-wrap">
          <h2 id="intro-heading" className="text-[#141516]">
            <span className="mask-line">
              <span className="intro-headline-line mask-line-inner type-statement uppercase">
                What we could
              </span>
            </span>
            <span className="mask-line mt-1 sm:mt-2 md:pl-[12%] lg:pl-[18%]">
              <span className="intro-headline-line mask-line-inner type-statement-italic">
                build together?
              </span>
            </span>
          </h2>
        </div>

        {/* Asymmetric Supporting Statement with generous negative space */}
        <div className="intro-copy-wrap grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 mt-14 sm:mt-20 lg:mt-24 items-start">
          <div className="lg:col-span-4 flex flex-col gap-3">
            <span className="w-10 h-[1.5px] bg-[#141516]" aria-hidden="true" />
            <p className="type-label text-[#141516]/80">
              {BRAND.locationFull}
            </p>
            <p className="text-sm text-[#141516]/75 max-w-[26ch]">
              Business Advisory &middot; Digital Solutions &middot; Marketing &amp; Lead Generation
            </p>
          </div>

          <div className="lg:col-span-8 xl:col-span-7">
            <p className="font-display font-medium text-[clamp(1.35rem,2.45vw,2.35rem)] leading-[1.34] tracking-[-0.02em] text-[#141516]">
              {INTRO_WORDS.map((word, idx) => (
                <span key={`${word}-${idx}`} className="intro-word inline-block mr-[0.28em]">
                  {word}
                </span>
              ))}
            </p>
          </div>
        </div>

        {/* Architectural SVG line-drawing connector linking directly into Founder Story */}
        <div className="mt-14 sm:mt-20 flex justify-end lg:justify-center">
          <svg
            viewBox="0 0 640 120"
            fill="none"
            xmlns="http://www.w3.org/2000/svg"
            aria-hidden="true"
            className="w-full max-w-[640px] h-[84px] sm:h-[120px] overflow-visible"
          >
            <path
              ref={svgPathRef}
              d="M 40 2 H 320 V 120"
              stroke="#141516"
              strokeWidth="1.25"
              strokeLinecap="square"
            />
            <circle cx="40" cy="2" r="3" fill="#141516" />
          </svg>
        </div>
      </div>
    </section>
  );
};
