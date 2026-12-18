import React from 'react';
import { Menu, Film, Clock, ArrowUpRight } from 'lucide-react';
import { DirectorProfile } from '../types';

interface HeaderProps {
  profile: DirectorProfile;
  lagosTime: string;
  activeSection: string;
  onSelectSection: (section: string) => void;
  onOpenReel: () => void;
  onOpenMobileMenu: () => void;
}

export const Header: React.FC<HeaderProps> = ({
  profile,
  lagosTime,
  activeSection,
  onSelectSection,
  onOpenReel,
  onOpenMobileMenu,
}) => {
  const navItems = [
    { id: 'work', label: 'Work' },
    { id: 'about', label: 'About' },
    { id: 'projects', label: 'Projects' },
    { id: 'contact', label: 'Contact' },
  ];

  return (
    <header
      id="main-header"
      className="sticky top-0 z-40 w-full bg-[#E5A910]/95 backdrop-blur-md border-b border-black/15 transition-all"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-10 h-16 sm:h-20 flex items-center justify-between">
        {/* Brand Signature */}
        <button
          id="brand-logo-btn"
          onClick={() => onSelectSection('hero')}
          className="flex items-center gap-2.5 text-left group cursor-pointer"
        >
          <div className="w-3 h-3 bg-black rounded-xs group-hover:rotate-45 transition-transform duration-300" />
          <div className="flex flex-col">
            <span className="font-display font-black text-base sm:text-lg tracking-tight text-black leading-none">
              BLESSING AY
            </span>
            <span className="text-[9px] font-mono-code tracking-widest text-black/70 uppercase mt-0.5 font-semibold">
              CREATIVE DIRECTOR
            </span>
          </div>
        </button>

        {/* Minimal Desktop Navigation */}
        <nav
          id="desktop-navigation"
          aria-label="Main Navigation"
          className="hidden md:flex items-center gap-8 lg:gap-10"
        >
          {navItems.map((item) => {
            const isActive = activeSection === item.id;
            return (
              <button
                key={item.id}
                id={`nav-link-${item.id}`}
                onClick={() => onSelectSection(item.id)}
                className={`relative py-1 text-xs lg:text-sm font-sans tracking-wider uppercase font-bold transition-all cursor-pointer ${
                  isActive
                    ? 'text-black font-extrabold'
                    : 'text-black/60 hover:text-black'
                }`}
              >
                <span>{item.label}</span>
                {/* Active Indicator Underline */}
                {isActive && (
                  <span className="absolute bottom-0 left-0 w-full h-[2px] bg-black rounded-full" />
                )}
              </button>
            );
          })}
        </nav>

        {/* Right Utility Bar: Lagos Time & Reel Trigger */}
        <div className="flex items-center gap-3 sm:gap-5">
          {/* Lagos Real-Time Indicator */}
          <div className="hidden sm:flex items-center gap-1.5 px-3 py-1 bg-black/10 rounded-full border border-black/15 text-[11px] font-mono-code text-black font-medium">
            <Clock className="w-3 h-3 text-black" />
            <span>LOS // {lagosTime} WAT</span>
          </div>

          {/* Reel Launch Button */}
          <button
            id="header-reel-trigger-btn"
            onClick={onOpenReel}
            className="hidden sm:inline-flex items-center gap-2 px-3.5 py-1.5 bg-black text-[#E5A910] hover:bg-neutral-900 hover:text-white transition-all duration-300 rounded-xs text-[11px] font-mono-code uppercase font-bold tracking-wider cursor-pointer shadow-md"
          >
            <Film className="w-3.5 h-3.5" />
            <span>SHOWREEL</span>
          </button>

          {/* Mobile Menu Trigger */}
          <button
            id="mobile-menu-trigger-btn"
            onClick={onOpenMobileMenu}
            className="md:hidden p-2 rounded-xs bg-black text-[#E5A910] hover:bg-neutral-900 transition-colors cursor-pointer"
            aria-label="Open Navigation Menu"
          >
            <Menu className="w-5 h-5" />
          </button>
        </div>
      </div>
    </header>
  );
};
