import React, { useEffect, useRef } from 'react';
import { Maximize2 } from 'lucide-react';
import {
  ADVISORY_ANNOTATIONS,
  ADVISORY_DOCUMENTS,
  SERVICES,
  type LightboxItem,
} from '../data/content';
import { gsap, prefersReducedMotion, MOTION } from '../lib/motion';
import { MagneticButton } from './MagneticButton';
import { SmartImage } from './SmartImage';

interface ServiceAdvisoryProps {
  onNavigate: (href: string) => void;
  onOpenLightbox: (items: LightboxItem[], index?: number) => void;
}

export const ServiceAdvisory: React.FC<ServiceAdvisoryProps> = ({
  onNavigate,
  onOpenLightbox,
}) => {
  const sectionRef = useRef<HTMLElement>(null);
  const primaryDocRef = useRef<HTMLDivElement>(null);
  const secondaryDocRef = useRef<HTMLDivElement>(null);
  const service = SERVICES[0];

  useEffect(() => {
    if (!sectionRef.current || prefersReducedMotion()) return;

    const ctx = gsap.context(() => {
      // Masked heading reveal
      gsap.fromTo(
        '.adv-head-line',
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

      // Rectangular clipping reveal for primary sample document
      gsap.fromTo(
        primaryDocRef.current,
        { clipPath: 'inset(0% 0% 100% 0%)' },
        {
          clipPath: 'inset(0% 0% 0% 0%)',
          duration: MOTION.duration.image,
          ease: MOTION.ease.sharp,
          scrollTrigger: {
            trigger: primaryDocRef.current,
            start: 'top 86%',
            toggleActions: MOTION.trigger.toggleOnce,
          },
        }
      );

      // Layered scroll movement settling both authentic document plates into place
      gsap.fromTo(
        primaryDocRef.current,
        { y: 36 },
        {
          y: -14,
          ease: MOTION.ease.linear,
          scrollTrigger: {
            trigger: '.adv-stage',
            start: 'top bottom',
            end: 'bottom top',
            scrub: true,
          },
        }
      );

      gsap.fromTo(
        secondaryDocRef.current,
        { y: 54 },
        {
          y: -26,
          ease: MOTION.ease.linear,
          scrollTrigger: {
            trigger: '.adv-stage',
            start: 'top bottom',
            end: 'bottom top',
            scrub: true,
          },
        }
      );

      // SVG annotation line-drawing animation
      gsap.utils.toArray<SVGLineElement>('.adv-svg-line').forEach((line, i) => {
        const len = 160;
        gsap.set(line, { strokeDasharray: len, strokeDashoffset: len });
        gsap.to(line, {
          strokeDashoffset: 0,
          duration: 0.9,
          delay: i * 0.14,
          ease: MOTION.ease.expo,
          scrollTrigger: {
            trigger: '.adv-annotations',
            start: 'top 85%',
            toggleActions: MOTION.trigger.toggleOnce,
          },
        });
      });

      gsap.fromTo(
        '.adv-anno-item',
        { opacity: 0, x: -16 },
        {
          opacity: 1,
          x: 0,
          duration: 0.72,
          stagger: 0.12,
          ease: MOTION.ease.primary,
          scrollTrigger: {
            trigger: '.adv-annotations',
            start: 'top 85%',
            toggleActions: MOTION.trigger.toggleOnce,
          },
        }
      );
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  return (
    <section
      ref={sectionRef}
      id="service-advisory"
      data-surface="dark"
      aria-labelledby="advisory-heading"
      className="relative z-10 surface-dark crevello-section overflow-hidden"
    >
      <div className="crevello-container">
        {/* Top Editorial Rule */}
        <div className="flex items-center justify-between gap-4 pb-5 border-b border-[#F7F7F7]/15 mb-14 lg:mb-20">
          <span className="type-label text-[#C9A85C] tabular-nums">
            04 / Service {service.number}
          </span>
          <span className="type-label text-[#F7F7F7]/65">The Front Door to Crevello</span>
        </div>

        {/* Asymmetric Headline + Oversized Numeral */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-end mb-14 lg:mb-20">
          <div className="lg:col-span-3">
            <span
              aria-hidden="true"
              className="block font-editorial italic text-[clamp(5.5rem,11vw,10.5rem)] leading-[0.8] text-[#C9A85C]/90 select-none tabular-nums"
            >
              {service.number}
            </span>
          </div>

          <div className="lg:col-span-9">
            <h2 id="advisory-heading">
              <span className="mask-line">
                <span className="adv-head-line mask-line-inner type-section text-[#F7F7F7]">
                  Business{' '}
                  <span className="font-editorial italic font-normal text-[#C9A85C] text-[1.12em]">
                    Advisory
                  </span>
                </span>
              </span>
            </h2>
            <p className="font-editorial italic text-[clamp(1.35rem,2.3vw,2.1rem)] text-[#C9A85C] mt-4">
              {service.tagline}
            </p>
          </div>
        </div>

        {/* Main Consultancy Composition: Narrative + Annotations | Layered Authentic Sample Documents */}
        <div className="adv-stage grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-14 items-start">
          {/* Left Column: Approved Copy + SVG Connected Annotations + CTA */}
          <div className="lg:col-span-5 flex flex-col justify-between">
            <div className="space-y-6 max-w-[46ch]">
              {service.fullParagraphs.map((p, i) => (
                <p key={i} className="type-body-lg text-[#F7F7F7]/90">
                  {p}
                </p>
              ))}
            </div>

            {/* Refined Annotations from the authentic Sample Advisory Document */}
            <div className="adv-annotations mt-12 pt-8 border-t border-[#C9A85C]/30 space-y-6">
              <p className="type-label text-[#C9A85C] text-[11px]">
                Inside the Sample Document &mdash; Strategic Growth Assessment
              </p>

              {ADVISORY_ANNOTATIONS.map((item) => (
                <div
                  key={item.code}
                  className="adv-anno-item flex items-center justify-between gap-4"
                >
                  <div className="min-w-0">
                    <div className="flex items-baseline gap-3">
                      <span className="type-label text-[#C9A85C] text-[11px] tabular-nums">
                        {item.code}
                      </span>
                      <span className="font-display font-semibold text-base sm:text-lg text-[#F7F7F7]">
                        {item.label}
                      </span>
                    </div>
                    <p className="text-sm text-[#F7F7F7]/68 mt-1 pl-7">{item.note}</p>
                  </div>

                  {/* SVG connecting leader line pointing toward the sample document */}
                  <svg
                    viewBox="0 0 120 12"
                    fill="none"
                    aria-hidden="true"
                    className="hidden xl:block w-24 h-3 shrink-0 overflow-visible"
                  >
                    <line
                      className="adv-svg-line"
                      x1="0"
                      y1="6"
                      x2="114"
                      y2="6"
                      stroke="#C9A85C"
                      strokeOpacity="0.6"
                      strokeWidth="1"
                    />
                    <circle cx="116" cy="6" r="2.5" fill="#C9A85C" />
                  </svg>
                </div>
              ))}
            </div>

            <div className="mt-12 flex flex-wrap items-center gap-6">
              <MagneticButton
                label="Discuss Advisory"
                hoverLabel="Contact Crevello"
                href="#contact"
                variant="on-dark"
                cursorLabel="Open"
                onClick={(e) => {
                  e.preventDefault();
                  onNavigate('#contact');
                }}
              />
              <button
                type="button"
                onClick={() => onOpenLightbox(ADVISORY_DOCUMENTS, 0)}
                className="editorial-link type-label text-[11px] text-[#C9A85C] cursor-pointer"
              >
                <Maximize2 className="w-3.5 h-3.5" aria-hidden="true" />
                <span>Inspect All Pages (3)</span>
              </button>
            </div>
          </div>

          {/* Right Column: Controlled Layered Authentic Sample Documents */}
          <div className="lg:col-span-7 relative">
            {/* Primary Sample Document Plate */}
            <div ref={primaryDocRef} className="will-change-transform">
              <button
                type="button"
                onClick={() => onOpenLightbox(ADVISORY_DOCUMENTS, 0)}
                data-cursor="View"
                aria-label="Open Strategic Growth Assessment sample document in viewer"
                className="group block w-full text-left cursor-pointer border border-[#C9A85C]/30 bg-[#141516] overflow-hidden"
              >
                <div className="relative aspect-[4/3] w-full overflow-hidden">
                  <SmartImage
                    src={ADVISORY_DOCUMENTS[0].src}
                    fallback={ADVISORY_DOCUMENTS[0].fallback}
                    alt={ADVISORY_DOCUMENTS[0].alt}
                    width={ADVISORY_DOCUMENTS[0].width}
                    height={ADVISORY_DOCUMENTS[0].height}
                    sizes="(min-width: 1024px) 54vw, 94vw"
                    className="block w-full h-full"
                    imgClassName="w-full h-full object-cover transition-transform duration-700 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:scale-[1.03]"
                  />
                </div>
                <div className="flex items-center justify-between gap-4 px-5 py-3.5 border-t border-[#F7F7F7]/12 bg-[#141516]">
                  <span className="type-label text-[11px] text-[#C9A85C]">Sample Document</span>
                  <span className="text-xs text-[#F7F7F7]/75">
                    A clearer path to growth &mdash; 01 / 02
                  </span>
                </div>
              </button>
            </div>

            {/* Layered Secondary Advisory Framework Plate */}
            <div
              ref={secondaryDocRef}
              className="mt-8 lg:-mt-16 lg:w-[84%] lg:ml-auto relative z-10 will-change-transform"
            >
              <button
                type="button"
                onClick={() => onOpenLightbox(ADVISORY_DOCUMENTS, 1)}
                data-cursor="View"
                aria-label="Open Business Advisory framework diagram in viewer"
                className="group block w-full text-left cursor-pointer border border-[#C9A85C]/45 bg-[#141516] overflow-hidden shadow-[0_24px_60px_rgba(0,0,0,0.55)]"
              >
                <div className="relative aspect-[16/10] w-full overflow-hidden">
                  <SmartImage
                    src={ADVISORY_DOCUMENTS[1].src}
                    fallback={ADVISORY_DOCUMENTS[1].fallback}
                    alt={ADVISORY_DOCUMENTS[1].alt}
                    width={ADVISORY_DOCUMENTS[1].width}
                    height={ADVISORY_DOCUMENTS[1].height}
                    sizes="(min-width: 1024px) 44vw, 94vw"
                    className="block w-full h-full"
                    imgClassName="w-full h-full object-cover transition-transform duration-700 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:scale-[1.03]"
                  />
                </div>
                <div className="flex items-center justify-between gap-4 px-5 py-3 border-t border-[#F7F7F7]/12 bg-[#141516]">
                  <span className="type-label text-[10px] text-[#F7F7F7]/75">
                    Advisory Framework
                  </span>
                  <span className="text-xs text-[#C9A85C]">
                    From ambition to a clear way forward &mdash; 02 / 02
                  </span>
                </div>
              </button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
