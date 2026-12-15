import React from 'react';
import { motion } from 'framer-motion';
import { ArrowUpRight, Clock } from 'lucide-react';
import { BRAND } from '../data/crevello';

export const Contact: React.FC = () => {
  return (
    <section
      id="contact"
      className="relative bg-[#151515] text-[#F7F7F2] py-24 sm:py-32 lg:py-40 overflow-hidden editorial-grid-dark border-t border-[#252525]"
    >
      {/* Subtle architectural geometric corner emblem */}
      <svg
        viewBox="0 0 320 320"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        className="absolute -right-24 -top-24 w-[360px] h-[360px] sm:w-[460px] sm:h-[460px] opacity-[0.07] pointer-events-none select-none"
        aria-hidden="true"
      >
        <circle
          cx="160"
          cy="160"
          r="140"
          stroke="#F7F7F2"
          strokeWidth="1.5"
        />
        <circle
          cx="160"
          cy="160"
          r="92"
          stroke="#FFC400"
          strokeWidth="18"
          strokeDasharray="180 420"
        />
        <line x1="160" y1="0" x2="160" y2="320" stroke="#F7F7F2" strokeWidth="1" />
        <line x1="0" y1="160" x2="320" y2="160" stroke="#F7F7F2" strokeWidth="1" />
      </svg>

      <div className="relative z-10 max-w-[1440px] mx-auto px-6 md:px-10 lg:px-14">
        <div className="max-w-4xl mx-auto text-center lg:mx-0 lg:text-left">
          {/* Section Label */}
          <motion.div
            initial={{ opacity: 0, y: 12 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: false, amount: 'some' }}
            transition={{ duration: 0.5 }}
            className="flex items-center justify-center lg:justify-start gap-3 text-xs font-bold uppercase tracking-[0.2em] text-[#F7F7F2] mb-7"
          >
            <span className="text-[#929292] tabular-nums-strict">05</span>
            <span className="text-[#FFC400]">/</span>
            <span>Let&apos;s talk</span>
          </motion.div>

          {/* Display Headline */}
          <motion.h2
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: false, amount: 'some' }}
            transition={{ duration: 0.72, ease: [0.22, 1, 0.36, 1] }}
            className="text-[clamp(2.8rem,6.8vw,5.8rem)] font-extrabold leading-[0.95] tracking-[-0.045em] text-[#F7F7F2] mb-8"
          >
            What&apos;s next for
            <br />
            your business
            <span className="text-[#FFC400]">?</span>
          </motion.h2>

          {/* Supporting Description */}
          <motion.p
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: false, amount: 'some' }}
            transition={{ duration: 0.65, delay: 0.12 }}
            className="text-[1.1rem] sm:text-[1.28rem] leading-[1.6] text-[#C8C8C2] max-w-2xl mx-auto lg:mx-0 mb-11"
          >
            Start with a free 30-minute business advisory consultation.
            Let&apos;s explore what your business needs and where you want to
            go.
          </motion.p>

          {/* Focal Electric Amber CTA */}
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: false, amount: 'some' }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="flex flex-col items-center sm:flex-row sm:items-center gap-6"
          >
            <a
              href={BRAND.websiteUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="group relative inline-flex items-center justify-center gap-4 px-8 py-5 bg-[#FFC400] text-[#151515] font-bold text-base tracking-[-0.015em] transition-all hover:bg-[#F7F7F2] w-full sm:w-auto"
            >
              <span>Visit Crevello to connect</span>
              <ArrowUpRight className="w-5 h-5 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
            </a>

            <div className="flex items-center justify-center gap-2.5 text-xs uppercase tracking-[0.16em] text-[#929292]">
              <Clock className="w-4 h-4 text-[#FFC400] shrink-0" aria-hidden="true" />
              <span>Free 30-min advisory session</span>
            </div>
          </motion.div>

          {/* Transparent prototype CTA note */}
          <motion.p
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: false, amount: 'some' }}
            transition={{ duration: 0.6, delay: 0.3 }}
            className="mt-7 text-xs text-[#7F7F79] leading-[1.55] max-w-lg mx-auto lg:mx-0 border-l-0 sm:border-l border-[#383838] sm:pl-3.5"
          >
            Prototype link directs to{' '}
            <a
              href={BRAND.websiteUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="text-[#B8B8B2] underline underline-offset-4 hover:text-[#FFC400] transition-colors"
            >
              {BRAND.websiteLabel}
            </a>{' '}
            until a dedicated consultation booking destination is configured.
          </motion.p>
        </div>
      </div>
    </section>
  );
};
