import React from 'react';
import { motion } from 'framer-motion';
import { SlideData } from '../../../config/slides.config';
import { usePresentation } from '../../../context/PresentationContext';
import { SlideHeader } from '../SlideHeader';
import { CheckCircle2, Target, Play } from 'lucide-react';

interface LayoutProps {
  slide: SlideData;
}

const mockTiles = [
  {
    title: 'Valorant Ascent Retake A',
    type: 'Tactical Click-Timing',
    difficulty: 'Diamond / Immortal',
    tag: 'Tac FPS Scenario',
    color: 'from-brand/20 to-transparent'
  },
  {
    title: 'Haven Head-Angle Micro',
    type: 'Micro-Adjustments',
    difficulty: 'Immortal / Radiant',
    tag: 'Crosshair Placement',
    color: 'from-cyan-500/20 to-transparent'
  },
  {
    title: 'Fast Reflex 360 Track',
    type: 'Smooth Dynamic Tracking',
    difficulty: 'Master Tier',
    tag: 'Smoothness & Reactivity',
    color: 'from-amber-500/20 to-transparent'
  }
];

export const TilesLayout: React.FC<LayoutProps> = ({ slide }) => {
  const { currentStepIndex } = usePresentation();

  return (
    <div className="max-w-6xl mx-auto w-full px-4 sm:px-6">
      <SlideHeader title={slide.title} subtitle={slide.subtitle} />
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center mt-6">
        <div className="lg:col-span-5 space-y-4">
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

        <div className="lg:col-span-7 grid grid-cols-1 sm:grid-cols-3 gap-4">
          {mockTiles.map((tile, idx) => {
            const isHighlighted = currentStepIndex === idx + 1;
            return (
              <motion.div
                key={idx}
                initial={{ opacity: 0, y: 15 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.4, delay: idx * 0.08 }}
                className={`p-5 rounded-xl border flex flex-col justify-between min-h-[220px] relative overflow-hidden transition-all shadow-[0_20px_45px_-10px_rgba(0,0,0,0.6)] ${
                  isHighlighted
                    ? 'bg-dark-surface2 border-brand/60 shadow-brand-glow ring-1 ring-brand/40'
                    : 'bg-dark-surface1 border-white/10 hover:border-white/20'
                }`}
              >
                <div className={`absolute top-0 left-0 right-0 h-24 bg-gradient-to-b ${tile.color} pointer-events-none`} />
                <div className="relative z-10">
                  <div className="flex items-center justify-between mb-3">
                    <span className="text-[10px] font-mono px-2 py-0.5 rounded-md bg-brand-subtle text-brand-bright border border-brand/20">
                      {tile.tag}
                    </span>
                    <Target className="w-4 h-4 text-gray-400" />
                  </div>
                  <h4 className="text-base font-display font-light text-white mb-1">{tile.title}</h4>
                  <p className="text-xs text-gray-300 font-light">{tile.type}</p>
                </div>

                <div className="relative z-10 pt-4 border-t border-white/5 flex items-center justify-between text-xs text-gray-300">
                  <span>{tile.difficulty}</span>
                  <Play className="w-3.5 h-3.5 text-brand" />
                </div>
              </motion.div>
            );
          })}
        </div>
      </div>
    </div>
  );
};
