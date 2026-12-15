import React, { useRef } from 'react';
import {
  motion,
  useScroll,
  useSpring,
  useReducedMotion,
} from 'framer-motion';
import { APPROACH_STEPS } from '../data/crevello';

export const Approach: React.FC = () => {
  const sectionRef = useRef<HTMLDivElement>(null);
  const prefersReducedMotion = useReducedMotion();

  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ['start 72%', 'end 65%'],
  });

  const smoothProgress = useSpring(scrollYProgress, {
    stiffness: 180,
    damping: 30,
    restDelta: 0.001,
  });

  return (
    <section
      ref={sectionRef}
      id="approach"
      className="relative bg-[#151515] text-[#F7F7F2] py-24 sm:py-32 lg:py-40 editorial-grid-dark overflow-x-clip"
    >
      <div className="relative z-10 max-w-[1440px] mx-auto px-6 md:px-10 lg:px-14">
        {/* Section Header */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-end mb-20 lg:mb-28">
          <div className="lg:col-span-8">
            <motion.div
              initial={{ opacity: 0, y: 12 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: false, amount: 'some' }}
              transition={{ duration: 0.5 }}
              className="flex items-center justify-center lg:justify-start gap-3 text-xs font-bold uppercase tracking-[0.2em] text-[#F7F7F2] mb-5"
            >
              <span className="text-[#929292] tabular-nums-strict">03</span>
              <span className="text-[#FFC400]">/</span>
              <span>Our approach</span>
            </motion.div>

            <motion.h2
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: false, amount: 'some' }}
              transition={{ duration: 0.65, ease: [0.22, 1, 0.36, 1] }}
              className="text-center lg:text-left text-[clamp(2.4rem,5.4vw,4.8rem)] font-extrabold leading-[0.96] tracking-[-0.04em] text-[#F7F7F2]"
            >
              From idea to impact
              <span
                className="inline-block w-[0.17em] h-[0.17em] rounded-full bg-[#FFC400] ml-[0.045em] align-baseline"
                aria-hidden="true"
              />
              <span className="sr-only">.</span>
            </motion.h2>
          </div>

          <motion.div
            initial={{ opacity: 0, y: 14 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: false, amount: 'some' }}
            transition={{ duration: 0.6, delay: 0.14 }}
            className="lg:col-span-4 lg:flex lg:justify-end"
          >
            <p className="text-sm sm:text-[15px] leading-[1.6] text-[#929292] max-w-xs mx-auto lg:mx-0 text-center lg:text-right">
              A clear, disciplined process designed to keep decisions practical
              and momentum steady.
            </p>
          </motion.div>
        </div>

        {/* Connected Architectural Timeline */}
        <div className="relative">
          {/* Desktop Horizontal Connecting Track */}
          <div
            className="hidden lg:block absolute top-[28px] left-0 right-0 h-[1px] bg-[#252525]"
            aria-hidden="true"
          >
            <motion.div
              className="h-full bg-[#FFC400] origin-left"
              style={{
                scaleX: prefersReducedMotion ? 1 : smoothProgress,
              }}
            />
          </div>

          {/* Mobile Vertical Connecting Track */}
          <div
            className="hidden"
            aria-hidden="true"
          >
            <motion.div
              className="w-full h-full bg-[#FFC400] origin-top"
              style={{
                scaleY: prefersReducedMotion ? 1 : smoothProgress,
              }}
            />
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-3 gap-14 lg:gap-12">
            {APPROACH_STEPS.map((step, idx) => (
              <motion.div
                key={step.number}
                initial={{ opacity: 0, y: 24 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: false, amount: 'some' }}
                transition={{
                  duration: 0.65,
                  delay: idx * 0.12,
                  ease: [0.22, 1, 0.36, 1],
                }}
                className="group relative text-center lg:text-left"
              >
                {/* Timeline Node Marker */}
                <div className="relative flex items-center justify-center mb-6 lg:mb-10 lg:justify-start">
                  <div className="relative flex items-center justify-center w-6 h-6 lg:w-14 lg:h-14 bg-[#151515] border border-[#383838] group-hover:border-[#FFC400] transition-colors duration-300">
                    <span className="w-2 h-2 lg:w-2.5 lg:h-2.5 bg-[#FFC400] rounded-full" />
                    {/* Subtle step index hidden on mobile, shown on desktop */}
                    <span className="hidden lg:block absolute -top-2.5 -right-2.5 px-1.5 py-0.5 bg-[#252525] text-[9px] font-bold tracking-[0.14em] text-[#F7F7F2] tabular-nums-strict">
                      {step.number}
                    </span>
                  </div>
                </div>

                {/* Step Phase Metadata */}
                <div className="flex items-center justify-center lg:justify-start gap-3 text-[11px] font-bold uppercase tracking-[0.22em] text-[#FFC400] mb-4">
                  <span className="lg:hidden tabular-nums-strict">
                    {step.number} /
                  </span>
                  <span>{step.phase}</span>
                  <span className="hidden lg:inline-block h-px w-8 bg-[#383838] group-hover:bg-[#FFC400] transition-colors duration-300" />
                </div>

                {/* Step Heading */}
                <h3 className="text-[clamp(2rem,3.4vw,3rem)] font-extrabold tracking-[-0.035em] leading-[1.04] text-[#F7F7F2] mb-4">
                  {step.heading}
                </h3>

                {/* Step Description */}
                <p className="text-[15px] sm:text-base leading-[1.65] text-[#B8B8B2] max-w-sm mx-auto lg:mx-0">
                  {step.description}
                </p>

                {/* Subtle bottom architectural bracket accent */}
                <div className="mt-8 pt-4 border-t border-[#252525] flex items-center justify-between text-[10px] uppercase tracking-[0.18em] text-[#666660] group-hover:text-[#929292] transition-colors">
                  <span>STEP {step.number}</span>
                  <span className="font-semibold text-[#929292] group-hover:text-[#FFC400] transition-colors">
                    {step.phase}
                  </span>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};
