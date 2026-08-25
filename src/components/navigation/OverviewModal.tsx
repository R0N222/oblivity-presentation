import React from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { usePresentation } from '../../context/PresentationContext';
import { X, Layers, CheckCircle2 } from 'lucide-react';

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
          className="fixed inset-0 z-50 bg-black/80 backdrop-blur-xl flex flex-col justify-center items-center p-6 md:p-12 overflow-y-auto"
        >
          {/* Header Bar */}
          <div 
            onClick={(e) => e.stopPropagation()} 
            className="w-full max-w-5xl flex items-center justify-between mb-8"
          >
            <div className="flex items-center gap-3">
              <div className="p-2 rounded-xl bg-brand-subtle text-brand border border-brand/20">
                <Layers className="w-5 h-5" />
              </div>
              <div>
                <h2 className="text-xl font-bold text-white">Slide Overview</h2>
                <p className="text-xs text-gray-400">Click any slide to jump directly (or press 1-{slides.length})</p>
              </div>
            </div>

            <button
              onClick={closeOverview}
              className="p-2 rounded-xl text-gray-400 hover:text-white hover:bg-white/10 transition-all"
            >
              <X className="w-6 h-6" />
            </button>
          </div>

          {/* Slide Grid */}
          <div 
            onClick={(e) => e.stopPropagation()}
            className="w-full max-w-5xl grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-6"
          >
            {slides.map((slide, index) => {
              const isCurrent = index === currentSlideIndex;

              return (
                <motion.div
                  key={slide.id}
                  whileHover={{ scale: 1.03, y: -4 }}
                  whileTap={{ scale: 0.98 }}
                  onClick={() => goToSlide(index, 0)}
                  className={`cursor-pointer rounded-2xl p-6 relative flex flex-col justify-between transition-all min-h-[160px] border ${
                    isCurrent
                      ? 'bg-dark-surface2 border-2 border-brand shadow-brand-glow'
                      : 'bg-dark-surface1/90 border-white/10 hover:border-white/25 hover:bg-dark-surface2'
                  }`}
                >
                  <div className="flex items-start justify-between mb-3">
                    <span className="font-mono text-xs font-bold text-gray-400">
                      {String(index + 1).padStart(2, '0')}
                    </span>
                    {slide.badge && (
                      <span className="text-[10px] uppercase font-semibold px-2 py-0.5 rounded-full bg-brand-subtle text-brand-bright border border-brand/20">
                        {slide.badge}
                      </span>
                    )}
                  </div>

                  <div>
                    <h3 className="text-base font-bold text-white mb-1 line-clamp-1">
                      {slide.title}
                    </h3>
                    <p className="text-xs text-gray-400 line-clamp-2">
                      {slide.subtitle || slide.type}
                    </p>
                  </div>

                  <div className="mt-4 pt-3 border-t border-white/5 flex items-center justify-between text-[11px] text-gray-500 font-mono">
                    <span>{slide.totalSteps > 0 ? `${slide.totalSteps} steps` : 'Single screen'}</span>
                    {isCurrent && (
                      <span className="flex items-center gap-1 text-brand font-semibold">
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
