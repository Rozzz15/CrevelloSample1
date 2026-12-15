import React from 'react';
import { motion } from 'framer-motion';
import { ArrowUp, ArrowUpRight } from 'lucide-react';
import { BRAND, NAV_ITEMS } from '../data/crevello';

export const Footer: React.FC = () => {
  const scrollToSection = (
    e: React.MouseEvent<HTMLAnchorElement>,
    href: string
  ) => {
    e.preventDefault();
    const id = href.replace('#', '');
    const el = document.getElementById(id);
    if (el) el.scrollIntoView({ behavior: 'smooth', block: 'start' });
  };

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <footer className="relative bg-[#151515] text-[#F7F7F2] border-t border-[#252525] overflow-hidden">
      <div className="max-w-[1440px] mx-auto px-6 md:px-10 lg:px-14 pt-16 sm:pt-20 pb-8">
        {/* Top Metadata Grid */}
        <div className="grid grid-cols-1 md:grid-cols-12 gap-10 pb-14 border-b border-[#252525]">
          {/* Brand Summary */}
          <div className="md:col-span-5 flex flex-col items-center text-center md:items-start md:text-left">
            <a
              href="#home"
              onClick={(e) => scrollToSection(e, '#home')}
              aria-label="Crevello home"
              className="inline-block mb-4"
            >
              <img
                src={`${import.meta.env.BASE_URL}images/logo-whiteletter.jpg`}
                alt="Crevello — Integrated Marketing Firm"
                className="h-12 sm:h-14 w-auto mix-blend-screen"
              />
            </a>
            <p className="text-sm text-[#929292] leading-[1.6] max-w-xs mx-auto md:mx-0">
              Connecting business strategy, digital technology and creative
              marketing. Built for what&apos;s next.
            </p>
          </div>

          {/* Navigation Index */}
          <div className="md:col-span-3 text-center md:text-left">
            <p className="text-[10px] font-bold uppercase tracking-[0.2em] text-[#7D7D77] mb-4">
              Index
            </p>
            <ul className="space-y-2.5 flex flex-col items-center md:items-start">
              {NAV_ITEMS.map((item) => (
                <li key={item.id}>
                  <a
                    href={item.href}
                    onClick={(e) => scrollToSection(e, item.href)}
                    className="text-sm text-[#D2D2CC] hover:text-[#FFC400] transition-colors inline-flex items-center gap-1"
                  >
                    {item.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Location & Web */}
          <div className="md:col-span-4 flex flex-col items-center text-center md:items-start md:text-left justify-between gap-6">
            <div>
              <p className="text-[10px] font-bold uppercase tracking-[0.2em] text-[#7D7D77] mb-4">
                Location &amp; Web
              </p>
              <p className="text-sm text-[#F7F7F2] font-medium mb-2">
                {BRAND.location}
              </p>
              <a
                href={BRAND.websiteUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="group inline-flex items-center justify-center gap-1.5 text-sm text-[#FFC400] hover:text-[#F7F7F2] transition-colors font-medium"
              >
                <span>{BRAND.websiteLabel}</span>
                <ArrowUpRight className="w-3.5 h-3.5 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
              </a>
            </div>

            <div className="flex items-center justify-center md:justify-start">
              <button
                type="button"
                onClick={scrollToTop}
                className="group inline-flex items-center gap-2 text-xs uppercase tracking-[0.18em] text-[#929292] hover:text-[#F7F7F2] transition-colors cursor-pointer"
                aria-label="Scroll back to top"
              >
                <span>Back to top</span>
                <span className="inline-flex items-center justify-center w-7 h-7 border border-[#323232] group-hover:border-[#FFC400] group-hover:text-[#FFC400] transition-colors">
                  <ArrowUp className="w-3.5 h-3.5" />
                </span>
              </button>
            </div>
          </div>
        </div>

        {/* Legal / Copyright line */}
        <div className="flex flex-col items-center text-center sm:flex-row sm:items-center sm:text-left justify-between gap-3 py-6 text-[11px] text-[#767670] tracking-[0.04em]">
          <span>
            &copy; {new Date().getFullYear()} {BRAND.displayName}. All rights
            reserved.
          </span>
          <span>{BRAND.tagline}</span>
        </div>
      </div>

      {/* Monumental Typographic Finish */}
      <div
        className="w-full overflow-hidden leading-none select-none pt-2 pb-1 sm:pb-2 px-4 md:px-8"
        aria-hidden="true"
      >
        <div className="translate-y-[6%]">
          <motion.div
            initial={{ opacity: 0, y: '35%' }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: false, amount: 0.3 }}
            transition={{ duration: 0.9, ease: [0.22, 1, 0.36, 1] }}
            className="flex items-baseline justify-center font-extrabold tracking-[-0.06em] text-[clamp(4.4rem,21vw,22rem)] leading-[0.8] text-[#F7F7F2]/[0.96]"
          >
            <span>crevello</span>
            <span
              className="inline-block rounded-full bg-[#FFC400] ml-[0.04em] shrink-0"
              style={{
                width: '0.18em',
                height: '0.18em',
              }}
            />
          </motion.div>
        </div>
      </div>
    </footer>
  );
};
