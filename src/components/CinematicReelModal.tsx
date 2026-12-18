import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import {
  X,
  Play,
  Pause,
  Volume2,
  VolumeX,
  Maximize2,
  Minimize2,
  Layers,
  Sparkles,
  Film,
  Compass,
  FileText,
  Clock,
  Share2,
  Link2
} from 'lucide-react';
import { reelChapters } from '../data/portfolioData';
import { ReelChapter } from '../types';

interface CinematicReelModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export const CinematicReelModal: React.FC<CinematicReelModalProps> = ({
  isOpen,
  onClose,
}) => {
  const [isPlaying, setIsPlaying] = useState(true);
  const [isMuted, setIsMuted] = useState(false);
  const [activeChapterIndex, setActiveChapterIndex] = useState(0);
  const [progress, setProgress] = useState(15);
  const [showNotes, setShowNotes] = useState(false);
  const [customVideoUrl, setCustomVideoUrl] = useState('');
  const [showUrlModal, setShowUrlModal] = useState(false);

  const activeChapter = reelChapters[activeChapterIndex];

  // Auto-progress simulation for the creative director reel demo
  useEffect(() => {
    let interval: NodeJS.Timeout;
    if (isOpen && isPlaying) {
      interval = setInterval(() => {
        setProgress((prev) => {
          if (prev >= 100) {
            setActiveChapterIndex((chap) => (chap + 1) % reelChapters.length);
            return 0;
          }
          return prev + 0.8;
        });
      }, 100);
    }
    return () => clearInterval(interval);
  }, [isOpen, isPlaying]);

  // Handle escape key to close
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape' && isOpen) {
        onClose();
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [isOpen, onClose]);

  if (!isOpen) return null;

  return (
    <AnimatePresence>
      <motion.div
        id="cinematic-reel-modal"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0 }}
        className="fixed inset-0 z-50 flex items-center justify-center bg-black/95 backdrop-blur-xl p-2 sm:p-6 md:p-10"
      >
        {/* Main Reel Frame Container */}
        <motion.div
          initial={{ scale: 0.95, opacity: 0, y: 20 }}
          animate={{ scale: 1, opacity: 1, y: 0 }}
          exit={{ scale: 0.95, opacity: 0, y: 20 }}
          transition={{ duration: 0.35, ease: [0.16, 1, 0.3, 1] }}
          className="relative w-full max-w-6xl h-[88vh] bg-[#0A0A0A] border border-white/10 rounded-sm overflow-hidden flex flex-col shadow-2xl"
        >
          {/* Top Bar / Reel Header */}
          <div className="flex items-center justify-between px-4 sm:px-6 py-3 border-b border-white/10 bg-[#0E0E0E] text-white">
            <div className="flex items-center gap-3">
              <div className="w-2.5 h-2.5 rounded-full bg-[#E5A910] animate-pulse" />
              <div className="flex flex-col">
                <span className="text-[10px] sm:text-xs font-mono-code font-bold tracking-widest text-[#E5A910] uppercase">
                  DIRECTOR SHOWREEL // 2026
                </span>
                <span className="text-xs sm:text-sm font-display font-semibold tracking-tight text-white">
                  Blessing Ay — Direction & Motion Architecture
                </span>
              </div>
            </div>

            {/* Actions */}
            <div className="flex items-center gap-2 sm:gap-4">
              <button
                id="toggle-director-notes-btn"
                onClick={() => setShowNotes(!showNotes)}
                className={`flex items-center gap-1.5 px-3 py-1.5 rounded-sm text-xs font-mono-code transition-colors cursor-pointer border ${
                  showNotes
                    ? 'bg-[#E5A910] text-black border-[#E5A910] font-bold'
                    : 'bg-white/5 text-neutral-300 border-white/10 hover:border-white/30'
                }`}
              >
                <FileText className="w-3.5 h-3.5" />
                <span className="hidden sm:inline">DIRECTORIAL NOTES</span>
              </button>

              <button
                id="close-reel-btn"
                onClick={onClose}
                className="p-1.5 rounded-sm bg-white/5 hover:bg-white/20 text-neutral-300 hover:text-white transition-colors cursor-pointer"
                title="Close Reel"
              >
                <X className="w-5 h-5" />
              </button>
            </div>
          </div>

          {/* Main Reel Viewport Area */}
          <div className="relative flex-1 bg-black flex flex-col md:flex-row overflow-hidden">
            {/* Cinematic Canvas Visualizer */}
            <div className="relative flex-1 h-full bg-[#050505] flex items-center justify-center overflow-hidden">
              {/* Dynamic Abstract Art Direction Canvas */}
              <div className="absolute inset-0 flex items-center justify-center">
                {/* Background visual motif matching active chapter */}
                <div
                  className="absolute inset-0 transition-opacity duration-1000 opacity-30"
                  style={{
                    backgroundImage: `radial-gradient(circle at 50% 50%, #E5A910 0%, transparent 60%)`,
                  }}
                />

                {/* Animated Graphic Waves / Kinetic Typography in Reel */}
                <div className="relative z-10 w-full max-w-2xl px-6 text-center select-none">
                  {/* Subtle technical crosshair */}
                  <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-64 h-64 sm:w-96 sm:h-96 rounded-full border border-white/10 pointer-events-none flex items-center justify-center">
                    <div className="w-48 h-48 sm:w-72 sm:h-72 rounded-full border border-dashed border-[#E5A910]/20" />
                  </div>

                  <motion.div
                    key={activeChapter.id}
                    initial={{ opacity: 0, y: 15 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.5 }}
                    className="relative z-10 space-y-4"
                  >
                    <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-white/10 backdrop-blur-md border border-white/15 text-[10px] sm:text-xs font-mono-code text-[#E5A910]">
                      <Film className="w-3 h-3 text-[#E5A910]" />
                      <span>{activeChapter.discipline}</span>
                    </div>

                    <h2 className="text-2xl sm:text-4xl md:text-5xl font-display font-extrabold text-white tracking-tight uppercase">
                      {activeChapter.title}
                    </h2>

                    <p className="text-xs sm:text-sm text-neutral-300 font-sans max-w-lg mx-auto leading-relaxed">
                      {activeChapter.description}
                    </p>

                    {/* Audio visualizer simulation bars */}
                    <div className="flex items-center justify-center gap-1.5 pt-4">
                      {[40, 75, 55, 90, 60, 100, 45, 80, 65, 95, 50, 70, 85].map(
                        (height, idx) => (
                          <motion.div
                            key={idx}
                            animate={{
                              height: isPlaying ? [height * 0.3, height * 0.9, height * 0.4] : 8,
                            }}
                            transition={{
                              repeat: Infinity,
                              duration: 0.8 + (idx % 4) * 0.2,
                              ease: 'easeInOut',
                            }}
                            className={`w-1 rounded-full ${
                              idx % 3 === 0 ? 'bg-[#E5A910]' : 'bg-white/40'
                            }`}
                            style={{ height: `${height * 0.4}px` }}
                          />
                        )
                      )}
                    </div>
                  </motion.div>
                </div>
              </div>

              {/* Timecode HUD Overlay */}
              <div className="absolute top-4 left-4 z-20 flex items-center gap-2 font-mono-code text-[11px] text-white/70 bg-black/60 px-3 py-1.5 rounded border border-white/10 backdrop-blur-sm">
                <Clock className="w-3.5 h-3.5 text-[#E5A910]" />
                <span className="text-white font-semibold">
                  {activeChapter.timestamp}
                </span>
                <span className="text-neutral-500">/ 02:40</span>
                <span className="text-[#E5A910] text-[9px] font-bold uppercase ml-1">
                  24 FPS • 4K PRORES
                </span>
              </div>

              {/* Center Play/Pause Indicator on canvas click */}
              <button
                id="viewport-play-pause-toggle"
                onClick={() => setIsPlaying(!isPlaying)}
                className="absolute inset-0 w-full h-full cursor-pointer z-10 flex items-center justify-center opacity-0 hover:opacity-100 transition-opacity bg-black/20"
                aria-label={isPlaying ? 'Pause Reel' : 'Play Reel'}
              >
                <div className="w-16 h-16 rounded-full bg-[#E5A910] text-black flex items-center justify-center shadow-2xl transform hover:scale-110 transition-transform">
                  {isPlaying ? (
                    <Pause className="w-7 h-7 fill-current" />
                  ) : (
                    <Play className="w-7 h-7 fill-current ml-1" />
                  )}
                </div>
              </button>
            </div>

            {/* Sidebar Directorial Notes Drawer */}
            {showNotes && (
              <motion.div
                initial={{ width: 0, opacity: 0 }}
                animate={{ width: 320, opacity: 1 }}
                exit={{ width: 0, opacity: 0 }}
                className="w-full md:w-80 border-t md:border-t-0 md:border-l border-white/10 bg-[#0E0E0E] p-4 sm:p-5 flex flex-col justify-between overflow-y-auto"
              >
                <div className="space-y-4">
                  <div className="flex items-center justify-between pb-3 border-b border-white/10">
                    <span className="text-xs font-mono-code text-[#E5A910] uppercase font-bold tracking-wider">
                      DIRECTOR'S STATEMENT
                    </span>
                    <span className="text-[10px] font-mono-code text-neutral-400">
                      LAGOS / 2026
                    </span>
                  </div>

                  <div className="space-y-3 text-xs text-neutral-300 font-sans leading-relaxed">
                    <p>
                      <strong className="text-white">Blessing Ay</strong> directs visual systems that refuse generic convention. Combining bold editorial typography, tactile physical direction, and emerging computational mediums.
                    </p>
                    <p className="text-neutral-400">
                      "Every frame is anchored by clear conceptual conviction: Ideas, Direction, and uncompromising Execution."
                    </p>
                  </div>

                  {/* Core Disciplines List */}
                  <div className="pt-2">
                    <span className="text-[10px] font-mono-code text-neutral-500 uppercase tracking-widest block mb-2">
                      ACTIVE CAPABILITIES
                    </span>
                    <div className="space-y-1.5">
                      {[
                        'Creative Direction & Creative Strategy',
                        'Film, Commercial & Campaign Direction',
                        'Interactive Emerging Tech & Digital Worlds',
                        'Visual Identity & Spatial Systems',
                      ].map((item, idx) => (
                        <div
                          key={idx}
                          className="flex items-center gap-2 text-[11px] text-neutral-300 bg-white/5 px-2.5 py-1.5 rounded border border-white/5"
                        >
                          <span className="w-1.5 h-1.5 rounded-full bg-[#E5A910]" />
                          <span>{item}</span>
                        </div>
                      ))}
                    </div>
                  </div>
                </div>

                <div className="pt-4 border-t border-white/10 text-[10px] font-mono-code text-neutral-500">
                  <span>LOCATION: LAGOS, NIGERIA</span>
                </div>
              </motion.div>
            )}
          </div>

          {/* Chapter Scrubber Bar */}
          <div className="bg-[#121212] border-t border-white/10 px-4 sm:px-6 py-3">
            {/* Progress Scrubber */}
            <div
              className="relative w-full h-1.5 bg-white/10 rounded-full cursor-pointer overflow-hidden mb-3"
              onClick={(e) => {
                const rect = e.currentTarget.getBoundingClientRect();
                const clickX = e.clientX - rect.left;
                const newProgress = Math.min(100, Math.max(0, (clickX / rect.width) * 100));
                setProgress(newProgress);
              }}
            >
              <div
                className="h-full bg-[#E5A910] rounded-full transition-all duration-100"
                style={{ width: `${progress}%` }}
              />
            </div>

            {/* Chapters Navigation Tabs */}
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-2">
              {reelChapters.map((chap, idx) => (
                <button
                  key={chap.id}
                  id={`reel-chapter-btn-${idx}`}
                  onClick={() => {
                    setActiveChapterIndex(idx);
                    setProgress(0);
                  }}
                  className={`text-left p-2 rounded transition-all cursor-pointer border ${
                    activeChapterIndex === idx
                      ? 'bg-[#E5A910]/15 border-[#E5A910] text-white'
                      : 'bg-white/5 border-white/5 text-neutral-400 hover:text-neutral-200 hover:border-white/20'
                  }`}
                >
                  <div className="flex items-center justify-between text-[9px] font-mono-code">
                    <span className={activeChapterIndex === idx ? 'text-[#E5A910] font-bold' : ''}>
                      0{idx + 1} // {chap.timestamp}
                    </span>
                    {activeChapterIndex === idx && (
                      <span className="w-1.5 h-1.5 rounded-full bg-[#E5A910]" />
                    )}
                  </div>
                  <div className="text-[11px] font-sans font-medium truncate mt-0.5 text-white">
                    {chap.title}
                  </div>
                </button>
              ))}
            </div>

            {/* Bottom Controls Bar */}
            <div className="flex items-center justify-between pt-3 mt-2 border-t border-white/5 text-white">
              <div className="flex items-center gap-3">
                <button
                  id="reel-play-toggle-btn"
                  onClick={() => setIsPlaying(!isPlaying)}
                  className="flex items-center gap-1.5 px-3 py-1 rounded bg-[#E5A910] hover:bg-[#DDA006] text-black font-mono-code text-xs font-bold transition-colors cursor-pointer"
                >
                  {isPlaying ? (
                    <>
                      <Pause className="w-3.5 h-3.5 fill-current" />
                      <span>PAUSE</span>
                    </>
                  ) : (
                    <>
                      <Play className="w-3.5 h-3.5 fill-current" />
                      <span>PLAY</span>
                    </>
                  )}
                </button>

                <button
                  id="reel-mute-toggle-btn"
                  onClick={() => setIsMuted(!isMuted)}
                  className="p-1.5 rounded hover:bg-white/10 text-neutral-400 hover:text-white transition-colors cursor-pointer"
                  title={isMuted ? 'Unmute' : 'Mute'}
                >
                  {isMuted ? (
                    <VolumeX className="w-4 h-4 text-red-400" />
                  ) : (
                    <Volume2 className="w-4 h-4 text-[#E5A910]" />
                  )}
                </button>
              </div>

              <div className="flex items-center gap-2 text-[10px] font-mono-code text-neutral-400">
                <span className="hidden sm:inline">BLESSING AY © 2026</span>
                <span className="text-[#E5A910]">•</span>
                <span>IDEAS. DIRECTION. EXECUTION.</span>
              </div>
            </div>
          </div>
        </motion.div>
      </motion.div>
    </AnimatePresence>
  );
};
