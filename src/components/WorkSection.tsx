import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { ArrowUpRight, Film, X } from 'lucide-react';
import { curatedWorks } from '../data/portfolioData';
import { Project } from '../types';

interface WorkSectionProps {
  onOpenReel: () => void;
}

export const WorkSection: React.FC<WorkSectionProps> = ({ onOpenReel }) => {
  const [selectedProject, setSelectedProject] = useState<Project | null>(null);

  return (
    <section
      id="work-section"
      className="py-16 sm:py-24 lg:py-32 border-t border-black/15 bg-[#E5A910] relative"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-10">
        {/* Section Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-12 sm:mb-16 pb-6 border-b border-black/15 gap-6">
          <div className="space-y-2">
            <div className="flex items-center gap-2 text-xs font-mono-code text-black uppercase font-bold tracking-widest">
              <span className="bg-black text-[#E5A910] px-2 py-0.5 rounded-xs">01 // ARCHIVE</span>
              <span>•</span>
              <span className="text-black/80 font-bold">SELECTED DIRECTION</span>
            </div>
            <h2 className="text-4xl sm:text-6xl lg:text-7xl font-display font-black text-black tracking-tight uppercase">
              SELECTED WORKS
            </h2>
          </div>

          <div className="flex items-center gap-4">
            <p className="text-xs sm:text-sm font-sans text-black/80 font-medium max-w-xs leading-relaxed">
              A curated selection of creative direction, brand systems, and spatial concepts.
            </p>
            <button
              id="work-showreel-btn"
              onClick={onOpenReel}
              className="hidden sm:flex items-center gap-2 px-4 py-2.5 bg-black text-[#E5A910] hover:bg-neutral-900 hover:text-white transition-colors rounded-xs text-xs font-mono-code uppercase font-bold cursor-pointer shadow-lg"
            >
              <Film className="w-3.5 h-3.5" />
              <span>SHOWREEL</span>
            </button>
          </div>
        </div>

        {/* Editorial Project List / Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 lg:gap-8">
          {curatedWorks.map((work, idx) => (
            <motion.div
              key={work.id}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: idx * 0.1, duration: 0.5 }}
              onClick={() => setSelectedProject(work)}
              className="group relative bg-black text-white border-2 border-black hover:border-black transition-all duration-300 p-6 sm:p-8 rounded-xs cursor-pointer flex flex-col justify-between h-[380px] sm:h-[420px] overflow-hidden shadow-2xl hover:-translate-y-1"
            >
              {/* Subtle top meta */}
              <div className="flex items-center justify-between text-xs font-mono-code text-neutral-400 border-b border-white/10 pb-4">
                <span className="text-[#E5A910] font-bold">
                  0{idx + 1} // {work.year}
                </span>
                <span className="text-neutral-300 uppercase tracking-wider text-[11px] font-semibold">
                  {work.category}
                </span>
              </div>

              {/* Center Title & Art Direction Frame */}
              <div className="my-auto space-y-3">
                <div className="inline-block">
                  <span className="text-[10px] font-mono-code px-2.5 py-1 rounded-xs bg-white/10 text-[#E5A910] uppercase font-bold">
                    ROLE: {work.role}
                  </span>
                </div>
                <h3 className="text-2xl sm:text-3xl lg:text-4xl font-display font-black text-white group-hover:text-[#E5A910] transition-colors tracking-tight uppercase">
                  {work.title}
                </h3>
                <p className="text-xs sm:text-sm font-sans text-neutral-300 line-clamp-2 leading-relaxed">
                  {work.summary}
                </p>
              </div>

              {/* Bottom Tags & Arrow */}
              <div className="flex items-center justify-between pt-4 border-t border-white/10">
                <div className="flex flex-wrap gap-1.5">
                  {work.tags.map((t, i) => (
                    <span
                      key={i}
                      className="text-[10px] font-mono-code text-neutral-300 bg-white/10 px-2.5 py-0.5 rounded-xs border border-white/10"
                    >
                      {t}
                    </span>
                  ))}
                </div>

                <div className="w-9 h-9 rounded-full bg-[#E5A910] group-hover:bg-white text-black flex items-center justify-center transition-all duration-300 transform group-hover:rotate-45">
                  <ArrowUpRight className="w-5 h-5 stroke-[2.5]" />
                </div>
              </div>

              {/* Hover Accent Line */}
              <div className="absolute bottom-0 left-0 w-0 group-hover:w-full h-1.5 bg-[#E5A910] transition-all duration-500" />
            </motion.div>
          ))}
        </div>
      </div>

      {/* Project Detail Modal */}
      <AnimatePresence>
        {selectedProject && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-50 flex items-center justify-center bg-black/90 backdrop-blur-md p-4 sm:p-6"
            onClick={() => setSelectedProject(null)}
          >
            <motion.div
              initial={{ scale: 0.95, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.95, opacity: 0 }}
              onClick={(e) => e.stopPropagation()}
              className="bg-[#0D0D0D] text-white border-2 border-white/20 w-full max-w-2xl p-6 sm:p-10 rounded-xs shadow-2xl space-y-6"
            >
              <div className="flex items-center justify-between border-b border-white/10 pb-4">
                <span className="text-xs font-mono-code text-[#E5A910] uppercase font-bold tracking-wider">
                  PROJECT SPECIFICATION // {selectedProject.year}
                </span>
                <button
                  onClick={() => setSelectedProject(null)}
                  className="p-1 rounded bg-white/10 hover:bg-white/20 text-neutral-300 hover:text-white cursor-pointer"
                >
                  <X className="w-5 h-5" />
                </button>
              </div>

              <div className="space-y-2">
                <span className="text-xs font-mono-code text-neutral-400 uppercase font-semibold">
                  {selectedProject.category}
                </span>
                <h3 className="text-3xl sm:text-4xl font-display font-black text-white uppercase tracking-tight">
                  {selectedProject.title}
                </h3>
              </div>

              <div className="p-4 bg-white/5 border border-white/10 rounded-xs space-y-1">
                <span className="text-[10px] font-mono-code text-[#E5A910] uppercase font-bold block">
                  DIRECTIONAL ROLE
                </span>
                <span className="text-sm font-sans font-bold text-white">
                  {selectedProject.role}
                </span>
              </div>

              <p className="text-sm sm:text-base font-sans text-neutral-300 leading-relaxed">
                {selectedProject.summary}
              </p>

              <div className="flex flex-wrap gap-2 pt-2">
                {selectedProject.tags.map((tag, i) => (
                  <span
                    key={i}
                    className="text-xs font-mono-code bg-white/10 text-neutral-200 px-3 py-1 rounded-xs border border-white/10"
                  >
                    #{tag}
                  </span>
                ))}
              </div>

              <div className="pt-4 border-t border-white/10 flex justify-end">
                <button
                  onClick={() => setSelectedProject(null)}
                  className="px-6 py-3 bg-[#E5A910] text-black hover:bg-[#DDA006] font-mono-code text-xs font-bold uppercase transition-colors rounded-xs cursor-pointer shadow-lg"
                >
                  CLOSE CASE SPEC
                </button>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
};
