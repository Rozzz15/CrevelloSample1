import React from 'react';
import { motion } from 'framer-motion';
import { ArrowUpRight, MapPin } from 'lucide-react';
import { BRAND } from '../data/crevello';

export const About: React.FC = () => {
  const scrollToContact = (e: React.MouseEvent<HTMLAnchorElement>) => {
    e.preventDefault();
    const target = document.getElementById('contact');
    if (target) target.scrollIntoView({ behavior: 'smooth', block: 'start' });
  };

  return (
    <section
      id="about"
      className="relative bg-[#F7F7F2] py-24 sm:py-32 lg:py-40 paper-grain overflow-x-clip"
    >
      <div className="relative z-10 max-w-[1440px] mx-auto px-6 md:px-10 lg:px-14">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-center">
          {/* Left Column: Editorial Image Composition (6 cols) */}
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: false, amount: 'some' }}
            transition={{ duration: 0.72, ease: [0.22, 1, 0.36, 1] }}
            className="lg:col-span-6 relative"
          >
            {/* Subtle offset drafting plate behind image */}
            <div
              className="hidden sm:block absolute -bottom-4 -right-4 w-full h-full border border-[#151515]/14 pointer-events-none"
              aria-hidden="true"
            />

            <div className="relative overflow-hidden bg-[#E9E9E2] border border-[#151515]/12 group">
              <div className="aspect-[4/5] w-full overflow-hidden">
                <img
                  src={`${import.meta.env.BASE_URL}images/about-crevello.png`}
                  alt="Crevello founders in suits with the tagline We built Crevello so you never have to build alone"
                  loading="lazy"
                  className="w-full h-full object-cover transition-transform duration-700 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:scale-[1.035]"
                />
              </div>

              {/* Clean bottom location tag integrated inside frame edge */}
              <div className="flex items-center justify-center gap-4 sm:justify-between px-5 py-3.5 bg-[#151515] text-[#F7F7F2]">
                <div className="flex items-center gap-2 text-[11px] font-semibold uppercase tracking-[0.16em]">
                  <MapPin
                    className="w-3.5 h-3.5 text-[#FFC400]"
                    aria-hidden="true"
                  />
                  <span>{BRAND.location}</span>
                </div>
                <span className="text-[10px] tracking-[0.16em] text-[#929292] uppercase hidden sm:inline">
                  EST. STUDIO
                </span>
              </div>
            </div>
          </motion.div>

          {/* Right Column: Editorial Typography & Narrative (6 cols) */}
          <div className="lg:col-span-6 lg:pl-6 xl:pl-10">
            <motion.div
              initial={{ opacity: 0, y: 12 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: false, amount: 'some' }}
              transition={{ duration: 0.5 }}
              className="flex items-center justify-center lg:justify-start gap-3 text-xs font-bold uppercase tracking-[0.2em] text-[#151515] mb-6"
            >
              <span className="text-[#929292] tabular-nums-strict">04</span>
              <span className="text-[#FFC400]">/</span>
              <span>About Crevello</span>
            </motion.div>

            <motion.h2
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: false, amount: 'some' }}
              transition={{ duration: 0.65, ease: [0.22, 1, 0.36, 1] }}
              className="text-center lg:text-left text-[clamp(2.4rem,4.8vw,4.25rem)] font-extrabold leading-[0.98] tracking-[-0.04em] text-[#151515] mb-8"
            >
              Good people.
              <br />
              <span className="text-[#787872]">Better solutions</span>
              <span
                className="inline-block w-[0.17em] h-[0.17em] rounded-full bg-[#FFC400] ml-[0.045em] align-baseline"
                aria-hidden="true"
              />
              <span className="sr-only">.</span>
            </motion.h2>

            <motion.p
              initial={{ opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: false, amount: 'some' }}
              transition={{ duration: 0.6, delay: 0.1 }}
              className="text-[1.0625rem] sm:text-[1.1875rem] leading-[1.65] text-[#363632] max-w-xl mx-auto lg:mx-0 mb-10"
            >
              We&apos;re a growth-focused team based in Ajax and Pickering,
              Ontario. We connect business advisory, technology and marketing so
              small businesses can move forward with clarity.
            </motion.p>

            {/* Hairline Pillars Strip */}
            <motion.div
              initial={{ opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: false, amount: 'some' }}
              transition={{ duration: 0.6, delay: 0.18 }}
              className="grid grid-cols-3 gap-4 py-6 border-y border-[#151515]/14 mb-10 text-center lg:text-left"
            >
              <div>
                <p className="text-[10px] font-bold uppercase tracking-[0.18em] text-[#929292] mb-1">
                  01
                </p>
                <p className="text-sm font-bold text-[#151515] tracking-[-0.01em]">
                  Advisory
                </p>
              </div>
              <div className="border-l border-[#151515]/12 pl-4">
                <p className="text-[10px] font-bold uppercase tracking-[0.18em] text-[#929292] mb-1">
                  02
                </p>
                <p className="text-sm font-bold text-[#151515] tracking-[-0.01em]">
                  Technology
                </p>
              </div>
              <div className="border-l border-[#151515]/12 pl-4">
                <p className="text-[10px] font-bold uppercase tracking-[0.18em] text-[#929292] mb-1">
                  03
                </p>
                <p className="text-sm font-bold text-[#151515] tracking-[-0.01em]">
                  Marketing
                </p>
              </div>
            </motion.div>

            {/* CTA */}
            <motion.div
              initial={{ opacity: 0, y: 12 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: false, amount: 'some' }}
              transition={{ duration: 0.55, delay: 0.25 }}
              className="flex justify-center lg:justify-start"
            >
              <a
                href="#contact"
                onClick={scrollToContact}
                className="group relative inline-flex items-center gap-3 px-7 py-4 bg-[#151515] text-[#F7F7F2] text-sm font-semibold tracking-[-0.01em] overflow-hidden transition-colors hover:text-[#151515]"
              >
                <span
                  className="absolute inset-0 bg-[#FFC400] translate-y-full transition-transform duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:translate-y-0"
                  aria-hidden="true"
                />
                <span className="relative z-10">Get to know us</span>
                <ArrowUpRight className="relative z-10 w-4 h-4 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
              </a>
            </motion.div>
          </div>
        </div>
      </div>
    </section>
  );
};
