import React from "react";

export const HandDrawnDoodles = React.memo(function HandDrawnDoodles() {
  return (
    <div
      className="absolute inset-0 w-full h-full overflow-hidden pointer-events-none z-0 select-none"
      style={{ contain: "layout paint" }}
    >
      {/* 🕸️ 1. Spider Web (Top Left Corner) */}
      <svg
        className="absolute top-0 left-0 w-28 h-28 md:w-52 md:h-52 text-black/15 stroke-current fill-none"
        viewBox="0 0 100 100"
      >
        <path d="M 0,0 L 100,100" strokeWidth="0.8" />
        <path d="M 0,0 L 0,100" strokeWidth="0.8" />
        <path d="M 0,0 L 100,0" strokeWidth="0.8" />
        <path d="M 0,0 L 30,100" strokeWidth="0.6" />
        <path d="M 0,0 L 100,30" strokeWidth="0.6" />
        <path d="M 0,0 L 60,100" strokeWidth="0.6" />
        <path d="M 0,0 L 100,60" strokeWidth="0.6" />
        <path d="M 15,0 Q 15,15 0,15" strokeWidth="0.6" />
        <path d="M 30,0 Q 30,30 0,30" strokeWidth="0.6" />
        <path d="M 45,0 Q 45,45 0,45" strokeWidth="0.6" />
        <path d="M 60,0 Q 60,60 0,60" strokeWidth="0.6" />
        <path d="M 75,0 Q 75,75 0,75" strokeWidth="0.6" />
        <path d="M 90,0 Q 90,90 0,90" strokeWidth="0.6" />
      </svg>

      {/* 🕸️ 2. Spider Web (Top Right Corner) */}
      <svg
        className="absolute top-0 right-0 w-24 h-24 md:w-44 md:h-44 text-black/15 stroke-current fill-none transform scale-x-[-1]"
        viewBox="0 0 100 100"
      >
        <path d="M 0,0 L 100,100" strokeWidth="0.8" />
        <path d="M 0,0 L 0,100" strokeWidth="0.8" />
        <path d="M 0,0 L 100,0" strokeWidth="0.8" />
        <path d="M 15,0 Q 15,15 0,15" strokeWidth="0.6" />
        <path d="M 35,0 Q 35,35 0,35" strokeWidth="0.6" />
        <path d="M 55,0 Q 55,55 0,55" strokeWidth="0.6" />
        <path d="M 75,0 Q 75,75 0,75" strokeWidth="0.6" />
      </svg>

      {/* 🕸️ 3. Spider Web (Bottom Left Corner) */}
      <svg
        className="absolute bottom-0 left-0 w-28 h-28 md:w-48 md:h-48 text-black/12 stroke-current fill-none transform rotate-[270deg]"
        viewBox="0 0 100 100"
      >
        <path d="M 0,0 L 100,100" strokeWidth="0.8" />
        <path d="M 0,0 L 0,100" strokeWidth="0.8" />
        <path d="M 0,0 L 100,0" strokeWidth="0.8" />
        <path d="M 15,0 Q 15,15 0,15" strokeWidth="0.6" />
        <path d="M 35,0 Q 35,35 0,35" strokeWidth="0.6" />
        <path d="M 55,0 Q 55,55 0,55" strokeWidth="0.6" />
        <path d="M 75,0 Q 75,75 0,75" strokeWidth="0.6" />
      </svg>

      {/* 🕸️ 4. Spider Web (Bottom Right Corner) */}
      <svg
        className="absolute bottom-0 right-0 w-32 h-32 md:w-56 md:h-56 text-black/12 stroke-current fill-none transform scale-y-[-1]"
        viewBox="0 0 100 100"
      >
        <path d="M 0,0 L 100,100" strokeWidth="0.8" />
        <path d="M 0,0 L 0,100" strokeWidth="0.8" />
        <path d="M 0,0 L 100,0" strokeWidth="0.8" />
        <path d="M 15,0 Q 15,15 0,15" strokeWidth="0.6" />
        <path d="M 35,0 Q 35,35 0,35" strokeWidth="0.6" />
        <path d="M 55,0 Q 55,55 0,55" strokeWidth="0.6" />
        <path d="M 75,0 Q 75,75 0,75" strokeWidth="0.6" />
      </svg>

      {/* 🌸 5. Hand-drawn Flower (Open header center space) */}
      <div className="absolute left-[46%] top-[7%] opacity-20">
        <svg className="w-10 h-10 sm:w-14 sm:h-14 text-black fill-none stroke-current" viewBox="0 0 24 24">
          <circle cx="12" cy="12" r="2.4" strokeWidth="1.2" />
          <path d="M 12,9.6 C 12,7.2 10.2,7.2 10.2,8.6 C 10.2,10 12,11.4 12,11.4" strokeWidth="1.2" />
          <path d="M 12,9.6 C 12,7.2 13.8,7.2 13.8,8.6 C 13.8,10 12,11.4 12,11.4" strokeWidth="1.2" />
          <path d="M 12,14.4 C 12,16.8 10.2,16.8 10.2,15.4 C 10.2,14 12,12.6 12,12.6" strokeWidth="1.2" />
          <path d="M 12,14.4 C 12,16.8 13.8,16.8 13.8,15.4 C 13.8,14 12,12.6 12,12.6" strokeWidth="1.2" />
          <path d="M 9.6,12 C 7.2,12 7.2,10.2 8.6,10.2 C 10,10.2 11.4,12 11.4,12" strokeWidth="1.2" />
          <path d="M 9.6,12 C 7.2,12 7.2,13.8 8.6,13.8 C 10,13.8 11.4,12 11.4,12" strokeWidth="1.2" />
          <path d="M 14.4,12 C 16.8,12 16.8,10.2 15.4,10.2 C 14,10.2 12.6,12 12.6,12" strokeWidth="1.2" />
          <path d="M 14.4,12 C 16.8,12 16.8,13.8 15.4,13.8 C 14,13.8 12.6,12 12.6,12" strokeWidth="1.2" />
        </svg>
      </div>

      {/* 🌸 6. Hand-drawn Flower (Open right-of-headline gap above portrait) */}
      <div className="absolute right-[12%] top-[16%] opacity-20">
        <svg className="w-10 h-10 sm:w-12 sm:h-12 text-black fill-none stroke-current" viewBox="0 0 24 24">
          <circle cx="12" cy="12" r="2" strokeWidth="1.1" />
          <path d="M 12,10 C 12,8 10.5,8 10.5,9 C 10.5,10 12,11 12,11" strokeWidth="1.1" />
          <path d="M 12,10 C 12,8 13.5,8 13.5,9 C 13.5,10 12,11 12,11" strokeWidth="1.1" />
          <path d="M 12,14 C 12,16 10.5,16 10.5,15 C 10.5,14 12,13 12,13" strokeWidth="1.1" />
          <path d="M 12,14 C 12,16 13.5,16 13.5,15 C 13.5,14 12,13 12,13" strokeWidth="1.1" />
        </svg>
      </div>

      {/* 🌸 7. Tiny Flower (Open gap left of portrait / right of cards) */}
      <div className="absolute left-[42%] top-[44%] opacity-20 hidden sm:block">
        <svg className="w-10 h-10 text-black fill-none stroke-current" viewBox="0 0 24 24">
          <circle cx="12" cy="12" r="1.8" strokeWidth="1.2" />
          <path d="M 12,10.2 Q 11,8 12,8 Q 13,8 12,10.2" strokeWidth="1" />
          <path d="M 12,13.8 Q 11,16 12,16 Q 13,16 12,13.8" strokeWidth="1" />
          <path d="M 10.2,12 Q 8,11 8,12 Q 8,13 10.2,12" strokeWidth="1" />
          <path d="M 13.8,12 Q 16,11 16,12 Q 16,13 13.8,12" strokeWidth="1" />
        </svg>
      </div>

      {/* ✨ Sparkles / Star Shapes strictly in open gaps */}
      <div className="absolute left-[36%] top-[12%] opacity-25">
        <span className="text-[12px] text-black font-sans font-bold">★</span>
      </div>
      <div className="absolute right-[26%] top-[12%] opacity-20">
        <span className="text-[11px] text-black font-sans">✦</span>
      </div>
      <div className="absolute left-[45%] bottom-[19%] opacity-20">
        <span className="text-[11px] text-black font-sans">✦</span>
      </div>
      <div className="absolute right-[6%] bottom-[12%] opacity-20">
        <span className="text-[12px] text-black font-sans font-bold">★</span>
      </div>

      {/* ✍️ Tiny handwritten "blessing" labels placed cleanly in open zones */}
      <div className="absolute left-[27%] top-[14%] sm:left-[38%] sm:top-[6%] rotate-[-10deg] opacity-25 font-serif italic text-[10px] font-black tracking-widest text-black">
        blessing
      </div>
      <div className="absolute right-[30%] top-[19%] sm:right-[32%] sm:top-[14%] rotate-[8deg] opacity-20 font-mono text-[8.5px] font-bold tracking-widest text-black uppercase">
        *bless*
      </div>
      <div className="absolute left-[50%] bottom-[13%] sm:bottom-[14%] rotate-[-4deg] opacity-20 font-serif italic text-[9.5px] font-bold tracking-wider text-black hidden sm:block">
        creative blessing
      </div>
      <div className="absolute right-[22%] bottom-[8%] rotate-[4deg] opacity-20 font-mono text-[8px] font-semibold tracking-widest text-black uppercase">
        #blessing-ay-2027
      </div>

      {/* 🎨 Hand-drawn ink drops tucked strictly in open top/bottom edges */}
      <div className="absolute left-[62%] top-[7%] opacity-25">
        <div className="w-1 h-1 bg-black rounded-full" />
        <div className="w-[2px] h-[2px] bg-black rounded-full mt-1 ml-1.5" />
      </div>
    </div>
  );
});
