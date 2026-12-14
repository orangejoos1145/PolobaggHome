import React, { useEffect, useRef, useState } from 'react';
import gsap from 'gsap';
import { SplitText } from 'gsap/SplitText';
import { ArrowUpRight, Maximize2 } from 'lucide-react';
import { COMMERCIAL_PROJECTS, CommercialProject, LightboxItem } from '../data/portfolioData';
import { Magnetic } from './Magnetic';

interface PoloStudioShowcaseProps {
  onInspect: (item: LightboxItem) => void;
}

interface FlagshipStackCardProps {
  project: CommercialProject;
  index: number;
  onInspect: (item: LightboxItem) => void;
}

const FlagshipStackCard: React.FC<FlagshipStackCardProps> = ({ project, index, onInspect }) => {
  const [viewMode, setViewMode] = useState<'studio' | 'raw'>('studio');

  const openLightbox = () => {
    onInspect({
      title: project.name,
      subtitle: `${project.location} · ${project.sector}`,
      url: project.url,
      displayUrl: project.displayUrl,
      primaryImageUrl: project.rawScreenshotUrl,
      primaryLabel: 'Live Site Capture',
      secondaryImageUrl: project.editorialImageUrl,
      secondaryLabel: 'Studio Presentation',
      summary: project.summary,
      stats: project.metrics.map((m) => `${m.label}: ${m.value}`),
    });
  };

  return (
    <div
      style={{ zIndex: index + 1 }}
      className="studio-stack-item lg:sticky lg:top-24 will-change-transform"
    >
      <article className="bg-[#FBF9F5] text-[#121210] border border-[#121210]/12 rounded-[2px] p-5 sm:p-8 lg:p-10 shadow-[0_24px_60px_-30px_rgba(18,18,16,0.16)]">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-7 lg:gap-10 items-center">
          {/* Left Editorial Case Study Column */}
          <div className="lg:col-span-5 flex flex-col justify-between space-y-5 sm:space-y-6">
            <div>
              <div className="flex items-center justify-between font-mono text-xs text-[#57534E] pb-4 border-b border-[#121210]/10 tabular-nums">
                <span className="text-[#D94B26] font-semibold">
                  Flagship {project.index} / 03
                </span>
                <span>{project.year}</span>
              </div>

              <p className="mt-4 font-mono text-xs text-[#57534E]">
                {project.location} <span className="text-[#121210]/25 mx-1">/</span> {project.sector}
              </p>

              <h3 className="mt-2 font-display text-2xl sm:text-3xl lg:text-4xl font-bold tracking-[-0.03em] text-[#121210] leading-[1.06]">
                {project.name}
              </h3>

              <p className="mt-4 text-sm sm:text-[15px] leading-relaxed text-[#57534E]">
                {project.summary}
              </p>
            </div>

            <ul className="space-y-2 border-t border-[#121210]/10 pt-4 text-xs sm:text-sm text-[#121210]/85">
              {project.deliverables.map((item, idx) => (
                <li key={item} className="flex items-baseline gap-3">
                  <span className="font-mono text-[10px] text-[#D94B26] tabular-nums">
                    0{idx + 1}
                  </span>
                  <span>{item}</span>
                </li>
              ))}
            </ul>

            <div className="grid grid-cols-3 gap-3 pt-4 border-t border-[#121210]/10">
              {project.metrics.map((metric) => (
                <div key={metric.label}>
                  <p className="font-display text-base sm:text-lg font-bold text-[#121210] tabular-nums">
                    {metric.value}
                  </p>
                  <p className="text-[11px] text-[#57534E] mt-0.5 leading-snug">{metric.label}</p>
                </div>
              ))}
            </div>

            <div className="pt-1 flex flex-wrap items-center gap-4">
              <Magnetic strength={0.22}>
                <a
                  href={project.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn-studio btn-dark px-5 py-3 text-xs sm:text-sm whitespace-nowrap"
                >
                  <span className="slot-wrap">
                    <span className="slot-primary">Visit Live Site</span>
                    <span className="slot-clone" aria-hidden="true">
                      Visit Live Site
                    </span>
                  </span>
                  <ArrowUpRight className="w-4 h-4" aria-hidden="true" />
                </a>
              </Magnetic>

              <button
                type="button"
                onClick={openLightbox}
                className="link-sweep font-mono text-xs text-[#57534E] hover:text-[#121210] cursor-pointer whitespace-nowrap"
              >
                <Maximize2 className="w-3.5 h-3.5" aria-hidden="true" />
                <span>Inspect Fullscreen</span>
              </button>
            </div>
          </div>

          {/* Right Studio Photography + Toggleable Raw Cropped UI Frame */}
          <div className="lg:col-span-7 space-y-3">
            <div className="flex items-center justify-between gap-3 font-mono text-[11px] text-[#57534E]">
              <span className="truncate">{project.displayUrl}</span>
              <div className="inline-flex items-center border border-[#121210]/15 rounded-[2px] overflow-hidden shrink-0">
                <button
                  type="button"
                  onClick={() => setViewMode('studio')}
                  className={`px-2.5 py-1 transition-colors cursor-pointer ${
                    viewMode === 'studio'
                      ? 'bg-[#121210] text-[#F3EFE7] font-semibold'
                      : 'text-[#57534E] hover:text-[#121210]'
                  }`}
                >
                  Studio Shot
                </button>
                <button
                  type="button"
                  onClick={() => setViewMode('raw')}
                  className={`px-2.5 py-1 transition-colors cursor-pointer ${
                    viewMode === 'raw'
                      ? 'bg-[#121210] text-[#F3EFE7] font-semibold'
                      : 'text-[#57534E] hover:text-[#121210]'
                  }`}
                >
                  Live UI
                </button>
              </div>
            </div>

            <button
              type="button"
              onClick={openLightbox}
              aria-label={`Inspect ${project.name} fullscreen`}
              className="studio-img-mask editorial-media block w-full overflow-hidden rounded-[2px] border border-[#121210]/12 bg-[#EAE4D9] cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#D94B26]"
            >
              <div className="relative aspect-[4/3] sm:aspect-[16/11] w-full overflow-hidden">
                <img
                  src={viewMode === 'studio' ? project.editorialImageUrl : project.rawScreenshotUrl}
                  alt={project.imageAlt}
                  loading="lazy"
                  className={`studio-img-inner w-full h-full ${
                    viewMode === 'studio'
                      ? 'object-cover object-center'
                      : 'object-cover object-top'
                  }`}
                />
              </div>
            </button>
          </div>
        </div>
      </article>
    </div>
  );
};

export const PoloStudioShowcase: React.FC<PoloStudioShowcaseProps> = ({ onInspect }) => {
  const sectionRef = useRef<HTMLElement | null>(null);
  const headingRef = useRef<HTMLHeadingElement | null>(null);

  useEffect(() => {
    const section = sectionRef.current;
    const heading = headingRef.current;
    if (!section || !heading) return;

    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    let split: SplitText | null = null;

    const ctx = gsap.context(() => {
      if (reduced) return;

      // SplitText masked heading reveal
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

      // Curtain clip-path + inner image scale 1.25 -> 1 reveal on every flagship visual
      gsap.utils.toArray<HTMLElement>('.studio-img-mask').forEach((mask) => {
        const img = mask.querySelector('.studio-img-inner');
        gsap.fromTo(
          mask,
          { clipPath: 'inset(14% 0% 0% 0%)' },
          {
            clipPath: 'inset(0% 0% 0% 0%)',
            duration: 1.1,
            ease: 'expo.out',
            scrollTrigger: { trigger: mask, start: 'top 86%', once: true },
          }
        );
        if (img) {
          gsap.fromTo(
            img,
            { scale: 1.25 },
            {
              scale: 1,
              duration: 1.25,
              ease: 'expo.out',
              scrollTrigger: { trigger: mask, start: 'top 86%', once: true },
            }
          );
        }
      });

      // Desktop sticky stacking deck effect: covered card smoothly scales down & dims
      const mm = gsap.matchMedia();
      mm.add('(min-width: 1024px)', () => {
        const cards = gsap.utils.toArray<HTMLElement>('.studio-stack-item');
        cards.forEach((card, i) => {
          if (i === cards.length - 1) return;
          const nextCard = cards[i + 1];
          gsap.to(card, {
            scale: 0.94,
            opacity: 0.52,
            ease: 'power3.out',
            scrollTrigger: {
              trigger: nextCard,
              start: 'top 82%',
              end: 'top 18%',
              scrub: 1,
            },
          });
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
      id="polo-studio"
      ref={sectionRef}
      className="relative bg-[#F3EFE7] text-[#121210] section-pad px-5 sm:px-8 border-t border-[#121210]/10"
    >
      <div className="mx-auto max-w-[1360px]">
        {/* Section Header */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-end mb-12 sm:mb-16">
          <div className="lg:col-span-7">
            <p className="font-mono text-xs text-[#D94B26] mb-2">
              02 · Polo Studio — Commercial Flagships
            </p>
            <h2
              ref={headingRef}
              className="font-display text-3xl sm:text-4xl lg:text-5xl font-bold tracking-[-0.03em] text-[#121210] [text-wrap:balance]"
            >
              Commercial platforms built for New Zealand{' '}
              <span className="font-editorial-italic font-normal text-[#57534E]">trade</span>.
            </h2>
          </div>

          <p className="lg:col-span-5 text-sm sm:text-base text-[#57534E] leading-relaxed lg:text-right">
            Three production B2B and retail flagships serving Auckland wholesalers, industrial electrical contractors, and nationwide automotive workshops.
          </p>
        </div>

        {/* Sticky Stacking Cards Container */}
        <div className="space-y-8 lg:space-y-12">
          {COMMERCIAL_PROJECTS.map((project, index) => (
            <FlagshipStackCard
              key={project.id}
              project={project}
              index={index}
              onInspect={onInspect}
            />
          ))}
        </div>
      </div>
    </section>
  );
};
