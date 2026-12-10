import React, { useCallback, useEffect, useRef, useState } from 'react';
import { ArrowUpRight } from 'lucide-react';
import { BRAND, NAV_ITEMS } from '../data/content';
import { gsap, prefersReducedMotion, MOTION } from '../lib/motion';
import { SmartImage } from './SmartImage';

interface HeaderProps {
  activeSurface: 'dark' | 'gold';
  activeSection: string;
  onNavigate: (href: string) => void;
  onMenuToggle?: (open: boolean) => void;
}

export const Header: React.FC<HeaderProps> = ({
  activeSurface,
  activeSection,
  onNavigate,
  onMenuToggle,
}) => {
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const [menuMounted, setMenuMounted] = useState(false);
  const [hoveredIndex, setHoveredIndex] = useState(0);

  const menuTriggerRef = useRef<HTMLButtonElement>(null);
  const closeTriggerRef = useRef<HTMLButtonElement>(null);
  const overlayRef = useRef<HTMLDivElement>(null);
  const linkInnerRefs = useRef<(HTMLSpanElement | null)[]>([]);
  const metaRef = useRef<HTMLDivElement>(null);
  const previewFrameRef = useRef<HTMLDivElement>(null);
  const isAnimatingRef = useRef(false);

  useEffect(() => {
    const onScroll = () => {
      setScrolled(window.scrollY > 36);
    };
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  const openMenu = useCallback(() => {
    if (isAnimatingRef.current || menuOpen) return;
    setMenuMounted(true);
    setMenuOpen(true);
    onMenuToggle?.(true);
  }, [menuOpen, onMenuToggle]);

  const closeMenu = useCallback(
    (restoreFocus = true) => {
      if (isAnimatingRef.current || !menuMounted) return;
      const reduced = prefersReducedMotion();

      if (reduced || !overlayRef.current) {
        setMenuOpen(false);
        setMenuMounted(false);
        onMenuToggle?.(false);
        if (restoreFocus) menuTriggerRef.current?.focus();
        return;
      }

      isAnimatingRef.current = true;
      setMenuOpen(false);

      const links = linkInnerRefs.current.filter(Boolean);
      const tl = gsap.timeline({
        onComplete: () => {
          isAnimatingRef.current = false;
          setMenuMounted(false);
          onMenuToggle?.(false);
          if (restoreFocus) {
            window.requestAnimationFrame(() => menuTriggerRef.current?.focus());
          }
        },
      });

      tl.to(
        links,
        {
          yPercent: -108,
          duration: 0.34,
          stagger: 0.03,
          ease: MOTION.ease.smooth,
        },
        0
      )
        .to(
          [metaRef.current, previewFrameRef.current],
          { opacity: 0, y: 14, duration: 0.28, ease: MOTION.ease.smooth },
          0
        )
        .to(
          overlayRef.current,
          {
            clipPath: 'inset(0% 0% 100% 0%)',
            duration: 0.56,
            ease: MOTION.ease.sharp,
          },
          0.14
        );
    },
    [menuMounted, onMenuToggle]
  );

  // Opening animation
  useEffect(() => {
    if (!menuMounted || !menuOpen || !overlayRef.current) return;

    const reduced = prefersReducedMotion();
    if (reduced) {
      closeTriggerRef.current?.focus();
      return;
    }

    isAnimatingRef.current = true;
    const links = linkInnerRefs.current.filter(Boolean);

    const ctx = gsap.context(() => {
      gsap.set(overlayRef.current, { clipPath: 'inset(100% 0% 0% 0%)' });
      gsap.set(links, { yPercent: 112 });
      gsap.set([metaRef.current, previewFrameRef.current], { opacity: 0, y: 20 });

      const tl = gsap.timeline({
        onComplete: () => {
          isAnimatingRef.current = false;
          closeTriggerRef.current?.focus();
        },
      });

      tl.to(overlayRef.current, {
        clipPath: 'inset(0% 0% 0% 0%)',
        duration: 0.62,
        ease: MOTION.ease.sharp,
      })
        .to(
          links,
          {
            yPercent: 0,
            duration: 0.68,
            stagger: 0.065,
            ease: MOTION.ease.expo,
          },
          0.2
        )
        .to(
          previewFrameRef.current,
          { opacity: 1, y: 0, duration: 0.6, ease: MOTION.ease.primary },
          0.32
        )
        .to(
          metaRef.current,
          { opacity: 1, y: 0, duration: 0.55, ease: MOTION.ease.primary },
          0.38
        );
    }, overlayRef);

    return () => ctx.revert();
  }, [menuMounted, menuOpen]);

  // Body scroll lock + Escape key + Focus trap
  useEffect(() => {
    if (!menuMounted) return;

    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';

    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        e.preventDefault();
        closeMenu(true);
        return;
      }

      if (e.key === 'Tab' && overlayRef.current) {
        const focusables = overlayRef.current.querySelectorAll<HTMLElement>(
          'a[href], button:not([disabled]), [tabindex]:not([tabindex="-1"])'
        );
        if (!focusables.length) return;
        const first = focusables[0];
        const last = focusables[focusables.length - 1];
        if (e.shiftKey && document.activeElement === first) {
          e.preventDefault();
          last.focus();
        } else if (!e.shiftKey && document.activeElement === last) {
          e.preventDefault();
          first.focus();
        }
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [menuMounted, closeMenu]);

  const handleLinkClick = (e: React.MouseEvent<HTMLAnchorElement>, href: string, fromMenu = false) => {
    e.preventDefault();
    if (fromMenu) {
      closeMenu(false);
      window.setTimeout(() => onNavigate(href), prefersReducedMotion() ? 0 : 280);
    } else {
      onNavigate(href);
    }
  };

  const onGold = activeSurface === 'gold';
  const desktopNav = NAV_ITEMS.slice(0, 4);

  return (
    <>
      <header
        data-surface={onGold ? 'gold' : 'dark'}
        className={`fixed top-0 left-0 right-0 z-[80] transition-all duration-500 ease-[cubic-bezier(0.16,1,0.3,1)] ${
          scrolled
            ? onGold
              ? 'h-[var(--header-h-compact)] bg-[#C9A85C]/95 text-[#141516] border-b border-[#141516]/20'
              : 'h-[var(--header-h-compact)] bg-[#141516]/94 text-[#F7F7F7] border-b border-[#F7F7F7]/12'
            : 'h-[var(--header-h)] bg-transparent text-[#F7F7F7] border-b border-transparent'
        }`}
      >
        <div className="crevello-container h-full flex items-center justify-between gap-6">
          {/* Authentic Brand Logo — adaptive light / dark */}
          <a
            href="#top"
            onClick={(e) => handleLinkClick(e, '#top')}
            aria-label="Crevello — Back to top"
            className="relative inline-flex items-center shrink-0 h-9 sm:h-10 w-[132px] sm:w-[152px] group"
          >
            <img
              src={BRAND.logos.light.src}
              alt={BRAND.logos.light.alt}
              width={BRAND.logos.light.width}
              height={BRAND.logos.light.height}
              loading="eager"
              onError={(e) => {
                (e.currentTarget as HTMLImageElement).src = BRAND.logos.light.fallback;
              }}
              className={`absolute inset-0 w-full h-full object-contain object-left transition-opacity duration-300 ${
                onGold && scrolled ? 'opacity-0' : 'opacity-100'
              }`}
            />
            <img
              src={BRAND.logos.dark.src}
              alt=""
              aria-hidden="true"
              width={BRAND.logos.dark.width}
              height={BRAND.logos.dark.height}
              loading="eager"
              className={`absolute inset-0 w-full h-full object-contain object-left transition-opacity duration-300 ${
                onGold && scrolled ? 'opacity-100' : 'opacity-0'
              }`}
            />
          </a>

          {/* Minimal Desktop Navigation */}
          <nav aria-label="Primary navigation" className="hidden lg:flex items-center gap-8 xl:gap-10">
            {desktopNav.map((item) => {
              const isActive = activeSection === item.href.slice(1);
              return (
                <a
                  key={item.href}
                  href={item.href}
                  onClick={(e) => handleLinkClick(e, item.href)}
                  className={`editorial-link type-label text-[11px] tracking-[0.15em] transition-colors duration-300 ${
                    onGold && scrolled
                      ? isActive
                        ? 'text-[#141516]'
                        : 'text-[#141516]/75 hover:text-[#141516]'
                      : isActive
                      ? 'text-[#C9A85C]'
                      : 'text-[#F7F7F7]/80 hover:text-[#F7F7F7]'
                  }`}
                >
                  <span
                    aria-hidden="true"
                    className={`w-1.5 h-1.5 rounded-full transition-all duration-300 ${
                      isActive
                        ? onGold && scrolled
                          ? 'bg-[#141516] scale-100'
                          : 'bg-[#C9A85C] scale-100'
                        : 'bg-current scale-0 opacity-0'
                    }`}
                  />
                  <span>{item.label}</span>
                </a>
              );
            })}
          </nav>

          {/* Right Action Cluster: Contact CTA + Full-screen Menu Trigger */}
          <div className="flex items-center gap-4 sm:gap-5">
            <a
              href="#contact"
              onClick={(e) => handleLinkClick(e, '#contact')}
              data-cursor="Open"
              className={`hidden sm:inline-flex items-center gap-2 px-4 py-2 border type-label text-[11px] tracking-[0.15em] transition-all duration-300 ${
                onGold && scrolled
                  ? 'border-[#141516] text-[#141516] hover:bg-[#141516] hover:text-[#F7F7F7]'
                  : 'border-[#C9A85C] text-[#F7F7F7] hover:bg-[#C9A85C] hover:text-[#141516]'
              }`}
            >
              <span>Contact</span>
              <ArrowUpRight className="w-3.5 h-3.5 stroke-[1.75]" aria-hidden="true" />
            </a>

            <button
              ref={menuTriggerRef}
              type="button"
              onClick={openMenu}
              aria-expanded={menuOpen}
              aria-controls="crevello-fullscreen-menu"
              aria-label="Open navigation menu"
              className={`group inline-flex items-center gap-2.5 py-2 pl-2 pr-1 cursor-pointer transition-colors duration-300 ${
                onGold && scrolled ? 'text-[#141516]' : 'text-[#F7F7F7]'
              }`}
            >
              <span className="type-label text-[11px] tracking-[0.16em]">Menu</span>
              <span className="relative flex flex-col justify-between w-6 h-2.5" aria-hidden="true">
                <span className="w-full h-[1.5px] bg-current transition-transform duration-300 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:translate-x-0.5" />
                <span className="w-4/5 ml-auto h-[1.5px] bg-current transition-all duration-300 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:w-full" />
              </span>
            </button>
          </div>
        </div>
      </header>

      {/* Full-Screen Animated Gold Curtain Menu */}
      {menuMounted && (
        <div
          ref={overlayRef}
          id="crevello-fullscreen-menu"
          role="dialog"
          aria-modal="true"
          aria-label="Site navigation"
          data-surface="gold"
          className="fixed inset-0 z-[150] bg-[#C9A85C] text-[#141516] flex flex-col justify-between overflow-y-auto"
        >
          {/* Top Bar */}
          <div className="crevello-container h-[var(--header-h-compact)] shrink-0 flex items-center justify-between border-b border-[#141516]/20">
            <a
              href="#top"
              onClick={(e) => handleLinkClick(e, '#top', true)}
              className="inline-flex items-center h-9 w-[136px]"
              aria-label="Crevello Home"
            >
              <img
                src={BRAND.logos.dark.src}
                alt="Crevello"
                width={BRAND.logos.dark.width}
                height={BRAND.logos.dark.height}
                className="w-full h-full object-contain object-left"
              />
            </a>

            <button
              ref={closeTriggerRef}
              type="button"
              onClick={() => closeMenu(true)}
              aria-label="Close navigation menu"
              className="group inline-flex items-center gap-3 py-2 pl-2 cursor-pointer text-[#141516]"
            >
              <span className="type-label text-[11px] tracking-[0.16em]">Close</span>
              <span className="relative w-5 h-5 flex items-center justify-center" aria-hidden="true">
                <span className="absolute w-5 h-[1.5px] bg-[#141516] rotate-45 transition-transform duration-300 group-hover:rotate-[135deg]" />
                <span className="absolute w-5 h-[1.5px] bg-[#141516] -rotate-45 transition-transform duration-300 group-hover:rotate-45" />
              </span>
            </button>
          </div>

          {/* Main Navigation Grid */}
          <div className="crevello-container flex-1 py-10 lg:py-12 grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center">
            <nav aria-label="Full-screen navigation" className="lg:col-span-7 xl:col-span-8">
              <ul className="divide-y divide-[#141516]/20 border-t border-b border-[#141516]/20">
                {NAV_ITEMS.map((item, idx) => {
                  const isCurrent = hoveredIndex === idx;
                  return (
                    <li key={item.href}>
                      <a
                        href={item.href}
                        onClick={(e) => handleLinkClick(e, item.href, true)}
                        onMouseEnter={() => setHoveredIndex(idx)}
                        onFocus={() => setHoveredIndex(idx)}
                        data-cursor="Explore"
                        className={`group flex items-baseline justify-between gap-4 py-4 sm:py-5 lg:py-6 transition-opacity duration-300 ${
                          isCurrent ? 'opacity-100' : 'opacity-65 hover:opacity-100'
                        }`}
                      >
                        <div className="flex items-baseline gap-4 sm:gap-8 min-w-0">
                          <span className="type-label text-[11px] sm:text-[12px] text-[#141516]/70 shrink-0 tabular-nums">
                            {item.number}
                          </span>
                          <span className="mask-line">
                            <span
                              ref={(el) => {
                                linkInnerRefs.current[idx] = el;
                              }}
                              className="mask-line-inner font-display text-[clamp(1.9rem,4.6vw,4.35rem)] font-bold leading-[1.02] tracking-[-0.032em] transition-transform duration-300 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:translate-x-2"
                            >
                              {item.label}
                            </span>
                          </span>
                        </div>

                        <ArrowUpRight
                          aria-hidden="true"
                          className="w-6 h-6 sm:w-8 sm:h-8 shrink-0 stroke-[1.5] transition-transform duration-300 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:translate-x-1 group-hover:-translate-y-1"
                        />
                      </a>
                    </li>
                  );
                })}
              </ul>
            </nav>

            {/* Contextual Image Preview (Desktop) */}
            <div
              ref={previewFrameRef}
              className="hidden lg:flex lg:col-span-5 xl:col-span-4 flex-col gap-4"
            >
              <div className="relative w-full aspect-[4/5] bg-[#141516] overflow-hidden border border-[#141516]/30">
                {NAV_ITEMS.map((item, idx) => (
                  <div
                    key={item.href}
                    className="absolute inset-0 transition-all duration-700 ease-[cubic-bezier(0.16,1,0.3,1)]"
                    style={{
                      clipPath:
                        hoveredIndex === idx
                          ? 'inset(0% 0% 0% 0%)'
                          : 'inset(100% 0% 0% 0%)',
                      opacity: hoveredIndex === idx ? 1 : 0,
                      transform: hoveredIndex === idx ? 'scale(1)' : 'scale(1.06)',
                    }}
                  >
                    <SmartImage
                      src={item.preview.src}
                      avif={'avif' in item.preview ? item.preview.avif : undefined}
                      fallback={item.preview.fallback}
                      alt={item.preview.alt}
                      width={item.preview.width}
                      height={item.preview.height}
                      className="block w-full h-full"
                      imgClassName="w-full h-full object-cover object-top"
                    />
                  </div>
                ))}
              </div>
              <div className="flex items-center justify-between gap-4 border-t border-[#141516]/25 pt-3">
                <span className="font-editorial italic text-xl leading-none">
                  {NAV_ITEMS[hoveredIndex]?.subtitle}
                </span>
                <span className="type-label text-[11px] tabular-nums">
                  {NAV_ITEMS[hoveredIndex]?.number} / 0{NAV_ITEMS.length}
                </span>
              </div>
            </div>
          </div>

          {/* Secondary Contact Strip */}
          <div
            ref={metaRef}
            className="crevello-container py-6 border-t border-[#141516]/20 flex flex-col sm:flex-row sm:items-center justify-between gap-4 text-[#141516]"
          >
            <div className="flex flex-wrap items-center gap-x-6 gap-y-2 text-sm font-medium">
              <a href={BRAND.emailHref} className="editorial-link">
                {BRAND.email}
              </a>
              <a href={BRAND.phoneHref} className="editorial-link">
                {BRAND.phoneDisplay}
              </a>
            </div>
            <p className="type-label text-[11px] text-[#141516]/80">
              {BRAND.locationFull}
            </p>
          </div>
        </div>
      )}
    </>
  );
};
