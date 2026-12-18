import React, { useState, useEffect } from 'react';

interface TypewriterIntroProps {
  onComplete: () => void;
}

const PHRASE_1 = "I’m Blessing Ay.";
const PHRASE_2 = "Welcome to my portfolio.";
const PHRASE_3 = "I’m a Creative Director who turns ambitious ideas into real digital experiences.";

export const TypewriterIntro = React.memo(function TypewriterIntro({ onComplete }: TypewriterIntroProps) {
  const [index1, setIndex1] = useState(0);
  const [index2, setIndex2] = useState(0);
  const [index3, setIndex3] = useState(0);
  const [currentPhase, setCurrentPhase] = useState<1 | 2 | 3 | 4>(1);

  useEffect(() => {
    if (currentPhase === 1) {
      if (index1 < PHRASE_1.length) {
        const timeout = setTimeout(() => setIndex1((prev) => prev + 1), 22);
        return () => clearTimeout(timeout);
      } else {
        const timeout = setTimeout(() => setCurrentPhase(2), 100);
        return () => clearTimeout(timeout);
      }
    }
  }, [currentPhase, index1]);

  useEffect(() => {
    if (currentPhase === 2) {
      if (index2 < PHRASE_2.length) {
        const timeout = setTimeout(() => setIndex2((prev) => prev + 1), 22);
        return () => clearTimeout(timeout);
      } else {
        const timeout = setTimeout(() => setCurrentPhase(3), 100);
        return () => clearTimeout(timeout);
      }
    }
  }, [currentPhase, index2]);

  useEffect(() => {
    if (currentPhase === 3) {
      if (index3 < PHRASE_3.length) {
        const timeout = setTimeout(() => setIndex3((prev) => prev + 1), 16);
        return () => clearTimeout(timeout);
      } else {
        const timeout = setTimeout(() => {
          setCurrentPhase(4);
          onComplete();
        }, 100);
        return () => clearTimeout(timeout);
      }
    }
  }, [currentPhase, index3, onComplete]);

  const typedText1 = PHRASE_1.slice(0, index1);
  const typedText2 = PHRASE_2.slice(0, index2);
  const typedText3 = PHRASE_3.slice(0, index3);

  return (
    <div className="relative z-10 w-full space-y-2 sm:space-y-3 min-h-[124px] sm:min-h-[180px]">
      <h1 className="font-sans text-[16px] sm:text-4xl md:text-5xl lg:text-[54px] font-black uppercase tracking-tight leading-[1.05] text-black select-text">
        {typedText1}
        {currentPhase === 1 && (
          <span className="inline-block w-0.5 h-4 sm:h-11 bg-black ml-1 animate-pulse" />
        )}
      </h1>
      <p className="font-serif italic text-[13.5px] sm:text-2xl md:text-[28px] text-black/85 leading-tight select-text">
        {typedText2}
        {currentPhase === 2 && (
          <span className="inline-block w-0.5 h-3.5 sm:h-7 bg-black/85 ml-1 animate-pulse" />
        )}
      </p>
      <p className="font-sans text-[11px] sm:text-sm md:text-base font-semibold text-black/85 leading-[1.45] sm:max-w-[440px] pt-0.5 select-text">
        {typedText3}
        {currentPhase === 3 && (
          <span className="inline-block w-0.5 h-2.5 sm:h-5 bg-black ml-1 animate-pulse" />
        )}
      </p>
    </div>
  );
});
