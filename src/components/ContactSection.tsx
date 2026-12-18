import React, { useState } from 'react';
import { Mail, Copy, Check, ArrowUpRight, MapPin, Clock } from 'lucide-react';
import { DirectorProfile } from '../types';

interface ContactSectionProps {
  profile: DirectorProfile;
  lagosTime: string;
}

export const ContactSection: React.FC<ContactSectionProps> = ({
  profile,
  lagosTime,
}) => {
  const [copied, setCopied] = useState(false);
  const emailAddress = 'hello@blessingay.com';

  const handleCopyEmail = () => {
    navigator.clipboard.writeText(emailAddress);
    setCopied(true);
    setTimeout(() => setCopied(false), 2500);
  };

  return (
    <section
      id="contact-section"
      className="py-16 sm:py-24 lg:py-32 border-t border-black/15 bg-[#E5A910] text-black relative overflow-hidden"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-10 relative z-10">
        <div className="flex items-center gap-2 text-xs font-mono-code text-black uppercase font-bold tracking-widest mb-6">
          <span className="bg-black text-[#E5A910] px-2 py-0.5 rounded-xs">03 // CORRESPONDENCE</span>
          <span>•</span>
          <span className="text-black/80 font-bold">INITIATE DIRECTION</span>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-16 items-center">
          {/* Left: Direct Editorial Message */}
          <div className="lg:col-span-8 space-y-6 sm:space-y-8">
            <h2 className="text-4xl sm:text-6xl md:text-7xl font-display font-black tracking-tight uppercase leading-[0.92] text-black">
              LET’S SHAPE<br />
              <span className="bg-black text-[#E5A910] px-3 inline-block my-1">SOMETHING ICONIC.</span>
            </h2>

            <p className="text-lg sm:text-xl text-black/90 font-sans font-medium max-w-xl leading-relaxed">
              Available for select creative direction engagements, brand universe architecture, narrative films, and venture collaborations worldwide.
            </p>

            {/* Big Interactive Email Link */}
            <div className="pt-4 flex flex-wrap items-center gap-4">
              <a
                id="direct-email-link"
                href={`mailto:${emailAddress}`}
                className="inline-flex items-center gap-3 px-7 sm:px-9 py-4 bg-black hover:bg-neutral-900 text-[#E5A910] hover:text-white font-mono-code text-sm sm:text-base font-bold uppercase tracking-wider rounded-xs transition-colors shadow-2xl cursor-pointer"
              >
                <Mail className="w-5 h-5" />
                <span>{emailAddress}</span>
                <ArrowUpRight className="w-5 h-5 stroke-[2.5]" />
              </a>

              <button
                id="copy-email-btn"
                onClick={handleCopyEmail}
                className="inline-flex items-center gap-2 px-6 py-4 bg-black/10 hover:bg-black/20 text-black font-mono-code text-xs sm:text-sm font-bold uppercase tracking-wider rounded-xs transition-colors border-2 border-black cursor-pointer"
              >
                {copied ? (
                  <>
                    <Check className="w-4 h-4 text-black stroke-[3]" />
                    <span>COPIED TO CLIPBOARD</span>
                  </>
                ) : (
                  <>
                    <Copy className="w-4 h-4 text-black" />
                    <span>COPY ADDRESS</span>
                  </>
                )}
              </button>
            </div>
          </div>

          {/* Right: Technical Location Details & Channels */}
          <div className="lg:col-span-4 bg-black text-white p-6 sm:p-8 border-2 border-black rounded-xs shadow-2xl space-y-6">
            <div className="border-b border-white/10 pb-4">
              <span className="text-[10px] font-mono-code text-[#E5A910] uppercase tracking-widest block font-bold">
                LOCATION & TIMEZONE
              </span>
              <div className="flex items-center justify-between text-xs font-mono-code text-neutral-300 mt-2">
                <span className="flex items-center gap-1.5 text-white font-bold">
                  <MapPin className="w-3.5 h-3.5 text-[#E5A910]" />
                  Lagos, Nigeria
                </span>
                <span className="flex items-center gap-1 text-[#E5A910] font-bold">
                  <Clock className="w-3.5 h-3.5" />
                  {lagosTime} WAT
                </span>
              </div>
            </div>

            <div className="space-y-3">
              <span className="text-[10px] font-mono-code text-neutral-400 uppercase tracking-widest block">
                DIRECT CHANNELS
              </span>
              <div className="space-y-2 text-xs font-mono-code">
                {[
                  { name: 'Instagram', handle: '@blessingay' },
                  { name: 'X / Twitter', handle: '@blessing_ay' },
                  { name: 'LinkedIn', handle: 'Ayodele Blessing Olamiposi' },
                  { name: 'Behance / Arena', handle: 'blessingay' },
                ].map((item, idx) => (
                  <div
                    key={idx}
                    className="flex items-center justify-between py-2 border-b border-white/5 text-neutral-300 hover:text-white"
                  >
                    <span>{item.name}</span>
                    <span className="text-[#E5A910] text-[11px] font-bold">{item.handle}</span>
                  </div>
                ))}
              </div>
            </div>

            <div className="pt-2 text-[10px] font-mono-code text-neutral-400 font-medium">
              <span>RESPONSE WINDOW: WITHIN 24 HOURS</span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
