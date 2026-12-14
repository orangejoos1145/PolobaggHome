import React, { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { SplitText } from 'gsap/SplitText';
import { IMPACT_METRICS, MANIFESTO_TEXT } from '../data/portfolioData';

export const ManifestoMetrics: React.FC = () => {
  const sectionRef = useRef<HTMLElement | null>(null);
  const quoteRef = useRef<HTMLQuoteElement | null>(null);

  useEffect(() => {
    const section = sectionRef.current;
    const quote = quoteRef.current;
    if (!section || !quote) return;

    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    let split: SplitText | null = null;

    const ctx = gsap.context(() => {
      if (!reduced) {
        // Scroll-scrubbed word-by-word illumination via SplitText
        split = SplitText.create(quote, { type: 'words' });

        gsap.fromTo(
          split.words,
          { opacity: 0.16, y: 6 },
          {
            opacity: 1,
            y: 0,
            stagger: 0.05,
            ease: 'power3.out',
            scrollTrigger: {
              trigger: quote,
              start: 'top 82%',
              end: 'bottom 45%',
              scrub: 1,
            },
          }
        );

        // Staggered About block reveal
        gsap.fromTo(
          '.about-reveal',
          { y: 26, opacity: 0 },
          {
            y: 0,
            opacity: 1,
            duration: 0.9,
            stagger: 0.1,
            ease: 'power3.out',
            scrollTrigger: {
              trigger: '.about-block',
              start: 'top 86%',
              once: true,
            },
          }
        );
      }

      // Count-up numbers on scroll
      gsap.utils.toArray<HTMLElement>('.metric-counter').forEach((el) => {
        const target = Number(el.dataset.target || '0');
        const suffix = el.dataset.suffix || '';

        if (reduced) {
          el.textContent = `${target.toLocaleString()}${suffix}`;
          return;
        }

        const proxy = { val: 0 };
        ScrollTrigger.create({
          trigger: el,
          start: 'top 88%',
          once: true,
          onEnter: () => {
            gsap.to(proxy, {
              val: target,
              duration: target > 100 ? 1.4 : 1.0,
              ease: 'expo.out',
              onUpdate: () => {
                el.textContent = `${Math.round(proxy.val).toLocaleString()}${suffix}`;
              },
            });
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
      id="about"
      ref={sectionRef}
      className="relative bg-[#F3EFE7] text-[#121210] section-pad px-5 sm:px-8 border-t border-[#121210]/10"
    >
      <div className="mx-auto max-w-[1360px]">
        <p className="font-mono text-xs text-[#D94B26] mb-8">
          04 · Ethos &amp; About — Auckland, New Zealand
        </p>

        {/* Scroll-Scrubbed SplitText Editorial Manifesto */}
        <blockquote
          ref={quoteRef}
          className="font-display text-2xl sm:text-4xl md:text-5xl lg:text-[3.4rem] font-bold tracking-[-0.03em] leading-[1.13] text-[#121210] max-w-5xl"
        >
          {MANIFESTO_TEXT}
        </blockquote>

        {/* Hairline Count-Up Metrics */}
        <div className="mt-16 sm:mt-20 border-y border-[#121210]/12 grid grid-cols-1 md:grid-cols-3 divide-y md:divide-y-0 md:divide-x divide-[#121210]/12">
          {IMPACT_METRICS.map((metric, idx) => (
            <div
              key={metric.label}
              className="py-7 md:py-9 md:px-8 first:md:pl-0 last:md:pr-0 space-y-1.5"
            >
              <p className="font-mono text-[11px] text-[#57534E] tabular-nums">0{idx + 1}</p>
              <div
                className="metric-counter font-display text-4xl sm:text-5xl font-bold tracking-[-0.03em] text-[#121210] tabular-nums"
                data-target={metric.target}
                data-suffix={metric.suffix}
              >
                0{metric.suffix}
              </div>
              <p className="font-display text-base sm:text-lg font-bold text-[#121210] pt-1">
                {metric.label}
              </p>
              <p className="text-sm text-[#57534E] leading-relaxed">{metric.subtext}</p>
            </div>
          ))}
        </div>

        {/* Quiet, Uncluttered About Block */}
        <div className="about-block mt-14 sm:mt-16 grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          <div className="lg:col-span-4 about-reveal">
            <h3 className="font-display text-xl sm:text-2xl font-bold tracking-tight text-[#121210]">
              About Polo
            </h3>
            <p className="mt-2 font-mono text-xs text-[#57534E]">
              Independent digital studio &amp; product lab
            </p>
          </div>

          <div className="lg:col-span-8 space-y-4 about-reveal">
            <p className="text-sm sm:text-base leading-relaxed text-[#57534E] max-w-2xl">
              <strong className="font-semibold text-[#121210]">Polo Studio</strong> partners directly with New Zealand wholesalers, distributors, and commercial brands to build fast, durable web flagships—without agency overhead. Alongside commercial commissions,{' '}
              <strong className="font-semibold text-[#121210]">The Polobagg Collective</strong> operates as an independent lab shipping daily retail scrapers and everyday utility tools across New Zealand.
            </p>
            <p className="font-mono text-xs text-[#57534E]/85">
              Founded &amp; engineered in Auckland, NZ by Harmanpreet Singh.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
};
