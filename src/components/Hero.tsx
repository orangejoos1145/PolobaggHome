import React, { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { SplitText } from 'gsap/SplitText';
import { ArrowDownRight, ArrowUpRight } from 'lucide-react';
import { HERO_MEDIA } from '../data/portfolioData';
import { Magnetic } from './Magnetic';

interface HeroProps {
  onExploreStudio: () => void;
  onEnterLab: () => void;
  onExplorePractice: () => void;
}

export const Hero: React.FC<HeroProps> = ({
  onExploreStudio,
  onEnterLab,
  onExplorePractice,
}) => {
  const sectionRef = useRef<HTMLElement | null>(null);
  const headlineRef = useRef<HTMLHeadingElement | null>(null);

  useEffect(() => {
    const section = sectionRef.current;
    const headline = headlineRef.current;
    if (!section || !headline) return;

    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    let split: SplitText | null = null;

    const ctx = gsap.context(() => {
      if (reduced) {
        gsap.set('.hero-fade, .hero-image-mask, .hero-image-inner', {
          opacity: 1,
          y: 0,
          scale: 1,
          clipPath: 'inset(0% 0% 0% 0%)',
        });
        return;
      }

      // 1. Hero intro timeline: SplitText masked lines + staggered controls + clip-path image reveal
      split = SplitText.create(headline, {
        type: 'lines',
        mask: 'lines',
      });

      const tl = gsap.timeline({ defaults: { ease: 'power4.out' } });

      tl.fromTo(
        split.lines,
        { yPercent: 112 },
        { yPercent: 0, duration: 1.15, stagger: 0.1 }
      )
        .fromTo(
          '.hero-fade',
          { y: 28, opacity: 0 },
          { y: 0, opacity: 1, duration: 0.9, stagger: 0.08, ease: 'power3.out' },
          '-=0.72'
        )
        .fromTo(
          '.hero-image-mask',
          { clipPath: 'inset(100% 0% 0% 0%)' },
          { clipPath: 'inset(0% 0% 0% 0%)', duration: 1.35, ease: 'expo.out' },
          '-=0.95'
        )
        .fromTo(
          '.hero-image-inner',
          { scale: 1.25 },
          { scale: 1, duration: 1.45, ease: 'expo.out' },
          '<'
        );

      // 4. Multi-speed scrubbed parallax on desktop via data-speed
      const mm = gsap.matchMedia();
      mm.add('(min-width: 768px)', () => {
        section.querySelectorAll<HTMLElement>('[data-speed]').forEach((el) => {
          const speed = Number(el.dataset.speed || '0');
          gsap.to(el, {
            yPercent: speed * -14,
            ease: 'power3.out',
            scrollTrigger: {
              trigger: section,
              start: 'top top',
              end: 'bottom top',
              scrub: 1,
            },
          });
        });

        // Subtle inner photography parallax drift on scroll
        gsap.to('.hero-image-inner', {
          yPercent: 10,
          scale: 1.07,
          ease: 'power3.out',
          scrollTrigger: {
            trigger: '.hero-image-mask',
            start: 'top bottom',
            end: 'bottom top',
            scrub: 1,
          },
        });
      });
    }, section);

    return () => {
      split?.revert();
      ctx.revert();
    };
  }, []);

  return (
    <section
      id="hero"
      ref={sectionRef}
      className="relative bg-[#F3EFE7] text-[#121210] pt-28 sm:pt-32 pb-12 sm:pb-16 px-5 sm:px-8 overflow-hidden"
    >
      <div className="mx-auto max-w-[1360px]">
        {/* Quiet unboxed architectural index line */}
        <div
          data-speed="0.3"
          className="hero-fade flex flex-wrap items-center justify-between gap-3 text-xs font-mono text-[#57534E] pb-6 border-b border-[#121210]/12"
        >
          <span>Polo Studio · The Polobagg Collective</span>
          <span>Auckland, New Zealand — Selected Works</span>
        </div>

        {/* Monumental Display Headline (SplitText masked line reveal) */}
        <div className="mt-8 sm:mt-12 grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-end">
          <div className="lg:col-span-8" data-speed="0.55">
            <h1
              ref={headlineRef}
              className="font-display font-bold tracking-[-0.04em] leading-[0.98] text-[#121210] text-[clamp(2.55rem,6.8vw,6.25rem)] [text-wrap:balance]"
            >
              Digital flagships &amp;{' '}
              <span className="font-editorial-italic font-normal text-[#D94B26]">
                automated
              </span>{' '}
              retail intelligence.
            </h1>
          </div>

          <div className="lg:col-span-4 space-y-6 pb-1" data-speed="0.9">
            <p className="hero-fade text-sm sm:text-base leading-relaxed text-[#57534E]">
              Commercial B2B &amp; e-commerce systems built for New Zealand trade through{' '}
              <strong className="font-semibold text-[#121210]">Polo Studio</strong>, paired with daily automated retail price trackers inside{' '}
              <strong className="font-semibold text-[#121210]">The Polobagg Collective</strong>.
            </p>

            <div className="hero-fade flex flex-wrap items-center gap-3">
              <Magnetic strength={0.24}>
                <button
                  type="button"
                  onClick={onExploreStudio}
                  className="btn-studio btn-dark px-5 py-3 text-xs sm:text-sm cursor-pointer whitespace-nowrap"
                >
                  <span className="slot-wrap">
                    <span className="slot-primary">Explore Polo Studio</span>
                    <span className="slot-clone" aria-hidden="true">
                      Explore Polo Studio
                    </span>
                  </span>
                  <ArrowUpRight className="w-4 h-4" aria-hidden="true" />
                </button>
              </Magnetic>

              <Magnetic strength={0.22}>
                <button
                  type="button"
                  onClick={onEnterLab}
                  className="btn-studio btn-outline-light px-5 py-3 text-xs sm:text-sm cursor-pointer whitespace-nowrap"
                >
                  <span className="slot-wrap">
                    <span className="slot-primary">Polobagg Collective</span>
                    <span className="slot-clone" aria-hidden="true">
                      Polobagg Collective
                    </span>
                  </span>
                </button>
              </Magnetic>
            </div>
          </div>
        </div>

        {/* Full-Bleed Architectural Studio Hero Photography with Clip-Path + Scale Reveal */}
        <div className="mt-10 sm:mt-14" data-speed="0.2">
          <div className="hero-image-mask relative w-full aspect-[16/10] sm:aspect-[16/8.2] overflow-hidden rounded-[2px] bg-[#EAE4D9] border border-[#121210]/10">
            <img
              src={HERO_MEDIA.editorialImageUrl}
              alt={HERO_MEDIA.alt}
              className="hero-image-inner w-full h-full object-cover will-change-transform"
            />
          </div>

          {/* Grounded Metric & Scroll Bar beneath hero visual */}
          <div className="hero-fade mt-5 flex flex-col sm:flex-row sm:items-center justify-between gap-3 text-xs font-mono text-[#57534E] tabular-nums">
            <div className="flex flex-wrap items-center gap-x-4 gap-y-1">
              <span>03 Commercial Flagships</span>
              <span aria-hidden="true" className="text-[#121210]/25">/</span>
              <span>07 Polobagg Live Apps</span>
              <span aria-hidden="true" className="text-[#121210]/25">/</span>
              <span>23,000+ Daily NZ SKUs</span>
            </div>

            <button
              type="button"
              onClick={onExplorePractice}
              className="link-sweep text-[#121210] font-medium self-start sm:self-auto cursor-pointer"
            >
              <span>Scroll to explore</span>
              <ArrowDownRight className="w-3.5 h-3.5" aria-hidden="true" />
            </button>
          </div>
        </div>
      </div>
    </section>
  );
};
