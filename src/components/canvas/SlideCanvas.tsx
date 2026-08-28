import React, { useRef } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { usePresentation } from '../../context/PresentationContext';
import { brandConfig } from '../../config/brand.config';
import { SlideRenderer } from '../slides/SlideRenderer';

const slideVariants = {
  enter: (direction: number) => ({
    y: direction > 0 ? '50%' : '-50%',
    opacity: 0,
    scale: 0.96,
    filter: 'blur(6px)',
  }),
  center: {
    y: 0,
    opacity: 1,
    scale: 1,
    filter: 'blur(0px)',
    transition: {
      duration: 0.45,
      ease: [0.16, 1, 0.3, 1],
    },
  },
  exit: (direction: number) => ({
    y: direction > 0 ? '-50%' : '50%',
    opacity: 0,
    scale: 0.96,
    filter: 'blur(6px)',
    transition: {
      duration: 0.35,
      ease: [0.16, 1, 0.3, 1],
    },
  }),
};

export const SlideCanvas: React.FC = () => {
  const {
    currentSlide,
    currentSlideIndex,
    direction,
    nextStepOrSlide,
    prevStepOrSlide
  } = usePresentation();

  const touchStartY = useRef<number | null>(null);
  const lastWheelTime = useRef<number>(0);

  const handleTouchStart = (e: React.TouchEvent) => {
    touchStartY.current = e.touches[0].clientY;
  };

  const handleTouchEnd = (e: React.TouchEvent) => {
    if (touchStartY.current === null) return;
    const touchEndY = e.changedTouches[0].clientY;
    const diffY = touchStartY.current - touchEndY;

    if (diffY > 40) {
      // Swiped up -> Next
      nextStepOrSlide();
    } else if (diffY < -40) {
      // Swiped down -> Prev
      prevStepOrSlide();
    }
    touchStartY.current = null;
  };

  const handleWheel = (e: React.WheelEvent) => {
    const now = Date.now();
    if (now - lastWheelTime.current < 450) return;

    if (Math.abs(e.deltaY) > 25) {
      lastWheelTime.current = now;
      if (e.deltaY > 0) {
        nextStepOrSlide();
      } else {
        prevStepOrSlide();
      }
    }
  };

  const isWhiteMode = currentSlide?.theme === 'light' || currentSlide?.id === 'aim-trainer';
  const isFrameless = currentSlide?.layout === 'coach-hero' || currentSlide?.id === 'hero-oblivity-coach';

  return (
    <div
      onClick={nextStepOrSlide}
      onWheel={handleWheel}
      onTouchStart={handleTouchStart}
      onTouchEnd={handleTouchEnd}
      className="relative w-full h-full flex flex-col justify-between overflow-hidden cursor-pointer"
    >
      {/* Top Header Bar (Outside the slide canvas) */}
      <header 
        onClick={(e) => e.stopPropagation()} 
        className="w-full px-8 md:px-12 py-5 sm:py-6 z-30 flex items-center justify-between pointer-events-auto select-none transition-colors duration-500"
      >
        {/* Top Left: Oblivity rocket logo, "Presentation for Zowie" (heavier), and "Poly Games GmbH" */}
        <div className="flex items-center gap-3 sm:gap-4">
          <img
            src={brandConfig.assets.logoIconMarkRed}
            alt="Oblivity Rocket"
            className="h-6 sm:h-7 w-auto object-contain"
          />
          <div className="flex items-center gap-2.5 sm:gap-3">
            <span className={`text-xs sm:text-sm font-normal tracking-wide transition-colors ${
              isWhiteMode ? 'text-gray-900 font-medium' : 'text-white'
            }`}>
              Presentation for Zowie
            </span>
            <span className={`font-light select-none transition-colors ${
              isWhiteMode ? 'text-gray-400' : 'text-gray-600'
            }`}>•</span>
            <span className={`text-xs sm:text-sm font-light tracking-wide transition-colors ${
              isWhiteMode ? 'text-gray-600' : 'text-gray-400'
            }`}>
              Poly Games GmbH
            </span>
          </div>
        </div>

        {/* Top Right: Shortcut / Section jump hint */}
        <div className={`text-[11px] sm:text-xs font-mono font-light flex items-center gap-1.5 transition-colors ${
          isWhiteMode ? 'text-gray-600' : 'text-gray-400'
        }`}>
          <span>Click any section to jump or press</span>
          <kbd className={`px-1.5 py-0.5 rounded text-[10px] transition-colors ${
            isWhiteMode 
              ? 'bg-black/10 text-gray-800 border border-black/15' 
              : 'bg-white/10 text-gray-300 border border-white/10'
          }`}>
            Space
          </kbd>
        </div>
      </header>

      {/* Main Animated Viewport */}
      <main className={
        isFrameless
          ? "absolute inset-0 w-full h-full flex items-center justify-center z-10 p-0"
          : "flex-1 flex items-center justify-center relative w-full h-full px-4 md:px-12 py-4 z-10"
      }>
        <AnimatePresence initial={false} custom={direction} mode="popLayout">
          <motion.div
            key={currentSlideIndex}
            custom={direction}
            variants={slideVariants}
            initial="enter"
            animate="center"
            exit="exit"
            className="w-full h-full flex items-center justify-center"
          >
            <SlideRenderer slide={currentSlide} />
          </motion.div>
        </AnimatePresence>
      </main>

      {/* Bottom spacer for floating HUD dock */}
      {!isFrameless && <footer className="h-20 w-full pointer-events-none z-10" />}
    </div>
  );
};
