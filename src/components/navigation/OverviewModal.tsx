import React from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { usePresentation } from '../../context/PresentationContext';
import { X, Layers, CheckCircle2, Sparkles, Compass } from 'lucide-react';

export const OverviewModal: React.FC = () => {
  const {
    isOverviewOpen,
    closeOverview,
    slides,
    currentSlideIndex,
    goToSlide
  } = usePresentation();

  return (
    <AnimatePresence>
      {isOverviewOpen && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.2 }}
          onClick={closeOverview}
          className="fixed inset-0 z-50 bg-black/85 backdrop-blur-xl flex flex-col justify-start items-center p-6 md:p-10 overflow-y-auto"
        >
          {/* Header Bar */}
          <div 
            onClick={(e) => e.stopPropagation()} 
            className="w-full max-w-6xl flex items-center justify-between mb-8 sticky top-0 bg-dark-canvas/90 backdrop-blur-md p-4 rounded-xl border border-white/10 z-10 shadow-2xl"
          >
            <div className="flex items-center gap-3">
              <div className="p-2 rounded-lg bg-brand-subtle text-brand border border-brand/20">
                <Layers className="w-5 h-5" />
              </div>
              <div>
                <h2 className="text-xl font-display font-light md:font-normal text-white">Presentation Matrix</h2>
                <p className="text-xs text-gray-400 font-light">{slides.length} Slides: 4 Hero Segment Introductions & {slides.length - 4} Standard Deep Dives</p>
              </div>
            </div>

            <button
              onClick={closeOverview}
              className="p-2 rounded-lg text-gray-400 hover:text-white hover:bg-white/10 transition-all"
            >
              <X className="w-6 h-6" />
            </button>
          </div>

          {/* Slide Grid */}
          <div 
            onClick={(e) => e.stopPropagation()}
            className="w-full max-w-6xl grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4 pb-12"
          >
            {slides.map((slide, index) => {
              const isCurrent = index === currentSlideIndex;
              const isHero = slide.type === 'hero';

              return (
                <motion.div
                  key={slide.id}
                  whileHover={{ scale: 1.02, y: -3 }}
                  whileTap={{ scale: 0.98 }}
                  onClick={() => goToSlide(index, 0)}
                  className={`cursor-pointer rounded-xl p-5 relative flex flex-col justify-between transition-all min-h-[160px] border shadow-lg ${
                    isCurrent
                      ? 'bg-dark-surface2 border-2 border-brand shadow-brand-glow'
                      : isHero
                      ? 'bg-dark-surface2/90 border-brand/40 hover:border-brand hover:bg-dark-surface2'
                      : 'bg-dark-surface1/90 border-white/10 hover:border-white/25 hover:bg-dark-surface2'
                  }`}
                >
                  <div className="flex items-start justify-between mb-3">
                    <span className="font-mono text-xs font-light text-gray-400">
                      {String(index + 1).padStart(2, '0')}
                    </span>
                    <div className="flex items-center gap-1.5">
                      {isHero && (
                        <span className="text-[9px] uppercase font-mono px-2 py-0.5 rounded-md bg-brand text-white font-normal shadow-sm">
                          Hero
                        </span>
                      )}
                      {slide.badge && (
                        <span className="text-[9px] uppercase font-normal px-2 py-0.5 rounded-md bg-brand-subtle text-brand-bright border border-brand/20">
                          {slide.badge}
                        </span>
                      )}
                    </div>
                  </div>

                  <div>
                    <h3 className={`text-sm font-display mb-1 line-clamp-1 ${isHero ? 'text-brand-bright font-normal' : 'text-white font-light'}`}>
                      {slide.title}
                    </h3>
                    <p className="text-xs text-gray-400 font-light line-clamp-2">
                      {slide.subtitle || slide.type}
                    </p>
                  </div>

                  <div className="mt-3 pt-2.5 border-t border-white/5 flex items-center justify-between text-[11px] text-gray-500 font-mono font-light">
                    <span>{slide.totalSteps > 0 ? `${slide.totalSteps} steps` : 'Single screen'}</span>
                    {isCurrent && (
                      <span className="flex items-center gap-1 text-brand font-normal">
                        <CheckCircle2 className="w-3.5 h-3.5" />
                        Active
                      </span>
                    )}
                  </div>
                </motion.div>
              );
            })}
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
};
