import React, { useEffect, useRef, useState } from 'react';
import { ArrowUpRight, Maximize2 } from 'lucide-react';
import { SERVICES, SERVICES_OVERVIEW_SHEET, type LightboxItem } from '../data/content';
import { gsap, prefersReducedMotion, MOTION } from '../lib/motion';
import { SmartImage } from './SmartImage';

interface ServiceIndexProps {
  onNavigate: (href: string) => void;
  onOpenLightbox: (items: LightboxItem[], index?: number) => void;
}

export const ServiceIndex: React.FC<ServiceIndexProps> = ({ onNavigate, onOpenLightbox }) => {
  const sectionRef = useRef<HTMLElement>(null);
  const [activeIndex, setActiveIndex] = useState<number>(0);
  const [isHoveringList, setIsHoveringList] = useState<boolean>(false);

  useEffect(() => {
    if (!sectionRef.current || prefersReducedMotion()) return;

    const ctx = gsap.context(() => {
      gsap.fromTo(
        '.expertise-head-line',
        { yPercent: 108 },
        {
          yPercent: 0,
          duration: MOTION.duration.text,
          stagger: MOTION.stagger.line,
          ease: MOTION.ease.sharp,
          scrollTrigger: {
            trigger: sectionRef.current,
            start: MOTION.trigger.start,
            toggleActions: MOTION.trigger.toggleOnce,
          },
        }
      );

      gsap.fromTo(
        '.service-index-row',
        { opacity: 0, y: 26 },
        {
          opacity: 1,
          y: 0,
          duration: 0.78,
          stagger: 0.12,
          ease: MOTION.ease.primary,
          scrollTrigger: {
            trigger: '.service-index-list',
            start: 'top 84%',
            toggleActions: MOTION.trigger.toggleOnce,
          },
        }
      );
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  const activeService = SERVICES[activeIndex] || SERVICES[0];

  return (
    <section
      ref={sectionRef}
      id="expertise"
      data-surface="gold"
      aria-labelledby="expertise-heading"
      className="relative z-10 surface-gold crevello-section overflow-hidden"
    >
      <div className="crevello-container">
        {/* Top Meta Bar */}
        <div className="flex items-center justify-between gap-4 pb-5 border-b border-[#141516]/25 mb-12 sm:mb-16">
          <span className="type-label text-[#141516] tabular-nums">03 / Our Expertise</span>
          <span className="type-label text-[#141516]/75">Interactive Service Index</span>
        </div>

        {/* Heading Row */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-end mb-14 sm:mb-18">
          <div className="lg:col-span-8">
            <h2 id="expertise-heading" className="text-[#141516]">
              <span className="mask-line">
                <span className="expertise-head-line mask-line-inner type-section">
                  How we{' '}
                  <span className="font-editorial italic font-normal text-[1.12em]">
                    can help?
                  </span>
                </span>
              </span>
            </h2>
          </div>
          <p className="lg:col-span-4 type-body text-[#141516]/80 lg:text-right max-w-[34ch] lg:ml-auto">
            Three connected disciplines designed to move your business from clarity to momentum.
          </p>
        </div>

        {/* Full-Width Interactive Index + Dedicated Non-Overlapping Preview Stage */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 xl:gap-14 items-start">
          <div
            className="service-index-list lg:col-span-8 border-t border-[#141516]/30"
            onMouseEnter={() => setIsHoveringList(true)}
            onMouseLeave={() => setIsHoveringList(false)}
          >
            {SERVICES.map((service, index) => {
              const isActive = activeIndex === index;
              const dimmed = isHoveringList && !isActive;

              return (
                <a
                  key={service.id}
                  href={service.anchor}
                  onClick={(e) => {
                    e.preventDefault();
                    onNavigate(service.anchor);
                  }}
                  onMouseEnter={() => setActiveIndex(index)}
                  onFocus={() => setActiveIndex(index)}
                  data-cursor="Explore"
                  className={`service-index-row group block border-b border-[#141516]/30 py-8 sm:py-10 transition-opacity duration-300 ${
                    dimmed ? 'opacity-45' : 'opacity-100'
                  }`}
                >
                  <div className="grid grid-cols-12 gap-4 sm:gap-6 items-start">
                    {/* Large Service Number */}
                    <div className="col-span-3 sm:col-span-2">
                      <span className="font-editorial italic text-[clamp(2rem,3.4vw,3.25rem)] leading-none text-[#141516] tabular-nums">
                        {service.number}
                      </span>
                    </div>

                    {/* Title + Original Approved Service Intro */}
                    <div className="col-span-7 sm:col-span-8">
                      <h3 className="type-service text-[#141516] transition-transform duration-500 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:translate-x-2.5 group-focus-visible:translate-x-2.5">
                        {service.indexTitle}
                      </h3>
                      <p className="type-body text-[#141516]/85 mt-4 max-w-[54ch]">
                        {service.summary}
                      </p>

                      {/* Accessible Mobile Inline Preview (no hover required) */}
                      <div className="mt-6 lg:hidden overflow-hidden border border-[#141516]/25 bg-[#141516] aspect-[16/10] max-w-[420px]">
                        <SmartImage
                          src={service.previewImage.src}
                          avif={service.previewImage.avif}
                          fallback={service.previewImage.fallback}
                          alt={service.previewImage.alt}
                          width={service.previewImage.width}
                          height={service.previewImage.height}
                          sizes="90vw"
                          className="block w-full h-full"
                          imgClassName="w-full h-full object-cover object-top"
                        />
                      </div>
                    </div>

                    {/* Animated Diagonal Arrow */}
                    <div className="col-span-2 flex justify-end pt-1">
                      <span
                        aria-hidden="true"
                        className="inline-flex items-center justify-center w-11 h-11 sm:w-13 sm:h-13 border border-[#141516]/35 text-[#141516] transition-all duration-400 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:bg-[#141516] group-hover:text-[#F7F7F7] group-hover:border-[#141516]"
                      >
                        <ArrowUpRight className="w-5 h-5 stroke-[1.6] transition-transform duration-400 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:rotate-12" />
                      </span>
                    </div>
                  </div>
                </a>
              );
            })}
          </div>

          {/* Dedicated Desktop Contextual Image Preview Stage (never covers readable text) */}
          <aside
            aria-label="Active service visual preview"
            className="hidden lg:block lg:col-span-4 lg:sticky lg:top-28"
          >
            <div className="relative w-full aspect-[4/5] bg-[#141516] border border-[#141516]/35 overflow-hidden">
              {SERVICES.map((service, index) => {
                const isActive = activeIndex === index;
                return (
                  <div
                    key={service.id}
                    aria-hidden={!isActive}
                    className="absolute inset-0 transition-all duration-700 ease-[cubic-bezier(0.16,1,0.3,1)]"
                    style={{
                      clipPath: isActive ? 'inset(0% 0% 0% 0%)' : 'inset(0% 0% 100% 0%)',
                      opacity: isActive ? 1 : 0,
                      transform: isActive ? 'scale(1)' : 'scale(1.07)',
                      zIndex: isActive ? 2 : 1,
                    }}
                  >
                    <SmartImage
                      src={service.previewImage.src}
                      avif={service.previewImage.avif}
                      fallback={service.previewImage.fallback}
                      alt={service.previewImage.alt}
                      width={service.previewImage.width}
                      height={service.previewImage.height}
                      sizes="32vw"
                      className="block w-full h-full"
                      imgClassName="w-full h-full object-cover object-top"
                    />
                  </div>
                );
              })}
            </div>

            <div className="mt-4 pt-3 border-t border-[#141516]/30 flex items-start justify-between gap-4">
              <div>
                <p className="type-label text-[10px] text-[#141516]/75">
                  Discipline {activeService.number}
                </p>
                <p className="font-editorial italic text-xl leading-snug text-[#141516] mt-1">
                  {activeService.previewLabel}
                </p>
              </div>
              <span className="type-label text-[11px] text-[#141516] tabular-nums">
                {activeService.number} / 03
              </span>
            </div>

            <button
              type="button"
              onClick={() => onOpenLightbox([SERVICES_OVERVIEW_SHEET], 0)}
              className="editorial-link type-label text-[10px] text-[#141516]/85 hover:text-[#141516] mt-4 cursor-pointer"
            >
              <Maximize2 className="w-3 h-3" aria-hidden="true" />
              <span>View 3-Pillar Overview Sheet</span>
            </button>
          </aside>
        </div>
      </div>
    </section>
  );
};
