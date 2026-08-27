import React from 'react';
import { motion } from 'framer-motion';
import { SlideData } from '../../../config/slides.config';
import { usePresentation } from '../../../context/PresentationContext';
import { SlideHeader } from '../SlideHeader';
import { ArrowRight } from 'lucide-react';

interface LayoutProps {
  slide: SlideData;
}

export const TechPipelineLayout: React.FC<LayoutProps> = ({ slide }) => {
  const { currentStepIndex } = usePresentation();

  return (
    <div className="max-w-6xl mx-auto w-full px-4 sm:px-6">
      <SlideHeader title={slide.title} subtitle={slide.subtitle} />
      {slide.content.leadText && (
        <div className="p-4 rounded-xl bg-dark-surface1/80 border border-white/10 text-gray-300 font-light text-sm md:text-base mb-6 shadow-lg">
          {slide.content.leadText}
        </div>
      )}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 mt-4">
        {slide.content.pipelineSteps?.map((step, idx) => {
          const isHighlighted = currentStepIndex === idx + 1;
          return (
            <motion.div
              key={idx}
              initial={{ opacity: 0, y: 15 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.4, delay: idx * 0.06 }}
              className={`p-6 rounded-xl border flex flex-col justify-between min-h-[220px] transition-all relative shadow-[0_20px_45px_-10px_rgba(0,0,0,0.6)] ${
                isHighlighted
                  ? 'bg-dark-surface2 border-brand/60 shadow-brand-glow ring-1 ring-brand/40'
                  : 'bg-dark-surface1 border-white/10'
              }`}
            >
              <div>
                <div className="flex items-center justify-between mb-4">
                  <span className="font-mono text-xs px-2.5 py-1 rounded-md bg-brand-subtle text-brand-bright border border-brand/20">
                    STEP {step.step}
                  </span>
                  <span className="text-[10px] text-gray-400 uppercase font-mono">{step.tag}</span>
                </div>
                <h3 className="text-base font-display font-light md:font-normal text-white mb-2">{step.title}</h3>
                <p className="text-xs text-gray-300 font-light leading-relaxed">{step.description}</p>
              </div>
              <div className="pt-4 border-t border-white/5 flex items-center gap-2 text-xs text-brand font-mono">
                <span>Roboflow CV Pipeline</span>
                <ArrowRight className="w-3.5 h-3.5" />
              </div>
            </motion.div>
          );
        })}
      </div>
    </div>
  );
};
