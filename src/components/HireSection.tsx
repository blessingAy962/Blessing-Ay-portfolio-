import React, { useState, useEffect, useMemo } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import {
  ArrowRight,
  X,
  Check,
  Mail,
  Copy,
  Film,
  Image as ImageIcon,
  Handshake,
  Globe,
  Clapperboard,
  DollarSign,
} from 'lucide-react';

const HIRE_EMAIL = 'ayodeleolamiposi12@gmail.com';

const WORK_OPTIONS = [
  {
    id: 'AI Videos',
    label: 'AI Videos',
    desc: 'Commercial reels, brand films & viral AI visuals',
    icon: Film,
  },
  {
    id: 'AI Pictures',
    label: 'AI Pictures',
    desc: 'Editorial campaigns, key visuals & art direction',
    icon: ImageIcon,
  },
  {
    id: 'Brand Collaboration',
    label: 'Brand Collaboration',
    desc: 'Sponsored launches, partnerships & brand storytelling',
    icon: Handshake,
  },
  {
    id: 'Website Creation',
    label: 'Website Creation',
    desc: 'Custom portfolios, SaaS sites & digital experiences',
    icon: Globe,
  },
  {
    id: 'Content Collaboration',
    label: 'Content Collaboration',
    desc: 'Co-produced campaigns & creative social direction',
    icon: Clapperboard,
  },
] as const;

const BUDGET_PRESETS = [100, 500, 1500, 3500, 5000, 10000] as const;

function formatUsd(amount: number): string {
  return `$${amount.toLocaleString('en-US')}`;
}

interface HireSectionProps {
  onScrollToTop: () => void;
}

export function HireSection({ onScrollToTop }: HireSectionProps) {
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [selectedWorks, setSelectedWorks] = useState<string[]>(['AI Videos']);
  const [budget, setBudget] = useState<number>(1500);
  const [clientName, setClientName] = useState('');
  const [extraNote, setExtraNote] = useState('');
  const [copied, setCopied] = useState(false);

  // Close on Escape and lock body scroll while modal is open
  useEffect(() => {
    if (!isModalOpen) return;

    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setIsModalOpen(false);
      }
    };

    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    window.addEventListener('keydown', handleKeyDown);

    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [isModalOpen]);

  const openModal = (preselectWork?: string) => {
    if (preselectWork) {
      setSelectedWorks((prev) =>
        prev.includes(preselectWork) ? prev : [preselectWork]
      );
    }
    setCopied(false);
    setIsModalOpen(true);
  };

  const closeModal = () => {
    setIsModalOpen(false);
  };

  const toggleWork = (workId: string) => {
    setSelectedWorks((prev) =>
      prev.includes(workId)
        ? prev.filter((item) => item !== workId)
        : [...prev, workId]
    );
  };

  const { subject, body, mailtoHref } = useMemo(() => {
    const workList =
      selectedWorks.length > 0 ? selectedWorks : ['Creative Direction / AI Project'];
    const formattedBudget = formatUsd(budget);
    const workSummary =
      workList.length === 1
        ? workList[0]
        : workList.length === 2
        ? `${workList[0]} & ${workList[1]}`
        : `${workList.slice(0, -1).join(', ')} & ${workList[workList.length - 1]}`;

    const generatedSubject = `Hire Inquiry: ${workSummary} (${formattedBudget} Budget)`;

    const workBullets = workList.map((w) => `- ${w}`).join('\n');
    const trimmedName = clientName.trim();
    const trimmedNote = extraNote.trim();

    const lines = [
      'Hi Blessing Ay,',
      '',
      'I would like to hire you for the following work:',
      workBullets,
      '',
      `Selected Budget: ${formattedBudget}`,
    ];

    if (trimmedNote) {
      lines.push('', `Project Details:\n${trimmedNote}`);
    }

    lines.push(
      '',
      'Please let me know your availability and the next steps to get started.',
      '',
      'Best regards,',
      trimmedName || 'Prospective Client'
    );

    const generatedBody = lines.join('\n');
    const href = `mailto:${HIRE_EMAIL}?subject=${encodeURIComponent(
      generatedSubject
    )}&body=${encodeURIComponent(generatedBody)}`;

    return {
      subject: generatedSubject,
      body: generatedBody,
      mailtoHref: href,
    };
  }, [selectedWorks, budget, clientName, extraNote]);

  const handleCopyEmail = async () => {
    const fullText = `To: ${HIRE_EMAIL}\nSubject: ${subject}\n\n${body}`;
    try {
      await navigator.clipboard.writeText(fullText);
      setCopied(true);
      setTimeout(() => setCopied(false), 2500);
    } catch {
      // Fallback ignored if clipboard blocked
    }
  };

  return (
    <>
      <section
        id="hire-me"
        className="w-full py-20 sm:py-32 bg-black text-white relative border-t border-white/10 z-10 px-4 sm:px-12 [content-visibility:auto] [contain-intrinsic-size:800px]"
      >
        <div className="w-full max-w-5xl mx-auto">
          {/* Section Header */}
          <div className="mb-10 sm:mb-16 flex flex-wrap items-center justify-between gap-4">
            <span className="font-mono text-xs font-black tracking-widest uppercase bg-[#B47309] text-black px-3.5 py-1 rounded-full">
              HIRE ME
            </span>
            <span className="font-mono text-[10px] font-bold tracking-widest uppercase text-neutral-400">
              Direct Booking · $100 – $10,000 Projects
            </span>
          </div>

          {/* Main 2-Column Editorial Layout */}
          <div className="grid grid-cols-1 md:grid-cols-12 gap-10 md:gap-14 items-start">
            {/* Left Column: Headline, Pitch & Prominent Hire Me Now CTA */}
            <div className="md:col-span-6 flex flex-col space-y-6 select-text">
              <div className="space-y-4">
                <h2 className="font-sans text-3xl sm:text-4xl lg:text-5xl font-black uppercase tracking-tight leading-[1.02] text-white [text-wrap:balance]">
                  Ready to{' '}
                  <span className="font-serif italic font-normal lowercase tracking-normal text-[#E5A910]">
                    bring
                  </span>{' '}
                  your vision to life?
                </h2>
                <p className="font-sans text-sm sm:text-base text-neutral-300 font-medium leading-relaxed max-w-lg">
                  Whether you need cinematic AI videos, editorial AI imagery, a custom website, or a high-impact brand collaboration—pick your scope and budget in seconds and send a ready-made brief straight to my inbox.
                </p>
              </div>

              {/* Big High-Contrast Hire Me Now Button */}
              <div className="pt-2 flex flex-col sm:flex-row sm:items-center gap-4">
                <button
                  type="button"
                  onClick={() => openModal()}
                  className="group w-full sm:w-auto inline-flex items-center justify-center gap-3 px-10 py-5 bg-[#B47309] hover:bg-[#E5A910] text-black rounded-2xl text-sm sm:text-base font-black uppercase tracking-widest border-2 border-[#E5A910] shadow-[6px_6px_0_0_rgba(229,169,16,0.22)] hover:shadow-[3px_3px_0_0_rgba(229,169,16,0.35)] hover:translate-x-[2px] hover:translate-y-[2px] active:translate-x-[4px] active:translate-y-[4px] transition-all cursor-pointer"
                >
                  <span>HIRE ME NOW</span>
                  <ArrowRight className="w-5 h-5 transition-transform duration-200 group-hover:translate-x-1" />
                </button>
              </div>

              <div className="pt-1 flex flex-wrap items-center gap-x-3 gap-y-1 font-mono text-[10px] font-bold uppercase tracking-widest text-neutral-500">
                <span>1. Pick Work Type</span>
                <span aria-hidden="true">·</span>
                <span>2. Set Budget ($100–$10k)</span>
                <span aria-hidden="true">·</span>
                <span>3. Auto-Drafted Email</span>
              </div>
            </div>

            {/* Right Column: Interactive Capability Quick-Launch List */}
            <div className="md:col-span-6 flex flex-col">
              <div className="border border-white/15 rounded-2xl bg-[#0A0A0A] divide-y divide-white/10 overflow-hidden">
                {WORK_OPTIONS.map((service) => {
                  const Icon = service.icon;
                  return (
                    <button
                      key={service.id}
                      type="button"
                      onClick={() => openModal(service.id)}
                      className="w-full flex items-center justify-between gap-4 px-5 py-4 text-left hover:bg-white/[0.04] transition-colors cursor-pointer group"
                    >
                      <div className="flex items-center gap-3.5 min-w-0">
                        <span className="shrink-0 w-9 h-9 rounded-xl bg-white/5 border border-white/10 text-[#E5A910] group-hover:bg-[#B47309] group-hover:text-black group-hover:border-[#E5A910] flex items-center justify-center transition-colors">
                          <Icon className="w-4 h-4 stroke-[2.2]" />
                        </span>
                        <div className="min-w-0">
                          <div className="font-sans text-xs sm:text-sm font-extrabold uppercase tracking-wide text-white group-hover:text-[#E5A910] transition-colors">
                            {service.label}
                          </div>
                          <div className="font-sans text-xs text-neutral-400 truncate">
                            {service.desc}
                          </div>
                        </div>
                      </div>
                      <ArrowRight className="w-4 h-4 shrink-0 text-neutral-500 group-hover:text-[#E5A910] group-hover:translate-x-0.5 transition-all" />
                    </button>
                  );
                })}
              </div>
            </div>
          </div>

          {/* Final Page Footer */}
          <footer className="mt-24 pt-8 border-t border-white/10 flex items-center justify-between font-mono text-[10px] font-bold text-neutral-500">
            <span>© 2027 BLESSING AY — ALL RIGHTS RESERVED</span>
            <button
              type="button"
              onClick={onScrollToTop}
              className="px-4 py-2 bg-white text-black rounded-full uppercase tracking-wider hover:bg-neutral-200 transition-colors cursor-pointer"
            >
              UP ▲
            </button>
          </footer>
        </div>
      </section>

      {/* Interactive Hire Me Modal (Work Selector + $100-$10k Budget + Auto-Drafted Email) */}
      <AnimatePresence>
        {isModalOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.2 }}
            className="fixed inset-0 z-50 bg-black/85 backdrop-blur-sm flex items-center justify-center p-3 sm:p-4"
            onClick={closeModal}
            role="dialog"
            aria-modal="true"
            aria-labelledby="hire-modal-title"
          >
            <motion.div
              initial={{ opacity: 0, scale: 0.96, y: 12 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.96, y: 12 }}
              transition={{ duration: 0.22, ease: [0.16, 1, 0.3, 1] }}
              onClick={(e) => e.stopPropagation()}
              className="relative w-full max-w-xl max-h-[92svh] overflow-y-auto bg-[#111111] text-white border-2 border-[#B47309] rounded-2xl shadow-2xl"
            >
              {/* Modal Top Bar */}
              <div className="sticky top-0 z-10 bg-[#111111] flex items-start justify-between gap-4 p-5 sm:p-6 border-b border-white/10">
                <div className="space-y-1">
                  <div className="inline-flex items-center gap-1.5 text-[10px] font-mono font-bold uppercase tracking-widest text-[#E5A910]">
                    <Mail className="w-3.5 h-3.5" />
                    <span>Hire Blessing Ay</span>
                  </div>
                  <h3
                    id="hire-modal-title"
                    className="font-sans text-lg sm:text-xl font-black uppercase tracking-tight text-white"
                  >
                    Configure Your Project Brief
                  </h3>
                  <p className="font-sans text-xs text-neutral-400">
                    Pick your work and budget—your email message is automatically written for you.
                  </p>
                </div>
                <button
                  type="button"
                  onClick={closeModal}
                  aria-label="Close modal"
                  className="shrink-0 w-9 h-9 rounded-full bg-white/10 hover:bg-white/20 text-white flex items-center justify-center transition-colors cursor-pointer"
                >
                  <X className="w-4 h-4" />
                </button>
              </div>

              {/* Modal Body */}
              <div className="p-5 sm:p-6 space-y-6">
                {/* 1. Select Work Type */}
                <div className="space-y-2.5">
                  <div className="flex items-center justify-between">
                    <label className="font-mono text-[10px] font-bold uppercase tracking-widest text-neutral-300">
                      1. What work do you need?
                    </label>
                    <span className="font-mono text-[10px] text-neutral-500 uppercase">
                      Select one or more
                    </span>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                    {WORK_OPTIONS.map((option) => {
                      const isSelected = selectedWorks.includes(option.id);
                      const Icon = option.icon;
                      return (
                        <button
                          key={option.id}
                          type="button"
                          onClick={() => toggleWork(option.id)}
                          aria-pressed={isSelected}
                          className={`flex items-center justify-between gap-2.5 px-3.5 py-3 rounded-xl border text-left transition-all cursor-pointer ${
                            isSelected
                              ? 'bg-[#B47309] text-black border-[#E5A910] font-extrabold'
                              : 'bg-white/5 text-white border-white/10 hover:border-white/30'
                          }`}
                        >
                          <div className="flex items-center gap-2.5 min-w-0">
                            <Icon
                              className={`w-4 h-4 shrink-0 ${
                                isSelected ? 'text-black' : 'text-[#E5A910]'
                              }`}
                            />
                            <span className="font-sans text-xs sm:text-sm font-bold truncate">
                              {option.label}
                            </span>
                          </div>
                          <span
                            className={`w-5 h-5 shrink-0 rounded-md flex items-center justify-center border ${
                              isSelected
                                ? 'bg-black text-[#E5A910] border-black'
                                : 'border-white/20 bg-black/30'
                            }`}
                          >
                            {isSelected && <Check className="w-3.5 h-3.5 stroke-[2.5]" />}
                          </span>
                        </button>
                      );
                    })}
                  </div>
                </div>

                {/* 2. Select Budget ($100 to $10,000) */}
                <div className="space-y-3">
                  <div className="flex items-center justify-between gap-2">
                    <label
                      htmlFor="hire-budget-slider"
                      className="font-mono text-[10px] font-bold uppercase tracking-widest text-neutral-300"
                    >
                      2. Select your budget
                    </label>
                    <span className="inline-flex items-center gap-1 font-mono text-base sm:text-lg font-black text-[#E5A910] tabular-nums">
                      <DollarSign className="w-4 h-4 stroke-[2.5]" />
                      {budget.toLocaleString('en-US')}
                    </span>
                  </div>

                  {/* Range Slider ($100 to $10,000) */}
                  <div className="px-1">
                    <input
                      id="hire-budget-slider"
                      type="range"
                      min={100}
                      max={10000}
                      step={100}
                      value={budget}
                      onChange={(e) => setBudget(Number(e.target.value))}
                      className="w-full h-2 rounded-lg appearance-none cursor-pointer bg-white/15 accent-[#E5A910]"
                    />
                    <div className="flex justify-between font-mono text-[10px] font-bold text-neutral-500 mt-1.5 tabular-nums">
                      <span>$100</span>
                      <span>$2,500</span>
                      <span>$5,000</span>
                      <span>$7,500</span>
                      <span>$10,000</span>
                    </div>
                  </div>

                  {/* Quick Tap Presets */}
                  <div className="grid grid-cols-3 sm:grid-cols-6 gap-1.5 pt-1">
                    {BUDGET_PRESETS.map((preset) => {
                      const active = budget === preset;
                      return (
                        <button
                          key={preset}
                          type="button"
                          onClick={() => setBudget(preset)}
                          className={`py-2 px-2 rounded-lg font-mono text-xs font-bold tabular-nums border transition-colors cursor-pointer whitespace-nowrap ${
                            active
                              ? 'bg-[#B47309] text-black border-[#E5A910]'
                              : 'bg-white/5 text-neutral-300 border-white/10 hover:border-white/30 hover:text-white'
                          }`}
                        >
                          {preset === 10000 ? '$10k' : formatUsd(preset)}
                        </button>
                      );
                    })}
                  </div>
                </div>

                {/* 3. Optional Quick Info */}
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  <div className="space-y-1.5">
                    <label
                      htmlFor="hire-client-name"
                      className="block font-mono text-[10px] font-bold uppercase tracking-widest text-neutral-400"
                    >
                      Your Name / Brand (Optional)
                    </label>
                    <input
                      id="hire-client-name"
                      type="text"
                      value={clientName}
                      onChange={(e) => setClientName(e.target.value)}
                      placeholder="e.g. Alex from Studio X"
                      className="w-full px-3.5 py-2.5 bg-white/5 border border-white/15 focus:border-[#E5A910] rounded-xl text-xs sm:text-sm text-white placeholder:text-neutral-500 outline-none transition-colors"
                    />
                  </div>
                  <div className="space-y-1.5">
                    <label
                      htmlFor="hire-extra-note"
                      className="block font-mono text-[10px] font-bold uppercase tracking-widest text-neutral-400"
                    >
                      Quick Note (Optional)
                    </label>
                    <input
                      id="hire-extra-note"
                      type="text"
                      value={extraNote}
                      onChange={(e) => setExtraNote(e.target.value)}
                      placeholder="Timeline or goal (no stress)"
                      className="w-full px-3.5 py-2.5 bg-white/5 border border-white/15 focus:border-[#E5A910] rounded-xl text-xs sm:text-sm text-white placeholder:text-neutral-500 outline-none transition-colors"
                    />
                  </div>
                </div>

                {/* Live Email Preview */}
                <div className="rounded-xl bg-black border border-white/15 p-4 space-y-2">
                  <div className="flex items-center justify-between gap-2 pb-2 border-b border-white/10">
                    <span className="font-mono text-[10px] font-bold uppercase tracking-widest text-[#E5A910]">
                      Ready-to-Send Email Preview
                    </span>
                    <span className="font-mono text-[10px] text-neutral-400 truncate">
                      To: {HIRE_EMAIL}
                    </span>
                  </div>
                  <p className="font-sans text-xs font-bold text-white">
                    Subject: {subject}
                  </p>
                  <pre className="font-sans text-xs text-neutral-300 whitespace-pre-wrap leading-relaxed select-text">
                    {body}
                  </pre>
                </div>

                {/* Action Buttons */}
                <div className="flex flex-col sm:flex-row gap-2.5 pt-1">
                  <a
                    href={mailtoHref}
                    className="flex-1 inline-flex items-center justify-center gap-2.5 px-6 py-4 bg-[#B47309] hover:bg-[#E5A910] text-black rounded-xl font-sans text-xs sm:text-sm font-black uppercase tracking-widest transition-colors cursor-pointer whitespace-nowrap"
                  >
                    <Mail className="w-4 h-4 stroke-[2.5]" />
                    <span>Open Email &amp; Send</span>
                    <ArrowRight className="w-4 h-4" />
                  </a>

                  <button
                    type="button"
                    onClick={handleCopyEmail}
                    className="inline-flex items-center justify-center gap-2 px-5 py-4 bg-white/10 hover:bg-white/20 text-white rounded-xl font-mono text-xs font-bold uppercase tracking-wider transition-colors cursor-pointer whitespace-nowrap"
                  >
                    {copied ? (
                      <>
                        <Check className="w-4 h-4 text-[#E5A910]" />
                        <span>Copied</span>
                      </>
                    ) : (
                      <>
                        <Copy className="w-4 h-4" />
                        <span>Copy Text</span>
                      </>
                    )}
                  </button>
                </div>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
