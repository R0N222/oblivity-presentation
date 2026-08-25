import React from 'react';
import { motion } from 'framer-motion';
import { SlideData } from '../../config/slides.config';
import { brandConfig } from '../../config/brand.config';
import { usePresentation } from '../../context/PresentationContext';
import { BarChart3 } from 'lucide-react';

interface SlideProps {
  slide: SlideData;
}

export const ShowcaseSlide: React.FC<SlideProps> = ({ slide }) => {
  const { currentStepIndex } = usePresentation();

  return (
    <div className="max-w-5xl mx-auto w-full px-6 flex flex-col items-center">
      {/* Header */}
      <div className="text-center max-w-3xl mb-10">
        {slide.badge && (
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-brand-subtle border border-brand/30 text-brand-bright text-xs font-semibold uppercase tracking-wider mb-4">
            <BarChart3 className="w-3.5 h-3.5 text-brand" />
            <span>{slide.badge}</span>
          </div>
        )}
        <h2 className="text-3xl md:text-5xl font-bold tracking-tight text-white mb-3">
          {slide.title}
        </h2>
        {slide.subtitle && (
          <p className="text-base md:text-lg text-gray-400">
            {slide.subtitle}
          </p>
        )}
      </div>

      {/* Main Showcase Panel (Step 1) */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{
          opacity: currentStepIndex >= 1 ? 1 : 0.4,
          y: currentStepIndex >= 1 ? 0 : 10,
        }}
        transition={{ duration: 0.5 }}
        className="w-full rounded-2xl bg-dark-surface1 border border-white/10 p-8 mb-6 relative overflow-hidden"
      >
        <div className="absolute top-0 right-0 w-48 h-48 bg-brand/10 rounded-full blur-3xl pointer-events-none" />
        
        <div className="flex flex-col md:flex-row items-start md:items-center justify-between gap-6">
          <div>
            <h3 className="text-2xl font-bold text-white mb-2">
              {slide.content.showcaseTitle || 'Feature Title'}
            </h3>
            <p className="text-gray-300 text-base max-w-2xl leading-relaxed">
              {slide.content.showcaseDescription || 'Feature description placeholder.'}
            </p>
          </div>
          <img
            src={brandConfig.assets.logoWordmarkWhite}
            alt="Oblivity"
            className="h-8 w-auto opacity-70 object-contain"
          />
        </div>
      </motion.div>

      {/* Metrics Row (Step 2) */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6 w-full">
        {slide.content.metrics?.map((metric, index) => {
          const isRevealed = currentStepIndex >= 2;

          return (
            <motion.div
              key={index}
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{
                opacity: isRevealed ? 1 : 0.2,
                scale: isRevealed ? 1 : 0.95,
              }}
              transition={{ duration: 0.4, delay: index * 0.1 }}
              className={`p-6 rounded-2xl bg-dark-surface1/80 border text-center transition-all duration-300 ${
                isRevealed
                  ? 'border-brand/40 shadow-brand-glow'
                  : 'border-white/5 opacity-20'
              }`}
            >
              <div className="text-3xl md:text-4xl font-extrabold text-brand font-mono mb-2">
                {metric.value}
              </div>
              <div className="text-sm font-medium text-gray-300">
                {metric.label}
              </div>
            </motion.div>
          );
        })}
      </div>
    </div>
  );
};
