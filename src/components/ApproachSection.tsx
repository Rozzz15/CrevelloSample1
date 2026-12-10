import React, { useEffect, useRef, useState } from 'react';
import { ArrowRight } from 'lucide-react';
import { APPROACH_STAGES } from '../data/content';
import { gsap, ScrollTrigger, prefersReducedMotion } from '../lib/motion';
import { SmartImage } from './SmartImage';

interface ApproachSectionProps {
  onNavigate: (href: string) => void;
  onScrollToY: (y: number) => void;
}

export const ApproachSection: React.FC<ApproachSectionProps> = ({ onNavigate, onScrollToY }) => {
  const sectionRef = useRef<HTMLElement>(null);
  const pinWrapperRef = useRef<HTMLDivElement>(null);
  const progressLineRef = useRef<HTMLDivElement>(null);
  const triggerRef = useRef<ScrollTrigger | null>(null);
  const [activeStage, setActiveStage] = useState(0);
  const [isReducedMotion, setIsReducedMotion] = useState(false);

  useEffect(() => {
    setIsReducedMotion(prefersReducedMotion());
  }, []);

  useEffect(() => {
    if (!sectionRef.current || prefersReducedMotion()) return;

    const mm = gsap.matchMedia();

    mm.add('(min-width: 1024px)', () => {
      if (!pinWrapperRef.current) return;

      const st = ScrollTrigger.create({
        trigger: pinWrapperRef.current,
        start: 'top top',
        end: '+=195%',
        pin: true,
        anticipatePin: 1,
        scrub: 0.35,
        onUpdate: (self) => {
          const p = self.progress;
          if (progressLineRef.current) {
            progressLineRef.current.style.transform = `scaleX(${p})`;
          }
          if (p < 0.34) {
            setActiveStage(0);
          } else if (p < 0.68) {
            setActiveStage(1);
          } else {
            setActiveStage(2);
          }
        },
      });

      triggerRef.current = st;

      return () => {
        st.kill();
        triggerRef.current = null;
      };
    });

    return () => mm.revert();
  }, []);

  const handleJumpToStage = (idx: number) => {
    setActiveStage(idx);
    const st = triggerRef.current;
    if (st) {
      const targetProgress = idx === 0 ? 0.05 : idx === 1 ? 0.5 : 0.92;
      const targetY = st.start + (st.end - st.start) * targetProgress;
      onScrollToY(targetY);
    }
  };

  return (
    <section
      ref={sectionRef}
      id="approach"
      data-surface="gold"
      aria-labelledby="approach-heading"
      className="relative z-10 surface-gold overflow-x-clip"
    >
      {/* DESKTOP CONTROLLED PINNED SEQUENCE */}
      {!isReducedMotion && (
      <div
        ref={pinWrapperRef}
        className="hidden lg:flex flex-col justify-between min-h-screen pt-24 pb-12 crevello-container"
      >
        {/* Top Header + Connected Flow */}
        <div>
          <div className="flex items-center justify-between gap-4 pb-4 border-b border-[#141516]/25">
            <span className="type-label text-[#141516] tabular-nums">
              07 / The Crevello Approach
            </span>
            <span className="type-label text-[#141516]/75">
              How Our Three Core Services Connect
            </span>
          </div>

          <div className="mt-6 flex items-end justify-between gap-8">
            <h2 id="approach-heading" className="type-section text-[#141516] text-[clamp(2.4rem,4vw,4.1rem)]">
              From clarity{' '}
              <span className="font-editorial italic font-normal text-[1.12em]">
                to momentum.
              </span>
            </h2>

            <span className="type-label text-[#141516] tabular-nums pb-2">
              Stage 0{activeStage + 1} / 03
            </span>
          </div>

          {/* Interactive Stage Stepper + Continuous Animated Progress Line */}
          <div className="mt-7">
            <div className="grid grid-cols-3 gap-6 pb-3">
              {APPROACH_STAGES.map((stage, idx) => {
                const isCurrent = activeStage === idx;
                return (
                  <button
                    key={stage.step}
                    type="button"
                    onClick={() => handleJumpToStage(idx)}
                    className={`group flex items-center justify-between text-left transition-opacity duration-300 cursor-pointer ${
                      isCurrent ? 'opacity-100' : 'opacity-50 hover:opacity-85'
                    }`}
                  >
                    <span className="flex items-center gap-3 min-w-0">
                      <span className="type-label text-[11px] tabular-nums">{stage.step}</span>
                      <span className="font-display text-sm font-bold tracking-[-0.01em] truncate">
                        {stage.title}
                      </span>
                    </span>
                    {idx < 2 && (
                      <ArrowRight
                        className="w-4 h-4 shrink-0 text-[#141516]/60"
                        aria-hidden="true"
                      />
                    )}
                  </button>
                );
              })}
            </div>

            <div className="relative w-full h-[2px] bg-[#141516]/20 overflow-hidden">
              <div
                ref={progressLineRef}
                className="absolute inset-0 bg-[#141516] origin-left will-change-transform"
                style={{ transform: `scaleX(${(activeStage + 1) / 3})` }}
              />
            </div>
          </div>
        </div>

        {/* Center Pinned Stage Viewport */}
        <div className="relative flex-1 flex items-center my-6 min-h-[380px]">
          {APPROACH_STAGES.map((stage, idx) => {
            const isCurrent = activeStage === idx;
            return (
              <div
                key={stage.step}
                aria-hidden={!isCurrent}
                className={`grid grid-cols-12 gap-12 items-center w-full transition-all duration-700 ease-[cubic-bezier(0.16,1,0.3,1)] ${
                  isCurrent
                    ? 'relative opacity-100 translate-y-0 pointer-events-auto z-10'
                    : 'absolute inset-0 opacity-0 translate-y-6 pointer-events-none z-0'
                }`}
              >
                <div className="col-span-7 pr-4">
                  <span className="block font-editorial italic text-[clamp(5.5rem,9.5vw,9rem)] leading-[0.82] text-[#141516] tabular-nums">
                    {stage.step}
                  </span>
                  <h3 className="font-display font-bold text-[clamp(2.2rem,3.6vw,3.6rem)] leading-[1.04] tracking-[-0.03em] text-[#141516] mt-4">
                    {stage.title}
                  </h3>
                  <p className="font-editorial italic text-[clamp(1.35rem,2vw,1.85rem)] text-[#141516]/90 mt-3">
                    {stage.lead}
                  </p>
                  <p className="type-body text-[#141516]/88 mt-5 max-w-[48ch]">
                    {stage.description}
                  </p>
                  <div className="mt-7">
                    <a
                      href={stage.target}
                      tabIndex={isCurrent ? 0 : -1}
                      onClick={(e) => {
                        e.preventDefault();
                        onNavigate(stage.target);
                      }}
                      className="editorial-link type-label text-[11px] text-[#141516]"
                    >
                      <span>Revisit {stage.title}</span>
                      <ArrowRight className="w-3.5 h-3.5" aria-hidden="true" />
                    </a>
                  </div>
                </div>

                <div className="col-span-5">
                  <div className="relative w-full aspect-[4/3] bg-[#141516] border border-[#141516] overflow-hidden">
                    <SmartImage
                      src={stage.image.src}
                      fallback={stage.image.fallback}
                      alt={stage.image.alt}
                      width={stage.image.width}
                      height={stage.image.height}
                      sizes="38vw"
                      className="block w-full h-full"
                      imgClassName="w-full h-full object-cover object-top"
                    />
                  </div>
                  <p className="type-label text-[10px] text-[#141516]/80 mt-3">
                    {stage.caption}
                  </p>
                </div>
              </div>
            );
          })}
        </div>

        {/* Subtle Bottom Legend */}
        <div className="flex items-center justify-between border-t border-[#141516]/25 pt-4">
          <p className="text-xs text-[#141516]/75 font-display tracking-wide">
            Business Advisory &rarr; Digital Solutions &rarr; Marketing &amp; Lead Generation
          </p>
          <p className="type-label text-[10px] text-[#141516]/75">
            Scroll or select a stage above
          </p>
        </div>
      </div>

      )}

      {/* MOBILE, TABLET & REDUCED-MOTION NATURAL VERTICAL SEQUENCE */}
      <div className={`${isReducedMotion ? 'block' : 'lg:hidden'} crevello-section crevello-container`}>
        <div className="flex items-center justify-between gap-4 pb-4 border-b border-[#141516]/25 mb-10">
          <span className="type-label text-[#141516] tabular-nums">
            07 / The Crevello Approach
          </span>
          <span className="type-label text-[#141516]/75">01 &rarr; 03</span>
        </div>

        <h2
          id={isReducedMotion ? 'approach-heading' : undefined}
          className="type-section text-[#141516] mb-10"
        >
          From clarity{' '}
          <span className="font-editorial italic font-normal text-[1.12em]">
            to momentum.
          </span>
        </h2>

        <div className="relative pl-6 border-l border-[#141516]/35 space-y-14">
          {APPROACH_STAGES.map((stage) => (
            <article key={stage.step} className="relative">
              <span
                aria-hidden="true"
                className="absolute -left-[29px] top-3 w-2.5 h-2.5 rounded-full bg-[#141516]"
              />
              <span className="font-editorial italic text-5xl leading-none text-[#141516] tabular-nums">
                {stage.step}
              </span>
              <h3 className="type-service text-[#141516] mt-2">{stage.title}</h3>
              <p className="font-editorial italic text-xl text-[#141516]/90 mt-2">
                {stage.lead}
              </p>
              <p className="type-body text-[#141516]/85 mt-4">{stage.description}</p>
              <div className="mt-6 aspect-[4/3] w-full overflow-hidden border border-[#141516] bg-[#141516]">
                <SmartImage
                  src={stage.image.src}
                  fallback={stage.image.fallback}
                  alt={stage.image.alt}
                  width={stage.image.width}
                  height={stage.image.height}
                  sizes="90vw"
                  className="block w-full h-full"
                  imgClassName="w-full h-full object-cover object-top"
                />
              </div>
              <p className="type-label text-[10px] text-[#141516]/75 mt-2.5">{stage.caption}</p>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
};
