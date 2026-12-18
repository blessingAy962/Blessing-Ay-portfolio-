import React from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { X, ArrowUpRight, Film, MapPin, Clock, Mail } from 'lucide-react';
import { DirectorProfile } from '../types';

interface MobileMenuProps {
  isOpen: boolean;
  onClose: () => void;
  activeSection: string;
  onSelectSection: (section: string) => void;
  onOpenReel: () => void;
  lagosTime: string;
  profile: DirectorProfile;
}

export const MobileMenu: React.FC<MobileMenuProps> = ({
  isOpen,
  onClose,
  activeSection,
  onSelectSection,
  onOpenReel,
  lagosTime,
  profile,
}) => {
  const navItems = [
    { id: 'hero', label: 'Overview', number: '00' },
    { id: 'work', label: 'Work', number: '01' },
    { id: 'about', label: 'About', number: '02' },
    { id: 'projects', label: 'Projects', number: '03' },
    { id: 'contact', label: 'Contact', number: '04' },
  ];

  return (
    <AnimatePresence>
      {isOpen && (
        <motion.div
          id="mobile-navigation-drawer"
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: -20 }}
          transition={{ duration: 0.28, ease: [0.16, 1, 0.3, 1] }}
          className="fixed inset-0 z-50 bg-[#0A0A0A] text-white flex flex-col justify-between p-6 sm:p-8 overflow-y-auto"
        >
          {/* Top Bar inside Mobile Menu */}
          <div className="flex items-center justify-between border-b border-white/10 pb-5">
            <div className="flex flex-col">
              <span className="font-display font-bold text-lg tracking-tight text-white">
                BLESSING AY<span className="text-[#E5A910]">.</span>
              </span>
              <span className="text-[10px] font-mono-code tracking-widest text-[#E5A910] uppercase">
                CREATIVE DIRECTOR
              </span>
            </div>

            <button
              id="mobile-menu-close-btn"
              onClick={onClose}
              className="p-2 rounded-full bg-white/10 hover:bg-white/20 text-white transition-colors cursor-pointer"
              aria-label="Close Navigation Menu"
            >
              <X className="w-6 h-6" />
            </button>
          </div>

          {/* Navigation Links with Oversized Editorial Typography */}
          <div className="py-8 space-y-4 my-auto">
            {navItems.map((item, idx) => (
              <motion.div
                key={item.id}
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: 0.05 * idx, duration: 0.3 }}
              >
                <button
                  id={`mobile-nav-${item.id}`}
                  onClick={() => {
                    onSelectSection(item.id);
                    onClose();
                  }}
                  className="w-full group flex items-baseline justify-between text-left py-2 border-b border-white/5 transition-all"
                >
                  <div className="flex items-baseline gap-4">
                    <span className="text-xs font-mono-code text-[#E5A910]">
                      {item.number}
                    </span>
                    <span
                      className={`text-3xl sm:text-4xl font-display font-extrabold uppercase tracking-tight transition-colors ${
                        activeSection === item.id
                          ? 'text-[#E5A910]'
                          : 'text-white group-hover:text-[#E5A910]'
                      }`}
                    >
                      {item.label}
                    </span>
                  </div>
                  <ArrowUpRight className="w-5 h-5 text-neutral-500 group-hover:text-[#E5A910] group-hover:translate-x-1 group-hover:-translate-y-1 transition-all" />
                </button>
              </motion.div>
            ))}

            {/* Direct Reel CTA Button in Mobile Menu */}
            <motion.div
              initial={{ opacity: 0, y: 15 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.3 }}
              className="pt-4"
            >
              <button
                id="mobile-menu-play-reel-btn"
                onClick={() => {
                  onClose();
                  onOpenReel();
                }}
                className="w-full flex items-center justify-between p-4 bg-[#E5A910] text-black font-mono-code text-xs font-bold uppercase tracking-wider rounded-sm shadow-xl cursor-pointer hover:bg-[#DDA006] transition-colors"
              >
                <span className="flex items-center gap-2">
                  <Film className="w-4 h-4" />
                  <span>WATCH CINEMATIC REEL 2026</span>
                </span>
                <ArrowUpRight className="w-4 h-4" />
              </button>
            </motion.div>
          </div>

          {/* Bottom Information Footer in Mobile Menu */}
          <div className="pt-6 border-t border-white/10 space-y-4 text-neutral-400">
            <div className="grid grid-cols-2 gap-4 text-xs font-mono-code">
              <div>
                <span className="text-[10px] text-neutral-500 uppercase block">LOCATION</span>
                <span className="text-white font-medium flex items-center gap-1 mt-0.5">
                  <MapPin className="w-3 h-3 text-[#E5A910]" />
                  Lagos, Nigeria
                </span>
              </div>
              <div>
                <span className="text-[10px] text-neutral-500 uppercase block">LOCAL TIME</span>
                <span className="text-white font-medium flex items-center gap-1 mt-0.5">
                  <Clock className="w-3 h-3 text-[#E5A910]" />
                  {lagosTime} WAT
                </span>
              </div>
            </div>

            <div className="flex items-center justify-between text-[11px] font-mono-code text-neutral-500 pt-2 border-t border-white/5">
              <span>{profile.fullName}</span>
              <span className="text-[#E5A910]">IDEAS. DIRECTION. EXECUTION.</span>
            </div>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
};
