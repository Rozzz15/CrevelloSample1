import React from 'react';
import { motion } from 'framer-motion';
import { ArrowUpRight, Info } from 'lucide-react';
import { PORTFOLIO_PROJECTS } from '../data/crevello';

export const Portfolio: React.FC = () => {
  return (
    <section
      id="work"
      className="relative bg-[#E9E9E2] py-24 sm:py-32 lg:py-36 border-t border-[#151515]/10"
    >
      <div className="max-w-[1440px] mx-auto px-6 md:px-10 lg:px-14">
        {/* Section Header */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-end mb-16 lg:mb-24">
          <div className="lg:col-span-7">
            <motion.div
              initial={{ opacity: 0, y: 12 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: false, amount: 'some' }}
              transition={{ duration: 0.5 }}
              className="flex items-center justify-center lg:justify-start gap-3 text-xs font-bold uppercase tracking-[0.2em] text-[#151515] mb-5"
            >
              <span className="text-[#929292] tabular-nums-strict">02</span>
              <span className="text-[#FFC400]">/</span>
              <span>Selected work</span>
            </motion.div>

            <motion.h2
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: false, amount: 'some' }}
              transition={{ duration: 0.65, ease: [0.22, 1, 0.36, 1] }}
              className="text-center lg:text-left text-[clamp(2.4rem,5.2vw,4.6rem)] font-extrabold leading-[0.98] tracking-[-0.04em] text-[#151515]"
            >
              Ideas into action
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
            transition={{ duration: 0.6, delay: 0.12 }}
            className="lg:col-span-5 flex justify-center lg:justify-end"
          >
            <div className="flex items-start gap-3 p-4 bg-[#F7F7F2] border border-[#151515]/10 max-w-md">
              <Info
                className="w-4 h-4 text-[#151515] shrink-0 mt-0.5"
                aria-hidden="true"
              />
              <p className="text-xs leading-[1.55] text-[#4A4A46]">
                <strong className="text-[#151515] font-semibold">
                  Illustrative project examples.
                </strong>{' '}
                Visual placeholders are displayed below until approved project
                screenshots and verified case studies are finalized.
              </p>
            </div>
          </motion.div>
        </div>

        {/* Large Asymmetric Editorial Project Compositions */}
        <div className="space-y-24 lg:space-y-32">
          {PORTFOLIO_PROJECTS.map((project, idx) => {
            const isReversed = idx % 2 === 1;

            return (
              <motion.article
                key={project.id}
                initial={{ opacity: 0, y: 28 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: false, amount: 'some' }}
                transition={{ duration: 0.72, ease: [0.22, 1, 0.36, 1] }}
                className="group grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-end"
              >
                {/* Visual Composition Frame */}
                <div
                  className={`lg:col-span-8 ${
                    isReversed ? 'lg:order-2' : 'lg:order-1'
                  }`}
                >
                  <div className="relative overflow-hidden bg-[#151515] border border-[#151515]/12">
                    {/* Top architectural frame bar indicating concept placeholder */}
                    <div className="flex items-center justify-between px-4 py-2.5 bg-[#151515] text-[#F7F7F2] border-b border-[#252525] text-[10px] font-semibold uppercase tracking-[0.18em]">
                      <span className="flex items-center gap-2">
                        <span
                          className="w-1.5 h-1.5 bg-[#FFC400]"
                          aria-hidden="true"
                        />
                        {project.placeholderLabel}
                      </span>
                      <span className="text-[#929292] tabular-nums-strict">
                        REF / {project.number}
                      </span>
                    </div>

                    {/* Image Container with smooth editorial zoom on hover */}
                    <a
                      href={project.href}
                      target={project.href ? '_blank' : undefined}
                      rel={project.href ? 'noopener noreferrer' : undefined}
                      aria-label={project.href ? `Visit ${project.title} website` : undefined}
                      className={`relative block w-full ${project.aspectClass} overflow-hidden bg-[#252525]`}
                    >
                      <img
                        src={project.image}
                        alt={project.imageAlt}
                        loading="lazy"
                        className="w-full h-full object-cover transition-transform duration-700 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:scale-[1.045]"
                      />
                      {/* Subtle vignette scrim for editorial depth */}
                      <div
                        className="absolute inset-0 bg-gradient-to-t from-[#151515]/35 via-transparent to-transparent opacity-60 group-hover:opacity-40 transition-opacity duration-500"
                        aria-hidden="true"
                      />

                      {/* Floating Project Index Tag on hover */}
                      <div className="absolute bottom-4 left-4 sm:bottom-6 sm:left-6 flex items-center gap-2 px-3 py-1.5 bg-[#F7F7F2]/95 text-[#151515] text-[10px] font-bold uppercase tracking-[0.18em] backdrop-blur-sm border border-[#151515]/10">
                        <span>{project.category}</span>
                      </div>
                    </a>
                  </div>
                </div>

                {/* Editorial Details Column */}
                <div
                  className={`lg:col-span-4 flex flex-col justify-end ${
                    isReversed
                      ? 'lg:order-1 lg:pr-4'
                      : 'lg:order-2 lg:pl-4'
                  }`}
                >
                  <div className="border-t border-[#151515]/20 pt-6 lg:pt-8 text-center lg:text-left">
                    <div className="flex items-center justify-center gap-4 lg:justify-between mb-4">
                      <span className="text-xs font-bold uppercase tracking-[0.18em] text-[#7D7D77]">
                        PROJECT {project.number}
                      </span>
                      <span
                        className="text-3xl font-extrabold tracking-[-0.05em] text-[#151515]/18 group-hover:text-[#FFC400] transition-colors duration-300 tabular-nums-strict"
                        aria-hidden="true"
                      >
                        {project.number}
                      </span>
                    </div>

                    <p className="text-[11px] font-bold uppercase tracking-[0.18em] text-[#151515] mb-3">
                      {project.category}
                    </p>

                    <h3 className="text-[clamp(1.85rem,3vw,2.6rem)] font-extrabold tracking-[-0.035em] leading-[1.06] text-[#151515] mb-4">
                      {project.title}
                    </h3>

                    <p className="text-[15px] sm:text-base leading-[1.6] text-[#3F3F3C] mb-6 max-w-sm mx-auto lg:mx-0">
                      {project.description}
                    </p>

                    {/* Discipline labels */}
                    <div className="flex flex-wrap justify-center lg:justify-start gap-2 pt-2 border-t border-[#151515]/10">
                      {project.disciplines.map((disc) => (
                        <span
                          key={disc}
                          className="inline-block text-[11px] font-medium text-[#52524D] py-1 pr-3 after:content-['·'] after:ml-3 after:text-[#929292] last:after:content-none last:pr-0"
                        >
                          {disc}
                        </span>
                      ))}
                    </div>

                    {project.href && (
                      <a
                        href={project.href}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="mt-6 flex w-fit items-center justify-center gap-1.5 mx-auto lg:mx-0 text-[12px] font-bold uppercase tracking-[0.14em] text-[#151515] border-b border-[#151515] pb-1 hover:text-[#7D7D77] hover:border-[#7D7D77] transition-colors duration-300"
                      >
                        {project.linkLabel ?? 'Visit website'}
                        <ArrowUpRight className="w-3.5 h-3.5" aria-hidden="true" />
                      </a>
                    )}

                    {/* Clear Status Footer */}
                    <p className="mt-6 text-[11px] uppercase tracking-[0.14em] text-[#7A7A73]">
                      Case study pending approval
                    </p>
                  </div>
                </div>
              </motion.article>
            );
          })}
        </div>
      </div>
    </section>
  );
};
