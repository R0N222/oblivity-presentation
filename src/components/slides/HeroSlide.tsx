import React from 'react';
import { motion } from 'framer-motion';
import { SlideData } from '../../config/slides.config';
import { brandConfig } from '../../config/brand.config';
import { usePresentation } from '../../context/PresentationContext';
import { ArrowRight, Sparkles } from 'lucide-react';

interface SlideProps {
  slide: SlideData;
}

export const HeroSlide: React.FC<SlideProps> = ({ slide }) => {
  const { currentStepIndex, nextStepOrSlide } = usePresentation();

  return (
    <div className="flex flex-col items-center justify-center min-h-[60vh] text-center px-4 max-w-5xl mx-auto">
      {/* Category Badge */}
      {slide.badge && (
        <motion.div
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, ease: 'easeOut' }}
          className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-brand-subtle border border-brand/30 text-brand-bright text-xs font-semibold uppercase tracking-widest mb-8"
        >
          <Sparkles className="w-3.5 h-3.5 text-brand" />
          <span>{slide.badge}</span>
        </motion.div>
      )}

      {/* Main Brand Logo & Title */}
      <motion.div
        initial={{ opacity: 0, scale: 0.92, y: 20 }}
        animate={{ opacity: 1, scale: 1, y: 0 }}
        transition={{ duration: 0.7, ease: [0.16, 1, 0.3, 1] }}
        className="flex flex-col items-center mb-6"
      >
        <div className="relative mb-6">
          <img
            src={brandConfig.assets.logoComboRedGray}
            alt="Oblivity"
            className="h-16 md:h-24 w-auto object-contain drop-shadow-[0_10px_25px_rgba(250,20,47,0.2)]"
          />
        </div>
        
        <h1 className="text-4xl md:text-6xl font-extrabold tracking-tight text-white/95">
          {slide.title}
        </h1>
      </motion.div>

      {/* Step 1: Subtitle & Tagline */}
      <motion.div
        initial={{ opacity: 0, y: 20, filter: 'blur(6px)' }}
        animate={
          currentStepIndex >= 1
            ? { opacity: 1, y: 0, filter: 'blur(0px)' }
            : { opacity: 0, y: 20, filter: 'blur(6px)' }
        }
        transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
        className="space-y-4 max-w-2xl"
      >
        <p className="text-xl md:text-2xl text-gray-300 font-normal leading-relaxed">
          {slide.subtitle}
        </p>

        {slide.content.tagline && (
          <p className="text-sm md:text-base font-mono tracking-wider text-brand-bright font-medium">
            {slide.content.tagline}
          </p>
        )}

        <div className="pt-6">
          <button
            onClick={(e) => {
              e.stopPropagation();
              nextStepOrSlide();
            }}
            className="inline-flex items-center gap-2.5 px-6 py-3 rounded-xl bg-brand hover:bg-brand-bright text-white font-medium text-sm transition-all duration-200 shadow-brand-glow hover:scale-105 active:scale-95"
          >
            <span>{slide.content.ctaButtonText || 'Advance'}</span>
            <ArrowRight className="w-4 h-4" />
          </button>
        </div>
      </motion.div>
    </div>
  );
};
