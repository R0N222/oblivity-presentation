import React from 'react';
import { motion } from 'framer-motion';
import { SlideData } from '../../../config/slides.config';
import { usePresentation } from '../../../context/PresentationContext';
import { SlideHeader } from '../SlideHeader';
import { CheckCircle2 } from 'lucide-react';

interface LayoutProps {
  slide: SlideData;
}

const pathNodes = [
  { name: 'Unit 1: Click-Timing & Stoppage', status: 'Mastered', stars: '3/3' },
  { name: 'Unit 2: Micro-Adjustment Rectification', status: 'In Progress', stars: '2/3' },
  { name: 'Unit 3: High-Velocity Target Tracking', status: 'Adaptive Branch', stars: '1/3' },
  { name: 'Unit 4: Dynamic Tactical Arena', status: 'Tier Boss', stars: 'Locked' }
];

export const TrainingPathLayout: React.FC<LayoutProps> = ({ slide }) => {
  const { currentStepIndex } = usePresentation();

  return (
    <div className="max-w-6xl mx-auto w-full px-4 sm:px-6">
      <SlideHeader title={slide.title} subtitle={slide.subtitle} />
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center mt-6">
        <div className="lg:col-span-6 space-y-4">
          {slide.content.leadText && (
            <div className="p-5 rounded-xl bg-dark-surface1 border border-white/10 text-gray-200 font-light text-base leading-relaxed shadow-[0_20px_45px_-10px_rgba(0,0,0,0.6)]">
              {slide.content.leadText}
            </div>
          )}
          {slide.content.bulletPoints?.map((pt, idx) => (
            <div key={idx} className="flex items-start gap-3 p-3.5 rounded-lg bg-dark-surface1/80 border border-white/10 shadow-md">
              <CheckCircle2 className="w-4 h-4 text-brand mt-0.5 shrink-0" />
              <span className="text-sm text-gray-200 font-light">{pt}</span>
            </div>
          ))}
        </div>

        <div className="lg:col-span-6 space-y-3">
          {pathNodes.map((node, idx) => {
            const isHighlighted = currentStepIndex === idx + 1;
            return (
              <motion.div
                key={idx}
                initial={{ opacity: 0, x: 15 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ duration: 0.35, delay: idx * 0.06 }}
                className={`p-4 rounded-xl border flex items-center justify-between transition-all shadow-[0_15px_35px_-8px_rgba(0,0,0,0.6)] ${
                  isHighlighted
                    ? 'bg-dark-surface2 border-brand/60 shadow-brand-glow ring-1 ring-brand/40'
                    : 'bg-dark-surface1 border-white/10'
                }`}
              >
                <div className="flex items-center gap-3.5">
                  <div className={`w-9 h-9 rounded-lg flex items-center justify-center font-mono text-xs ${
                    isHighlighted ? 'bg-brand text-white shadow-brand-glow' : 'bg-brand-subtle text-brand border border-brand/20'
                  }`}>
                    0{idx + 1}
                  </div>
                  <div>
                    <h4 className="text-sm font-display font-light text-white">{node.name}</h4>
                    <p className="text-xs text-gray-300 font-light">{node.status}</p>
                  </div>
                </div>
                <span className="font-mono text-xs px-2.5 py-1 rounded-md bg-white/5 text-gray-300 border border-white/5">
                  {node.stars}
                </span>
              </motion.div>
            );
          })}
        </div>
      </div>
    </div>
  );
};
