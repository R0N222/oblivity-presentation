import React from 'react';
import { motion } from 'framer-motion';
import { SlideData } from '../../config/slides.config';
import { usePresentation } from '../../context/PresentationContext';
import { Zap, Layers, TrendingUp, Shield, Globe, Award, LucideIcon } from 'lucide-react';

const iconMap: Record<string, LucideIcon> = {
  Zap,
  Layers,
  TrendingUp,
  Shield,
  Globe,
  Award
};

interface SlideProps {
  slide: SlideData;
}

export const PillarsSlide: React.FC<SlideProps> = ({ slide }) => {
  const { currentStepIndex } = usePresentation();

  return (
    <div className="max-w-6xl mx-auto w-full px-6 flex flex-col items-center">
      {/* Header */}
      <div className="text-center max-w-3xl mb-12">
        {slide.badge && (
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-brand-subtle border border-brand/30 text-brand-bright text-xs font-semibold uppercase tracking-wider mb-4">
            <Layers className="w-3.5 h-3.5 text-brand" />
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

      {/* 3 Pillar Cards Grid */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6 w-full">
        {slide.content.pillars?.map((pillar, index) => {
          const stepRequired = index + 1;
          const isRevealed = currentStepIndex >= stepRequired;
          const isCurrent = currentStepIndex === stepRequired;
          const IconComponent = iconMap[pillar.icon] || Zap;

          return (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 30, scale: 0.95 }}
              animate={
                isRevealed
                  ? { opacity: 1, y: 0, scale: 1 }
                  : { opacity: 0.2, y: 20, scale: 0.97 }
              }
              transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
              className={`relative rounded-2xl p-7 flex flex-col justify-between transition-all duration-300 ${
                isRevealed
                  ? isCurrent
                    ? 'bg-dark-surface2 border-2 border-brand/60 shadow-brand-glow'
                    : 'bg-dark-surface1 border border-white/10'
                  : 'bg-dark-surface1/40 border border-white/5 opacity-25'
              }`}
            >
              {/* Step indicator tag */}
              <div className="flex items-center justify-between mb-6">
                <div
                  className={`p-3 rounded-xl ${
                    isRevealed
                      ? isCurrent
                        ? 'bg-brand text-white shadow-brand-glow'
                        : 'bg-brand-subtle text-brand border border-brand/20'
                      : 'bg-gray-800 text-gray-600'
                  }`}
                >
                  <IconComponent className="w-6 h-6" />
                </div>
                <span className="font-mono text-xs text-gray-500 font-semibold">
                  0{index + 1}
                </span>
              </div>

              <div>
                <h3 className="text-xl font-bold text-white mb-3">
                  {pillar.title}
                </h3>
                <p className="text-sm text-gray-400 leading-relaxed">
                  {pillar.description}
                </p>
              </div>

              {/* Bottom active line accent */}
              <div
                className={`mt-6 h-1 w-full rounded-full transition-all duration-300 ${
                  isRevealed
                    ? isCurrent
                      ? 'bg-brand'
                      : 'bg-white/10'
                    : 'bg-transparent'
                }`}
              />
            </motion.div>
          );
        })}
      </div>
    </div>
  );
};
