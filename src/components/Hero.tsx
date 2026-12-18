import React from 'react';
import { motion } from 'motion/react';
import { Play, ArrowDown, MapPin, Film, ArrowUpRight } from 'lucide-react';
import { DirectorProfile } from '../types';
import { PortraitArea } from './PortraitArea';

interface HeroProps {
  profile: DirectorProfile;
  onOpenReel: () => void;
  onExploreWork: () => void;
}

export const Hero: React.FC<HeroProps> = ({
  profile,
  onOpenReel,
  onExploreWork,
}) => {
  return (
    <section
      id="hero-section"
      className="relative min-h-[calc(100vh-5rem)] flex flex-col justify-between pt-6 pb-12 sm:pt-10 sm:pb-16 lg:pt-12 lg:pb-20 overflow-hidden bg-mustard-lines"
    >
      {/* Background Subtle Editorial Grid lines */}
      <div className="absolute inset-0 pointer-events-none opacity-[0.06] bg-[linear-gradient(to_right,#000_1px,transparent_1px),linear-gradient(to_bottom,#000_1px,transparent_1px)] bg-[size:4rem_4rem]" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-10 w-full flex-1 flex flex-col justify-between relative z-10">
        {/* Top Eyebrow / Identity Bar */}
        <div className="flex flex-wrap items-center justify-between gap-3 pb-6 sm:pb-8 border-b border-black/15 text-xs font-mono-code text-black/80">
          <div className="flex items-center gap-2">
            <span className="w-2.5 h-2.5 rounded-full bg-black animate-pulse" />
            <span className="font-bold text-black tracking-widest uppercase">
              {profile.profession}
            </span>
          </div>

          <div className="flex items-center gap-4 text-black/80">
            <span className="flex items-center gap-1">
              <MapPin className="w-3.5 h-3.5 text-black" />
              <strong className="text-black font-bold">{profile.location}</strong>
            </span>
            <span className="hidden sm:inline text-black/40">|</span>
            <span className="hidden sm:inline font-mono-code font-semibold">
              {profile.coordinates}
            </span>
          </div>
        </div>

        {/* Main Asymmetrical Hero Grid: Bold Editorial Typography + Dominant Portrait */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 xl:gap-16 items-center my-auto py-8 sm:py-12 lg:py-14">
          
          {/* Left Column: Bold Editorial Typography Hierarchy (7 Cols on Desktop) */}
          <div className="lg:col-span-7 flex flex-col justify-center space-y-6 sm:space-y-8">
            
            {/* Tagline / Subtitle Pill */}
            <motion.div
              initial={{ opacity: 0, y: 15 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5 }}
              className="flex items-center gap-2"
            >
              <span className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-black text-[#E5A910] text-[11px] sm:text-xs font-mono-code font-bold uppercase tracking-widest shadow-sm">
                <span className="w-1.5 h-1.5 rounded-full bg-[#E5A910] animate-ping" />
                {profile.title}
              </span>
              <span className="text-[11px] sm:text-xs font-mono-code text-black/70 font-bold tracking-wider hidden sm:inline">
                // ARCHIVAL PORTFOLIO 2026
              </span>
            </motion.div>

            {/* Massive Editorial Display Name: BLESSING AY */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.1 }}
              className="space-y-1"
            >
              <h1 className="text-6xl sm:text-7xl md:text-8xl xl:text-9xl font-display font-black text-black tracking-tight leading-[0.88] uppercase">
                BLESSING<br />
                <span className="relative inline-block text-black">
                  AY
                  {/* Stylistic Period and Solid Black Accent Bar */}
                  <span className="text-black">.</span>
                  <span className="absolute -bottom-2 left-0 w-1/3 h-2 sm:h-2.5 bg-black" />
                </span>
              </h1>
            </motion.div>

            {/* Branded Tagline: IDEAS. DIRECTION. EXECUTION. */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.2 }}
              className="pt-1"
            >
              <h2 className="text-xl sm:text-2xl md:text-3xl font-display font-black text-black tracking-wide uppercase flex flex-wrap items-center gap-x-3 gap-y-1">
                <span className="bg-black text-[#E5A910] px-2 py-0.5 rounded-xs">IDEAS</span>
                <span className="text-black font-black">•</span>
                <span className="bg-black text-[#E5A910] px-2 py-0.5 rounded-xs">DIRECTION</span>
                <span className="text-black font-black">•</span>
                <span className="bg-black text-[#E5A910] px-2 py-0.5 rounded-xs">EXECUTION</span>
              </h2>
            </motion.div>

            {/* Short Introduction Paragraph */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.3 }}
              className="max-w-xl space-y-4"
            >
              <p className="text-lg sm:text-xl md:text-2xl font-sans text-black font-medium leading-relaxed">
                "{profile.introduction}"
              </p>

              {/* Full Director Attribution */}
              <div className="pt-2 flex flex-col sm:flex-row sm:items-center gap-2 sm:gap-4 text-xs font-mono-code text-black/80">
                <span>
                  <strong className="text-black font-bold">DIRECTOR:</strong> {profile.fullName}
                </span>
                <span className="hidden sm:inline text-black/40">/</span>
                <span>
                  <strong className="text-black font-bold">BASE:</strong> Lagos, Nigeria [Global Delivery]
                </span>
              </div>
            </motion.div>

            {/* Primary Action Buttons */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.4 }}
              className="flex flex-wrap items-center gap-3 sm:gap-4 pt-3 sm:pt-5"
            >
              {/* Watch Cinematic Reel Button */}
              <button
                id="hero-play-reel-btn"
                onClick={onOpenReel}
                className="group flex items-center gap-3 px-6 py-4 bg-black hover:bg-neutral-900 text-[#E5A910] hover:text-white transition-all duration-300 rounded-xs font-mono-code text-xs sm:text-sm font-bold uppercase tracking-wider shadow-2xl cursor-pointer transform active:scale-95"
              >
                <div className="w-6 h-6 rounded-full bg-[#E5A910] group-hover:bg-white text-black flex items-center justify-center transition-colors">
                  <Play className="w-3 h-3 fill-current ml-0.5" />
                </div>
                <span>WATCH CINEMATIC REEL</span>
              </button>

              {/* Explore Works Button */}
              <button
                id="hero-explore-works-btn"
                onClick={onExploreWork}
                className="flex items-center gap-2 px-5 py-4 bg-transparent hover:bg-black/10 text-black border-2 border-black rounded-xs font-mono-code text-xs sm:text-sm font-bold uppercase tracking-wider transition-all cursor-pointer"
              >
                <span>EXPLORE WORK</span>
                <ArrowDown className="w-4 h-4 text-black stroke-[3]" />
              </button>
            </motion.div>
          </div>

          {/* Right Column: Visually Dominant Portrait Area (5 Cols on Desktop) */}
          <motion.div
            initial={{ opacity: 0, scale: 0.96 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.7, delay: 0.2 }}
            className="lg:col-span-5 flex justify-center lg:justify-end w-full"
          >
            <PortraitArea onReelTrigger={onOpenReel} />
          </motion.div>
        </div>

        {/* Bottom Marquee / Disciplines Bar */}
        <div className="pt-6 sm:pt-8 border-t border-black/15 flex flex-col md:flex-row items-start md:items-center justify-between gap-4 text-xs font-mono-code text-black/80">
          <div className="flex items-center gap-3">
            <span className="text-[10px] uppercase font-bold tracking-widest text-[#E5A910] bg-black px-2.5 py-1 rounded-xs">
              DISCIPLINES
            </span>
            <span className="text-black font-bold">
              Creative Direction • Emerging Tech • Visual Storytelling • Brand Architecture
            </span>
          </div>

          <div className="flex items-center gap-2 text-black/80">
            <span className="w-2.5 h-2.5 rounded-full bg-black animate-pulse" />
            <span className="text-[11px] text-black font-bold">
              AVAILABLE FOR SELECT COMMISSIONS & DIRECTION
            </span>
          </div>
        </div>
      </div>
    </section>
  );
};
