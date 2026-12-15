import React, { useEffect, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ArrowUpRight, Menu, X } from 'lucide-react';
import { NAV_ITEMS, BRAND } from '../data/crevello';

export const Navbar: React.FC = () => {
  const [scrolled, setScrolled] = useState(false);
  const [activeSection, setActiveSection] = useState<string>('home');
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 36);

      const scrollPosition = window.scrollY + 180;
      const sections = NAV_ITEMS.map((item) => ({
        id: item.id,
        element: document.getElementById(item.id),
      })).filter((item) => item.element !== null);

      for (let i = sections.length - 1; i >= 0; i--) {
        const el = sections[i].element;
        if (el && el.offsetTop <= scrollPosition) {
          setActiveSection(sections[i].id);
          break;
        }
      }
    };

    window.addEventListener('scroll', handleScroll, { passive: true });
    handleScroll();
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  // Lock body scroll when mobile menu is open
  useEffect(() => {
    if (mobileMenuOpen) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = '';
    }
    return () => {
      document.body.style.overflow = '';
    };
  }, [mobileMenuOpen]);

  const handleLinkClick = (
    e: React.MouseEvent<HTMLAnchorElement>,
    href: string
  ) => {
    e.preventDefault();
    setMobileMenuOpen(false);
    const id = href.replace('#', '');
    const target = document.getElementById(id);
    if (target) {
      target.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  return (
    <>
      <header
        className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
          scrolled
            ? 'bg-[#F7F7F2]/92 backdrop-blur-md border-b border-[#151515]/10 py-3.5'
            : 'bg-transparent py-5 lg:py-6'
        }`}
      >
        <div className="max-w-[1440px] mx-auto px-6 md:px-10 lg:px-14 flex items-center justify-between">
          {/* Logo */}
          <a
            href="#home"
            onClick={(e) => handleLinkClick(e, '#home')}
            className="relative z-10 inline-flex items-center focus-visible:outline-[#FFC400]"
            aria-label="Crevello home"
          >
            <img
              src={`${import.meta.env.BASE_URL}images/blacklogo-header.png`}
              alt="Crevello — Integrated Marketing Firm"
              className="h-8 md:h-9 lg:h-10 w-auto select-none"
              draggable={false}
            />
          </a>

          {/* Desktop Navigation */}
          <nav
            aria-label="Primary navigation"
            className="hidden lg:flex items-center gap-1 bg-[#F7F7F2]/75 px-2 py-1.5 border border-[#151515]/8"
          >
            {NAV_ITEMS.map((item) => {
              const isActive = activeSection === item.id;
              return (
                <a
                  key={item.id}
                  href={item.href}
                  onClick={(e) => handleLinkClick(e, item.href)}
                  className={`relative px-4 py-1.5 text-[13px] font-medium tracking-[-0.01em] transition-colors ${
                    isActive
                      ? 'text-[#151515]'
                      : 'text-[#555550] hover:text-[#151515]'
                  }`}
                >
                  {isActive && (
                    <motion.span
                      layoutId="activeNavPill"
                      transition={{
                        type: 'spring',
                        stiffness: 420,
                        damping: 32,
                      }}
                      className="absolute inset-0 bg-[#E9E9E2] -z-10"
                    />
                  )}
                  <span className="flex items-center gap-1.5">
                    {isActive && (
                      <span
                        className="w-1.5 h-1.5 rounded-full bg-[#FFC400]"
                        aria-hidden="true"
                      />
                    )}
                    {item.label}
                  </span>
                </a>
              );
            })}
          </nav>

          {/* Desktop CTA */}
          <div className="hidden lg:flex items-center gap-6">
            <a
              href="#contact"
              onClick={(e) => handleLinkClick(e, '#contact')}
              className="group relative inline-flex items-center gap-2 px-5 py-2.5 bg-[#151515] text-[#F7F7F2] text-[13px] font-semibold tracking-[-0.01em] overflow-hidden transition-colors hover:text-[#151515]"
            >
              <span
                className="absolute inset-0 bg-[#FFC400] translate-y-full transition-transform duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:translate-y-0"
                aria-hidden="true"
              />
              <span className="relative z-10">Let&apos;s talk</span>
              <ArrowUpRight className="relative z-10 w-3.5 h-3.5 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
            </a>
          </div>

          {/* Mobile Menu Toggle */}
          <button
            type="button"
            onClick={() => setMobileMenuOpen((prev) => !prev)}
            className="lg:hidden relative z-50 inline-flex items-center justify-center w-11 h-11 border border-[#151515]/15 bg-[#F7F7F2] text-[#151515] transition-colors hover:border-[#151515]"
            aria-expanded={mobileMenuOpen}
            aria-controls="mobile-navigation-drawer"
            aria-label={mobileMenuOpen ? 'Close navigation menu' : 'Open navigation menu'}
          >
            {mobileMenuOpen ? (
              <X className="w-5 h-5" />
            ) : (
              <Menu className="w-5 h-5" />
            )}
          </button>
        </div>
      </header>

      {/* Mobile Navigation Drawer */}
      <AnimatePresence>
        {mobileMenuOpen && (
          <motion.div
            id="mobile-navigation-drawer"
            role="dialog"
            aria-modal="true"
            aria-label="Mobile navigation"
            initial={{ opacity: 0, clipPath: 'inset(0% 0% 100% 0%)' }}
            animate={{ opacity: 1, clipPath: 'inset(0% 0% 0% 0%)' }}
            exit={{ opacity: 0, clipPath: 'inset(0% 0% 100% 0%)' }}
            transition={{ duration: 0.42, ease: [0.22, 1, 0.36, 1] }}
            className="fixed inset-0 z-40 bg-[#151515] text-[#F7F7F2] flex flex-col justify-between px-6 pt-28 pb-10 lg:hidden"
          >
            <nav aria-label="Mobile links" className="flex flex-col">
              {NAV_ITEMS.map((item, idx) => {
                const isActive = activeSection === item.id;
                return (
                  <motion.a
                    key={item.id}
                    href={item.href}
                    onClick={(e) => handleLinkClick(e, item.href)}
                    initial={{ opacity: 0, y: 18 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{
                      delay: 0.08 + idx * 0.055,
                      duration: 0.4,
                      ease: [0.22, 1, 0.36, 1],
                    }}
                    className="group flex items-baseline justify-between py-4 border-b border-[#252525]"
                  >
                    <span className="flex items-center gap-3 text-3xl sm:text-4xl font-bold tracking-[-0.03em]">
                      <span className="text-xs font-medium tracking-[0.14em] text-[#929292] tabular-nums-strict">
                        0{idx + 1}
                      </span>
                      <span
                        className={
                          isActive
                            ? 'text-[#FFC400]'
                            : 'text-[#F7F7F2] group-hover:text-[#FFC400] transition-colors'
                        }
                      >
                        {item.label}
                      </span>
                    </span>
                    <ArrowUpRight className="w-5 h-5 text-[#929292] group-hover:text-[#FFC400] transition-colors" />
                  </motion.a>
                );
              })}
            </nav>

            <motion.div
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.38, duration: 0.4 }}
              className="flex flex-col gap-5"
            >
              <a
                href="#contact"
                onClick={(e) => handleLinkClick(e, '#contact')}
                className="w-full flex items-center justify-between px-6 py-4 bg-[#FFC400] text-[#151515] font-bold text-base tracking-[-0.01em]"
              >
                <span>Let&apos;s talk</span>
                <ArrowUpRight className="w-5 h-5" />
              </a>

              <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-2 text-xs text-[#929292] pt-2">
                <span>{BRAND.location}</span>
                <span>{BRAND.websiteLabel}</span>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
};
