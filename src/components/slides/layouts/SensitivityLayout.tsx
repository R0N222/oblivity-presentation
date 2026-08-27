import React from 'react';
import { motion } from 'framer-motion';
import { SlideData } from '../../../config/slides.config';
import { usePresentation } from '../../../context/PresentationContext';
import { SlideHeader } from '../SlideHeader';
import { CheckCircle2 } from 'lucide-react';

interface LayoutProps {
  slide: SlideData;
}

export const SensitivityLayout: React.FC<LayoutProps> = ({ slide }) => {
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
          {slide.content.bulletPoints?.map((pt, idx) => {
            const isHighlighted = currentStepIndex === idx + 1;
            return (
              <motion.div
                key={idx}
                initial={{ opacity: 0, x: -10 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ duration: 0.35, delay: idx * 0.05 }}
                className={`p-3.5 rounded-lg border flex items-start gap-3 transition-all ${
                  isHighlighted
                    ? 'bg-dark-surface2 border-brand/50 shadow-brand-glow ring-1 ring-brand/40'
                    : 'bg-dark-surface1 border-white/10 shadow-md'
                }`}
              >
                <CheckCircle2 className={`w-4 h-4 mt-0.5 shrink-0 ${isHighlighted ? 'text-brand' : 'text-brand/70'}`} />
                <span className="text-sm font-light text-gray-200">{pt}</span>
              </motion.div>
            );
          })}
        </div>

        <div className="lg:col-span-6 space-y-4">
          {/* Sensitivity Bell Curve Graphic */}
          <div className="p-6 rounded-xl bg-dark-surface1 border border-white/10 space-y-5 shadow-[0_25px_50px_-12px_rgba(0,0,0,0.7)]">
            <div className="flex items-center justify-between">
              <div>
                <div className="text-xs uppercase tracking-wider text-gray-400 font-mono">Biomechanical Optimization</div>
                <div className="text-base font-normal text-white">Dynamic Sensitivity Distribution</div>
              </div>
              <span className="px-2.5 py-1 rounded-md bg-brand-subtle text-brand-bright font-mono text-xs border border-brand/30">
                Optimal eDPI: 248
              </span>
            </div>

            {/* Graphical curve bars */}
            <div className="h-40 w-full flex items-end justify-between gap-1 pt-6 px-2 border-b border-white/10">
              {[20, 32, 45, 62, 85, 98, 92, 74, 52, 38, 25, 14].map((val, idx) => {
                const isPeak = idx === 5;
                return (
                  <div key={idx} className="flex-1 flex flex-col items-center gap-1.5 h-full justify-end group">
                    <div
                      className={`w-full rounded-t-sm transition-all duration-500 ${
                        isPeak
                          ? 'bg-brand shadow-brand-glow'
                          : 'bg-white/15 hover:bg-white/30'
                      }`}
                      style={{ height: `${val}%` }}
                    />
                    <span className="text-[9px] font-mono text-gray-500">{160 + idx * 25}</span>
                  </div>
                );
              })}
            </div>

            <div className="flex items-center justify-between text-xs font-mono text-gray-400 pt-1">
              <span>Low Sensitivity Range</span>
              <span className="text-brand">Peak Consistency Center</span>
              <span>High Sensitivity Range</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
