import React, { useEffect, useState } from 'react';
import { ArrowUpRight, X } from 'lucide-react';
import { LightboxItem } from '../data/portfolioData';

interface ProjectLightboxProps {
  item: LightboxItem | null;
  onClose: () => void;
}

export const ProjectLightbox: React.FC<ProjectLightboxProps> = ({ item, onClose }) => {
  const [view, setView] = useState<'primary' | 'secondary'>('primary');

  useEffect(() => {
    setView('primary');
  }, [item]);

  useEffect(() => {
    if (!item) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [item, onClose]);

  if (!item) return null;

  const currentImg =
    view === 'secondary' && item.secondaryImageUrl
      ? item.secondaryImageUrl
      : item.primaryImageUrl;

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="lightbox-title"
      onClick={(e) => {
        if (e.target === e.currentTarget) onClose();
      }}
      className="fixed inset-0 z-[110] bg-[#11110F]/96 text-[#F3EFE7] flex flex-col justify-between p-4 sm:p-8 overflow-y-auto"
      data-lenis-prevent
    >
      {/* Top Studio Header */}
      <div className="mx-auto w-full max-w-[1360px] flex flex-wrap items-center justify-between gap-4 pb-4 border-b border-[#F3EFE7]/12">
        <div className="min-w-0">
          <h2
            id="lightbox-title"
            className="font-display text-lg sm:text-2xl font-bold text-[#F3EFE7] tracking-tight truncate"
          >
            {item.title}
          </h2>
          <p className="font-mono text-xs text-[#A8A29E] truncate mt-0.5">{item.subtitle}</p>
        </div>

        <div className="flex items-center gap-3 shrink-0">
          {item.secondaryImageUrl && (
            <div className="flex items-center border border-[#F3EFE7]/20 rounded-[2px] overflow-hidden font-mono text-xs">
              <button
                type="button"
                onClick={() => setView('primary')}
                className={`px-3 py-2 cursor-pointer transition-colors ${
                  view === 'primary'
                    ? 'bg-[#F3EFE7] text-[#11110F] font-semibold'
                    : 'text-[#A8A29E] hover:text-[#F3EFE7]'
                }`}
              >
                {item.primaryLabel}
              </button>
              <button
                type="button"
                onClick={() => setView('secondary')}
                className={`px-3 py-2 cursor-pointer transition-colors ${
                  view === 'secondary'
                    ? 'bg-[#F3EFE7] text-[#11110F] font-semibold'
                    : 'text-[#A8A29E] hover:text-[#F3EFE7]'
                }`}
              >
                {item.secondaryLabel || 'Alternate'}
              </button>
            </div>
          )}

          <button
            type="button"
            onClick={onClose}
            aria-label="Close fullscreen preview"
            className="w-11 h-11 inline-flex items-center justify-center border border-[#F3EFE7]/20 hover:bg-[#F3EFE7] hover:text-[#11110F] text-[#F3EFE7] rounded-[2px] transition-colors cursor-pointer"
          >
            <X className="w-5 h-5" />
          </button>
        </div>
      </div>

      {/* Main High-Res Image Viewport */}
      <div className="mx-auto w-full max-w-[1360px] my-6 flex-1 flex items-center justify-center">
        <div className="w-full max-h-[68vh] overflow-hidden border border-[#F3EFE7]/12 bg-[#0B0B0A] rounded-[2px] flex items-center justify-center">
          <img
            src={currentImg}
            alt={`${item.title} full showcase`}
            className="w-full max-h-[68vh] object-contain"
          />
        </div>
      </div>

      {/* Bottom Metadata & Live Site Link */}
      <div className="mx-auto w-full max-w-[1360px] pt-4 border-t border-[#F3EFE7]/12 flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div className="max-w-2xl space-y-1.5">
          <p className="text-sm text-[#F3EFE7]/90 leading-relaxed">{item.summary}</p>
          <p className="font-mono text-xs text-[#A8A29E]">{item.stats.join(' · ')}</p>
        </div>

        <a
          href={item.url}
          target="_blank"
          rel="noopener noreferrer"
          className="btn-studio btn-light px-6 py-3 text-xs sm:text-sm whitespace-nowrap self-start md:self-auto"
        >
          <span className="slot-wrap">
            <span className="slot-primary">Visit {item.displayUrl}</span>
            <span className="slot-clone" aria-hidden="true">
              Visit {item.displayUrl}
            </span>
          </span>
          <ArrowUpRight className="w-4 h-4" aria-hidden="true" />
        </a>
      </div>
    </div>
  );
};
