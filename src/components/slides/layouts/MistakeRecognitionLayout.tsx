import React from 'react';
import { motion } from 'framer-motion';
import { SlideData } from '../../../config/slides.config';
import { usePresentation } from '../../../context/PresentationContext';
import { SlideHeader } from '../SlideHeader';
import { CheckCircle2, Bot, Play } from 'lucide-react';

interface LayoutProps {
  slide: SlideData;
}

export const MistakeRecognitionLayout: React.FC<LayoutProps> = ({ slide }) => {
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
          {/* Coach Diagnostic Alert Card Mockup */}
          <div className="p-6 rounded-xl bg-dark-surface1 border border-brand/40 shadow-[0_25px_50px_-12px_rgba(0,0,0,0.7)] space-y-4 relative overflow-hidden">
            <div className="flex items-start gap-3.5">
              <div className="p-2 rounded-lg bg-brand text-white shadow-sm shrink-0">
                <Bot className="w-5 h-5" />
              </div>
              <div>
                <div className="flex items-center gap-2">
                  <span className="text-xs uppercase font-mono tracking-wider text-brand-bright">AI Coach Diagnosis</span>
                  <span className="text-[10px] px-2 py-0.5 rounded bg-brand/20 text-brand">Actionable</span>
                </div>
                <h4 className="text-base font-normal text-white mt-1">
                  "We noticed consistent undershooting on wide left flicks (+12% vs skill tier)."
                </h4>
              </div>
            </div>

            <div className="p-3.5 rounded-lg bg-dark-surface2 border border-white/5 space-y-2">
              <div className="flex items-center justify-between text-xs text-gray-300">
                <span>Replay Round 04 (Missed Target):</span>
                <span className="font-mono text-brand">Delta: -14px undershoot</span>
              </div>
              <div className="h-1.5 w-full bg-white/10 rounded-full overflow-hidden">
                <div className="h-full bg-brand w-3/4 rounded-full" />
              </div>
            </div>

            <div className="pt-2 flex items-center justify-between">
              <span className="text-xs text-gray-300 font-light">3 Corrective Drills Injected</span>
              <button className="px-3.5 py-1.5 rounded-md bg-brand hover:bg-brand-bright text-white text-xs font-normal transition-all flex items-center gap-1.5 shadow-md">
                <span>Replay Round</span>
                <Play className="w-3 h-3" />
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
