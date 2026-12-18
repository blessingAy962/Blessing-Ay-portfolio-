import React, { useState, useEffect, useRef } from 'react';
import { Camera, Upload, X, Eye, Sparkles } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';

interface PortraitAreaProps {
  onReelTrigger?: () => void;
}

export const PortraitArea: React.FC<PortraitAreaProps> = ({ onReelTrigger }) => {
  const [portraitUrl, setPortraitUrl] = useState<string | null>(null);
  const [isHovered, setIsHovered] = useState(false);
  const [isDragOver, setIsDragOver] = useState(false);
  const fileInputRef = useRef<HTMLInputElement>(null);

  // Load any previously saved custom portrait from localStorage
  useEffect(() => {
    try {
      const saved = localStorage.getItem('blessing_ay_portrait');
      if (saved) {
        setPortraitUrl(saved);
      }
    } catch {
      // safe fallback
    }
  }, []);

  const handleFile = (file: File) => {
    if (file && file.type.startsWith('image/')) {
      const reader = new FileReader();
      reader.onload = (e) => {
        const result = e.target?.result as string;
        setPortraitUrl(result);
        try {
          localStorage.setItem('blessing_ay_portrait', result);
        } catch {
          // in case of quota limit
        }
      };
      reader.readAsDataURL(file);
    }
  };

  const handleDrop = (e: React.DragEvent) => {
    e.preventDefault();
    setIsDragOver(false);
    if (e.dataTransfer.files && e.dataTransfer.files[0]) {
      handleFile(e.dataTransfer.files[0]);
    }
  };

  const handleClearPortrait = (e: React.MouseEvent) => {
    e.stopPropagation();
    setPortraitUrl(null);
    try {
      localStorage.removeItem('blessing_ay_portrait');
    } catch {
      // ignore
    }
  };

  return (
    <div
      id="portrait-container"
      className="relative w-full max-w-[460px] lg:max-w-[500px] xl:max-w-[540px] mx-auto group"
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
      onDragOver={(e) => {
        e.preventDefault();
        setIsDragOver(true);
      }}
      onDragLeave={() => setIsDragOver(false)}
      onDrop={handleDrop}
    >
      {/* Hidden file input for custom portrait upload */}
      <input
        type="file"
        ref={fileInputRef}
        accept="image/*"
        className="hidden"
        onChange={(e) => {
          if (e.target.files && e.target.files[0]) {
            handleFile(e.target.files[0]);
          }
        }}
      />

      {/* Outer Editorial Framing Card */}
      <div
        className={`relative aspect-[4/5] w-full rounded-sm bg-[#0A0A0A] text-white p-3.5 sm:p-4 shadow-2xl transition-all duration-500 border-2 ${
          isDragOver
            ? 'border-white ring-4 ring-black/30'
            : 'border-black'
        } overflow-hidden`}
      >
        {/* Fine Architectural Grid & Grain Texture Background */}
        <div className="absolute inset-0 bg-gradient-to-b from-[#141414] via-[#0D0D0D] to-[#080808]" />
        
        {/* Subtle geometric grid lines */}
        <div className="absolute inset-0 opacity-20 pointer-events-none">
          <div className="w-full h-full bg-[linear-gradient(to_right,#ffffff15_1px,transparent_1px),linear-gradient(to_bottom,#ffffff15_1px,transparent_1px)] bg-[size:2.5rem_2.5rem]" />
        </div>

        {/* Framing Corner Accents */}
        <div className="absolute top-2 left-2 w-3 h-3 border-t-2 border-l-2 border-[#E5A910]" />
        <div className="absolute top-2 right-2 w-3 h-3 border-t-2 border-r-2 border-[#E5A910]" />
        <div className="absolute bottom-2 left-2 w-3 h-3 border-b-2 border-l-2 border-[#E5A910]" />
        <div className="absolute bottom-2 right-2 w-3 h-3 border-b-2 border-r-2 border-[#E5A910]" />

        {/* Technical Header Metadata Bar */}
        <div className="relative z-10 flex items-center justify-between text-[9px] sm:text-[10px] tracking-widest font-mono-code text-neutral-400 pb-2 border-b border-white/10 uppercase">
          <span className="flex items-center gap-1.5 font-medium text-white/90">
            <span className="w-1.5 h-1.5 rounded-full bg-[#E5A910] animate-pulse" />
            SPECIMEN // 01
          </span>
          <span className="hidden sm:inline text-neutral-400 font-medium">ISO 100 • 50MM F/1.2</span>
          <span className="text-[#E5A910] font-bold">PORTRAIT ARCHIVE</span>
        </div>

        {/* Center Canvas / Portrait Area */}
        <div className="relative z-10 w-full h-[calc(100%-48px)] my-2 bg-[#121212] rounded-sm overflow-hidden border border-white/10 flex flex-col items-center justify-center">
          {portraitUrl ? (
            /* Uploaded Real Photograph View */
            <div className="relative w-full h-full group/image">
              <img
                src={portraitUrl}
                alt="Blessing Ay — Creative Director Portrait"
                className="w-full h-full object-cover object-center filter grayscale contrast-[1.08] hover:grayscale-0 transition-all duration-700"
              />
              
              {/* Overlay vignette */}
              <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-transparent to-black/20 pointer-events-none" />

              {/* Reset/Remove Action Pill */}
              <button
                id="remove-portrait-btn"
                onClick={handleClearPortrait}
                className="absolute top-3 right-3 z-20 flex items-center gap-1 px-2.5 py-1 rounded bg-black/90 hover:bg-red-600 text-white text-[10px] font-mono-code backdrop-blur-sm transition-colors cursor-pointer border border-white/20"
                title="Remove photo & restore intentional frame"
              >
                <X className="w-3 h-3" />
                <span>RESET</span>
              </button>

              {/* Bottom Tag over image */}
              <div className="absolute bottom-3 left-3 right-3 z-20 flex items-end justify-between text-[9px] font-mono-code text-white">
                <span className="bg-black/80 px-2 py-0.5 backdrop-blur-sm font-bold">AYODELE BLESSING OLAMIPOSI</span>
                <span className="text-[#E5A910] bg-black/80 px-2 py-0.5 backdrop-blur-sm font-bold">LAGOS, NG</span>
              </div>
            </div>
          ) : (
            /* Intentional Architectural Empty Frame */
            <div className="relative w-full h-full flex flex-col items-center justify-between p-6 sm:p-8 select-none">
              {/* Fine Optic Focus Markings */}
              <div className="absolute inset-0 flex items-center justify-center pointer-events-none">
                {/* Center Reticle */}
                <div className="relative w-28 h-28 sm:w-36 sm:h-36 rounded-full border border-dashed border-white/15 flex items-center justify-center">
                  <div className="w-12 h-12 rounded-full border border-white/20 flex items-center justify-center">
                    <div className="w-2 h-2 rounded-full bg-[#E5A910]" />
                  </div>
                  {/* Crosshairs */}
                  <span className="absolute -top-3 text-neutral-500 font-mono-code text-[8px]">+</span>
                  <span className="absolute -bottom-3 text-neutral-500 font-mono-code text-[8px]">+</span>
                  <span className="absolute -left-3 text-neutral-500 font-mono-code text-[8px]">+</span>
                  <span className="absolute -right-3 text-neutral-500 font-mono-code text-[8px]">+</span>
                </div>
              </div>

              {/* Top Sub-marking */}
              <div className="w-full flex justify-between items-center text-[9px] font-mono-code text-neutral-400 font-semibold">
                <span>[ 4:5 MEDIUM FORMAT ]</span>
                <span className="text-[#E5A910]">BLESSING AY</span>
              </div>

              {/* Main Center Silhouette & Editorial Identity Monogram */}
              <div className="relative z-10 flex flex-col items-center text-center space-y-4 my-auto">
                <div className="relative">
                  <div className="w-20 h-20 sm:w-24 sm:h-24 rounded-full bg-gradient-to-b from-neutral-800 to-neutral-950 border-2 border-[#E5A910] flex items-center justify-center shadow-xl group-hover:scale-105 transition-transform duration-500">
                    <span className="font-display font-black text-2xl sm:text-3xl tracking-tighter text-white">
                      BA<span className="text-[#E5A910]">.</span>
                    </span>
                  </div>
                  {/* Mustard Accent Spark */}
                  <div className="absolute -top-1 -right-1 w-5 h-5 rounded-full bg-[#E5A910] text-black flex items-center justify-center text-[10px] font-black shadow-md">
                    ★
                  </div>
                </div>

                <div className="space-y-1 max-w-[240px]">
                  <p className="text-[11px] sm:text-xs font-mono-code tracking-widest text-[#E5A910] uppercase font-bold">
                    CREATIVE DIRECTOR PORTRAIT
                  </p>
                  <p className="text-[11px] font-sans text-neutral-300 font-medium leading-relaxed">
                    Ayodele Blessing Olamiposi
                  </p>
                  <p className="text-[9px] font-mono-code text-neutral-400 tracking-wider">
                    RESERVED VISUAL COMPONENT
                  </p>
                </div>
              </div>

              {/* Interactive Upload Callout for Blessing */}
              <div className="relative z-10 w-full pt-2 flex flex-col items-center">
                <button
                  id="upload-portrait-trigger"
                  onClick={() => fileInputRef.current?.click()}
                  className="group/btn flex items-center gap-2 px-4 py-2 rounded-full bg-[#E5A910] hover:bg-[#DDA006] text-black text-[10px] sm:text-[11px] font-mono-code font-bold tracking-wider transition-all duration-300 cursor-pointer shadow-lg active:scale-95"
                >
                  <Upload className="w-3.5 h-3.5 stroke-[2.5] group-hover/btn:scale-110 transition-transform" />
                  <span>UPLOAD PHOTOGRAPH</span>
                </button>
                <p className="text-[8px] font-mono-code text-neutral-400 mt-1.5 font-medium">
                  OR DRAG & DROP YOUR PHOTO HERE
                </p>
              </div>
            </div>
          )}
        </div>

        {/* Footer Technical Strip */}
        <div className="relative z-10 flex items-center justify-between text-[8px] sm:text-[9px] font-mono-code text-neutral-300 pt-1 font-medium">
          <span className="flex items-center gap-1">
            <span className="text-neutral-400">LOC:</span>
            <span className="text-white font-bold">LAGOS, NIGERIA [WAT]</span>
          </span>
          <span className="text-[#E5A910] font-bold tracking-wider">
            IDEAS. DIRECTION. EXECUTION.
          </span>
        </div>
      </div>

      {/* Floating Accent Tag (Asymmetrical Editorial Detail) */}
      <motion.div
        initial={{ opacity: 0, y: 10 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.3 }}
        className="absolute -bottom-4 -left-2 sm:-left-4 z-20 bg-black text-white border-2 border-black px-3.5 py-2 rounded-sm shadow-2xl flex items-center gap-2.5"
      >
        <div className="w-2.5 h-2.5 rounded-full bg-[#E5A910]" />
        <div className="flex flex-col">
          <span className="text-[9px] font-mono-code uppercase tracking-wider text-[#E5A910] leading-none font-bold">
            DISCIPLINE
          </span>
          <span className="text-[11px] font-sans font-bold tracking-tight text-white leading-tight">
            Creative Direction & Film
          </span>
        </div>
      </motion.div>

      {/* Floating Reel Shortcut (Directorial Trigger) */}
      {onReelTrigger && (
        <motion.button
          id="hero-reel-badge-trigger"
          onClick={onReelTrigger}
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ delay: 0.4 }}
          whileHover={{ scale: 1.05 }}
          whileTap={{ scale: 0.95 }}
          className="absolute -top-3 -right-2 sm:-right-4 z-20 bg-black hover:bg-neutral-900 text-[#E5A910] border-2 border-black px-3.5 py-2 rounded-sm shadow-2xl flex items-center gap-2 font-mono-code text-[10px] font-bold tracking-wider cursor-pointer transition-colors"
        >
          <span className="w-1.5 h-1.5 rounded-full bg-[#E5A910] animate-ping" />
          <span>PLAY REEL 2026</span>
        </motion.button>
      )}
    </div>
  );
};
