import React from 'react';
import { motion } from 'framer-motion';
import { SlideData } from '../../../config/slides.config';
import { brandConfig } from '../../../config/brand.config';
import { usePresentation } from '../../../context/PresentationContext';
import { SlideHeader } from '../SlideHeader';
import { CheckCircle2 } from 'lucide-react';

interface LayoutProps {
  slide: SlideData;
}

export const AboutLayout: React.FC<LayoutProps> = ({ slide }) => {
  const { currentStepIndex } = usePresentation();

  return (
    <div className="max-w-6xl mx-auto w-full px-4 sm:px-6">
      <SlideHeader title={slide.title} subtitle={slide.subtitle} />
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center mt-6">
        <div className="lg:col-span-7 space-y-4">
          {slide.content.leadText && (
            <div className="p-5 rounded-xl bg-dark-surface1/90 border border-white/10 text-gray-200 font-light text-base md:text-lg leading-relaxed shadow-[0_20px_45px_-10px_rgba(0,0,0,0.6),0_8px_20px_rgba(0,0,0,0.4)]">
              {slide.content.leadText}
            </div>
          )}

          {slide.content.bulletPoints?.map((point, idx) => {
            const isHighlighted = currentStepIndex === idx + 1;
            return (
              <motion.div
                key={idx}
                initial={{ opacity: 0, x: -10 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ duration: 0.35, delay: idx * 0.05 }}
                className={`p-4 rounded-lg border flex items-start gap-3 transition-all ${
                  isHighlighted
                    ? 'bg-dark-surface2 border-brand/50 shadow-brand-glow ring-1 ring-brand/40'
                    : 'bg-dark-surface1 border-white/10 shadow-lg'
                }`}
              >
                <CheckCircle2 className={`w-5 h-5 mt-0.5 shrink-0 ${isHighlighted ? 'text-brand' : 'text-brand/70'}`} />
                <p className="text-sm md:text-base font-light text-gray-200">
                  {point}
                </p>
              </motion.div>
            );
          })}
        </div>

        <div className="lg:col-span-5 space-y-4">
          <div className="p-6 rounded-xl bg-dark-surface1 border border-white/10 relative overflow-hidden shadow-[0_25px_50px_-12px_rgba(0,0,0,0.7)]">
            <div className="flex items-center gap-3 mb-4">
              <img src={brandConfig.assets.logoIconMarkRed} alt="Oblivity" className="h-8 w-auto" />
              <div>
                <div className="text-xs uppercase tracking-wider text-gray-400 font-mono">Steam Release</div>
                <div className="text-base font-normal text-white">Very Positive (1,440+ reviews)</div>
              </div>
            </div>
            <div className="grid grid-cols-3 gap-3 pt-4 border-t border-white/5">
              {slide.content.metrics?.map((m, idx) => (
                <div key={idx} className="p-3 rounded-lg bg-dark-surface2/60 border border-white/5 text-center shadow-md">
                  <div className="text-xl md:text-2xl font-display font-light text-brand">{m.value}</div>
                  <div className="text-[11px] text-gray-400 font-light mt-0.5">{m.label}</div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
