import React from 'react';
import { motion } from 'framer-motion';
import { SlideData } from '../../../config/slides.config';
import { usePresentation } from '../../../context/PresentationContext';
import { SlideHeader } from '../SlideHeader';
import { CheckCircle2, Brain } from 'lucide-react';

interface LayoutProps {
  slide: SlideData;
}

export const BigDataLayout: React.FC<LayoutProps> = ({ slide }) => {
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
          <div className="p-6 rounded-xl bg-dark-surface1 border border-white/10 space-y-5 shadow-[0_25px_50px_-12px_rgba(0,0,0,0.7)]">
            <div className="flex items-center justify-between">
              <div>
                <div className="text-xs uppercase tracking-wider text-gray-400 font-mono">Global Skill Telemetry</div>
                <div className="text-base font-normal text-white">Peer Tier Comparison Matrix</div>
              </div>
              <Brain className="w-5 h-5 text-brand" />
            </div>

            <div className="space-y-3 font-mono text-xs">
              <div>
                <div className="flex justify-between text-gray-300 mb-1">
                  <span>Overshoot Propensity</span>
                  <span className="text-emerald-400">Optimal (Top 4%)</span>
                </div>
                <div className="h-2 w-full bg-white/10 rounded-full overflow-hidden">
                  <div className="h-full bg-emerald-500 w-[92%]" />
                </div>
              </div>

              <div>
                <div className="flex justify-between text-gray-300 mb-1">
                  <span>Micro-Correction Jitter</span>
                  <span className="text-amber-400">+10% vs Diamond Tier</span>
                </div>
                <div className="h-2 w-full bg-white/10 rounded-full overflow-hidden">
                  <div className="h-full bg-amber-400 w-[65%]" />
                </div>
              </div>

              <div>
                <div className="flex justify-between text-gray-300 mb-1">
                  <span>Path Straightness Efficiency</span>
                  <span className="text-brand">94.8% Elite Match</span>
                </div>
                <div className="h-2 w-full bg-white/10 rounded-full overflow-hidden">
                  <div className="h-full bg-brand w-[94%]" />
                </div>
              </div>
            </div>

            <div className="grid grid-cols-3 gap-2 pt-3 border-t border-white/5 text-center">
              {slide.content.metrics?.map((m, idx) => (
                <div key={idx} className="p-2.5 rounded-lg bg-dark-surface2 border border-white/5 shadow-sm">
                  <div className="text-lg font-display text-brand font-light">{m.value}</div>
                  <div className="text-[10px] text-gray-400">{m.label}</div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
