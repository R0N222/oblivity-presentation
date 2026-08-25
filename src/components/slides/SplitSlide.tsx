import React from 'react';
import { motion } from 'framer-motion';
import { SlideData } from '../../config/slides.config';
import { brandConfig } from '../../config/brand.config';
import { usePresentation } from '../../context/PresentationContext';
import { CheckCircle2, Compass } from 'lucide-react';

interface SlideProps {
  slide: SlideData;
}

export const SplitSlide: React.FC<SlideProps> = ({ slide }) => {
  const { currentStepIndex } = usePresentation();

  return (
    <div className="max-w-6xl mx-auto w-full px-6 grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
      {/* Left Column: Heading & Visual Context */}
      <div className="lg:col-span-5 space-y-6">
        {slide.badge && (
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-brand-subtle border border-brand/30 text-brand-bright text-xs font-semibold uppercase tracking-wider">
            <Compass className="w-3.5 h-3.5 text-brand" />
            <span>{slide.badge}</span>
          </div>
        )}

        <h2 className="text-3xl md:text-5xl font-bold tracking-tight text-white leading-tight">
          {slide.title}
        </h2>

        {slide.subtitle && (
          <p className="text-base md:text-lg text-gray-400 leading-relaxed">
            {slide.subtitle}
          </p>
        )}

        <div className="pt-4">
          <div className="p-6 rounded-2xl glass-panel border border-white/10 flex items-center gap-5">
            <img
              src={brandConfig.assets.logoIconMarkRed}
              alt="Oblivity Mark"
              className="w-12 h-12 object-contain"
            />
            <div>
              <div className="text-xs uppercase tracking-wider text-gray-500 font-mono">Brand Focus</div>
              <div className="text-sm font-medium text-gray-200">Oblivity Strategy & Direction</div>
            </div>
          </div>
        </div>
      </div>

      {/* Right Column: Step-by-Step Points */}
      <div className="lg:col-span-7 space-y-4">
        {/* Step 0 / Lead statement */}
        {slide.content.leadText && (
          <motion.div
            initial={{ opacity: 0, y: 15 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
            className="p-6 rounded-2xl bg-dark-surface1/80 border border-white/10 backdrop-blur-md"
          >
            <p className="text-lg md:text-xl text-gray-200 font-medium leading-relaxed">
              {slide.content.leadText}
            </p>
          </motion.div>
        )}

        {/* Step-by-step bullet cards */}
        {slide.content.bulletPoints?.map((point, index) => {
          const isRevealed = currentStepIndex >= index + 1;
          const isCurrent = currentStepIndex === index + 1;

          return (
            <motion.div
              key={index}
              initial={{ opacity: 0, x: 20, filter: 'blur(4px)' }}
              animate={
                isRevealed
                  ? { opacity: 1, x: 0, filter: 'blur(0px)' }
                  : { opacity: 0.25, x: 10, filter: 'blur(2px)' }
              }
              transition={{ duration: 0.4, ease: [0.16, 1, 0.3, 1] }}
              className={`p-5 rounded-xl border transition-all duration-300 flex items-start gap-4 ${
                isRevealed
                  ? isCurrent
                    ? 'bg-dark-surface2 border-brand/50 shadow-brand-glow'
                    : 'bg-dark-surface1 border-white/10'
                  : 'bg-dark-surface1/30 border-white/5 opacity-30'
              }`}
            >
              <div className={`mt-0.5 p-1 rounded-full ${isRevealed ? 'text-brand' : 'text-gray-600'}`}>
                <CheckCircle2 className="w-5 h-5" />
              </div>
              <p className={`text-base ${isRevealed ? 'text-gray-200' : 'text-gray-500'}`}>
                {point}
              </p>
            </motion.div>
          );
        })}
      </div>
    </div>
  );
};
