import React from 'react';
import { motion, useReducedMotion } from 'framer-motion';
import { ArrowDown, ArrowUpRight } from 'lucide-react';
import { HeroVisual } from './HeroVisual';
import { BRAND } from '../data/crevello';

interface HeroProps {
  ready: boolean;
}

export const Hero: React.FC<HeroProps> = ({ ready }) => {
  const prefersReducedMotion = useReducedMotion();

  const ease = [0.22, 1, 0.36, 1] as const;

  const scrollTo = (id: string) => {
    const el = document.getElementById(id);
    if (el) el.scrollIntoView({ behavior: 'smooth', block: 'start' });
  };

  return (
    <section
      id="home"
      className="relative min-h-[100svh] flex flex-col justify-between pt-28 pb-10 lg:pt-32 lg:pb-12 bg-[#F7F7F2] editorial-grid-bg paper-grain overflow-x-clip"
    >
      <div className="relative z-10 flex-1 flex items-center w-full max-w-[1440px] mx-auto px-6 md:px-10 lg:px-14">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-8 xl:gap-12 items-center w-full py-6 lg:py-0">
          {/* Left Column: Editorial Headline & Copy (7 cols) */}
          <div className="lg:col-span-7 flex flex-col items-center text-center lg:items-start lg:text-left">
            {/* Eyebrow */}
            <motion.div
              initial={prefersReducedMotion ? false : { opacity: 0, y: 12 }}
              animate={ready ? { opacity: 1, y: 0 } : undefined}
              transition={{ duration: 0.55, delay: 0.05, ease }}
              className="flex items-center justify-center lg:justify-start gap-3 mb-7 lg:mb-9"
            >
              <span
                className="w-2 h-2 bg-[#FFC400] inline-block shrink-0"
                aria-hidden="true"
              />
              <span className="text-[11px] sm:text-xs font-bold uppercase tracking-[0.22em] text-[#151515]">
                Strategy <span className="text-[#929292] mx-1">/</span> Technology{' '}
                <span className="text-[#929292] mx-1">/</span> Marketing
              </span>
            </motion.div>

            {/* Expressive Display Headline with masked reveal */}
            <h1 className="text-[clamp(3.35rem,7.8vw,6.8rem)] font-extrabold leading-[0.94] tracking-[-0.045em] text-[#151515]">
              <span className="block overflow-hidden pb-[0.06em]">
                <motion.span
                  className="block"
                  initial={prefersReducedMotion ? false : { y: '108%' }}
                  animate={ready ? { y: '0%' } : undefined}
                  transition={{ duration: 0.72, delay: 0.14, ease }}
                >
                  Built for
                </motion.span>
              </span>
              <span className="block overflow-hidden pb-[0.08em]">
                <motion.span
                  className="block"
                  initial={prefersReducedMotion ? false : { y: '108%' }}
                  animate={ready ? { y: '0%' } : undefined}
                  transition={{ duration: 0.72, delay: 0.24, ease }}
                >
                  what&apos;s next
                  <span
                    className="inline-block w-[0.17em] h-[0.17em] rounded-full bg-[#FFC400] ml-[0.045em] align-baseline"
                    aria-hidden="true"
                  />
                  <span className="sr-only">.</span>
                </motion.span>
              </span>
            </h1>

            {/* Supporting description */}
            <motion.p
              initial={prefersReducedMotion ? false : { opacity: 0, y: 16 }}
              animate={ready ? { opacity: 1, y: 0 } : undefined}
              transition={{ duration: 0.65, delay: 0.4, ease }}
              className="mt-7 lg:mt-9 max-w-[490px] mx-auto lg:mx-0 text-[1.0625rem] sm:text-[1.1875rem] leading-[1.55] font-normal text-[#3F3F3C] tracking-[-0.01em]"
            >
              We bring business strategy, digital technology and creative
              marketing together to help your business move forward.
            </motion.p>

            {/* Primary & Secondary CTAs */}
            <motion.div
              initial={prefersReducedMotion ? false : { opacity: 0, y: 16 }}
              animate={ready ? { opacity: 1, y: 0 } : undefined}
              transition={{ duration: 0.65, delay: 0.52, ease }}
              className="mt-9 lg:mt-11 flex flex-wrap items-center justify-center lg:justify-start gap-4 sm:gap-6"
            >
              <a
                href="#contact"
                onClick={(e) => {
                  e.preventDefault();
                  scrollTo('contact');
                }}
                className="group relative inline-flex items-center gap-3 px-7 py-4 bg-[#151515] text-[#F7F7F2] text-sm font-semibold tracking-[-0.01em] overflow-hidden transition-colors hover:text-[#151515]"
              >
                <span
                  className="absolute inset-0 bg-[#FFC400] translate-y-full transition-transform duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:translate-y-0"
                  aria-hidden="true"
                />
                <span className="relative z-10">Book a free consultation</span>
                <ArrowUpRight className="relative z-10 w-4 h-4 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
              </a>

              <a
                href="#services"
                onClick={(e) => {
                  e.preventDefault();
                  scrollTo('services');
                }}
                className="group editorial-link py-2 text-sm font-semibold text-[#151515] tracking-[-0.01em]"
              >
                <span>Explore services</span>
                <ArrowDown className="w-3.5 h-3.5 transition-transform duration-300 group-hover:translate-y-0.5" />
              </a>
            </motion.div>
          </div>

          {/* Right Column: Original Architectural Kinetic Visual (5 cols) */}
          <motion.div
            initial={prefersReducedMotion ? false : { opacity: 0, scale: 0.96 }}
            animate={ready ? { opacity: 1, scale: 1 } : undefined}
            transition={{ duration: 0.85, delay: 0.28, ease }}
            className="lg:col-span-5 w-full"
          >
            <HeroVisual />
          </motion.div>
        </div>
      </div>

      {/* Bottom hairline editorial status strip */}
      <motion.div
        initial={prefersReducedMotion ? false : { opacity: 0 }}
        animate={ready ? { opacity: 1 } : undefined}
        transition={{ duration: 0.65, delay: 0.65 }}
        className="relative z-10 w-full max-w-[1440px] mx-auto px-6 md:px-10 lg:px-14 pt-6 border-t border-[#151515]/10 mt-6 lg:mt-0 flex flex-col items-center text-center sm:flex-row sm:items-center sm:text-left justify-between gap-3 text-[11px] uppercase tracking-[0.18em] text-[#767670]"
      >
        <div className="flex items-center justify-center gap-4">
          <span className="text-[#151515] font-semibold">
            {BRAND.locationShort}
          </span>
          <span className="hidden sm:inline text-[#C5C5BD]">—</span>
          <span>Digital Strategy &amp; Systems</span>
        </div>

        <button
          type="button"
          onClick={() => scrollTo('services')}
          className="inline-flex items-center justify-center gap-2 text-[#151515] hover:text-[#151515] font-semibold transition-colors cursor-pointer group w-fit"
          aria-label="Scroll down to Services section"
        >
          <span>Scroll to explore</span>
          <ArrowDown className="w-3.5 h-3.5 transition-transform duration-300 group-hover:translate-y-1" />
        </button>
      </motion.div>
    </section>
  );
};
