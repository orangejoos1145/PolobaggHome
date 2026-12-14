import React from 'react';
import { ArrowUpRight } from 'lucide-react';
import { COMMERCIAL_PROJECTS, CONTACT_EMAIL, LAB_APPS } from '../data/portfolioData';
import { Magnetic } from './Magnetic';

interface FooterProps {
  onOpenContact: () => void;
  onJumpTo: (sectionId: string) => void;
}

export const Footer: React.FC<FooterProps> = ({ onOpenContact, onJumpTo }) => {
  return (
    <footer className="relative bg-[#11110F] text-[#F3EFE7] border-t border-[#F3EFE7]/10 pt-16 sm:pt-20 pb-10 px-5 sm:px-8">
      <div className="mx-auto max-w-[1360px]">
        {/* Contact CTA Block */}
        <div className="pb-14 mb-12 border-b border-[#F3EFE7]/12 grid grid-cols-1 lg:grid-cols-12 gap-8 items-end">
          <div className="lg:col-span-8">
            <p className="font-mono text-xs text-[#D94B26] mb-3">
              Polo Studio · New Zealand Commissions
            </p>
            <h2 className="font-display text-3xl sm:text-4xl lg:text-5xl font-bold tracking-[-0.03em] text-[#F3EFE7] leading-[1.06] [text-wrap:balance]">
              Ready to build your next{' '}
              <span className="font-editorial-italic font-normal text-[#F3EFE7]/80">
                flagship
              </span>{' '}
              storefront?
            </h2>
            <a
              href={`mailto:${CONTACT_EMAIL}`}
              className="link-sweep mt-4 font-mono text-sm text-[#A8A29E] hover:text-[#F3EFE7]"
            >
              <span>{CONTACT_EMAIL}</span>
              <ArrowUpRight className="w-3.5 h-3.5" aria-hidden="true" />
            </a>
          </div>

          <div className="lg:col-span-4 lg:flex lg:justify-end">
            <Magnetic strength={0.22}>
              <button
                type="button"
                onClick={onOpenContact}
                className="btn-studio btn-light px-6 py-4 text-sm cursor-pointer whitespace-nowrap"
              >
                <span className="slot-wrap">
                  <span className="slot-primary">Start a Project</span>
                  <span className="slot-clone" aria-hidden="true">
                    Start a Project
                  </span>
                </span>
                <ArrowUpRight className="w-4 h-4" aria-hidden="true" />
              </button>
            </Magnetic>
          </div>
        </div>

        {/* Clean Directory Links */}
        <div className="grid grid-cols-1 md:grid-cols-12 gap-10 pb-12 border-b border-[#F3EFE7]/10">
          <div className="md:col-span-4 space-y-3">
            <button
              type="button"
              onClick={() => onJumpTo('hero')}
              className="font-display text-xl font-extrabold tracking-[-0.04em] text-[#F3EFE7] hover:text-[#D94B26] transition-colors cursor-pointer"
            >
              POLO
            </button>
            <p className="text-sm text-[#A8A29E] leading-relaxed max-w-xs">
              Commercial web &amp; e-commerce engineering through Polo Studio, alongside automated NZ retail utilities at The Polobagg Collective.
            </p>
          </div>

          <div className="md:col-span-4 space-y-3">
            <p className="font-mono text-xs text-[#A8A29E]">Polo Studio</p>
            <ul className="space-y-2.5 text-sm text-[#F3EFE7]/85">
              {COMMERCIAL_PROJECTS.map((project) => (
                <li key={project.id}>
                  <a
                    href={project.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="link-sweep hover:text-[#D94B26]"
                  >
                    <span>{project.name}</span>
                    <ArrowUpRight className="w-3.5 h-3.5 opacity-60" aria-hidden="true" />
                  </a>
                </li>
              ))}
            </ul>
          </div>

          <div className="md:col-span-4 space-y-3">
            <p className="font-mono text-xs text-[#A8A29E]">The Polobagg Collective</p>
            <ul className="grid grid-cols-1 sm:grid-cols-2 gap-y-2.5 gap-x-4 text-sm text-[#F3EFE7]/85">
              {LAB_APPS.map((app) => (
                <li key={app.id}>
                  <a
                    href={app.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="link-sweep hover:text-[#D94B26] max-w-full"
                  >
                    <span className="truncate">{app.name}</span>
                    <ArrowUpRight className="w-3 h-3 opacity-55 shrink-0" aria-hidden="true" />
                  </a>
                </li>
              ))}
            </ul>
          </div>
        </div>

        {/* Quiet Copyright & Small Founder Credit */}
        <div className="pt-7 flex flex-col sm:flex-row sm:items-center justify-between gap-4 text-xs font-mono text-[#A8A29E]/80">
          <p>
            © {new Date().getFullYear()} Polo Studio · The Polobagg Collective.{' '}
            <span className="text-[#A8A29E]/55">Built by Harmanpreet Singh in Auckland, NZ.</span>
          </p>
          <div className="flex items-center gap-5">
            <button
              type="button"
              onClick={() => onJumpTo('polo-studio')}
              className="hover:text-[#F3EFE7] transition-colors cursor-pointer"
            >
              Polo Studio
            </button>
            <button
              type="button"
              onClick={() => onJumpTo('polobagg-lab')}
              className="hover:text-[#F3EFE7] transition-colors cursor-pointer"
            >
              Polobagg
            </button>
            <a
              href={`mailto:${CONTACT_EMAIL}`}
              className="hover:text-[#F3EFE7] transition-colors"
            >
              Email
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
};
