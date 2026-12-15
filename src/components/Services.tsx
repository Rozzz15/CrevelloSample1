import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ArrowUpRight, Plus, Minus } from 'lucide-react';
import { SERVICES } from '../data/crevello';

export const Services: React.FC = () => {
  const [expandedId, setExpandedId] = useState<string>('advisory');

  const toggleService = (id: string) => {
    setExpandedId((prev) => (prev === id ? '' : id));
  };

  const scrollToContact = (e: React.MouseEvent<HTMLAnchorElement>) => {
    e.preventDefault();
    const target = document.getElementById('contact');
    if (target) target.scrollIntoView({ behavior: 'smooth', block: 'start' });
  };

  return (
    <section
      id="services"
      className="relative bg-[#F7F7F2] py-24 sm:py-32 lg:py-36 paper-grain"
    >
      <div className="relative z-10 max-w-[1440px] mx-auto px-6 md:px-10 lg:px-14">
        {/* Asymmetric Section Header */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-end mb-16 lg:mb-24">
          <div className="lg:col-span-8">
            <motion.div
              initial={{ opacity: 0, y: 12 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: false, amount: 'some' }}
              transition={{ duration: 0.5 }}
              className="flex items-center justify-center lg:justify-start gap-3 text-xs font-bold uppercase tracking-[0.2em] text-[#151515] mb-5"
            >
              <span className="text-[#929292] tabular-nums-strict">01</span>
              <span className="text-[#FFC400]">/</span>
              <span>What we do</span>
            </motion.div>

            <motion.h2
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: false, amount: 'some' }}
              transition={{ duration: 0.65, ease: [0.22, 1, 0.36, 1] }}
              className="text-center lg:text-left text-[clamp(2.4rem,5.2vw,4.6rem)] font-extrabold leading-[0.98] tracking-[-0.04em] text-[#151515]"
            >
              Everything connected.
              <br />
              <span className="text-[#787872]">Growth made simpler.</span>
            </motion.h2>
          </div>

          <motion.div
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: false, amount: 'some' }}
            transition={{ duration: 0.6, delay: 0.15 }}
            className="lg:col-span-4 lg:border-l lg:border-[#151515]/14 lg:pl-8"
          >
            <p className="text-sm sm:text-[15px] leading-[1.6] text-[#4E4E4A] max-w-sm mx-auto lg:mx-0 text-center lg:text-left">
              Three integrated disciplines working as one system—so strategy
              shapes the technology, and technology amplifies the marketing.
            </p>
          </motion.div>
        </div>

        {/* Interactive Ruled Service Matrix */}
        <div className="border-t border-[#151515]/18">
          {SERVICES.map((service, index) => {
            const isOpen = expandedId === service.id;

            return (
              <motion.article
                key={service.id}
                initial={{ opacity: 0, y: 18 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: false, amount: 'some' }}
                transition={{ duration: 0.55, delay: index * 0.08 }}
                className={`group relative border-b border-[#151515]/18 transition-colors duration-300 ${
                  isOpen ? 'bg-[#EFEFE8]/85' : 'hover:bg-[#EFEFE8]/45'
                }`}
              >
                {/* Left Electric Amber indicator rail */}
                <span
                  aria-hidden="true"
                  className={`absolute left-0 top-0 bottom-0 w-1 bg-[#FFC400] transition-transform duration-400 origin-top ${
                    isOpen ? 'scale-y-100' : 'scale-y-0 group-hover:scale-y-100'
                  }`}
                />

                <button
                  type="button"
                  onClick={() => toggleService(service.id)}
                  aria-expanded={isOpen}
                  aria-controls={`service-panel-${service.id}`}
                  className="w-full text-left py-8 sm:py-10 lg:py-12 px-4 sm:px-6 lg:px-8 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#FFC400] focus-visible:ring-inset"
                >
                  <div className="grid grid-cols-1 lg:grid-cols-12 gap-5 lg:gap-8 items-start lg:items-center">
                    {/* Number & Index Meta */}
                    <div className="lg:col-span-2 flex flex-col items-center justify-center lg:justify-start lg:items-start gap-3 lg:gap-1.5">
                      <div className="flex items-center justify-center gap-3 lg:flex-col lg:items-start lg:gap-1.5">
                        <span
                          className={`text-2xl sm:text-3xl font-extrabold tracking-[-0.04em] tabular-nums-strict transition-colors duration-300 ${
                            isOpen
                              ? 'text-[#151515]'
                              : 'text-[#929292] group-hover:text-[#151515]'
                          }`}
                        >
                          {service.number}
                        </span>
                        <span className="text-[10px] font-bold uppercase tracking-[0.2em] text-[#7D7D77]">
                          {service.category}
                        </span>
                      </div>
                      <span
                        className={`lg:hidden inline-flex items-center justify-center w-9 h-9 border transition-all duration-300 ${
                          isOpen
                            ? 'bg-[#151515] border-[#151515] text-[#FFC400]'
                            : 'border-[#151515]/20 text-[#151515]'
                        }`}
                        aria-hidden="true"
                      >
                        {isOpen ? (
                          <Minus className="w-4 h-4" />
                        ) : (
                          <Plus className="w-4 h-4" />
                        )}
                      </span>
                    </div>

                    {/* Title */}
                    <div className="lg:col-span-4 text-center lg:text-left">
                      <h3 className="text-[clamp(1.6rem,2.6vw,2.35rem)] font-bold tracking-[-0.03em] leading-[1.08] text-[#151515]">
                        {service.title}
                      </h3>
                      <span className="inline-block mt-2 text-xs font-medium text-[#7D7D77] tracking-[-0.005em]">
                        {service.accentNote}
                      </span>
                    </div>

                    {/* Concise Summary */}
                    <div className="lg:col-span-5 lg:pr-4">
                      <p className="text-[15px] sm:text-base leading-[1.58] text-[#353532] max-w-md mx-auto lg:mx-0 text-center lg:text-left">
                        {service.summary}
                      </p>
                    </div>

                    {/* Expand Toggle Icon */}
                    <div className="lg:col-span-1 hidden lg:flex justify-end">
                      <span
                        className={`inline-flex items-center justify-center w-11 h-11 border transition-all duration-300 ${
                          isOpen
                            ? 'bg-[#151515] border-[#151515] text-[#FFC400]'
                            : 'border-[#151515]/20 text-[#151515] group-hover:border-[#151515] group-hover:bg-[#151515] group-hover:text-[#F7F7F2]'
                        }`}
                        aria-hidden="true"
                      >
                        {isOpen ? (
                          <Minus className="w-4 h-4" />
                        ) : (
                          <Plus className="w-4 h-4" />
                        )}
                      </span>
                    </div>
                  </div>
                </button>

                {/* Expandable Details Drawer */}
                <AnimatePresence initial={false}>
                  {isOpen && (
                    <motion.div
                      id={`service-panel-${service.id}`}
                      initial={{ height: 0, opacity: 0 }}
                      animate={{ height: 'auto', opacity: 1 }}
                      exit={{ height: 0, opacity: 0 }}
                      transition={{ duration: 0.42, ease: [0.22, 1, 0.36, 1] }}
                      className="overflow-hidden"
                    >
                      <div className="px-4 sm:px-6 lg:px-8 pb-9 sm:pb-11 lg:pb-12 pt-1">
                        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 pt-6 border-t border-[#151515]/10">
                          <div className="hidden lg:block lg:col-span-2" />

                          {/* Additional text & structured capabilities */}
                          <div className="lg:col-span-6 space-y-5 text-center lg:text-left">
                            <p className="text-[11px] font-bold uppercase tracking-[0.2em] text-[#7D7D77]">
                              Included focus areas
                            </p>
                            <p className="text-[15px] leading-[1.6] text-[#151515] font-medium max-w-lg mx-auto lg:mx-0">
                              {service.additional}
                            </p>

                            <ul className="grid grid-cols-1 sm:grid-cols-2 gap-x-8 gap-y-2.5 pt-1">
                              {service.deliverables.map((item) => (
                                <li
                                  key={item}
                                  className="flex items-center justify-center lg:justify-start gap-2.5 text-sm text-[#3F3F3C]"
                                >
                                  <span
                                    className="w-1.5 h-1.5 bg-[#FFC400] shrink-0"
                                    aria-hidden="true"
                                  />
                                  <span>{item}</span>
                                </li>
                              ))}
                            </ul>
                          </div>

                          {/* CTA */}
                          <div className="lg:col-span-4 flex flex-col items-center justify-end lg:items-end">
                            <a
                              href={service.href}
                              onClick={scrollToContact}
                              className="group/btn inline-flex items-center gap-3 px-6 py-3.5 bg-[#151515] text-[#F7F7F2] text-sm font-semibold tracking-[-0.01em] transition-all hover:bg-[#FFC400] hover:text-[#151515] w-fit"
                            >
                              <span>{service.ctaLabel}</span>
                              <ArrowUpRight className="w-4 h-4 transition-transform duration-300 group-hover/btn:translate-x-0.5 group-hover/btn:-translate-y-0.5" />
                            </a>
                          </div>
                        </div>
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>
              </motion.article>
            );
          })}
        </div>
      </div>
    </section>
  );
};
