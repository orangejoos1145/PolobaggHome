import { useCallback, useEffect, useRef, useState } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { SplitText } from 'gsap/SplitText';
import Lenis from 'lenis';
import { Navbar } from './components/Navbar';
import { Hero } from './components/Hero';
import { DualCoreArchitecture } from './components/DualCoreArchitecture';
import { PoloStudioShowcase } from './components/PoloStudioShowcase';
import { PolobaggLab } from './components/PolobaggLab';
import { ManifestoMetrics } from './components/ManifestoMetrics';
import { Footer } from './components/Footer';
import { ContactModal } from './components/ContactModal';
import { ProjectLightbox } from './components/ProjectLightbox';
import { LightboxItem } from './data/portfolioData';

gsap.registerPlugin(ScrollTrigger, SplitText);

export default function App() {
  const lenisRef = useRef<Lenis | null>(null);
  const [activeSection, setActiveSection] = useState<
    'hero' | 'practice' | 'studio' | 'lab' | 'about'
  >('hero');
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [contactOpen, setContactOpen] = useState(false);
  const [lightboxItem, setLightboxItem] = useState<LightboxItem | null>(null);

  // Mandatory Lenis + GSAP ScrollTrigger + SplitText wiring
  useEffect(() => {
    gsap.registerPlugin(ScrollTrigger, SplitText);

    const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    let lenis: Lenis | null = null;
    let tickerCallback: ((time: number) => void) | null = null;

    const updateProgressBar = () => {
      const maxScroll = Math.max(1, document.documentElement.scrollHeight - window.innerHeight);
      const progress = Math.max(0.005, Math.min(1, window.scrollY / maxScroll));
      document.documentElement.style.setProperty('--scroll-progress', progress.toFixed(4));
    };

    if (!prefersReducedMotion) {
      // Smooth wheel on desktop while keeping native inertial scroll on touch devices
      lenis = new Lenis({
        duration: 1.15,
        easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
        orientation: 'vertical',
        smoothWheel: true,
        syncTouch: false,
      });

      lenisRef.current = lenis;

      lenis.on('scroll', (instance) => {
        ScrollTrigger.update();
        const progress = typeof instance.progress === 'number' ? Math.max(0.005, instance.progress) : 0.005;
        document.documentElement.style.setProperty('--scroll-progress', progress.toFixed(4));
      });

      tickerCallback = (time: number) => {
        lenis?.raf(time * 1000);
      };

      gsap.ticker.add(tickerCallback);
      gsap.ticker.lagSmoothing(0);
    } else {
      window.addEventListener('scroll', updateProgressBar, { passive: true });
    }

    // Track active section cleanly for navbar indicator
    const ctx = gsap.context(() => {
      const sections: { id: string; key: typeof activeSection }[] = [
        { id: '#hero', key: 'hero' },
        { id: '#practice', key: 'practice' },
        { id: '#polo-studio', key: 'studio' },
        { id: '#polobagg-lab', key: 'lab' },
        { id: '#about', key: 'about' },
      ];

      sections.forEach(({ id, key }) => {
        ScrollTrigger.create({
          trigger: id,
          start: 'top 52%',
          end: 'bottom 48%',
          onEnter: () => setActiveSection(key),
          onEnterBack: () => setActiveSection(key),
        });
      });
    });

    // Refresh ScrollTrigger once fonts and images settle
    const onWindowLoad = () => ScrollTrigger.refresh();
    window.addEventListener('load', onWindowLoad);
    if (document.fonts && document.fonts.ready) {
      document.fonts.ready.then(() => {
        ScrollTrigger.refresh();
      });
    }

    return () => {
      ctx.revert();
      window.removeEventListener('load', onWindowLoad);
      window.removeEventListener('scroll', updateProgressBar);
      if (tickerCallback) {
        gsap.ticker.remove(tickerCallback);
      }
      if (lenis) {
        lenis.destroy();
        lenisRef.current = null;
      }
    };
  }, []);

  // Lock body scroll & pause Lenis whenever mobile sidebar, contact drawer, or lightbox is open
  useEffect(() => {
    const locked = mobileMenuOpen || contactOpen || Boolean(lightboxItem);
    document.body.style.overflow = locked ? 'hidden' : '';

    if (lenisRef.current) {
      if (locked) lenisRef.current.stop();
      else lenisRef.current.start();
    }

    return () => {
      document.body.style.overflow = '';
    };
  }, [mobileMenuOpen, contactOpen, lightboxItem]);

  const handleJumpTo = useCallback((sectionId: string) => {
    const target = document.getElementById(sectionId);
    if (!target) return;

    if (lenisRef.current) {
      lenisRef.current.scrollTo(target, {
        offset: sectionId === 'hero' ? 0 : -16,
        duration: 1.2,
      });
    } else {
      target.scrollIntoView({ behavior: 'smooth' });
    }
  }, []);

  return (
    <div className="min-h-screen bg-[#F3EFE7] text-[#121210]">
      <Navbar
        activeSection={activeSection}
        mobileMenuOpen={mobileMenuOpen}
        onToggleMobileMenu={setMobileMenuOpen}
        onJumpTo={handleJumpTo}
        onOpenContact={() => setContactOpen(true)}
      />

      <main>
        <Hero
          onExploreStudio={() => handleJumpTo('polo-studio')}
          onEnterLab={() => handleJumpTo('polobagg-lab')}
          onExplorePractice={() => handleJumpTo('practice')}
        />
        <DualCoreArchitecture />
        <PoloStudioShowcase onInspect={(item) => setLightboxItem(item)} />
        <PolobaggLab onInspect={(item) => setLightboxItem(item)} />
        <ManifestoMetrics />
      </main>

      <Footer
        onOpenContact={() => setContactOpen(true)}
        onJumpTo={handleJumpTo}
      />

      <ContactModal
        isOpen={contactOpen}
        onClose={() => setContactOpen(false)}
      />

      <ProjectLightbox
        item={lightboxItem}
        onClose={() => setLightboxItem(null)}
      />
    </div>
  );
}
