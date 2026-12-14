import React, { useEffect, useState } from 'react';
import { ArrowUpRight, Check, Copy, X } from 'lucide-react';
import { CONTACT_EMAIL } from '../data/portfolioData';

interface ContactModalProps {
  isOpen: boolean;
  onClose: () => void;
}

const SCOPES = [
  'B2B Wholesale Portal',
  'Commercial Storefront',
  'Automation & Scrapers',
  'UI/UX Engineering',
];

const BUDGETS = ['$3k – $8k NZD', '$8k – $20k NZD', '$20k+ NZD', 'Ongoing Support'];

export const ContactModal: React.FC<ContactModalProps> = ({ isOpen, onClose }) => {
  const [selectedScope, setSelectedScope] = useState(SCOPES[0]);
  const [selectedBudget, setSelectedBudget] = useState(BUDGETS[1]);
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [company, setCompany] = useState('');
  const [brief, setBrief] = useState('');
  const [submitted, setSubmitted] = useState(false);
  const [error, setError] = useState('');
  const [copied, setCopied] = useState(false);

  useEffect(() => {
    if (!isOpen) return;
    const handleKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', handleKey);
    return () => window.removeEventListener('keydown', handleKey);
  }, [isOpen, onClose]);

  if (!isOpen) return null;

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!name.trim() || !email.trim() || !brief.trim()) {
      setError('Please enter your name, email address, and a brief overview of your project.');
      return;
    }
    setError('');
    setSubmitted(true);
  };

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(CONTACT_EMAIL);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      setCopied(false);
    }
  };

  const handleResetAndClose = () => {
    setSubmitted(false);
    setName('');
    setEmail('');
    setCompany('');
    setBrief('');
    setError('');
    onClose();
  };

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="contact-modal-title"
      className="fixed inset-0 z-[100] flex items-center justify-end bg-[#11110F]/72 backdrop-blur-sm"
      onClick={(e) => {
        if (e.target === e.currentTarget) handleResetAndClose();
      }}
    >
      <div
        data-lenis-prevent
        className="relative w-full max-w-xl h-full bg-[#F3EFE7] text-[#121210] border-l border-[#121210]/15 p-6 sm:p-9 overflow-y-auto flex flex-col justify-between shadow-2xl"
      >
        <div>
          {/* Drawer Header */}
          <div className="flex items-start justify-between gap-4 pb-6 border-b border-[#121210]/12">
            <div>
              <p className="font-mono text-xs text-[#D94B26] mb-1.5">
                Polo Studio · Auckland, New Zealand
              </p>
              <h2
                id="contact-modal-title"
                className="font-display text-2xl sm:text-3xl font-bold text-[#121210] tracking-[-0.02em]"
              >
                Start a Project
              </h2>
            </div>
            <button
              type="button"
              onClick={handleResetAndClose}
              aria-label="Close project inquiry drawer"
              className="w-11 h-11 inline-flex items-center justify-center border border-[#121210]/20 hover:bg-[#121210] hover:text-[#F3EFE7] text-[#121210] rounded-[2px] transition-colors cursor-pointer"
            >
              <X className="w-5 h-5" />
            </button>
          </div>

          {submitted ? (
            <div className="py-12 space-y-6">
              <div className="w-11 h-11 rounded-[2px] bg-[#121210] text-[#F3EFE7] flex items-center justify-center">
                <Check className="w-5 h-5" />
              </div>
              <div className="space-y-2">
                <h3 className="font-display text-2xl font-bold text-[#121210]">
                  Project Brief Ready
                </h3>
                <p className="text-sm sm:text-base text-[#57534E] leading-relaxed">
                  Thanks, <span className="text-[#121210] font-medium">{name}</span>. Your brief for{' '}
                  <span className="text-[#121210] font-medium">{selectedScope}</span> ({selectedBudget}) is ready to send directly to{' '}
                  <span className="font-mono text-xs text-[#121210]">{CONTACT_EMAIL}</span>.
                </p>
              </div>

              <div className="p-4 rounded-[2px] bg-[#EAE4D9] border border-[#121210]/10 font-mono text-xs text-[#57534E] space-y-1.5">
                <p>
                  <span className="text-[#121210]">To:</span> {CONTACT_EMAIL}
                </p>
                <p>
                  <span className="text-[#121210]">From:</span> {email}
                </p>
                {company && (
                  <p>
                    <span className="text-[#121210]">Company:</span> {company}
                  </p>
                )}
                <p>
                  <span className="text-[#121210]">Scope:</span> {selectedScope}
                </p>
              </div>

              <div className="flex flex-wrap items-center gap-3 pt-2">
                <a
                  href={`mailto:${CONTACT_EMAIL}?subject=${encodeURIComponent(
                    `Polo Studio Inquiry — ${selectedScope} (${company || name})`
                  )}&body=${encodeURIComponent(
                    `Name: ${name}\nEmail: ${email}\nCompany: ${company || 'N/A'}\nBudget: ${selectedBudget}\n\nProject Brief:\n${brief}`
                  )}`}
                  className="btn-studio btn-dark px-5 py-3 text-xs sm:text-sm"
                >
                  <span>Send via Email Client</span>
                  <ArrowUpRight className="w-4 h-4" />
                </a>
                <button
                  type="button"
                  onClick={handleResetAndClose}
                  className="btn-studio btn-outline-light px-5 py-3 text-xs sm:text-sm cursor-pointer"
                >
                  Close
                </button>
              </div>
            </div>
          ) : (
            <form onSubmit={handleSubmit} className="mt-6 space-y-5">
              <div>
                <label className="block text-xs font-mono text-[#57534E] mb-2">
                  Project Focus
                </label>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                  {SCOPES.map((scope) => (
                    <button
                      key={scope}
                      type="button"
                      onClick={() => setSelectedScope(scope)}
                      className={`min-h-[44px] px-3.5 py-2.5 rounded-[2px] text-xs font-medium text-left border transition-colors cursor-pointer ${
                        selectedScope === scope
                          ? 'bg-[#121210] border-[#121210] text-[#F3EFE7] font-semibold'
                          : 'bg-[#FBF9F5] border-[#121210]/15 text-[#121210] hover:border-[#121210]/45'
                      }`}
                    >
                      {scope}
                    </button>
                  ))}
                </div>
              </div>

              <div>
                <label className="block text-xs font-mono text-[#57534E] mb-2">
                  Estimated Budget
                </label>
                <div className="grid grid-cols-2 gap-2">
                  {BUDGETS.map((budget) => (
                    <button
                      key={budget}
                      type="button"
                      onClick={() => setSelectedBudget(budget)}
                      className={`min-h-[44px] px-3 py-2 rounded-[2px] text-xs font-mono border transition-colors cursor-pointer whitespace-nowrap ${
                        selectedBudget === budget
                          ? 'bg-[#121210] text-[#F3EFE7] border-[#121210] font-semibold'
                          : 'bg-[#FBF9F5] text-[#57534E] border-[#121210]/15 hover:text-[#121210]'
                      }`}
                    >
                      {budget}
                    </button>
                  ))}
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label htmlFor="contact-name" className="block text-xs font-mono text-[#57534E] mb-1.5">
                    Name
                  </label>
                  <input
                    id="contact-name"
                    type="text"
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    placeholder="Alex Taylor"
                    className="w-full min-h-[44px] px-3.5 py-2.5 rounded-[2px] bg-[#FBF9F5] border border-[#121210]/18 text-sm text-[#121210] placeholder:text-[#57534E]/60 focus:outline-none focus:border-[#D94B26]"
                  />
                </div>
                <div>
                  <label htmlFor="contact-email" className="block text-xs font-mono text-[#57534E] mb-1.5">
                    Email
                  </label>
                  <input
                    id="contact-email"
                    type="email"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="alex@company.co.nz"
                    className="w-full min-h-[44px] px-3.5 py-2.5 rounded-[2px] bg-[#FBF9F5] border border-[#121210]/18 text-sm text-[#121210] placeholder:text-[#57534E]/60 focus:outline-none focus:border-[#D94B26]"
                  />
                </div>
              </div>

              <div>
                <label htmlFor="contact-company" className="block text-xs font-mono text-[#57534E] mb-1.5">
                  Company (Optional)
                </label>
                <input
                  id="contact-company"
                  type="text"
                  value={company}
                  onChange={(e) => setCompany(e.target.value)}
                  placeholder="Auckland Distributors Ltd"
                  className="w-full min-h-[44px] px-3.5 py-2.5 rounded-[2px] bg-[#FBF9F5] border border-[#121210]/18 text-sm text-[#121210] placeholder:text-[#57534E]/60 focus:outline-none focus:border-[#D94B26]"
                />
              </div>

              <div>
                <label htmlFor="contact-brief" className="block text-xs font-mono text-[#57534E] mb-1.5">
                  Project Overview
                </label>
                <textarea
                  id="contact-brief"
                  rows={4}
                  value={brief}
                  onChange={(e) => setBrief(e.target.value)}
                  placeholder="Share your commercial platform goals, trade requirements, or timeline..."
                  className="w-full px-3.5 py-2.5 rounded-[2px] bg-[#FBF9F5] border border-[#121210]/18 text-sm text-[#121210] placeholder:text-[#57534E]/60 focus:outline-none focus:border-[#D94B26] resize-none"
                />
              </div>

              {error && (
                <p role="alert" className="text-xs text-[#D94B26] font-medium">
                  {error}
                </p>
              )}

              <button
                type="submit"
                className="btn-studio btn-dark w-full py-3.5 text-sm cursor-pointer"
              >
                <span className="slot-wrap">
                  <span className="slot-primary">Prepare Inquiry</span>
                  <span className="slot-clone" aria-hidden="true">
                    Prepare Inquiry
                  </span>
                </span>
                <ArrowUpRight className="w-4 h-4" aria-hidden="true" />
              </button>
            </form>
          )}
        </div>

        <div className="mt-8 pt-5 border-t border-[#121210]/12 flex flex-wrap items-center justify-between gap-3 text-xs font-mono text-[#57534E]">
          <a href={`mailto:${CONTACT_EMAIL}`} className="hover:text-[#121210] transition-colors">
            {CONTACT_EMAIL}
          </a>
          <button
            type="button"
            onClick={handleCopyEmail}
            className="inline-flex items-center gap-1.5 text-[#121210] hover:text-[#D94B26] transition-colors cursor-pointer"
          >
            {copied ? <Check className="w-3.5 h-3.5 text-[#2D7A62]" /> : <Copy className="w-3.5 h-3.5" />}
            <span>{copied ? 'Copied' : 'Copy Email'}</span>
          </button>
        </div>
      </div>
    </div>
  );
};
