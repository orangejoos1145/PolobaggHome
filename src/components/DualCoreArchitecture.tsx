import React, { useEffect, useRef, useState } from 'react';
import gsap from 'gsap';
import { SplitText } from 'gsap/SplitText';
import { PRACTICE_CHAPTERS } from '../data/portfolioData';

export const DualCoreArchitecture: React.FC = () => {
  const sectionRef = useRef<HTMLElement | null>(null);
  const pinContainerRef = useRef<HTMLDivElement | null>(null);
  const headingRef = useRef<HTMLHeadingElement | null>(null);
  const [activeIndex, setActiveIndex] = useState(0);

  useEffect(() => {
    const section = sectionRef.current;
    const pinContainer = pinContainerRef.current;
    const heading = headingRef.current;
    if (!section || !pinContainer || !heading) return;

    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    let split: SplitText | null = null;

    const ctx = gsap.context(() => {
      if (reduced) {
        gsap.set('.practice-chapter-desktop, .practice-visual-layer, .practice-mobile-item', {
          opacity: 1,
          y: 0,
          clipPath: 'inset(0% 0% 0% 0%)',
        });
        return;
      }

      // Masked heading reveal on scroll
      split = SplitText.create(heading, { type: 'lines', mask: 'lines' });
      gsap.fromTo(
        split.lines,
        { yPercent: 110 },
        {
          yPercent: 0,
          duration: 1.05,
          stagger: 0.08,
          ease: 'power4.out',
          scrollTrigger: {
            trigger: heading,
            start: 'top 86%',
            once: true,
          },
        }
      );

      const mm = gsap.matchMedia();

      // Desktop (>= 1024px): Tight pinned scrubbed timeline (zero dead space after)
      mm.add('(min-width: 1024px)', () => {
        const chapters = gsap.utils.toArray<HTMLElement>('.practice-chapter-desktop');
        const visuals = gsap.utils.toArray<HTMLElement>('.practice-visual-layer');
        const visualImgs = gsap.utils.toArray<HTMLElement>('.practice-visual-img');

        gsap.set(chapters, { opacity: 0, y: 36, pointerEvents: 'none' });
        gsap.set(chapters[0], { opacity: 1, y: 0, pointerEvents: 'auto' });

        gsap.set(visuals, { clipPath: 'inset(100% 0% 0% 0%)' });
        gsap.set(visuals[0], { clipPath: 'inset(0% 0% 0% 0%)' });
        gsap.set(visualImgs, { scale: 1.18 });
        gsap.set(visualImgs[0], { scale: 1 });

        const tl = gsap.timeline({
          scrollTrigger: {
            trigger: pinContainer,
            start: 'top top',
            end: '+=160%',
            pin: true,
            scrub: 1,
            anticipatePin: 1,
            onUpdate: (self) => {
              const idx = self.progress < 0.34 ? 0 : self.progress < 0.68 ? 1 : 2;
              setActiveIndex((prev) => (prev === idx ? prev : idx));
            },
          },
        });

        // Swap 0 -> 1
        tl.to(chapters[0], { opacity: 0, y: -28, pointerEvents: 'none', duration: 0.22, ease: 'power3.out' }, 0.25)
          .to(chapters[1], { opacity: 1, y: 0, pointerEvents: 'auto', duration: 0.28, ease: 'power3.out' }, 0.34)
          .to(visuals[1], { clipPath: 'inset(0% 0% 0% 0%)', duration: 0.36, ease: 'expo.out' }, 0.3)
          .to(visualImgs[1], { scale: 1, duration: 0.36, ease: 'expo.out' }, 0.3)
          // Swap 1 -> 2
          .to(chapters[1], { opacity: 0, y: -28, pointerEvents: 'none', duration: 0.22, ease: 'power3.out' }, 0.62)
          .to(chapters[2], { opacity: 1, y: 0, pointerEvents: 'auto', duration: 0.28, ease: 'power3.out' }, 0.7)
          .to(visuals[2], { clipPath: 'inset(0% 0% 0% 0%)', duration: 0.36, ease: 'expo.out' }, 0.66)
          .to(visualImgs[2], { scale: 1, duration: 0.36, ease: 'expo.out' }, 0.66)
          .to({}, { duration: 0.12 });
      });

      // Mobile / Tablet (< 1024px): Simplified vertical editorial reveals (no pinning)
      mm.add('(max-width: 1023px)', () => {
        gsap.utils.toArray<HTMLElement>('.practice-mobile-item').forEach((card) => {
          const imgMask = card.querySelector('.practice-mobile-mask');
          const img = card.querySelector('img');

          gsap.fromTo(
            card,
            { opacity: 0, y: 32 },
            {
              opacity: 1,
              y: 0,
              duration: 0.85,
              ease: 'power3.out',
              scrollTrigger: {
                trigger: card,
                start: 'top 86%',
                once: true,
              },
            }
          );

          if (imgMask && img) {
            gsap.fromTo(
              imgMask,
              { clipPath: 'inset(14% 0% 0% 0%)' },
              {
                clipPath: 'inset(0% 0% 0% 0%)',
                duration: 1.0,
                ease: 'expo.out',
                scrollTrigger: { trigger: card, start: 'top 84%', once: true },
              }
            );
            gsap.fromTo(
              img,
              { scale: 1.2 },
              {
                scale: 1,
                duration: 1.15,
                ease: 'expo.out',
                scrollTrigger: { trigger: card, start: 'top 84%', once: true },
              }
            );
          }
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
      id="practice"
      ref={sectionRef}
      className="relative bg-[#11110F] text-[#F3EFE7] border-t border-[#F3EFE7]/10"
    >
      <div
        ref={pinContainerRef}
        className="lg:h-screen flex flex-col justify-center section-pad lg:py-0 px-5 sm:px-8 overflow-hidden"
      >
        <div className="mx-auto w-full max-w-[1360px]">
          {/* Section Header */}
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 pb-8 lg:pb-10 border-b border-[#F3EFE7]/12">
            <div>
              <p className="font-mono text-xs text-[#D94B26] mb-2">01 · Practice</p>
              <h2
                ref={headingRef}
                className="font-display text-3xl sm:text-4xl lg:text-5xl font-bold tracking-[-0.03em] text-[#F3EFE7] [text-wrap:balance]"
              >
                Two disciplines, one{' '}
                <span className="font-editorial-italic font-normal text-[#F3EFE7]/80">
                  standard
                </span>{' '}
                of craft.
              </h2>
            </div>

            {/* Desktop Chapter Indicator */}
            <div className="hidden lg:flex items-center gap-4 font-mono text-xs tabular-nums">
              {PRACTICE_CHAPTERS.map((chapter, idx) => (
                <div
                  key={chapter.index}
                  className={`flex items-center gap-2 transition-opacity duration-300 ${
                    activeIndex === idx ? 'opacity-100' : 'opacity-30'
                  }`}
                >
                  <span className={activeIndex === idx ? 'text-[#D94B26]' : 'text-[#A8A29E]'}>
                    {chapter.index}
                  </span>
                  <span className="w-9 h-px bg-[#F3EFE7]/25 overflow-hidden relative">
                    <span
                      className={`absolute inset-0 bg-[#D94B26] origin-left transition-transform duration-300 ${
                        activeIndex === idx ? 'scale-x-100' : 'scale-x-0'
                      }`}
                    />
                  </span>
                </div>
              ))}
            </div>
          </div>

          {/* Desktop Pinned Split Stage */}
          <div className="hidden lg:grid lg:grid-cols-12 gap-12 items-center mt-10">
            {/* Left Swapping Editorial Chapters */}
            <div className="lg:col-span-5 relative min-h-[340px]">
              {PRACTICE_CHAPTERS.map((chapter) => (
                <div
                  key={chapter.index}
                  className="practice-chapter-desktop absolute inset-0 flex flex-col justify-center"
                >
                  <p className="font-mono text-xs text-[#A8A29E] mb-4">
                    <span className="text-[#D94B26] mr-2 tabular-nums">{chapter.index}</span>
                    {chapter.tag}
                  </p>
                  <h3 className="font-display text-3xl xl:text-4xl font-bold tracking-[-0.025em] text-[#F3EFE7] leading-[1.1]">
                    {chapter.title}
                  </h3>
                  <p className="mt-5 text-base leading-relaxed text-[#A8A29E]">
                    {chapter.description}
                  </p>

                  <div className="mt-7 pt-5 border-t border-[#F3EFE7]/12 flex flex-wrap items-center gap-x-3 gap-y-1.5 font-mono text-xs text-[#F3EFE7]/85">
                    {chapter.specs.map((spec, idx) => (
                      <React.Fragment key={spec}>
                        <span>{spec}</span>
                        {idx < chapter.specs.length - 1 && (
                          <span aria-hidden="true" className="text-[#F3EFE7]/25">/</span>
                        )}
                      </React.Fragment>
                    ))}
                  </div>
                </div>
              ))}
            </div>

            {/* Right Curtain-Swapping Studio Photography Plate */}
            <div className="lg:col-span-7">
              <div className="relative aspect-[16/10] w-full overflow-hidden rounded-[2px] bg-[#1A1916] border border-[#F3EFE7]/12">
                {PRACTICE_CHAPTERS.map((chapter, idx) => (
                  <div
                    key={chapter.index}
                    style={{ zIndex: idx + 1 }}
                    className="practice-visual-layer absolute inset-0 overflow-hidden"
                  >
                    <img
                      src={chapter.imageUrl}
                      alt={chapter.imageCaption}
                      className="practice-visual-img w-full h-full object-cover will-change-transform"
                    />
                    <div className="absolute inset-x-0 bottom-0 px-5 py-3.5 bg-gradient-to-t from-[#11110F]/88 via-[#11110F]/45 to-transparent">
                      <p className="font-mono text-xs text-[#F3EFE7]">{chapter.imageCaption}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* Mobile / Tablet Simplified Vertical Stack */}
          <div className="lg:hidden mt-10 space-y-10">
            {PRACTICE_CHAPTERS.map((chapter) => (
              <div key={chapter.index} className="practice-mobile-item space-y-4">
                <div className="practice-mobile-mask relative aspect-[16/10] w-full overflow-hidden rounded-[2px] bg-[#1A1916] border border-[#F3EFE7]/12">
                  <img
                    src={chapter.imageUrl}
                    alt={chapter.imageCaption}
                    className="w-full h-full object-cover"
                  />
                </div>
                <p className="font-mono text-xs text-[#A8A29E]">
                  <span className="text-[#D94B26] mr-2 tabular-nums">{chapter.index}</span>
                  {chapter.tag}
                </p>
                <h3 className="font-display text-2xl font-bold tracking-tight text-[#F3EFE7] leading-snug">
                  {chapter.title}
                </h3>
                <p className="text-sm leading-relaxed text-[#A8A29E]">{chapter.description}</p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};
