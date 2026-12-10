import React, { useEffect, useRef, useState } from 'react';
import { ArrowRight, ArrowUpRight, Check, Copy } from 'lucide-react';
import { BRAND, CONTACT_CONTENT } from '../data/content';
import { gsap, prefersReducedMotion, MOTION } from '../lib/motion';
import { MagneticButton } from './MagneticButton';

interface ContactSectionProps {
  onNavigate: (href: string) => void;
}

export const ContactSection: React.FC<ContactSectionProps> = ({ onNavigate }) => {
  const sectionRef = useRef<HTMLElement>(null);
  const goldLineRef = useRef<HTMLDivElement>(null);
  const [copied, setCopied] = useState(false);

  useEffect(() => {
    if (!sectionRef.current || prefersReducedMotion()) return;

    const ctx = gsap.context(() => {
      gsap.fromTo(
        '.contact-head-line',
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
        goldLineRef.current,
        { scaleX: 0 },
        {
          scaleX: 1,
          duration: MOTION.duration.line,
          ease: MOTION.ease.expo,
          transformOrigin: 'left center',
          scrollTrigger: {
            trigger: goldLineRef.current,
            start: 'top 88%',
            toggleActions: MOTION.trigger.toggleOnce,
          },
        }
      );

      gsap.fromTo(
        '.contact-detail-item',
        { opacity: 0, y: 20 },
        {
          opacity: 1,
          y: 0,
          duration: 0.72,
          stagger: 0.08,
          ease: MOTION.ease.primary,
          scrollTrigger: {
            trigger: '.contact-details-grid',
            start: 'top 86%',
            toggleActions: MOTION.trigger.toggleOnce,
          },
        }
      );
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(BRAND.email);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2400);
    } catch {
      window.location.href = BRAND.emailHref;
    }
  };

  return (
    <section
      ref={sectionRef}
      id="contact"
      data-surface="dark"
      aria-labelledby="contact-heading"
      className="relative z-20 surface-dark crevello-section overflow-hidden shadow-[0_30px_70px_rgba(0,0,0,0.45)]"
    >
      <div className="crevello-container">
        {/* Meta Row */}
        <div className="flex items-center justify-between gap-4 pb-5 border-b border-[#F7F7F7]/15 mb-14 lg:mb-20">
          <span className="type-label text-[#C9A85C] tabular-nums">10 / Contact</span>
          <span className="type-label text-[#F7F7F7]/65">{BRAND.locationFull}</span>
        </div>

        {/* Oversized Closing Headline */}
        <div className="max-w-[1380px]">
          <h2 id="contact-heading">
            <span className="mask-line">
              <span className="contact-head-line mask-line-inner font-display font-extrabold text-[clamp(2.85rem,8.4vw,8.9rem)] leading-[0.93] tracking-[-0.04em] text-[#F7F7F7]">
                {CONTACT_CONTENT.headingLine1}
              </span>
            </span>
            <span className="mask-line sm:pl-[8%] lg:pl-[12%] mt-1">
              <span className="contact-head-line mask-line-inner font-editorial italic font-normal text-[clamp(3.2rem,9.4vw,10rem)] leading-[0.88] tracking-[-0.02em] text-[#C9A85C]">
                {CONTACT_CONTENT.headingLine2}
              </span>
            </span>
          </h2>

          <p className="type-body-lg text-[#F7F7F7]/86 mt-8 sm:mt-10 max-w-[44ch]">
            {CONTACT_CONTENT.subtitle}
          </p>
        </div>

        {/* Animated Thin Signature Gold Line */}
        <div ref={goldLineRef} className="w-full h-[1px] bg-[#C9A85C]/55 my-12 sm:my-16" />

        {/* Direct Actions & Verified Contact Directory (No Fake Form) */}
        <div className="contact-details-grid grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-14 items-start">
          {/* Primary Magnetic CTAs */}
          <div className="contact-detail-item lg:col-span-6 flex flex-col items-start gap-6">
            <p className="type-label text-[#C9A85C] text-[11px]">
              Direct Inquiry &mdash; Email or Telephone
            </p>
            <div className="flex flex-wrap items-center gap-4 sm:gap-5">
              <MagneticButton
                label={CONTACT_CONTENT.ctaPrimary}
                hoverLabel="Send an Email"
                href={BRAND.emailHref}
                variant="solid-gold"
                cursorLabel="Open"
                strength={11}
                className="py-5 px-8 text-sm"
              />
              <MagneticButton
                label={CONTACT_CONTENT.ctaSecondary}
                hoverLabel="Dial Direct"
                href={BRAND.phoneHref}
                variant="on-dark"
                cursorLabel="Open"
                strength={9}
                className="py-5 px-7 text-sm"
              />
            </div>

            <button
              type="button"
              onClick={handleCopyEmail}
              aria-live="polite"
              className="editorial-link type-label text-[11px] text-[#F7F7F7]/75 hover:text-[#C9A85C] transition-colors cursor-pointer mt-1"
            >
              {copied ? (
                <>
                  <Check className="w-3.5 h-3.5 text-[#C9A85C]" aria-hidden="true" />
                  <span className="text-[#C9A85C]">Copied {BRAND.email}</span>
                </>
              ) : (
                <>
                  <Copy className="w-3.5 h-3.5" aria-hidden="true" />
                  <span>Copy email address</span>
                </>
              )}
            </button>
          </div>

          {/* Verified Contact Details */}
          <dl className="lg:col-span-6 grid grid-cols-1 sm:grid-cols-2 gap-x-8 gap-y-8">
            <div className="contact-detail-item border-t border-[#F7F7F7]/15 pt-4">
              <dt className="type-label text-[10px] text-[#C9A85C]">Email</dt>
              <dd className="mt-2">
                <a
                  href={BRAND.emailHref}
                  className="editorial-link font-display text-lg font-medium text-[#F7F7F7] hover:text-[#C9A85C] transition-colors break-all"
                >
                  {BRAND.email}
                </a>
              </dd>
            </div>

            <div className="contact-detail-item border-t border-[#F7F7F7]/15 pt-4">
              <dt className="type-label text-[10px] text-[#C9A85C]">Telephone</dt>
              <dd className="mt-2">
                <a
                  href={BRAND.phoneHref}
                  className="editorial-link font-display text-lg font-medium text-[#F7F7F7] hover:text-[#C9A85C] transition-colors tabular-nums"
                >
                  {BRAND.phoneDisplay}
                </a>
              </dd>
            </div>

            <div className="contact-detail-item border-t border-[#F7F7F7]/15 pt-4">
              <dt className="type-label text-[10px] text-[#C9A85C]">Website</dt>
              <dd className="mt-2">
                <a
                  href={BRAND.websiteUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="editorial-link font-display text-lg font-medium text-[#F7F7F7] hover:text-[#C9A85C] transition-colors"
                >
                  <span>{BRAND.websiteDisplay}</span>
                  <ArrowUpRight className="w-4 h-4 text-[#C9A85C]" aria-hidden="true" />
                </a>
              </dd>
            </div>

            <div className="contact-detail-item border-t border-[#F7F7F7]/15 pt-4">
              <dt className="type-label text-[10px] text-[#C9A85C]">Location</dt>
              <dd className="mt-2 font-display text-lg font-medium text-[#F7F7F7]">
                {BRAND.locationFull}
              </dd>
            </div>
          </dl>
        </div>

        {/* Closing Services Directional Strip (matching original Canva Section 11) */}
        <div className="mt-16 lg:mt-20 pt-8 border-t border-[#F7F7F7]/15">
          <p className="type-label text-[10px] text-[#F7F7F7]/60 mb-5">Services</p>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            {CONTACT_CONTENT.servicesFlow.map((item, idx) => (
              <a
                key={item.href}
                href={item.href}
                onClick={(e) => {
                  e.preventDefault();
                  onNavigate(item.href);
                }}
                data-cursor="Explore"
                className="group flex items-center justify-between gap-4 px-5 py-4 border border-[#F7F7F7]/18 hover:border-[#C9A85C] hover:bg-[#C9A85C] hover:text-[#141516] transition-colors duration-300"
              >
                <span className="flex items-baseline gap-3">
                  <span className="type-label text-[10px] text-[#C9A85C] group-hover:text-[#141516] tabular-nums">
                    0{idx + 1}
                  </span>
                  <span className="font-display text-base font-semibold">{item.label}</span>
                </span>
                <ArrowRight
                  className="w-4 h-4 shrink-0 transition-transform duration-300 group-hover:translate-x-1"
                  aria-hidden="true"
                />
              </a>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};
