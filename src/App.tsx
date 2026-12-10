import { useCallback, useEffect, useRef, useState } from 'react';
import Lenis from 'lenis';
import type { LightboxItem } from './data/content';
import { gsap, ScrollTrigger, prefersReducedMotion } from './lib/motion';
import { BrandIntro } from './components/BrandIntro';
import { CustomCursor } from './components/CustomCursor';
import { Header } from './components/Header';
import { Hero } from './components/Hero';
import { IntroSection } from './components/IntroSection';
import { FounderStory } from './components/FounderStory';
import { ServiceIndex } from './components/ServiceIndex';
import { ServiceAdvisory } from './components/ServiceAdvisory';
import { ServiceDigital } from './components/ServiceDigital';
import { ServiceMarketing } from './components/ServiceMarketing';
import { ApproachSection } from './components/ApproachSection';
import { SelectedWork } from './components/SelectedWork';
import { KineticStatement } from './components/KineticStatement';
import { ContactSection } from './components/ContactSection';
import { Footer } from './components/Footer';
import { Lightbox } from './components/Lightbox';

const TRACKED_SECTION_IDS = [
  'why-crevello',
  'expertise',
  'service-advisory',
  'service-digital',
  'service-marketing',
  'approach',
  'selected-work',
  'contact',
];

export function App() {
  const lenisRef = useRef<Lenis | null>(null);
  const [heroReady, setHeroReady] = useState(false);
  const [activeSurface, setActiveSurface] = useState<'dark' | 'gold'>('dark');
  const [activeSection, setActiveSection] = useState<string>('');
  const [lightboxState, setLightboxState] = useState<{
    items: LightboxItem[];
    index: number;
  }>({ items: [], index: 0 });
  const [menuOpen, setMenuOpen] = useState(false);

  const handleIntroComplete = useCallback(() => {
    setHeroReady(true);
  }, []);

  // Initialize Lenis smooth scroll synced strictly to GSAP ticker & ScrollTrigger
  useEffect(() => {
    if (prefersReducedMotion()) {
      ScrollTrigger.refresh();
      return;
    }

    const lenis = new Lenis({
      duration: 1.05,
      easing: (t: number) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
      orientation: 'vertical',
      gestureOrientation: 'vertical',
      smoothWheel: true,
      touchMultiplier: 1.5,
      autoRaf: false,
    });

    lenisRef.current = lenis;
    lenis.on('scroll', ScrollTrigger.update);

    const rafCallback = (time: number) => {
      lenis.raf(time * 1000);
    };

    gsap.ticker.add(rafCallback);
    gsap.ticker.lagSmoothing(0);

    // Refresh ScrollTrigger measurements once fonts and initial layout settle
    const refreshTimer = window.setTimeout(() => {
      ScrollTrigger.refresh();
    }, 350);

    const handleLoad = () => ScrollTrigger.refresh();
    window.addEventListener('load', handleLoad);

    if (document.fonts && document.fonts.ready) {
      document.fonts.ready.then(() => ScrollTrigger.refresh()).catch(() => {});
    }

    return () => {
      window.clearTimeout(refreshTimer);
      window.removeEventListener('load', handleLoad);
      gsap.ticker.remove(rafCallback);
      lenis.destroy();
      lenisRef.current = null;
    };
  }, []);

  // Pause Lenis cleanly when overlay modal or full-screen menu is active
  useEffect(() => {
    const lenis = lenisRef.current;
    if (!lenis) return;
    if (menuOpen || lightboxState.items.length > 0) {
      lenis.stop();
    } else {
      lenis.start();
    }
  }, [menuOpen, lightboxState.items.length]);

  // Track adaptive header surface (dark vs gold), active nav indicator, and scroll progress
  useEffect(() => {
    let rafId = 0;

    const updateScrollState = () => {
      rafId = 0;

      // Probe at header midpoint (y = 40px) across main sections
      const probeY = 40;
      const mainSections = document.querySelectorAll<HTMLElement>(
        'main [data-surface], footer[data-surface]'
      );

      let foundSurface: 'dark' | 'gold' = 'dark';
      // Check main sections first so sticky footer beneath main only wins when main clears probeY
      const mainEl = document.getElementById('main-content');
      const mainBottom = mainEl ? mainEl.getBoundingClientRect().bottom : Infinity;

      if (mainBottom <= probeY) {
        foundSurface = 'gold';
      } else {
        for (const el of mainSections) {
          if (el.tagName === 'FOOTER') continue;
          const rect = el.getBoundingClientRect();
          if (rect.top <= probeY && rect.bottom > probeY) {
            const attr = el.getAttribute('data-surface');
            if (attr === 'gold' || attr === 'dark') {
              foundSurface = attr;
            }
          }
        }
      }
      setActiveSurface(foundSurface);

      // Determine active nav section for header dot indicator
      const sectionProbe = window.innerHeight * 0.35;
      let currentId = '';
      for (const id of TRACKED_SECTION_IDS) {
        const node = document.getElementById(id);
        if (!node) continue;
        const rect = node.getBoundingClientRect();
        if (rect.top <= sectionProbe && rect.bottom > sectionProbe) {
          currentId = id.startsWith('service-') ? 'expertise' : id;
          break;
        }
      }
      setActiveSection(currentId);
    };

    const scheduleUpdate = () => {
      if (!rafId) {
        rafId = window.requestAnimationFrame(updateScrollState);
      }
    };

    updateScrollState();
    window.addEventListener('scroll', scheduleUpdate, { passive: true });
    window.addEventListener('resize', scheduleUpdate, { passive: true });

    return () => {
      if (rafId) window.cancelAnimationFrame(rafId);
      window.removeEventListener('scroll', scheduleUpdate);
      window.removeEventListener('resize', scheduleUpdate);
    };
  }, []);

  // Unified anchor navigation working with both Lenis and native scroll
  const handleNavigate = useCallback((href: string) => {
    if (href === '#top') {
      if (lenisRef.current && !prefersReducedMotion()) {
        lenisRef.current.scrollTo(0, { duration: 1.1 });
      } else {
        window.scrollTo({ top: 0, behavior: prefersReducedMotion() ? 'auto' : 'smooth' });
      }
      return;
    }

    const target = document.querySelector<HTMLElement>(href);
    if (!target) return;

    if (lenisRef.current && !prefersReducedMotion()) {
      lenisRef.current.scrollTo(target, {
        offset: -16,
        duration: 1.05,
      });
    } else {
      target.scrollIntoView({ behavior: prefersReducedMotion() ? 'auto' : 'smooth' });
    }
  }, []);

  const handleScrollToY = useCallback((y: number) => {
    if (lenisRef.current && !prefersReducedMotion()) {
      lenisRef.current.scrollTo(y, { duration: 0.9 });
    } else {
      window.scrollTo({ top: y, behavior: prefersReducedMotion() ? 'auto' : 'smooth' });
    }
  }, []);

  const handleOpenLightbox = useCallback((items: LightboxItem[], index = 0) => {
    setLightboxState({ items, index });
  }, []);

  const handleCloseLightbox = useCallback(() => {
    setLightboxState({ items: [], index: 0 });
  }, []);

  const handleChangeLightboxIndex = useCallback((index: number) => {
    setLightboxState((prev) => ({ ...prev, index }));
  }, []);

  return (
    <div className="relative bg-[#141516] text-[#F7F7F7] min-h-screen">
      {/* Keyboard Skip Link */}
      <a href="#main-content" className="skip-link">
        Skip to main content
      </a>

      {/* Subtle cinematic film grain (disabled on reduced motion) */}
      <div aria-hidden="true" className="cinema-grain" />

      {/* First-visit lightweight brand introduction curtain (~1.4s) */}
      <BrandIntro onComplete={handleIntroComplete} />

      {/* Optional desktop contextual cursor */}
      <CustomCursor />

      {/* Adaptive Signature Header & Full-Screen Gold Curtain Menu */}
      <Header
        activeSurface={activeSurface}
        activeSection={activeSection}
        onNavigate={handleNavigate}
        onMenuToggle={setMenuOpen}
      />

      {/* Continuous Alternating Dark (#141516) / Gold (#C9A85C) Exhibition */}
      <main id="main-content" className="relative z-10 bg-[#141516]">
        {/* 01 — Dark: Hero */}
        <Hero ready={heroReady} onNavigate={handleNavigate} />

        {/* 02 — Gold: Introduction */}
        <IntroSection />

        {/* 03 — Dark: Founder Story (Louie & Eric) */}
        <FounderStory onOpenLightbox={handleOpenLightbox} />

        {/* 04 — Gold: Interactive Service Index */}
        <ServiceIndex
          onNavigate={handleNavigate}
          onOpenLightbox={handleOpenLightbox}
        />

        {/* 05 — Dark: Service 01 — Business Advisory */}
        <ServiceAdvisory
          onNavigate={handleNavigate}
          onOpenLightbox={handleOpenLightbox}
        />

        {/* 06 — Gold: Service 02 — Digital Solutions */}
        <ServiceDigital onOpenLightbox={handleOpenLightbox} />

        {/* 07 — Dark: Service 03 — Marketing & Lead Generation */}
        <ServiceMarketing
          onNavigate={handleNavigate}
          onOpenLightbox={handleOpenLightbox}
        />

        {/* 08 — Gold: The Crevello Approach (Pinned 3-Stage Sequence) */}
        <ApproachSection onNavigate={handleNavigate} onScrollToY={handleScrollToY} />

        {/* 09 — Dark: Selected Work (Immersive Horizontal Gallery) */}
        <SelectedWork
          onOpenLightbox={handleOpenLightbox}
          onScrollToY={handleScrollToY}
        />

        {/* 10 — Gold: Kinetic Brand Statement */}
        <KineticStatement />

        {/* 11 — Dark: Contact — Let's build what's next. */}
        <ContactSection onNavigate={handleNavigate} />
      </main>

      {/* 12 — Gold: Cinematic Uncovered Footer */}
      <Footer onNavigate={handleNavigate} />

      {/* Accessible Project & Document Lightbox */}
      <Lightbox
        items={lightboxState.items}
        activeIndex={lightboxState.index}
        onClose={handleCloseLightbox}
        onChangeIndex={handleChangeLightboxIndex}
      />
    </div>
  );
}

export default App;
