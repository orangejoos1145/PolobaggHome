import React, { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ArrowUpRight, Menu, X } from 'lucide-react';
import { CONTACT_EMAIL } from '../data/portfolioData';
import { Magnetic } from './Magnetic';

interface NavbarProps {
  activeSection: 'hero' | 'practice' | 'studio' | 'lab' | 'about';
  mobileMenuOpen: boolean;
  onToggleMobileMenu: (open: boolean) => void;
  onJumpTo: (sectionId: string) => void;
  onOpenContact: () => void;
}

const NAV_LINKS: { id: string; key: NavbarProps['activeSection']; num: string; label: string }[] = [
  { id: 'practice', key: 'practice', num: '01', label: 'Practice' },
  { id: 'polo-studio', key: 'studio', num: '02', label: 'Polo Studio' },
  { id: 'polobagg-lab', key: 'lab', num: '03', label: 'Polobagg Lab' },
  { id: 'about', key: 'about', num: '04', label: 'About' },
];

export const Navbar: React.FC<NavbarProps> = ({
  activeSection,
  mobileMenuOpen,
  onToggleMobileMenu,
  onJumpTo,
  onOpenContact,
}) => {
  const drawerOverlayRef = useRef<HTMLDivElement | null>(null);
  const drawerPanelRef = useRef<HTMLDivElement | null>(null);

  // Close mobile sidebar on Escape
  useEffect(() => {
    if (!mobileMenuOpen) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onToggleMobileMenu(false);
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [mobileMenuOpen, onToggleMobileMenu]);

  // GSAP open/close animation for Mobile Slide-Out Sidebar
  useEffect(() => {
    const overlay = drawerOverlayRef.current;
    const panel = drawerPanelRef.current;
    if (!overlay || !panel) return;

    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const items = panel.querySelectorAll('.mobile-nav-item');

    const ctx = gsap.context(() => {
      if (mobileMenuOpen) {
        gsap.set(overlay, { pointerEvents: 'auto' });
        if (reduced) {
          gsap.set(overlay, { opacity: 1 });
          gsap.set(panel, { xPercent: 0 });
          gsap.set(items, { opacity: 1, y: 0 });
          return;
        }
        gsap.to(overlay, { opacity: 1, duration: 0.45, ease: 'power3.out' });
        gsap.fromTo(
          panel,
          { xPercent: 100 },
          { xPercent: 0, duration: 0.72, ease: 'expo.out' }
        );
        gsap.fromTo(
          items,
          { y: 26, opacity: 0 },
          { y: 0, opacity: 1, duration: 0.75, stagger: 0.06, delay: 0.14, ease: 'power4.out' }
        );
      } else {
        gsap.set(overlay, { pointerEvents: 'none' });
        if (reduced) {
          gsap.set(overlay, { opacity: 0 });
          gsap.set(panel, { xPercent: 100 });
          return;
        }
        gsap.to(panel, { xPercent: 100, duration: 0.5, ease: 'power3.out' });
        gsap.to(overlay, { opacity: 0, duration: 0.4, ease: 'power3.out' });
      }
    });

    return () => ctx.revert();
  }, [mobileMenuOpen]);

  const handleMobileJump = (sectionId: string) => {
    onToggleMobileMenu(false);
    window.setTimeout(() => onJumpTo(sectionId), 120);
  };

  return (
    <>
      <header className="fixed top-0 inset-x-0 z-50 bg-[#F3EFE7]/95 backdrop-blur-md border-b border-[#121210]/10">
        <div className="mx-auto max-w-[1400px] px-5 sm:px-8 h-16 flex items-center justify-between gap-8">
          {/* Zone 1: Single-line Brand Wordmark */}
          <button
            type="button"
            onClick={() => onJumpTo('hero')}
            className="font-display text-lg font-extrabold tracking-[-0.04em] text-[#121210] hover:text-[#D94B26] transition-colors whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#121210]"
          >
            POLO
          </button>

          {/* Zone 2: Clean Desktop Navigation Links */}
          <nav
            aria-label="Primary navigation"
            className="hidden md:flex items-center gap-7 lg:gap-9"
          >
            {NAV_LINKS.map((link) => {
              const isActive = activeSection === link.key;
              return (
                <button
                  key={link.id}
                  type="button"
                  onClick={() => onJumpTo(link.id)}
                  className={`group relative py-1 text-sm font-medium transition-colors whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-none focus-visible:underline ${
                    isActive ? 'text-[#121210]' : 'text-[#57534E] hover:text-[#121210]'
                  }`}
                >
                  <span className="slot-wrap">
                    <span className="slot-primary">{link.label}</span>
                    <span className="slot-clone" aria-hidden="true">
                      {link.label}
                    </span>
                  </span>
                  <span
                    aria-hidden="true"
                    className={`absolute left-0 right-0 -bottom-0.5 h-[1.5px] bg-[#D94B26] transition-transform duration-300 origin-left ${
                      isActive ? 'scale-x-100' : 'scale-x-0 group-hover:scale-x-100'
                    }`}
                  />
                </button>
              );
            })}
          </nav>

          {/* Zone 3: Primary CTA (Desktop) & Menu Trigger (Mobile) */}
          <div className="flex items-center gap-3 shrink-0">
            <div className="hidden md:block">
              <Magnetic strength={0.24}>
                <button
                  type="button"
                  onClick={onOpenContact}
                  className="btn-studio btn-dark px-5 py-2.5 text-xs whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#D94B26]"
                >
                  <span className="slot-wrap">
                    <span className="slot-primary">Start a Project</span>
                    <span className="slot-clone" aria-hidden="true">
                      Start a Project
                    </span>
                  </span>
                  <ArrowUpRight className="w-3.5 h-3.5" aria-hidden="true" />
                </button>
              </Magnetic>
            </div>

            <button
              type="button"
              onClick={() => onToggleMobileMenu(!mobileMenuOpen)}
              aria-label={mobileMenuOpen ? 'Close navigation menu' : 'Open navigation menu'}
              aria-expanded={mobileMenuOpen}
              className="md:hidden inline-flex items-center justify-center w-11 h-11 rounded-[2px] border border-[#121210]/20 text-[#121210] hover:bg-[#121210] hover:text-[#F3EFE7] transition-colors cursor-pointer"
            >
              {mobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
            </button>
          </div>
        </div>

        {/* 1px Scroll Progress Hairline driven via CSS variable */}
        <div aria-hidden="true" className="h-[2px] w-full bg-[#121210]/[0.06] overflow-hidden">
          <div
            className="h-full bg-[#D94B26] origin-left will-change-transform"
            style={{ transform: 'scaleX(var(--scroll-progress, 0.005))' }}
          />
        </div>
      </header>

      {/* Animated Slide-Out Mobile Sidebar Drawer (High-contrast Carbon surface with Bone text) */}
      <div
        ref={drawerOverlayRef}
        aria-hidden={!mobileMenuOpen}
        onClick={(e) => {
          if (e.target === e.currentTarget) onToggleMobileMenu(false);
        }}
        style={{ opacity: 0, pointerEvents: 'none' }}
        className="fixed inset-0 z-[70] md:hidden bg-[#11110F]/65 backdrop-blur-sm flex justify-end"
      >
        <aside
          ref={drawerPanelRef}
          aria-label="Mobile navigation"
          style={{ transform: 'translateX(100%)' }}
          data-lenis-prevent
          className="w-[86vw] max-w-sm h-full bg-[#11110F] text-[#F3EFE7] border-l border-[#F3EFE7]/12 p-6 flex flex-col justify-between overflow-y-auto"
        >
          <div>
            <div className="flex items-center justify-between pb-6 border-b border-[#F3EFE7]/12">
              <span className="font-display text-lg font-extrabold tracking-[-0.04em] text-[#F3EFE7]">
                POLO
              </span>
              <button
                type="button"
                onClick={() => onToggleMobileMenu(false)}
                aria-label="Close mobile menu"
                className="w-11 h-11 inline-flex items-center justify-center border border-[#F3EFE7]/20 text-[#F3EFE7] hover:bg-[#F3EFE7] hover:text-[#11110F] rounded-[2px] transition-colors cursor-pointer"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <nav className="mt-8 flex flex-col divide-y divide-[#F3EFE7]/10">
              {NAV_LINKS.map((link) => (
                <button
                  key={link.id}
                  type="button"
                  onClick={() => handleMobileJump(link.id)}
                  className="mobile-nav-item py-5 flex items-baseline justify-between text-left group cursor-pointer"
                >
                  <span className="font-display text-2xl font-bold tracking-tight text-[#F3EFE7] group-hover:text-[#D94B26] transition-colors">
                    {link.label}
                  </span>
                  <span className="font-mono text-xs text-[#A8A29E] tabular-nums">{link.num}</span>
                </button>
              ))}
            </nav>
          </div>

          <div className="mobile-nav-item pt-8 border-t border-[#F3EFE7]/12 space-y-4">
            <button
              type="button"
              onClick={() => {
                onToggleMobileMenu(false);
                window.setTimeout(() => onOpenContact(), 140);
              }}
              className="btn-studio btn-light w-full py-3.5 text-sm cursor-pointer"
            >
              <span>Start a Project</span>
              <ArrowUpRight className="w-4 h-4" aria-hidden="true" />
            </button>

            <a
              href={`mailto:${CONTACT_EMAIL}`}
              className="block font-mono text-xs text-[#A8A29E] hover:text-[#F3EFE7] transition-colors"
            >
              {CONTACT_EMAIL}
            </a>
          </div>
        </aside>
      </div>
    </>
  );
};
