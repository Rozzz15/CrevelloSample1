import React, { useEffect, useRef } from 'react';
import { ArrowUp, ArrowUpRight } from 'lucide-react';
import { BRAND, NAV_ITEMS, SERVICES } from '../data/content';
import { gsap, prefersReducedMotion, MOTION } from '../lib/motion';

interface FooterProps {
  onNavigate: (href: string) => void;
}

export const Footer: React.FC<FooterProps> = ({ onNavigate }) => {
  const footerRef = useRef<HTMLElement>(null);
  const wordmarkRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!footerRef.current || !wordmarkRef.current || prefersReducedMotion()) return;

    const contactEl = document.getElementById('contact');
    const ctx = gsap.context(() => {
      gsap.fromTo(
        wordmarkRef.current,
        { clipPath: 'inset(88% 0% 0% 0%)', yPercent: 16 },
        {
          clipPath: 'inset(0% 0% 0% 0%)',
          yPercent: 0,
          duration: 0.95,
          ease: MOTION.ease.sharp,
          scrollTrigger: {
            trigger: contactEl || footerRef.current,
            start: contactEl ? 'bottom 88%' : 'top 92%',
            toggleActions: MOTION.trigger.toggleOnce,
          },
        }
      );
    }, footerRef);

    return () => ctx.revert();
  }, []);

  const handleLink = (e: React.MouseEvent<HTMLAnchorElement>, href: string) => {
    e.preventDefault();
    onNavigate(href);
  };

  return (
    <footer
      ref={footerRef}
      data-surface="gold"
      className="footer-reveal relative z-0 surface-gold pt-14 sm:pt-20 pb-8 overflow-hidden"
    >
      <div className="crevello-container">
        {/* Top Footer Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-12 gap-10 lg:gap-8 pb-12 border-b border-[#141516]/25">
          {/* Brand Column */}
          <div className="sm:col-span-2 lg:col-span-4 flex flex-col justify-between gap-6">
            <div>
              <a
                href="#top"
                onClick={(e) => handleLink(e, '#top')}
                aria-label="Crevello — Back to top"
                className="inline-block w-[164px] h-10"
              >
                <img
                  src={BRAND.logos.dark.src}
                  alt={BRAND.logos.dark.alt}
                  width={BRAND.logos.dark.width}
                  height={BRAND.logos.dark.height}
                  loading="lazy"
                  className="w-full h-full object-contain object-left"
                />
              </a>
              <p className="text-sm sm:text-base text-[#141516]/85 mt-4 max-w-[34ch] leading-relaxed">
                {BRAND.metaDescription}
              </p>
            </div>
            <p className="type-label text-[11px] text-[#141516]/75">
              {BRAND.locationFull}
            </p>
          </div>

          {/* Navigation */}
          <div className="lg:col-span-2">
            <h3 className="type-label text-[11px] text-[#141516]/65 mb-4">Navigation</h3>
            <ul className="space-y-2.5">
              {NAV_ITEMS.map((item) => (
                <li key={item.href}>
                  <a
                    href={item.href}
                    onClick={(e) => handleLink(e, item.href)}
                    className="editorial-link font-display text-sm font-semibold text-[#141516]"
                  >
                    {item.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Services */}
          <div className="lg:col-span-3">
            <h3 className="type-label text-[11px] text-[#141516]/65 mb-4">Services</h3>
            <ul className="space-y-2.5">
              {SERVICES.map((service) => (
                <li key={service.id}>
                  <a
                    href={service.anchor}
                    onClick={(e) => handleLink(e, service.anchor)}
                    className="editorial-link font-display text-sm font-semibold text-[#141516]"
                  >
                    {service.indexTitle}
                  </a>
                </li>
              ))}
              <li>
                <a
                  href="https://teamfinancials.ca/"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="editorial-link font-display text-sm font-medium text-[#141516]/80"
                >
                  <span>Sample: teamfinancials.ca</span>
                  <ArrowUpRight className="w-3.5 h-3.5" aria-hidden="true" />
                </a>
              </li>
            </ul>
          </div>

          {/* Contact */}
          <div className="lg:col-span-3 flex flex-col justify-between gap-6">
            <div>
              <h3 className="type-label text-[11px] text-[#141516]/65 mb-4">Contact</h3>
              <ul className="space-y-2.5 text-sm font-display font-semibold text-[#141516]">
                <li>
                  <a href={BRAND.emailHref} className="editorial-link break-all">
                    {BRAND.email}
                  </a>
                </li>
                <li>
                  <a href={BRAND.phoneHref} className="editorial-link tabular-nums">
                    {BRAND.phoneDisplay}
                  </a>
                </li>
                <li>
                  <a
                    href={BRAND.websiteUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="editorial-link"
                  >
                    {BRAND.websiteDisplay}
                  </a>
                </li>
              </ul>
            </div>

            <div>
              <button
                type="button"
                onClick={() => onNavigate('#top')}
                data-cursor="Open"
                aria-label="Scroll back to the top of the page"
                className="group inline-flex items-center gap-3 px-4 py-2.5 border border-[#141516] text-[#141516] hover:bg-[#141516] hover:text-[#F7F7F7] type-label text-[11px] transition-colors cursor-pointer"
              >
                <span>Back to Top</span>
                <ArrowUp
                  className="w-3.5 h-3.5 transition-transform duration-300 group-hover:-translate-y-0.5"
                  aria-hidden="true"
                />
              </button>
            </div>
          </div>
        </div>

        {/* Oversized Edge-to-Edge CREVELLO Wordmark */}
        <div className="pt-8 sm:pt-10 pb-4 overflow-hidden">
          <div ref={wordmarkRef} className="will-change-transform">
            <p
              aria-hidden="true"
              className="font-display font-extrabold uppercase text-[#141516] text-center select-none leading-[0.84] tracking-[-0.045em] text-[clamp(2.9rem,15.2vw,16.2rem)]"
            >
              CREVELLO
            </p>
          </div>
        </div>

        {/* Copyright Row */}
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 pt-4 border-t border-[#141516]/20 text-xs font-display text-[#141516]/80">
          <p>&copy; {new Date().getFullYear()} Crevello. All rights reserved.</p>
          <p className="font-editorial italic text-sm text-[#141516]">
            The Crevello Advantage &mdash; Louie &amp; Eric
          </p>
        </div>
      </div>
    </footer>
  );
};
