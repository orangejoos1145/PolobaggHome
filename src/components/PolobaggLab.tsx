import React, { useEffect, useMemo, useRef, useState } from 'react';
import gsap from 'gsap';
import { SplitText } from 'gsap/SplitText';
import { ArrowUpRight, Maximize2 } from 'lucide-react';
import { LAB_APPS, LAB_HERO_MEDIA, LabApp, LabCategory, LightboxItem } from '../data/portfolioData';
import { Magnetic } from './Magnetic';

interface PolobaggLabProps {
  onInspect: (item: LightboxItem) => void;
}

const CATEGORIES: LabCategory[] = ['All', 'Tech & Home', 'Supermarkets', 'Health'];

export const PolobaggLab: React.FC<PolobaggLabProps> = ({ onInspect }) => {
  const sectionRef = useRef<HTMLElement | null>(null);
  const headingRef = useRef<HTMLHeadingElement | null>(null);
  const stageMaskRef = useRef<HTMLDivElement | null>(null);
  const stageImgRef = useRef<HTMLImageElement | null>(null);

  const [selectedCategory, setSelectedCategory] = useState<LabCategory>('All');
  const [activeAppId, setActiveAppId] = useState<LabApp['id']>('pbdeals');

  const visibleApps = useMemo(() => {
    if (selectedCategory === 'All') return LAB_APPS;
    return LAB_APPS.filter((a) => a.category === selectedCategory);
  }, [selectedCategory]);

  // Keep active app valid whenever category filter changes
  useEffect(() => {
    if (!visibleApps.some((a) => a.id === activeAppId) && visibleApps.length > 0) {
      setActiveAppId(visibleApps[0].id);
    }
  }, [visibleApps, activeAppId]);

  const activeApp = useMemo(
    () => visibleApps.find((a) => a.id === activeAppId) || visibleApps[0],
    [visibleApps, activeAppId]
  );

  // Scroll animations for header, lab hero photography, and mobile cards
  useEffect(() => {
    const section = sectionRef.current;
    const heading = headingRef.current;
    if (!section || !heading) return;

    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    let split: SplitText | null = null;

    const ctx = gsap.context(() => {
      if (reduced) return;

      split = SplitText.create(heading, { type: 'lines', mask: 'lines' });
      gsap.fromTo(
        split.lines,
        { yPercent: 110 },
        {
          yPercent: 0,
          duration: 1.05,
          stagger: 0.08,
          ease: 'power4.out',
          scrollTrigger: { trigger: heading, start: 'top 86%', once: true },
        }
      );

      // Wide studio hero image curtain reveal + scrubbed inner scale
      gsap.fromTo(
        '.lab-banner-mask',
        { clipPath: 'inset(14% 0% 0% 0%)' },
        {
          clipPath: 'inset(0% 0% 0% 0%)',
          duration: 1.2,
          ease: 'expo.out',
          scrollTrigger: { trigger: '.lab-banner-mask', start: 'top 85%', once: true },
        }
      );

      gsap.fromTo(
        '.lab-banner-img',
        { scale: 1.24 },
        {
          scale: 1,
          duration: 1.35,
          ease: 'expo.out',
          scrollTrigger: { trigger: '.lab-banner-mask', start: 'top 85%', once: true },
        }
      );

      // Subtle scrubbed parallax on desktop banner
      const mm = gsap.matchMedia();
      mm.add('(min-width: 1024px)', () => {
        gsap.to('.lab-banner-img', {
          yPercent: 8,
          ease: 'power3.out',
          scrollTrigger: {
            trigger: '.lab-banner-mask',
            start: 'top bottom',
            end: 'bottom top',
            scrub: 1,
          },
        });
      });

      // Mobile card reveals
      mm.add('(max-width: 1023px)', () => {
        gsap.utils.toArray<HTMLElement>('.lab-mobile-card').forEach((card) => {
          gsap.fromTo(
            card,
            { opacity: 0, y: 28 },
            {
              opacity: 1,
              y: 0,
              duration: 0.85,
              ease: 'power3.out',
              scrollTrigger: { trigger: card, start: 'top 88%', once: true },
            }
          );
        });
      });
    }, section);

    return () => {
      split?.revert();
      ctx.revert();
    };
  }, []);

  // Smooth curtain transition whenever desktop active app switches
  useEffect(() => {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    if (stageMaskRef.current && stageImgRef.current) {
      gsap.fromTo(
        stageMaskRef.current,
        { clipPath: 'inset(8% 0% 0% 0%)', opacity: 0.65 },
        { clipPath: 'inset(0% 0% 0% 0%)', opacity: 1, duration: 0.85, ease: 'expo.out', overwrite: true }
      );
      gsap.fromTo(
        stageImgRef.current,
        { scale: 1.12 },
        { scale: 1, duration: 0.95, ease: 'expo.out', overwrite: true }
      );
    }
  }, [activeAppId]);

  const openAppLightbox = (app: LabApp) => {
    onInspect({
      title: app.name,
      subtitle: `${app.shortTag} · ${app.schedule}`,
      url: app.url,
      displayUrl: app.host,
      primaryImageUrl: app.rawScreenshotUrl,
      primaryLabel: app.id === 'physio' ? 'Exercises Library (45)' : 'Live Interface',
      secondaryImageUrl:
        app.id === 'physio' ? app.secondaryScreenshotUrl : app.previewImageUrl !== app.rawScreenshotUrl ? app.previewImageUrl : undefined,
      secondaryLabel: app.secondaryLabel || 'Studio View',
      summary: app.description,
      stats: [app.headlineStat, app.secondaryStat, app.category],
    });
  };

  return (
    <section
      id="polobagg-lab"
      ref={sectionRef}
      className="relative bg-[#11110F] text-[#F3EFE7] section-pad px-5 sm:px-8 border-t border-[#F3EFE7]/10"
    >
      <div className="mx-auto max-w-[1360px]">
        {/* Section Header */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-end mb-10 sm:mb-12">
          <div className="lg:col-span-7">
            <p className="font-mono text-xs text-[#D94B26] mb-2">
              03 · The Polobagg Collective — polobagg.xyz
            </p>
            <h2
              ref={headingRef}
              className="font-display text-3xl sm:text-4xl lg:text-5xl font-bold tracking-[-0.03em] text-[#F3EFE7] [text-wrap:balance]"
            >
              Automated retail scrapers &amp; daily{' '}
              <span className="font-editorial-italic font-normal text-[#F3EFE7]/80">utility</span>{' '}
              apps.
            </h2>
          </div>

          <div className="lg:col-span-5 lg:text-right space-y-2">
            <p className="text-sm sm:text-base text-[#A8A29E] leading-relaxed">
              Seven focused web utilities indexing New Zealand retail catalogues on automated daily cron runs—built without bloat or clutter.
            </p>
            <p className="font-mono text-xs text-[#A8A29E]/80 tabular-nums">
              07 Live Products · Automated Daily Cron · 23,000+ SKUs
            </p>
          </div>
        </div>

        {/* Wide Studio Editorial Banner for The Polobagg Collective */}
        <div className="lab-banner-mask relative w-full aspect-[16/9] sm:aspect-[16/7.4] overflow-hidden rounded-[2px] bg-[#1A1916] border border-[#F3EFE7]/12 mb-12 sm:mb-14">
          <img
            src={LAB_HERO_MEDIA.editorialImageUrl}
            alt={LAB_HERO_MEDIA.alt}
            loading="lazy"
            className="lab-banner-img w-full h-full object-cover will-change-transform"
          />
          <div className="absolute inset-x-0 bottom-0 px-5 sm:px-7 py-4 bg-gradient-to-t from-[#11110F]/90 via-[#11110F]/45 to-transparent flex flex-wrap items-center justify-between gap-2 font-mono text-xs text-[#F3EFE7]/90">
            <span>polobagg.xyz · Live NZ Retail Ecosystem</span>
            <span className="text-[#A8A29E]">PB Tech · PAK&apos;nSAVE · Woolies · Kmart · Briscoes · JB Hi-Fi</span>
          </div>
        </div>

        {/* Clean Category Filter Strip */}
        <div
          role="tablist"
          aria-label="Filter Polobagg Collective apps"
          className="flex flex-wrap items-center gap-2 sm:gap-0 sm:border-y sm:border-[#F3EFE7]/12 mb-10"
        >
          {CATEGORIES.map((category) => {
            const isActive = selectedCategory === category;
            const count =
              category === 'All'
                ? LAB_APPS.length
                : LAB_APPS.filter((a) => a.category === category).length;

            return (
              <button
                key={category}
                role="tab"
                aria-selected={isActive}
                type="button"
                onClick={() => setSelectedCategory(category)}
                className={`min-h-[44px] px-4 sm:px-5 py-2.5 text-xs font-mono transition-colors whitespace-nowrap cursor-pointer rounded-[2px] sm:rounded-none border sm:border-0 ${
                  isActive
                    ? 'bg-[#F3EFE7] text-[#11110F] border-[#F3EFE7] font-semibold'
                    : 'bg-transparent text-[#A8A29E] border-[#F3EFE7]/15 hover:text-[#F3EFE7] hover:bg-[#F3EFE7]/[0.05]'
                }`}
              >
                <span>{category}</span>
                <span className={`ml-2 tabular-nums ${isActive ? 'text-[#11110F]/65' : 'text-[#A8A29E]/60'}`}>
                  0{count}
                </span>
              </button>
            );
          })}
        </div>

        {/* DESKTOP (>= lg): Uncluttered Editorial Index + Sticky Large Stage */}
        {activeApp && (
          <div className="hidden lg:grid lg:grid-cols-12 gap-10 items-start">
            {/* Left Minimalist Directory List */}
            <div className="lg:col-span-5 divide-y divide-[#F3EFE7]/10 border-y border-[#F3EFE7]/10">
              {visibleApps.map((app) => {
                const isSelected = app.id === activeApp.id;
                return (
                  <button
                    key={app.id}
                    type="button"
                    onClick={() => setActiveAppId(app.id)}
                    className={`w-full text-left py-5 px-4 transition-colors duration-200 flex items-center justify-between gap-4 cursor-pointer ${
                      isSelected
                        ? 'bg-[#1A1916] text-[#F3EFE7]'
                        : 'hover:bg-[#F3EFE7]/[0.03] text-[#A8A29E] hover:text-[#F3EFE7]'
                    }`}
                  >
                    <div className="min-w-0">
                      <div className="flex items-center gap-3">
                        <span
                          className={`font-mono text-xs tabular-nums ${
                            isSelected ? 'text-[#D94B26]' : 'text-[#A8A29E]/60'
                          }`}
                        >
                          {app.index}
                        </span>
                        <span className="font-display text-lg font-bold tracking-tight truncate">
                          {app.name}
                        </span>
                      </div>
                      <p className="mt-1 pl-7 font-mono text-[11px] text-[#A8A29E] truncate">
                        {app.headlineStat} · {app.shortTag}
                      </p>
                    </div>

                    <ArrowUpRight
                      className={`w-4 h-4 shrink-0 transition-transform duration-300 ${
                        isSelected ? 'text-[#D94B26] translate-x-0.5 -translate-y-0.5' : 'opacity-35'
                      }`}
                      aria-hidden="true"
                    />
                  </button>
                );
              })}
            </div>

            {/* Right Sticky Showcase Plate (Zero Clutter, Generous Cropped Visual) */}
            <div className="lg:col-span-7 lg:sticky lg:top-24">
              <div className="bg-[#1A1916] border border-[#F3EFE7]/12 rounded-[2px] p-6 xl:p-8 space-y-6">
                {/* Cleanly Framed & Cropped Interface Stage */}
                <div className="space-y-3">
                  <div className="flex items-center justify-between font-mono text-xs text-[#A8A29E]">
                    <span>{activeApp.host}</span>
                    <span>{activeApp.schedule}</span>
                  </div>

                  <div
                    ref={stageMaskRef}
                    className="editorial-media relative aspect-[16/10] w-full overflow-hidden rounded-[2px] bg-[#0B0B0A] border border-[#F3EFE7]/10"
                  >
                    <button
                      type="button"
                      onClick={() => openAppLightbox(activeApp)}
                      aria-label={`Inspect ${activeApp.name} screenshot fullscreen`}
                      className="block w-full h-full cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-[#D94B26]"
                    >
                      <img
                        ref={stageImgRef}
                        src={activeApp.previewImageUrl}
                        alt={`${activeApp.name} preview`}
                        className={`w-full h-full ${
                          activeApp.id === 'physio'
                            ? 'object-cover object-center'
                            : 'object-cover object-top'
                        }`}
                      />
                    </button>
                  </div>
                </div>

                {/* App Details */}
                <div className="space-y-4">
                  <div className="flex flex-wrap items-baseline justify-between gap-4">
                    <h3 className="font-display text-2xl xl:text-3xl font-bold tracking-[-0.02em] text-[#F3EFE7]">
                      {activeApp.name}
                    </h3>
                    <span className="font-mono text-xs text-[#D94B26] tabular-nums">
                      {activeApp.headlineStat} · {activeApp.secondaryStat}
                    </span>
                  </div>

                  <p className="text-sm xl:text-[15px] leading-relaxed text-[#A8A29E]">
                    {activeApp.description}
                  </p>

                  <div className="flex flex-wrap items-center gap-x-4 gap-y-1.5 font-mono text-xs text-[#F3EFE7]/85 pt-2">
                    {activeApp.highlights.map((h, i) => (
                      <React.Fragment key={h}>
                        <span>{h}</span>
                        {i < activeApp.highlights.length - 1 && (
                          <span aria-hidden="true" className="text-[#F3EFE7]/25">/</span>
                        )}
                      </React.Fragment>
                    ))}
                  </div>
                </div>

                {/* Actions */}
                <div className="pt-5 border-t border-[#F3EFE7]/12 flex flex-wrap items-center justify-between gap-4">
                  <Magnetic strength={0.22}>
                    <a
                      href={activeApp.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="btn-studio btn-light px-5 py-3 text-xs sm:text-sm whitespace-nowrap"
                    >
                      <span className="slot-wrap">
                        <span className="slot-primary">Open Live App</span>
                        <span className="slot-clone" aria-hidden="true">
                          Open Live App
                        </span>
                      </span>
                      <ArrowUpRight className="w-4 h-4" aria-hidden="true" />
                    </a>
                  </Magnetic>

                  <button
                    type="button"
                    onClick={() => openAppLightbox(activeApp)}
                    className="link-sweep font-mono text-xs text-[#A8A29E] hover:text-[#F3EFE7] cursor-pointer"
                  >
                    <Maximize2 className="w-3.5 h-3.5" aria-hidden="true" />
                    <span>Inspect Fullscreen</span>
                  </button>
                </div>
              </div>
            </div>
          </div>
        )}

        {/* MOBILE / TABLET (< lg): Clean, Uncluttered Vertical Showcase Cards */}
        <div className="lg:hidden grid grid-cols-1 md:grid-cols-2 gap-6">
          {visibleApps.map((app) => (
            <article
              key={app.id}
              className="lab-mobile-card bg-[#1A1916] border border-[#F3EFE7]/12 rounded-[2px] overflow-hidden flex flex-col justify-between"
            >
              <div>
                <button
                  type="button"
                  onClick={() => openAppLightbox(app)}
                  aria-label={`Inspect ${app.name} fullscreen`}
                  className="block w-full aspect-[16/10] overflow-hidden bg-[#0B0B0A] border-b border-[#F3EFE7]/10 cursor-pointer"
                >
                  <img
                    src={app.previewImageUrl}
                    alt={`${app.name} interface preview`}
                    loading="lazy"
                    className={`w-full h-full ${
                      app.id === 'physio'
                        ? 'object-cover object-center'
                        : 'object-cover object-top'
                    }`}
                  />
                </button>

                <div className="p-5 space-y-2.5">
                  <div className="flex items-center justify-between font-mono text-[11px] text-[#A8A29E] tabular-nums">
                    <span className="text-[#D94B26] font-medium">{app.headlineStat}</span>
                    <span>{app.schedule}</span>
                  </div>

                  <h3 className="font-display text-xl font-bold text-[#F3EFE7] tracking-tight">
                    {app.name}
                  </h3>

                  <p className="text-sm leading-relaxed text-[#A8A29E]">{app.description}</p>
                </div>
              </div>

              <div className="px-5 py-4 border-t border-[#F3EFE7]/10 flex items-center justify-between gap-3">
                <button
                  type="button"
                  onClick={() => openAppLightbox(app)}
                  className="font-mono text-xs text-[#A8A29E] hover:text-[#F3EFE7] min-h-[44px] inline-flex items-center cursor-pointer"
                >
                  Inspect UI
                </button>

                <a
                  href={app.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn-studio btn-light px-4 py-2 text-xs whitespace-nowrap"
                >
                  <span>Launch</span>
                  <ArrowUpRight className="w-3.5 h-3.5" aria-hidden="true" />
                </a>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
};
