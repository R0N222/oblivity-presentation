import React from 'react';
import { motion } from 'framer-motion';
import { SlideData } from '../../config/slides.config';
import { brandConfig } from '../../config/brand.config';
import { usePresentation } from '../../context/PresentationContext';
import { Mail, Globe, RotateCcw, Send } from 'lucide-react';

interface SlideProps {
  slide: SlideData;
}

export const CTASlide: React.FC<SlideProps> = ({ slide }) => {
  const { currentStepIndex, goToSlide } = usePresentation();

  return (
    <div className="flex flex-col items-center justify-center min-h-[60vh] text-center px-4 max-w-4xl mx-auto">
      {/* Category Badge */}
      {slide.badge && (
        <motion.div
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-brand-subtle border border-brand/30 text-brand-bright text-xs font-semibold uppercase tracking-wider mb-8"
        >
          <Send className="w-3.5 h-3.5 text-brand" />
          <span>{slide.badge}</span>
        </motion.div>
      )}

      {/* Brand Combo Logo */}
      <motion.div
        initial={{ opacity: 0, scale: 0.9 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 0.6 }}
        className="mb-8"
      >
        <img
          src={brandConfig.assets.logoComboRed}
          alt="Oblivity"
          className="h-16 md:h-20 w-auto object-contain mx-auto drop-shadow-[0_10px_30px_rgba(250,20,47,0.25)]"
        />
      </motion.div>

      <motion.h2
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6, delay: 0.1 }}
        className="text-3xl md:text-5xl font-bold tracking-tight text-white mb-4"
      >
        {slide.title}
      </motion.h2>

      <motion.p
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6, delay: 0.2 }}
        className="text-lg md:text-xl text-gray-300 max-w-xl mx-auto mb-10"
      >
        {slide.subtitle}
      </motion.p>

      {/* Contact Cards (Step 1) */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{
          opacity: currentStepIndex >= 1 ? 1 : 0.4,
          y: currentStepIndex >= 1 ? 0 : 10,
        }}
        transition={{ duration: 0.5 }}
        className="flex flex-wrap items-center justify-center gap-4 mb-10"
      >
        {slide.content.ctaContactEmail && (
          <a
            href={`mailto:${slide.content.ctaContactEmail}`}
            onClick={(e) => e.stopPropagation()}
            className="flex items-center gap-3 px-6 py-3.5 rounded-xl bg-dark-surface1 border border-white/10 hover:border-brand/40 text-gray-200 text-sm font-medium hover:text-white transition-all shadow-sm hover:shadow-brand-glow"
          >
            <Mail className="w-4 h-4 text-brand" />
            <span>{slide.content.ctaContactEmail}</span>
          </a>
        )}

        {slide.content.ctaWebsite && (
          <a
            href={`https://${slide.content.ctaWebsite}`}
            target="_blank"
            rel="noreferrer"
            onClick={(e) => e.stopPropagation()}
            className="flex items-center gap-3 px-6 py-3.5 rounded-xl bg-dark-surface1 border border-white/10 hover:border-brand/40 text-gray-200 text-sm font-medium hover:text-white transition-all shadow-sm hover:shadow-brand-glow"
          >
            <Globe className="w-4 h-4 text-brand" />
            <span>{slide.content.ctaWebsite}</span>
          </a>
        )}
      </motion.div>

      {/* Replay Presentation Button */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 0.4 }}
      >
        <button
          onClick={(e) => {
            e.stopPropagation();
            goToSlide(0, 0);
          }}
          className="inline-flex items-center gap-2 px-4 py-2 rounded-lg bg-dark-surface2/60 hover:bg-dark-surface2 text-gray-400 hover:text-white text-xs font-medium transition-all"
        >
          <RotateCcw className="w-3.5 h-3.5" />
          <span>Restart Presentation</span>
        </button>
      </motion.div>
    </div>
  );
};
