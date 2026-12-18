import React, { useState, useEffect } from "react";
import { motion } from "motion/react";

interface ImageItem {
  id: string;
  title: string;
  subtitle: string;
  posterDriveId: string;
}

const IMAGES: ImageItem[] = [
  {
    id: "img1",
    title: "Visual Direction I",
    subtitle: "AI Narrative Exploration",
    posterDriveId: "10tx3_0CVsWXt-VjY9nYX13u0TPs25gIO",
  },
  {
    id: "img2",
    title: "Visual Direction II",
    subtitle: "Emerging Tech Branding",
    posterDriveId: "1VCOYw3WQg1i539ZplonshVEE1fl6R-Ki",
  },
  {
    id: "img3",
    title: "Visual Direction III",
    subtitle: "KRON SCRIPT Cinematic",
    posterDriveId: "1oqfmxNg38EAguJorkre1iyoumMT9ldps",
  },
];

export const VideoStack = React.memo(function VideoStack() {
  const [isHovered, setIsHovered] = useState(false);
  const [isDesktop, setIsDesktop] = useState(false);

  // Monitor screen width
  useEffect(() => {
    const handleResize = () => {
      setIsDesktop(window.innerWidth >= 640);
    };
    handleResize();
    window.addEventListener("resize", handleResize, { passive: true });
    return () => window.removeEventListener("resize", handleResize);
  }, []);

  const getImageUrl = (driveId: string) => {
    return `https://lh3.googleusercontent.com/d/${driveId}=w400`;
  };

  const handleStackInteraction = (e: React.MouseEvent | React.TouchEvent) => {
    if (!isHovered) {
      e.preventDefault();
      e.stopPropagation();
      setIsHovered(true);
    }
  };

  return (
    <div className="relative py-3 sm:py-6 z-20 select-none w-full max-w-md">
      {/* 9:16 Multi-Layer Fanning Image Showcase Container */}
      <div
        className="relative h-32 w-36 sm:h-56 sm:w-80 flex items-center justify-start"
        onMouseEnter={() => setIsHovered(true)}
        onMouseLeave={() => setIsHovered(false)}
        onClick={handleStackInteraction}
        onTouchStart={handleStackInteraction}
      >
        {IMAGES.map((image, index) => {
          const restX = index === 0 ? 0 : index === 1 ? (isDesktop ? 36 : 18) : (isDesktop ? 72 : 36);
          const restY = index === 0 ? 0 : index === 1 ? 6 : 12;
          const restRotate = index === 0 ? -2 : index === 1 ? 3 : 8;

          const targetX = isDesktop
            ? (index === 0 ? 0 : index === 1 ? 128 : 264)
            : (index === 0 ? 0 : index === 1 ? 60 : 120);

          const targetY = isDesktop
            ? (index === 0 ? -10 : index === 1 ? 4 : 18)
            : (index === 0 ? -4 : index === 1 ? 2 : 8);

          const targetRotate = index === 0 ? -5 : index === 1 ? 2 : 9;

          return (
            <motion.div
              key={image.id}
              className="absolute top-0 rounded-xl overflow-hidden w-[64px] h-[114px] sm:w-[110px] sm:h-[195px] md:w-[130px] md:h-[230px] bg-[#121212] shadow-lg flex items-center justify-center border border-white/15 cursor-default will-change-transform"
              style={{ zIndex: 30 - index }}
              initial={false}
              animate={{
                x: isHovered ? targetX : restX,
                y: isHovered ? targetY : restY,
                rotate: isHovered ? targetRotate : restRotate,
                scale: isHovered ? 1.06 : 1,
              }}
              transition={{
                type: "spring",
                stiffness: 180,
                damping: 20,
              }}
            >
              <div className="absolute inset-0 w-full h-full overflow-hidden bg-black flex items-center justify-center">
                <img
                  src={getImageUrl(image.posterDriveId)}
                  alt={image.title}
                  referrerPolicy="no-referrer"
                  decoding="async"
                  className="w-full h-full object-cover pointer-events-none"
                />
              </div>
            </motion.div>
          );
        })}
      </div>
    </div>
  );
});
