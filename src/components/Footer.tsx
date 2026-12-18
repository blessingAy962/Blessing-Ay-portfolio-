import React from 'react';
import { ArrowUp } from 'lucide-react';
import { DirectorProfile } from '../types';

interface FooterProps {
  profile: DirectorProfile;
}

export const Footer: React.FC<FooterProps> = ({ profile }) => {
  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <footer
      id="main-footer"
      className="bg-black text-white border-t-2 border-black py-10 sm:py-12"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-10 flex flex-col md:flex-row items-center justify-between gap-6">
        <div className="flex items-center gap-3 text-center md:text-left">
          <div className="w-3 h-3 bg-[#E5A910] rounded-xs" />
          <div>
            <span className="font-display font-black text-base tracking-tight text-white">
              BLESSING AY
            </span>
            <p className="text-[10px] font-mono-code text-neutral-400">
              © {new Date().getFullYear()} {profile.fullName} • ALL RIGHTS RESERVED
            </p>
          </div>
        </div>

        <div className="text-center font-mono-code text-xs font-bold text-neutral-300">
          <span className="text-[#E5A910]">IDEAS. DIRECTION. EXECUTION.</span>
          <span className="mx-2">•</span>
          <span>LAGOS, NIGERIA</span>
        </div>

        <button
          id="footer-back-to-top-btn"
          onClick={scrollToTop}
          className="flex items-center gap-2 px-4 py-2 bg-white/10 hover:bg-[#E5A910] text-neutral-200 hover:text-black rounded-xs text-xs font-mono-code font-bold transition-colors cursor-pointer"
        >
          <span>TOP</span>
          <ArrowUp className="w-3.5 h-3.5 stroke-[2.5]" />
        </button>
      </div>
    </footer>
  );
};
