import React, { useRef } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { usePresentation } from '../../context/PresentationContext';
import { brandConfig } from '../../config/brand.config';
import { SlideRenderer } from '../slides/SlideRenderer';

const slideVariants = {
  enter: (direction: number) => ({
    x: direction > 0 ? '60%' : '-60%',
    opacity: 0,
    scale: 0.94,
    filter: 'blur(8px)',
  }),
  center: {
    x: 0,
    opacity: 1,
    scale: 1,
    filter: 'blur(0px)',
    transition: {
      duration: 0.55,
      ease: [0.16, 1, 0.3, 1],
    },
  },
  exit: (direction: number) => ({
    x: direction > 0 ? '-60%' : '60%',
    opacity: 0,
    scale: 0.94,
    filter: 'blur(8px)',
    transition: {
      duration: 0.45,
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

  const touchStartX = useRef<number | null>(null);

  const handleTouchStart = (e: React.TouchEvent) => {
    touchStartX.current = e.touches[0].clientX;
  };

  const handleTouchEnd = (e: React.TouchEvent) => {
    if (touchStartX.current === null) return;
    const touchEndX = e.changedTouches[0].clientX;
    const diff = touchStartX.current - touchEndX;

    if (diff > 50) {
      // Swiped left -> Next
      nextStepOrSlide();
    } else if (diff < -50) {
      // Swiped right -> Prev
      prevStepOrSlide();
    }
    touchStartX.current = null;
  };

  return (
    <div
      onClick={nextStepOrSlide}
      onTouchStart={handleTouchStart}
      onTouchEnd={handleTouchEnd}
      className="relative w-full h-full flex flex-col justify-between overflow-hidden cursor-pointer"
    >
      {/* Top Header Bar */}
      <header 
        onClick={(e) => e.stopPropagation()} 
        className="w-full px-8 py-6 z-30 flex items-center justify-between pointer-events-auto"
      >
        <div className="flex items-center gap-3">
          <img
            src={brandConfig.assets.logoIconMarkRed}
            alt="Oblivity Icon"
            className="h-7 w-auto object-contain"
          />
          <img
            src={brandConfig.assets.logoWordmarkWhite}
            alt="Oblivity"
            className="h-5 w-auto object-contain"
          />
        </div>

        <div className="text-xs text-gray-500 font-mono hidden sm:block">
          Press <kbd className="px-1.5 py-0.5 rounded bg-white/10 text-gray-300 text-[10px]">Space</kbd> or <kbd className="px-1.5 py-0.5 rounded bg-white/10 text-gray-300 text-[10px]">Click</kbd> to advance
        </div>
      </header>

      {/* Main Animated Viewport */}
      <main className="flex-1 flex items-center justify-center relative w-full px-4 md:px-12 py-8 z-10">
        <AnimatePresence initial={false} custom={direction} mode="wait">
          <motion.div
            key={currentSlideIndex}
            custom={direction}
            variants={slideVariants}
            initial="enter"
            animate="center"
            exit="exit"
            className="w-full flex items-center justify-center"
          >
            <SlideRenderer slide={currentSlide} />
          </motion.div>
        </AnimatePresence>
      </main>

      {/* Bottom spacer for floating HUD dock */}
      <footer className="h-20 w-full pointer-events-none z-10" />
    </div>
  );
};
