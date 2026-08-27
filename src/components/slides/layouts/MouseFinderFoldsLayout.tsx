import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { SlideData } from '../../../config/slides.config';
import { usePresentation } from '../../../context/PresentationContext';
import { SlideHeader } from '../SlideHeader';
import { Mouse, Scale, Ruler, Sparkles, LucideIcon } from 'lucide-react';

interface MouseFinderFoldsLayoutProps {
  slide: SlideData;
}

const iconMap: Record<string, LucideIcon> = {
  'mouse-shape': Mouse,
  'mouse-weight': Scale,
  'mouse-length': Ruler,
};

export const MouseFinderFoldsLayout: React.FC<MouseFinderFoldsLayoutProps> = ({ slide }) => {
  const { currentStepIndex } = usePresentation();
  const folds = slide.content.folds || [];

  // Active fold index defaults to current presentation step, clamped to folds length
  const [activeFoldIndex, setActiveFoldIndex] = useState<number>(0);

  useEffect(() => {
    const clampedIndex = Math.min(Math.max(0, currentStepIndex), folds.length - 1);
    setActiveFoldIndex(clampedIndex);
  }, [currentStepIndex, folds.length]);

  return (
    <div className="relative max-w-6xl mx-auto w-full px-4 sm:px-6 flex flex-col justify-center select-none">
      {/* Slide Header */}
      <SlideHeader title={slide.title} subtitle={slide.subtitle} />

      {/* Accordion / Folds Container */}
      <div className="w-full flex flex-col lg:flex-row gap-3 sm:gap-3.5 mt-2 items-stretch min-h-[460px] max-h-[560px]">
        {folds.map((fold, idx) => {
          const isActive = idx === activeFoldIndex;
          const Icon = iconMap[fold.id] || Sparkles;

          return (
            <motion.div
              key={fold.id}
              layout
              transition={{
                layout: { duration: 0.45, ease: [0.16, 1, 0.3, 1] },
              }}
              onClick={() => setActiveFoldIndex(idx)}
              className={`relative overflow-hidden rounded-xl sm:rounded-2xl border transition-colors duration-300 ${
                isActive
                  ? 'lg:flex-[4.5] bg-dark-surface1 border-brand/25 shadow-[0_16px_36px_-10px_rgba(0,0,0,0.85),0_0_20px_-6px_rgba(250,20,47,0.12)]'
                  : 'lg:flex-[0.24] bg-dark-surface1/60 hover:bg-dark-surface2 border-white/10 hover:border-white/20 cursor-pointer shadow-md'
              }`}
            >
              {isActive ? (
                /* Expanded State */
                <motion.div
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  exit={{ opacity: 0 }}
                  transition={{ duration: 0.35, delay: 0.08 }}
                  className="relative w-full h-full flex flex-col min-h-[450px]"
                >
                  {/* Floating Title & Icon Pill in Top-Left */}
                  <div className="absolute top-3.5 left-3.5 sm:top-4 sm:left-4 z-20 flex items-center gap-2 px-3 py-1.5 rounded-xl bg-black/65 backdrop-blur-md border border-white/15 shadow-[0_4px_20px_rgba(0,0,0,0.6)] pointer-events-none">
                    <Icon className="w-4 h-4 text-white stroke-[2]" />
                    <span className="text-xs sm:text-sm font-display font-light tracking-wide text-white">
                      {fold.title}
                    </span>
                  </div>

                  {fold.images.length === 2 ? (
                    /* 2 Images Layout (Mouse Shape) */
                    <div className="w-full h-full flex items-center justify-center p-3 sm:p-4">
                      <div className="grid grid-cols-1 md:grid-cols-2 gap-3.5 w-full h-full items-center">
                        {fold.images.map((img, imgIdx) => (
                          <motion.div
                            key={imgIdx}
                            initial={{ opacity: 0, scale: 0.98 }}
                            animate={{ opacity: 1, scale: 1 }}
                            whileHover={{ scale: 1.025, zIndex: 10 }}
                            transition={{ duration: 0.3, delay: imgIdx * 0.06 }}
                            className="relative w-full h-full flex items-center justify-center rounded-xl overflow-hidden bg-black/50 border border-white/10 hover:border-white/30 shadow-lg cursor-pointer"
                          >
                            <img
                              src={img.url}
                              alt={img.alt}
                              className="w-full h-full object-contain select-none pointer-events-none"
                              draggable={false}
                            />
                          </motion.div>
                        ))}
                      </div>
                    </div>
                  ) : (
                    /* 1 Single Full-Bleed Image Layout (Mouse Weight / Mouse Length) */
                    <div className="relative w-full h-full flex-1 overflow-hidden bg-black/30">
                      <img
                        src={fold.images[0].url}
                        alt={fold.images[0].alt}
                        className="w-full h-full object-cover select-none pointer-events-none"
                        draggable={false}
                      />
                    </div>
                  )}
                </motion.div>
              ) : (
                /* Collapsed / Minimized Fold State */
                <div className="p-3 sm:p-3.5 flex lg:flex-col items-center justify-between lg:justify-between h-full w-full select-none">
                  <div className="flex lg:flex-col items-center gap-2">
                    <Icon className="w-3.5 h-3.5 text-gray-400 group-hover:text-white" />
                    <span className="text-[10px] font-mono text-gray-500">
                      0{idx + 1}
                    </span>
                  </div>

                  {/* Vertical Title for Desktop Accordion */}
                  <div className="lg:[writing-mode:vertical-rl] lg:rotate-180 my-auto text-xs sm:text-sm font-display font-light text-gray-300 hover:text-white tracking-wider uppercase">
                    {fold.title}
                  </div>

                  <div className="text-[9px] font-mono text-gray-500 uppercase tracking-widest">
                    Expand
                  </div>
                </div>
              )}
            </motion.div>
          );
        })}
      </div>
    </div>
  );
};
