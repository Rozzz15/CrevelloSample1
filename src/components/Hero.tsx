import React, { useEffect, useRef, useState } from 'react';
import { ArrowDown } from 'lucide-react';
import { BRAND, HERO_MEDIA } from '../data/content';
import { gsap, prefersReducedMotion, MOTION } from '../lib/motion';
import { MagneticButton } from './MagneticButton';
import { SmartImage } from './SmartImage';

interface HeroProps {
  ready: boolean;
  onNavigate: (href: string) => void;
}

const CREVELLO_CHARS = ['C', 'R', 'E', 'V', 'E', 'L', 'L', 'O'];

export const Hero: React.FC<HeroProps> = ({ ready, onNavigate }) => {
  const sectionRef = useRef<HTMLElement>(null);
  const mediaMaskRef = useRef<HTMLDivElement>(null);
  const mediaParallaxRef = useRef<HTMLDivElement>(null);
  const mediaInnerRef = useRef<HTMLDivElement>(null);
  const headlineBlockRef = useRef<HTMLDivElement>(null);
  const metaLabelRef = useRef<HTMLDivElement>(null);
  const bottomBarRef = useRef<HTMLDivElement>(null);
  const videoRef = useRef<HTMLVideoElement>(null);
  const hasEnteredRef = useRef(false);
  const [canPlayVideo, setCanPlayVideo] = useState(false);

  // Determine whether background ambient video should play
  useEffect(() => {
    const reduced = prefersReducedMotion();
    const saveData =
      typeof navigator !== 'undefined' &&
      'connection' in navigator &&
      Boolean((navigator as Navigator & { connection?: { saveData?: boolean } }).connection?.saveData);
    setCanPlayVideo(!reduced && !saveData);
  }, []);

  // Pause hero video cleanly when scrolled outside the viewport
  useEffect(() => {
    if (!canPlayVideo || !sectionRef.current || !videoRef.current) return;
    const video = videoRef.current;

    const observer = new IntersectionObserver(
      (entries) => {
        const entry = entries[0];
        if (!entry) return;
        if (entry.isIntersecting) {
          video.play().catch(() => {
            // Autoplay blocked silently; poster stays visible
          });
        } else {
          video.pause();
        }
      },
      { threshold: 0.08 }
    );

    observer.observe(sectionRef.current);
    return () => observer.disconnect();
  }, [canPlayVideo]);

  // Orchestrated entrance sequence
  useEffect(() => {
    if (!ready || hasEnteredRef.current || !sectionRef.current) return;
    hasEnteredRef.current = true;

    if (prefersReducedMotion()) return;

    const ctx = gsap.context(() => {
      const tl = gsap.timeline();

      tl.fromTo(
        mediaMaskRef.current,
        { clipPath: 'inset(14% 0% 0% 10%)' },
        { clipPath: 'inset(0% 0% 0% 0%)', duration: 1.25, ease: MOTION.ease.sharp },
        0
      )
        .fromTo(
          mediaInnerRef.current,
          { scale: 1.12 },
          { scale: 1, duration: 1.4, ease: MOTION.ease.expo },
          0
        )
        .fromTo(
          metaLabelRef.current,
          { opacity: 0, y: 14 },
          { opacity: 1, y: 0, duration: 0.65, ease: MOTION.ease.primary },
          0.14
        )
        .fromTo(
          '.hero-line-1',
          { yPercent: 108 },
          { yPercent: 0, duration: 0.85, ease: MOTION.ease.sharp },
          0.18
        )
        .fromTo(
          '.hero-char',
          { yPercent: 112, opacity: 0.2 },
          {
            yPercent: 0,
            opacity: 1,
            duration: 0.86,
            stagger: MOTION.stagger.char,
            ease: MOTION.ease.sharp,
          },
          0.26
        )
        .fromTo(
          '.hero-line-3',
          { yPercent: 108 },
          { yPercent: 0, duration: 0.95, ease: MOTION.ease.expo },
          0.42
        )
        .fromTo(
          '.hero-support',
          { opacity: 0, y: 20 },
          {
            opacity: 1,
            y: 0,
            duration: 0.78,
            stagger: 0.1,
            ease: MOTION.ease.primary,
          },
          0.58
        );
    }, sectionRef);

    return () => ctx.revert();
  }, [ready]);

  // Scroll-synchronized cinematic departure parallax
  useEffect(() => {
    if (!sectionRef.current || prefersReducedMotion()) return;

    const ctx = gsap.context(() => {
      gsap.to(headlineBlockRef.current, {
        yPercent: -22,
        ease: MOTION.ease.linear,
        scrollTrigger: {
          trigger: sectionRef.current,
          start: 'top top',
          end: 'bottom top',
          scrub: true,
        },
      });

      gsap.to(mediaParallaxRef.current, {
        scale: 1.1,
        yPercent: 9,
        ease: MOTION.ease.linear,
        scrollTrigger: {
          trigger: sectionRef.current,
          start: 'top top',
          end: 'bottom top',
          scrub: true,
        },
      });

      gsap.to(bottomBarRef.current, {
        yPercent: -12,
        opacity: 0.35,
        ease: MOTION.ease.linear,
        scrollTrigger: {
          trigger: sectionRef.current,
          start: 'top top',
          end: '85% top',
          scrub: true,
        },
      });
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  return (
    <section
      ref={sectionRef}
      id="top"
      data-surface="dark"
      aria-label="The Crevello Advantage"
      className="relative surface-dark min-h-[100svh] w-full flex flex-col justify-between overflow-hidden pt-[calc(var(--header-h)+1.5rem)] pb-8 sm:pb-12"
    >
      {/* Asymmetric Layered Cinematic Media Frame */}
      <div
        ref={mediaMaskRef}
        className="absolute top-[10%] right-0 bottom-0 w-full lg:w-[66%] xl:w-[64%] overflow-hidden pointer-events-none"
      >
        <div ref={mediaParallaxRef} className="relative w-full h-full will-change-transform">
        <div ref={mediaInnerRef} className="relative w-full h-full will-change-transform">
          <SmartImage
            src={HERO_MEDIA.poster.src}
            avif={HERO_MEDIA.poster.avif}
            fallback={HERO_MEDIA.poster.fallback}
            alt={HERO_MEDIA.poster.alt}
            width={HERO_MEDIA.poster.width}
            height={HERO_MEDIA.poster.height}
            loading="eager"
            fetchPriority="high"
            decoding="sync"
            sizes="(min-width: 1024px) 66vw, 100vw"
            className="block w-full h-full"
            imgClassName="w-full h-full object-cover object-[66%_center] brightness-[0.82] contrast-[1.06] saturate-[0.85]"
          />

          {canPlayVideo && (
            <video
              ref={videoRef}
              src={HERO_MEDIA.videoUrl}
              poster={HERO_MEDIA.poster.src}
              muted
              loop
              playsInline
              preload="metadata"
              aria-hidden="true"
              className="absolute inset-0 w-full h-full object-cover object-[66%_center] brightness-[0.82] contrast-[1.06] saturate-[0.85]"
            />
          )}

          {/* Editorial directional #141516 vignette preserving crisp readability */}
          <div
            aria-hidden="true"
            className="absolute inset-0"
            style={{
              background:
                'linear-gradient(90deg, #141516 0%, rgba(20,21,22,0.72) 28%, rgba(20,21,22,0.18) 65%, rgba(20,21,22,0.35) 100%)',
            }}
          />
          <div
            aria-hidden="true"
            className="absolute inset-0"
            style={{
              background:
                'linear-gradient(180deg, rgba(20,21,22,0.85) 0%, rgba(20,21,22,0.08) 28%, rgba(20,21,22,0.15) 68%, #141516 100%)',
            }}
          />
        </div>
        </div>

      </div>

      {/* Subtle top editorial identifier */}
      <div
        ref={metaLabelRef}
        className="relative z-10 crevello-container flex flex-wrap items-center justify-between gap-4 pt-2 sm:pt-4"
      >
        <div className="flex items-center gap-3">
          <p className="type-label text-[#C9A85C]">
            {BRAND.descriptor} &mdash; {BRAND.location}
          </p>
        </div>
        <p className="hidden md:block type-label text-[#F7F7F7]/65">
          Advisory &middot; Digital &middot; Marketing
        </p>
      </div>

      {/* Oversized Asymmetric Editorial Headline interacting with Imagery */}
      <div
        ref={headlineBlockRef}
        className="relative z-10 crevello-container my-auto py-6 sm:py-8 will-change-transform"
      >
        <h1 className="max-w-[1460px]">
          <span className="sr-only">The Crevello Advantage</span>

          {/* Line 1: THE */}
          <span aria-hidden="true" className="mask-line">
            <span className="hero-line-1 mask-line-inner type-hero text-[#F7F7F7] uppercase flex items-baseline gap-6 sm:gap-10">
              <span>The</span>
              <span className="hidden lg:inline-block font-editorial italic font-normal text-[clamp(1.2rem,1.8vw,1.65rem)] tracking-[0.02em] normal-case text-[#C9A85C]/95 align-middle -translate-y-4">
                Beyond ordinary. Built for momentum.
              </span>
            </span>
          </span>

          {/* Line 2: CREVELLO (Character-stagger signature reveal) */}
          <span aria-hidden="true" className="mask-line pl-0 sm:pl-[4%] lg:pl-[7%] mt-1">
            <span className="inline-flex flex-nowrap type-hero text-[#F7F7F7] uppercase">
              {CREVELLO_CHARS.map((ch, idx) => (
                <span key={`${ch}-${idx}`} className="hero-char inline-block will-change-transform">
                  {ch}
                </span>
              ))}
            </span>
          </span>

          {/* Line 3: Advantage (Editorial Cormorant Garamond Italic in signature Gold) */}
          <span aria-hidden="true" className="mask-line pl-[8%] sm:pl-[18%] lg:pl-[24%] -mt-1 sm:-mt-2">
            <span className="hero-line-3 mask-line-inner type-hero-italic text-[#C9A85C]">
              Advantage
            </span>
          </span>
        </h1>
      </div>

      {/* Bottom Supporting Content, Magnetic CTA & Scroll Indicator */}
      <div ref={bottomBarRef} className="relative z-10 crevello-container">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-8 items-end pt-6 sm:pt-8">
          <p className="hero-support lg:col-span-5 type-body text-[#F7F7F7]/86 max-w-[46ch]">
            {BRAND.metaDescription}
          </p>

          <div className="hero-support lg:col-span-5 flex flex-wrap items-center gap-5 sm:gap-7">
            <MagneticButton
              label="Explore Our Work"
              hoverLabel="View Portfolio"
              href="#selected-work"
              variant="solid-gold"
              cursorLabel="Explore"
              onClick={(e) => {
                e.preventDefault();
                onNavigate('#selected-work');
              }}
            />
            <a
              href="#contact"
              onClick={(e) => {
                e.preventDefault();
                onNavigate('#contact');
              }}
              className="editorial-link type-label text-[#F7F7F7] hover:text-[#C9A85C] transition-colors"
            >
              Let’s Talk
            </a>
          </div>

          <div className="hero-support lg:col-span-2 flex lg:justify-end">
            <a
              href="#introduction"
              onClick={(e) => {
                e.preventDefault();
                onNavigate('#introduction');
              }}
              aria-label="Scroll to introduction"
              className="group inline-flex items-center gap-3 text-[#F7F7F7]/75 hover:text-[#C9A85C] transition-colors"
            >
              <span className="type-label text-[11px]">Scroll</span>
              <span className="relative flex flex-col items-center">
                <span className="block w-[1px] h-9 bg-[#F7F7F7]/20 relative overflow-hidden">
                  <span className="scroll-line-anim absolute inset-0 bg-[#C9A85C]" />
                </span>
                <ArrowDown
                  className="w-3.5 h-3.5 -mt-1 text-[#C9A85C] transition-transform duration-300 group-hover:translate-y-0.5"
                  aria-hidden="true"
                />
              </span>
            </a>
          </div>
        </div>
      </div>
    </section>
  );
};
