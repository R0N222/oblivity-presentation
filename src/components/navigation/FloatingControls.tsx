import React from 'react';
import { usePresentation } from '../../context/PresentationContext';
import {
  ChevronUp,
  ChevronDown,
  Maximize2,
  Minimize2,
  LayoutGrid
} from 'lucide-react';

export const FloatingControls: React.FC = () => {
  const {
    currentSlideIndex,
    slides,
    currentStepIndex,
    currentSlide,
    nextStepOrSlide,
    prevStepOrSlide,
    toggleOverview,
    toggleFullscreen,
    isFullscreen
  } = usePresentation();

  const totalSteps = currentSlide.totalSteps;
  const isFirst = currentSlideIndex === 0 && currentStepIndex === 0;
  const isLast = currentSlideIndex === slides.length - 1 && currentStepIndex === totalSteps;

  return (
    <div className="fixed bottom-6 left-1/2 -translate-x-1/2 z-40 flex items-center gap-3">
      {/* Main Controls Pill */}
      <div 
        onClick={(e) => e.stopPropagation()} 
        className="flex items-center gap-1.5 px-3 py-2 rounded-xl glass-panel-elevated shadow-[0_20px_50px_rgba(0,0,0,0.65)] border border-white/10"
      >
        {/* Previous Button */}
        <button
          onClick={prevStepOrSlide}
          disabled={isFirst}
          title="Previous (Up Arrow / Scroll Up)"
          className={`p-2 rounded-lg transition-all ${
            isFirst
              ? 'text-gray-600 cursor-not-allowed'
              : 'text-gray-300 hover:text-white hover:bg-white/10 active:scale-95'
          }`}
        >
          <ChevronUp className="w-4 h-4" />
        </button>

        {/* Slide Counter */}
        <div className="px-2 font-mono text-xs font-light text-gray-300 flex items-center gap-1 min-w-[54px] justify-center">
          <span className="text-white font-normal">
            {String(currentSlideIndex + 1).padStart(2, '0')}
          </span>
          <span className="text-gray-600">/</span>
          <span className="text-gray-500">
            {String(slides.length).padStart(2, '0')}
          </span>
        </div>

        {/* Next Button */}
        <button
          onClick={nextStepOrSlide}
          disabled={isLast}
          title="Next (Down Arrow / Space / Scroll Down)"
          className={`p-2 rounded-lg transition-all ${
            isLast
              ? 'text-gray-600 cursor-not-allowed'
              : 'text-gray-300 hover:text-white hover:bg-white/10 active:scale-95 text-brand-bright'
          }`}
        >
          <ChevronDown className="w-4 h-4" />
        </button>

        {/* Divider */}
        <div className="h-4 w-[1px] bg-white/10 mx-1" />

        {/* Sub-step indicator dots */}
        {totalSteps > 0 && (
          <div className="flex items-center gap-1 px-2" title={`Step ${currentStepIndex} of ${totalSteps}`}>
            {Array.from({ length: totalSteps + 1 }).map((_, idx) => (
              <div
                key={idx}
                className={`w-1.5 h-1.5 rounded-sm transition-all duration-300 ${
                  currentStepIndex === idx
                    ? 'w-4 bg-brand rounded-sm'
                    : currentStepIndex > idx
                    ? 'bg-gray-400'
                    : 'bg-gray-700'
                }`}
              />
            ))}
          </div>
        )}

        {/* Divider */}
        <div className="h-4 w-[1px] bg-white/10 mx-1" />

        {/* Overview Drawer Button */}
        <button
          onClick={toggleOverview}
          title="Slide Overview Matrix (O key)"
          className="p-2 rounded-lg text-gray-400 hover:text-white hover:bg-white/10 transition-all active:scale-95"
        >
          <LayoutGrid className="w-4 h-4" />
        </button>

        {/* Fullscreen Toggle */}
        <button
          onClick={toggleFullscreen}
          title="Toggle Fullscreen (F key)"
          className="p-2 rounded-lg text-gray-400 hover:text-white hover:bg-white/10 transition-all active:scale-95"
        >
          {isFullscreen ? (
            <Minimize2 className="w-4 h-4" />
          ) : (
            <Maximize2 className="w-4 h-4" />
          )}
        </button>
      </div>
    </div>
  );
};
