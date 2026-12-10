import React, { useEffect, useRef } from 'react';
import { MARKETING_PLATES, SERVICES, type LightboxItem } from '../data/content';
import { gsap, prefersReducedMotion, MOTION } from '../lib/motion';
import { MagneticButton } from './MagneticButton';
import { SmartImage } from './SmartImage';

interface ServiceMarketingProps {
  onNavigate: (href: string) => void;
  onOpenLightbox: (items: LightboxItem[], index?: number) => void;
}

export const ServiceMarketing: React.FC<ServiceMarketingProps> = ({
  onNavigate,
  onOpenLightbox,
}) => {
  const sectionRef = useRef<HTMLElement>(null);
  const service = SERVICES[2];

  useEffect(() => {
    if (!sectionRef.current || prefersReducedMotion()) return;

    const ctx = gsap.context(() => {
      // Masked headline reveal
      gsap.fromTo(
        '.mkt-head-line',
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

      // Rectangular image clipping masks for staggered campaign artwork entrances
      gsap.utils.toArray<HTMLElement>('.mkt-mask-frame').forEach((frame, idx) => {
        gsap.fromTo(
          frame,
          { clipPath: 'inset(14% 0% 0% 0%)', opacity: 0.25 },
          {
            clipPath: 'inset(0% 0% 0% 0%)',
            opacity: 1,
            duration: 1.05,
            delay: (idx % 2) * 0.12,
            ease: MOTION.ease.sharp,
            scrollTrigger: {
              trigger: frame,
              start: 'top 88%',
              toggleActions: MOTION.trigger.toggleOnce,
            },
          }
        );
      });

      // Multi-layer scroll-synchronized parallax across the 4 plates (desktop & tablet)
      const speeds = [-26, 32, -34, 24];
      gsap.utils.toArray<HTMLElement>('.mkt-parallax-plate').forEach((plate, idx) => {
        const delta = speeds[idx % speeds.length];
        gsap.fromTo(
          plate,
          { y: -delta * 0.6 },
          {
            y: delta,
            ease: MOTION.ease.linear,
            scrollTrigger: {
              trigger: '.mkt-collage',
              start: 'top bottom',
              end: 'bottom top',
              scrub: true,
            },
          }
        );
      });
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  const [chessPlate, systemPlate, coffeePlate, trendsPlate] = MARKETING_PLATES;

  return (
    <section
      ref={sectionRef}
      id="service-marketing"
      data-surface="dark"
      aria-labelledby="marketing-heading"
      className="relative z-10 surface-dark crevello-section overflow-hidden"
    >
      <div className="crevello-container">
        {/* Top Meta Bar */}
        <div className="flex items-center justify-between gap-4 pb-5 border-b border-[#F7F7F7]/15 mb-14 lg:mb-20">
          <span className="type-label text-[#C9A85C] tabular-nums">
            06 / Service {service.number}
          </span>
          <span className="type-label text-[#F7F7F7]/65">Primary Ongoing Service</span>
        </div>

        {/* Split Header & Full Original Copy */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-16 items-start mb-16 lg:mb-24">
          <div className="lg:col-span-6">
            <span
              aria-hidden="true"
              className="block font-editorial italic text-[clamp(4.2rem,8.5vw,8rem)] leading-[0.82] text-[#C9A85C] mb-5 tabular-nums"
            >
              {service.number}
            </span>
            <h2 id="marketing-heading">
              <span className="mask-line">
                <span className="mkt-head-line mask-line-inner type-section text-[#F7F7F7]">
                  Marketing &amp;
                </span>
              </span>
              <span className="mask-line mt-1">
                <span className="mkt-head-line mask-line-inner font-editorial italic font-normal text-[clamp(2.55rem,5.9vw,6.35rem)] leading-[0.94] text-[#C9A85C]">
                  Lead Generation
                </span>
              </span>
            </h2>
            <p className="font-display font-medium text-xl sm:text-2xl text-[#F7F7F7]/92 mt-6 max-w-[32ch]">
              {service.tagline}
            </p>
          </div>

          <div className="lg:col-span-6 space-y-6 lg:pt-8">
            {service.fullParagraphs.map((p, idx) => (
              <p
                key={idx}
                className={
                  idx === 0
                    ? 'type-body-lg text-[#F7F7F7]/95 max-w-[48ch]'
                    : 'type-body text-[#F7F7F7]/80 max-w-[52ch]'
                }
              >
                {p}
              </p>
            ))}

            <div className="pt-4">
              <MagneticButton
                label="Start a Campaign"
                hoverLabel="Let’s Connect"
                href="#contact"
                variant="solid-gold"
                cursorLabel="Open"
                onClick={(e) => {
                  e.preventDefault();
                  onNavigate('#contact');
                }}
              />
            </div>
          </div>
        </div>

        {/* Multi-Layer Overlapping Editorial Campaign Artwork Composition */}
        <div className="mkt-collage grid grid-cols-1 md:grid-cols-12 gap-8 lg:gap-10 items-start">
          {/* Plate 01 — Featured Campaign Poster (Gold Chess King) */}
          <div className="mkt-parallax-plate md:col-span-7 lg:col-span-6 will-change-transform">
            <button
              type="button"
              onClick={() => onOpenLightbox(MARKETING_PLATES, 0)}
              data-cursor="View"
              aria-label={`Inspect ${chessPlate.title}`}
              className="group block w-full text-left cursor-pointer"
            >
              <div className="mkt-mask-frame relative aspect-[4/5] w-full overflow-hidden border border-[#C9A85C]/30 bg-[#141516]">
                <SmartImage
                  src={chessPlate.src}
                  avif={chessPlate.avif}
                  fallback={chessPlate.fallback}
                  alt={chessPlate.alt}
                  width={chessPlate.width}
                  height={chessPlate.height}
                  sizes="(min-width: 1024px) 46vw, 92vw"
                  className="block w-full h-full"
                  imgClassName="w-full h-full object-cover transition-transform duration-700 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:scale-[1.04]"
                />
              </div>
              <div className="flex items-center justify-between gap-4 pt-3.5 border-b border-[#F7F7F7]/15 pb-3">
                <span className="type-label text-[10px] text-[#C9A85C]">
                  01 / {chessPlate.category}
                </span>
                <span className="text-xs text-[#F7F7F7]/75 truncate">{chessPlate.title}</span>
              </div>
            </button>
          </div>

          {/* Plate 02 — Authentic Marketing & Lead Gen System Sheet (Offset vertically) */}
          <div className="mkt-parallax-plate md:col-span-5 lg:col-span-5 lg:col-start-8 md:mt-16 lg:mt-24 will-change-transform">
            <button
              type="button"
              onClick={() => onOpenLightbox(MARKETING_PLATES, 1)}
              data-cursor="View"
              aria-label={`Inspect ${systemPlate.title}`}
              className="group block w-full text-left cursor-pointer"
            >
              <div className="mkt-mask-frame relative aspect-[4/5] w-full overflow-hidden border border-[#F7F7F7]/20 bg-[#141516]">
                <SmartImage
                  src={systemPlate.src}
                  fallback={systemPlate.fallback}
                  alt={systemPlate.alt}
                  width={systemPlate.width}
                  height={systemPlate.height}
                  sizes="(min-width: 1024px) 38vw, 92vw"
                  className="block w-full h-full"
                  imgClassName="w-full h-full object-cover transition-transform duration-700 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:scale-[1.04]"
                />
              </div>
              <div className="flex items-center justify-between gap-4 pt-3.5 border-b border-[#F7F7F7]/15 pb-3">
                <span className="type-label text-[10px] text-[#C9A85C]">
                  02 / Attract &middot; Convert &middot; Optimize
                </span>
              </div>
            </button>
          </div>

          {/* Plate 03 — Editorial Content Portrait */}
          <div className="mkt-parallax-plate md:col-span-5 lg:col-span-4 lg:col-start-2 md:-mt-8 lg:-mt-20 will-change-transform">
            <button
              type="button"
              onClick={() => onOpenLightbox(MARKETING_PLATES, 2)}
              data-cursor="View"
              aria-label={`Inspect ${coffeePlate.title}`}
              className="group block w-full text-left cursor-pointer"
            >
              <div className="mkt-mask-frame relative aspect-[4/5] w-full overflow-hidden border border-[#F7F7F7]/18 bg-[#141516]">
                <SmartImage
                  src={coffeePlate.src}
                  fallback={coffeePlate.fallback}
                  alt={coffeePlate.alt}
                  width={coffeePlate.width}
                  height={coffeePlate.height}
                  sizes="(min-width: 1024px) 30vw, 92vw"
                  className="block w-full h-full"
                  imgClassName="w-full h-full object-cover object-top transition-transform duration-700 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:scale-[1.04]"
                />
              </div>
              <div className="flex items-center justify-between gap-4 pt-3.5 border-b border-[#F7F7F7]/15 pb-3">
                <span className="type-label text-[10px] text-[#C9A85C]">
                  03 / On-Site Content
                </span>
                <span className="text-xs text-[#F7F7F7]/70">Editorial Portrait</span>
              </div>
            </button>
          </div>

          {/* Plate 04 — Social Media Campaign Design */}
          <div className="mkt-parallax-plate md:col-span-6 lg:col-span-4 lg:col-start-7 lg:mt-6 will-change-transform">
            <button
              type="button"
              onClick={() => onOpenLightbox(MARKETING_PLATES, 3)}
              data-cursor="View"
              aria-label={`Inspect ${trendsPlate.title}`}
              className="group block w-full text-left cursor-pointer"
            >
              <div className="mkt-mask-frame relative aspect-[4/5] w-full overflow-hidden border border-[#F7F7F7]/18 bg-[#141516]">
                <SmartImage
                  src={trendsPlate.src}
                  fallback={trendsPlate.fallback}
                  alt={trendsPlate.alt}
                  width={trendsPlate.width}
                  height={trendsPlate.height}
                  sizes="(min-width: 1024px) 30vw, 92vw"
                  className="block w-full h-full"
                  imgClassName="w-full h-full object-cover transition-transform duration-700 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:scale-[1.04]"
                />
              </div>
              <div className="flex items-center justify-between gap-4 pt-3.5 border-b border-[#F7F7F7]/15 pb-3">
                <span className="type-label text-[10px] text-[#C9A85C]">
                  04 / Social Media Design
                </span>
                <span className="text-xs text-[#F7F7F7]/70">Marketing Trends</span>
              </div>
            </button>
          </div>
        </div>
      </div>
    </section>
  );
};
