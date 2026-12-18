import React from 'react';
import { motion } from 'motion/react';
import { Sparkles, Compass, Lightbulb, Target, Flame, ArrowUpRight } from 'lucide-react';
import { DirectorProfile } from '../types';
import { coreDisciplines } from '../data/portfolioData';

interface AboutSectionProps {
  profile: DirectorProfile;
}

export const AboutSection: React.FC<AboutSectionProps> = ({ profile }) => {
  return (
    <section
      id="about-section"
      className="py-16 sm:py-24 lg:py-32 border-t border-black/15 bg-[#E5A910] relative overflow-hidden"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-10">
        {/* Section Header */}
        <div className="flex items-center gap-2 text-xs font-mono-code text-black uppercase font-bold tracking-widest mb-4">
          <span className="bg-black text-[#E5A910] px-2 py-0.5 rounded-xs">02 // PHILOSOPHY & CAPABILITIES</span>
          <span>•</span>
          <span className="text-black/80 font-bold">THE DIRECTION</span>
        </div>

        {/* Large Editorial Manifesto Quote */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-16 items-start pb-16 border-b border-black/15">
          <div className="lg:col-span-8 space-y-6">
            <h2 className="text-4xl sm:text-6xl lg:text-7xl font-display font-black text-black tracking-tight leading-[0.95] uppercase">
              "IDEAS ARE CHEAP.<br />
              <span className="bg-black text-[#E5A910] px-2 inline-block my-1">DIRECTION IS RARE.</span><br />
              EXECUTION IS EVERYTHING."
            </h2>

            <div className="space-y-4 text-base sm:text-lg font-sans text-black/90 font-medium leading-relaxed max-w-2xl">
              <p>
                <strong className="text-black font-extrabold underline decoration-2">Blessing Ay</strong> (Ayodele Blessing Olamiposi) is an independent Creative Director and Entrepreneur working at the intersection of brand systems, emerging technology, and high-impact visual storytelling.
              </p>
              <p className="text-black/80">
                Rooted in Lagos, Nigeria and operating with a global perspective, every project is treated as an original piece of visual architecture — unapologetically bold, intellectually rigorous, and immaculately executed.
              </p>
            </div>
          </div>

          <div className="lg:col-span-4 bg-black text-white p-6 sm:p-8 border-2 border-black rounded-xs shadow-2xl space-y-6">
            <div className="flex items-center justify-between border-b border-white/10 pb-3">
              <span className="text-xs font-mono-code text-[#E5A910] uppercase font-bold tracking-wider">
                PROFILE SPECIFICATION
              </span>
              <span className="text-[10px] font-mono-code text-neutral-400">
                ACTIVE 2026
              </span>
            </div>

            <div className="space-y-3.5 text-xs font-mono-code">
              <div>
                <span className="text-neutral-400 block text-[10px]">DIRECTOR NAME</span>
                <span className="text-[#E5A910] font-bold text-base">Blessing Ay</span>
              </div>
              <div>
                <span className="text-neutral-400 block text-[10px]">FULL NAME</span>
                <span className="text-white font-semibold">{profile.fullName}</span>
              </div>
              <div>
                <span className="text-neutral-400 block text-[10px]">PROFESSION</span>
                <span className="text-white font-semibold">{profile.profession}</span>
              </div>
              <div>
                <span className="text-neutral-400 block text-[10px]">LOCATION BASE</span>
                <span className="text-[#E5A910] font-bold">{profile.location}</span>
              </div>
            </div>
          </div>
        </div>

        {/* 4 Core Disciplines Grid */}
        <div className="pt-16">
          <h3 className="text-xs font-mono-code text-black uppercase tracking-widest font-extrabold mb-8 flex items-center gap-2">
            <span className="w-2 h-2 rounded-full bg-black" />
            <span>CORE METHODOLOGIES & DISCIPLINES</span>
          </h3>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {coreDisciplines.map((item) => (
              <div
                key={item.number}
                className="bg-black text-white p-6 sm:p-7 border-2 border-black rounded-xs space-y-4 hover:-translate-y-1 transition-all duration-300 shadow-xl"
              >
                <span className="text-xs font-mono-code font-bold text-[#E5A910] block">
                  {item.number} //
                </span>
                <h4 className="text-xl font-display font-black text-white uppercase tracking-tight">
                  {item.name}
                </h4>
                <p className="text-xs sm:text-sm font-sans text-neutral-300 leading-relaxed">
                  {item.detail}
                </p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};
