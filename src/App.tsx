import { useCallback, useState } from 'react';
import { MotionConfig } from 'framer-motion';
import { PageLoader } from './components/PageLoader';
import { Navbar } from './components/Navbar';
import { Hero } from './components/Hero';
import { Marquee } from './components/Marquee';
import { Services } from './components/Services';
import { Portfolio } from './components/Portfolio';
import { Approach } from './components/Approach';
import { About } from './components/About';
import { Contact } from './components/Contact';
import { Footer } from './components/Footer';

export function App() {
  const [heroReady, setHeroReady] = useState(false);

  const handleLoaderComplete = useCallback(() => {
    setHeroReady(true);
  }, []);

  return (
    <MotionConfig reducedMotion="user">
      {/* Skip-to-content link for keyboard accessibility */}
      <a
        href="#services"
        className="sr-only focus:not-sr-only focus:fixed focus:top-4 focus:left-4 focus:z-[200] focus:px-4 focus:py-2 focus:bg-[#FFC400] focus:text-[#151515] focus:font-bold focus:text-sm"
      >
        Skip to content
      </a>

      <PageLoader onComplete={handleLoaderComplete} />

      <div className="min-h-screen bg-[#F7F7F2] text-[#151515] overflow-x-clip">
        <Navbar />
        <main>
          <Hero ready={heroReady} />
          <Marquee />
          <Services />
          <Portfolio />
          <Approach />
          <About />
          <Contact />
        </main>
        <Footer />
      </div>
    </MotionConfig>
  );
}

export default App;
