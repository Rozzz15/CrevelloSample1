import React, { useEffect, useRef, useState } from 'react';
import { ArrowUpRight, Maximize2 } from 'lucide-react';
import { DIGITAL_SHOWCASE, SERVICES, type LightboxItem } from '../data/content';
import { gsap, prefersReducedMotion, MOTION } from '../lib/motion';
import { MagneticButton } from './MagneticButton';
import { SmartImage } from './SmartImage';

interface ServiceDigitalProps {
  onOpenLightbox: (items: LightboxItem[], index?: number) => void;
}

export const ServiceDigital: React.FC<ServiceDigitalProps> = ({ onOpenLightbox }) => {
  const sectionRef = useRef<HTMLElement>(null);
  const heroStageRef = useRef<HTMLDivElement>(null);
  const secondaryPlateRef = useRef<HTMLDivElement>(null);
  const [activePageIdx, setActivePageIdx] = useState(0);

  const service = SERVICES[1];
  const currentPage = DIGITAL_SHOWCASE.pages[activePageIdx] || DIGITAL_SHOWCASE.pages[0];

  useEffect(() => {
    if (!sectionRef.current || prefersReducedMotion()) return;

    const ctx = gsap.context(() => {
      gsap.fromTo(
        '.dig-head-line',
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

      // Signature scroll-driven rectangular screen expansion across the composition
      gsap.fromTo(
        heroStageRef.current,
        {
          clipPath: 'inset(5% 6% 5% 6%)',
          scale: 0.94,
        },
        {
          clipPath: 'inset(0% 0% 0% 0%)',
          scale: 1,
          ease: MOTION.ease.linear,
          scrollTrigger: {
            trigger: heroStageRef.current,
            start: 'top 92%',
            end: 'top 30%',
            scrub: true,
          },
        }
      );

      // Secondary full-page architecture sheet gentle vertical reveal
      gsap.fromTo(
        secondaryPlateRef.current,
        { opacity: 0, y: 36 },
        {
          opacity: 1,
          y: 0,
          duration: 0.95,
          ease: MOTION.ease.primary,
          scrollTrigger: {
            trigger: secondaryPlateRef.current,
            start: 'top 86%',
            toggleActions: MOTION.trigger.toggleOnce,
          },
        }
      );
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  const openShowcaseLightbox = (startAtFullSheet = false) => {
    const items: LightboxItem[] = [
      {
        id: 'tf-full-sheet',
        title: `${DIGITAL_SHOWCASE.clientTitle} — ${DIGITAL_SHOWCASE.sheetHeading}`,
        category: `${DIGITAL_SHOWCASE.label} · ${DIGITAL_SHOWCASE.domain}`,
        subtitle: DIGITAL_SHOWCASE.sheetMeta,
        type: 'image',
        src: DIGITAL_SHOWCASE.fullSheet.src,
        fallback: DIGITAL_SHOWCASE.fullSheet.fallback,
        width: DIGITAL_SHOWCASE.fullSheet.width,
        height: DIGITAL_SHOWCASE.fullSheet.height,
        alt: DIGITAL_SHOWCASE.fullSheet.alt,
        externalUrl: DIGITAL_SHOWCASE.url,
        externalLabel: 'Visit teamfinancials.ca',
      },
      ...DIGITAL_SHOWCASE.pages.map((p) => ({
        id: p.id,
        title: `${p.code} / ${p.name} — ${p.headline}`,
        category: `${DIGITAL_SHOWCASE.label} · ${p.path}`,
        subtitle: DIGITAL_SHOWCASE.clientTitle,
        type: 'image' as const,
        src: p.src,
        fallback: DIGITAL_SHOWCASE.fullSheet.fallback,
        width: p.width,
        height: p.height,
        alt: `Screenshot of ${p.path}: ${p.headline}`,
        externalUrl: DIGITAL_SHOWCASE.url,
        externalLabel: 'Visit teamfinancials.ca',
      })),
    ];

    onOpenLightbox(items, startAtFullSheet ? 0 : activePageIdx + 1);
  };

  return (
    <section
      ref={sectionRef}
      id="service-digital"
      data-surface="gold"
      aria-labelledby="digital-heading"
      className="relative z-10 surface-gold crevello-section overflow-hidden"
    >
      <div className="crevello-container">
        {/* Top Meta Rule */}
        <div className="flex items-center justify-between gap-4 pb-5 border-b border-[#141516]/25 mb-14 lg:mb-20">
          <span className="type-label text-[#141516] tabular-nums">
            05 / Service {service.number}
          </span>
          <a
            href={DIGITAL_SHOWCASE.url}
            target="_blank"
            rel="noopener noreferrer"
            className="editorial-link type-label text-[#141516]"
          >
            <span>
              {DIGITAL_SHOWCASE.label}: {DIGITAL_SHOWCASE.domain}
            </span>
            <ArrowUpRight className="w-3.5 h-3.5" aria-hidden="true" />
          </a>
        </div>

        {/* Oversized Heading + Editorial Positioning */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-end mb-14 lg:mb-16">
          <div className="lg:col-span-8">
            <div className="flex items-baseline gap-5 sm:gap-8">
              <span
                aria-hidden="true"
                className="font-editorial italic text-[clamp(3.8rem,7.2vw,6.8rem)] leading-[0.82] text-[#141516]/90 tabular-nums"
              >
                {service.number}
              </span>
              <h2 id="digital-heading">
                <span className="mask-line">
                  <span className="dig-head-line mask-line-inner type-section text-[#141516]">
                    Digital{' '}
                    <span className="font-editorial italic font-normal text-[1.12em]">
                      Solutions
                    </span>
                  </span>
                </span>
              </h2>
            </div>
            <p className="font-editorial italic text-[clamp(1.35rem,2.3vw,2.1rem)] text-[#141516]/90 mt-4">
              {service.tagline}
            </p>
          </div>

          <div className="lg:col-span-4 lg:text-right">
            <p className="type-label text-[#141516]/75">{DIGITAL_SHOWCASE.sheetMeta}</p>
            <p className="font-display font-semibold text-xl text-[#141516] mt-1">
              {DIGITAL_SHOWCASE.clientTitle} &mdash; {DIGITAL_SHOWCASE.domain}
            </p>
          </div>
        </div>

        {/* Large Scroll-Expanding Rectangular Desktop Website Preview (zero fake laptop chrome) */}
        <div ref={heroStageRef} className="will-change-transform">
          <div className="bg-[#141516] text-[#F7F7F7] border border-[#141516] overflow-hidden">
            {/* Minimal editorial screen header bar */}
            <div className="flex flex-wrap items-center justify-between gap-3 px-5 sm:px-7 py-3.5 border-b border-[#F7F7F7]/15">
              <div className="flex items-center gap-3">
                <span className="type-label text-[10px] text-[#C9A85C] tabular-nums">
                  {currentPage.code} / 07
                </span>
                <span className="text-xs sm:text-sm font-display text-[#F7F7F7]/85">
                  {currentPage.path}
                </span>
              </div>
              <button
                type="button"
                onClick={() => openShowcaseLightbox(false)}
                className="inline-flex items-center gap-2 type-label text-[10px] text-[#C9A85C] hover:text-[#F7F7F7] transition-colors cursor-pointer"
              >
                <Maximize2 className="w-3.5 h-3.5" aria-hidden="true" />
                <span>Expand Screen</span>
              </button>
            </div>

            <button
              type="button"
              onClick={() => openShowcaseLightbox(false)}
              data-cursor="View"
              aria-label={`Inspect ${currentPage.name} page screenshot of teamfinancials.ca`}
              className="group block w-full overflow-hidden bg-[#141516] cursor-pointer"
            >
              <div className="relative w-full aspect-[1640/542] min-h-[210px] sm:min-h-[300px] overflow-hidden">
                <img
                  key={currentPage.id}
                  src={currentPage.src}
                  alt={`teamfinancials.ca ${currentPage.name} page — ${currentPage.headline}`}
                  width={currentPage.width}
                  height={currentPage.height}
                  loading="lazy"
                  onError={(e) => {
                    (e.currentTarget as HTMLImageElement).src = DIGITAL_SHOWCASE.fullSheet.fallback;
                  }}
                  className="w-full h-full object-cover object-top transition-transform duration-700 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:scale-[1.02]"
                />
              </div>
            </button>
          </div>

          {/* Interactive 7-Page Selector Strip */}
          <div
            role="tablist"
            aria-label="Team Financials public pages"
            className="grid grid-cols-2 sm:grid-cols-4 lg:grid-cols-7 border-l border-r border-b border-[#141516]/30 bg-[#C9A85C]"
          >
            {DIGITAL_SHOWCASE.pages.map((page, idx) => {
              const isSelected = idx === activePageIdx;
              return (
                <button
                  key={page.id}
                  type="button"
                  role="tab"
                  aria-selected={isSelected}
                  onClick={() => setActivePageIdx(idx)}
                  className={`px-3.5 py-3 text-left border-t sm:border-t-0 border-r last:border-r-0 border-[#141516]/25 transition-colors duration-250 cursor-pointer ${
                    isSelected
                      ? 'bg-[#141516] text-[#F7F7F7]'
                      : 'bg-transparent text-[#141516] hover:bg-[#141516]/10'
                  }`}
                >
                  <span
                    className={`block type-label text-[10px] tabular-nums ${
                      isSelected ? 'text-[#C9A85C]' : 'text-[#141516]/65'
                    }`}
                  >
                    {page.code}
                  </span>
                  <span className="block font-display text-xs sm:text-sm font-semibold mt-0.5 truncate">
                    {page.name}
                  </span>
                </button>
              );
            })}
          </div>
        </div>

        {/* Supporting Original Description + Full 7-Page Architecture Sheet */}
        <div
          ref={secondaryPlateRef}
          className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 mt-14 lg:mt-20 items-start"
        >
          {/* Approved Service Description */}
          <div className="lg:col-span-6 space-y-6">
            {service.fullParagraphs.map((para, i) => (
              <p
                key={i}
                className={
                  i === 0
                    ? 'type-body-lg text-[#141516] font-medium max-w-[46ch]'
                    : 'type-body text-[#141516]/88 max-w-[50ch]'
                }
              >
                {para}
              </p>
            ))}

            <div className="pt-6 border-t border-[#141516]/25 flex flex-wrap items-center gap-6">
              <MagneticButton
                label="Visit teamfinancials.ca"
                hoverLabel="Open Live Website"
                href={DIGITAL_SHOWCASE.url}
                external
                variant="on-gold"
                cursorLabel="Open"
                ariaLabel="Visit sample website teamfinancials.ca (opens in a new tab)"
              />
              <button
                type="button"
                onClick={() => openShowcaseLightbox(true)}
                className="editorial-link type-label text-[11px] text-[#141516] cursor-pointer"
              >
                <span>View Full 7-Page Sheet</span>
              </button>
            </div>
          </div>

          {/* Authentic Vertical Full-Architecture Showcase Sheet */}
          <div className="lg:col-span-6 lg:pl-8">
            <button
              type="button"
              onClick={() => openShowcaseLightbox(true)}
              data-cursor="View"
              aria-label="Open full 7-page website architecture sheet for teamfinancials.ca"
              className="group block w-full max-w-[480px] lg:ml-auto text-left cursor-pointer"
            >
              <div className="relative aspect-[4/5] w-full overflow-hidden border border-[#141516] bg-[#141516]">
                <SmartImage
                  src={DIGITAL_SHOWCASE.fullSheet.src}
                  fallback={DIGITAL_SHOWCASE.fullSheet.fallback}
                  alt={DIGITAL_SHOWCASE.fullSheet.alt}
                  width={DIGITAL_SHOWCASE.fullSheet.width}
                  height={DIGITAL_SHOWCASE.fullSheet.height}
                  sizes="(min-width: 1024px) 34vw, 92vw"
                  className="block w-full h-full"
                  imgClassName="w-full h-full object-cover transition-transform duration-700 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:scale-[1.03]"
                />
              </div>
              <div className="flex items-center justify-between gap-4 pt-3 border-b border-[#141516]/30 pb-2.5">
                <span className="font-editorial italic text-lg text-[#141516]">
                  {DIGITAL_SHOWCASE.sheetHeading}
                </span>
                <span className="type-label text-[10px] text-[#141516]/80 tabular-nums">
                  01 &mdash; 07
                </span>
              </div>
            </button>
          </div>
        </div>
      </div>
    </section>
  );
};
