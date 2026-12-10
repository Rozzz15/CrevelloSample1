import React, { useEffect, useRef } from 'react';
import { FOUNDER_STORY, BRAND, type LightboxItem } from '../data/content';
import { gsap, prefersReducedMotion, MOTION } from '../lib/motion';
import { SmartImage } from './SmartImage';

interface FounderStoryProps {
  onOpenLightbox: (items: LightboxItem[], index?: number) => void;
}

export const FounderStory: React.FC<FounderStoryProps> = ({ onOpenLightbox }) => {
  const sectionRef = useRef<HTMLElement>(null);
  const portraitFrameRef = useRef<HTMLDivElement>(null);
  const portraitInnerRef = useRef<HTMLDivElement>(null);
  const goldRuleRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!sectionRef.current || prefersReducedMotion()) return;

    const ctx = gsap.context(() => {
      // Unmask founder portrait cleanly
      gsap.fromTo(
        portraitFrameRef.current,
        { clipPath: 'inset(12% 0% 0% 0%)' },
        {
          clipPath: 'inset(0% 0% 0% 0%)',
          duration: MOTION.duration.image,
          ease: MOTION.ease.sharp,
          scrollTrigger: {
            trigger: portraitFrameRef.current,
            start: MOTION.trigger.startEarly,
            toggleActions: MOTION.trigger.toggleOnce,
          },
        }
      );

      // Gentle internal parallax on founder portrait as visitor reads story
      gsap.fromTo(
        portraitInnerRef.current,
        { scale: 1.07, yPercent: -3 },
        {
          scale: 1.01,
          yPercent: 3,
          ease: MOTION.ease.linear,
          scrollTrigger: {
            trigger: sectionRef.current,
            start: 'top bottom',
            end: 'bottom top',
            scrub: true,
          },
        }
      );

      // Heading masked lines
      gsap.fromTo(
        '.founder-head-line',
        { yPercent: 108 },
        {
          yPercent: 0,
          duration: MOTION.duration.text,
          stagger: MOTION.stagger.line,
          ease: MOTION.ease.sharp,
          scrollTrigger: {
            trigger: '.founder-head-wrap',
            start: MOTION.trigger.start,
            toggleActions: MOTION.trigger.toggleOnce,
          },
        }
      );

      // Staggered reading blocks revealed individually at natural pace
      gsap.utils.toArray<HTMLElement>('.founder-beat').forEach((beat) => {
        gsap.fromTo(
          beat,
          { opacity: 0, y: 28 },
          {
            opacity: 1,
            y: 0,
            duration: 0.85,
            ease: MOTION.ease.primary,
            scrollTrigger: {
              trigger: beat,
              start: 'top 86%',
              toggleActions: MOTION.trigger.toggleOnce,
            },
          }
        );
      });

      // Signature gold rule draw
      gsap.fromTo(
        goldRuleRef.current,
        { scaleX: 0 },
        {
          scaleX: 1,
          duration: MOTION.duration.line,
          ease: MOTION.ease.expo,
          transformOrigin: 'left center',
          scrollTrigger: {
            trigger: goldRuleRef.current,
            start: 'top 88%',
            toggleActions: MOTION.trigger.toggleOnce,
          },
        }
      );
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  const handleOpenPortrait = () => {
    onOpenLightbox(
      [
        {
          id: 'founders-portrait',
          title: `${FOUNDER_STORY.founders} — ${FOUNDER_STORY.foundersRole}`,
          category: 'Why Crevello?',
          subtitle: FOUNDER_STORY.pullQuote,
          type: 'image',
          src: FOUNDER_STORY.portrait.src,
          avif: FOUNDER_STORY.portrait.avif,
          fallback: FOUNDER_STORY.portrait.fallback,
          width: FOUNDER_STORY.portrait.width,
          height: FOUNDER_STORY.portrait.height,
          alt: FOUNDER_STORY.portrait.alt,
        },
      ],
      0
    );
  };

  return (
    <section
      ref={sectionRef}
      id="why-crevello"
      data-surface="dark"
      aria-labelledby="founder-heading"
      className="relative z-10 surface-dark crevello-section border-t border-[#C9A85C]/20"
    >
      <div className="crevello-container">
        {/* Top Meta Strip */}
        <div className="flex items-center justify-between gap-4 pb-6 border-b border-[#F7F7F7]/15 mb-14 lg:mb-20">
          <span className="type-label text-[#C9A85C] tabular-nums">02 / Why Crevello?</span>
          <span className="type-label text-[#F7F7F7]/65">Founder Story</span>
        </div>

        {/* Desktop Pinned Split / Mobile Natural Vertical Stack */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 xl:gap-20 items-start">
          {/* Narrative Column (Natural Reading Pace) */}
          <div className="lg:col-span-6 xl:col-span-6 order-2 lg:order-1 flex flex-col">
            <div className="founder-head-wrap mb-10 sm:mb-14">
              <h2 id="founder-heading">
                <span className="mask-line">
                  <span className="founder-head-line mask-line-inner type-section text-[#F7F7F7]">
                    {FOUNDER_STORY.headingLine1}
                  </span>
                </span>
                <span className="mask-line">
                  <span className="founder-head-line mask-line-inner font-editorial italic font-normal text-[clamp(2.8rem,6.4vw,6.8rem)] leading-[0.94] tracking-[-0.02em] text-[#C9A85C]">
                    {FOUNDER_STORY.headingLine2}
                  </span>
                </span>
              </h2>
            </div>

            <div className="space-y-8 sm:space-y-12 lg:space-y-16">
              {FOUNDER_STORY.paragraphs.map((para, index) => (
                <div key={index} className="founder-beat max-w-[46ch]">
                  <span className="type-label text-[10px] text-[#C9A85C]/80 block mb-3 tabular-nums">
                    0{index + 1}
                  </span>
                  <p className="type-body-lg text-[#F7F7F7]/90">{para}</p>
                </div>
              ))}

              {/* Editorial Pull Quote (exact approved source line) */}
              <blockquote className="founder-beat py-8 sm:py-10 border-t border-b border-[#C9A85C]/35 my-4">
                <p className="type-quote text-[#C9A85C]">
                  &ldquo;{FOUNDER_STORY.pullQuote}&rdquo;
                </p>
              </blockquote>

              {/* Founder Sign-off */}
              <div className="founder-beat pt-2">
                <div ref={goldRuleRef} className="w-24 h-[2px] bg-[#C9A85C] mb-6" />
                <p className="font-display text-2xl sm:text-3xl font-bold tracking-[-0.02em] text-[#F7F7F7]">
                  {FOUNDER_STORY.founders}
                </p>
                <p className="type-label text-[#C9A85C] mt-2">
                  {FOUNDER_STORY.foundersRole}
                </p>
                <p className="text-sm text-[#F7F7F7]/65 mt-1">
                  {BRAND.locationFull}
                </p>
              </div>
            </div>
          </div>

          {/* Pinned Authentic Founder Photography Column */}
          <div className="lg:col-span-6 xl:col-span-6 order-1 lg:order-2 lg:sticky lg:top-28">
            <button
              type="button"
              onClick={handleOpenPortrait}
              data-cursor="View"
              aria-label="Inspect portrait of Louie and Eric, Founders of Crevello"
              className="group block w-full max-w-[580px] lg:ml-auto text-left cursor-pointer focus-visible:outline-[#C9A85C]"
            >
              <div
                ref={portraitFrameRef}
                className="relative aspect-[4/5] w-full overflow-hidden bg-[#141516] border border-[#C9A85C]/30"
              >
                <div
                  ref={portraitInnerRef}
                  className="w-full h-full will-change-transform"
                >
                  <SmartImage
                    src={FOUNDER_STORY.portrait.src}
                    avif={FOUNDER_STORY.portrait.avif}
                    fallback={FOUNDER_STORY.portrait.fallback}
                    alt={FOUNDER_STORY.portrait.alt}
                    width={FOUNDER_STORY.portrait.width}
                    height={FOUNDER_STORY.portrait.height}
                    sizes="(min-width: 1024px) 44vw, 92vw"
                    className="block w-full h-full"
                    imgClassName="w-full h-full object-cover object-top transition-transform duration-700 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:scale-[1.03]"
                  />
                </div>
              </div>

              <div className="flex items-center justify-between gap-4 pt-4 border-b border-[#F7F7F7]/15 pb-3">
                <span className="type-label text-[11px] text-[#F7F7F7]/80">
                  {FOUNDER_STORY.founders} &mdash; Founders
                </span>
                <span className="font-editorial italic text-base text-[#C9A85C]">
                  Crevello Studio Portrait
                </span>
              </div>
            </button>
          </div>
        </div>
      </div>
    </section>
  );
};
