import React from 'react';
import { motion } from 'framer-motion';
import { SlideData } from '../../../config/slides.config';
import { usePresentation } from '../../../context/PresentationContext';
import { SlideHeader } from '../SlideHeader';

interface LayoutProps {
  slide: SlideData;
}

export const SocialStatsLayout: React.FC<LayoutProps> = ({ slide }) => {
  const { currentStepIndex } = usePresentation();

  return (
    <div className="max-w-6xl mx-auto w-full px-4 sm:px-6">
      <SlideHeader title={slide.title} subtitle={slide.subtitle} />
      {/* 3 Major Channels */}
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-5 mt-6 mb-6">
        {slide.content.socialChannels?.map((ch, idx) => {
          const isHighlighted = currentStepIndex === idx + 1;
          return (
            <motion.div
              key={idx}
              initial={{ opacity: 0, y: 15 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.4, delay: idx * 0.08 }}
              className={`p-6 rounded-xl border flex flex-col justify-between min-h-[220px] transition-all relative overflow-hidden shadow-[0_20px_45px_-10px_rgba(0,0,0,0.6)] ${
                isHighlighted
                  ? 'bg-dark-surface2 border-brand/60 shadow-brand-glow ring-1 ring-brand/40'
                  : 'bg-dark-surface1 border-white/10'
              }`}
            >
              <div>
                <div className="flex items-center justify-between mb-4">
                  <span className="font-mono text-xs uppercase text-gray-300 font-normal">{ch.platform}</span>
                  <span className="text-xs text-gray-400 font-mono font-light">{ch.handle}</span>
                </div>

                <div className="text-3xl sm:text-4xl font-display font-light text-white tracking-tight mb-1">
                  {ch.views}
                </div>
                <div className="text-xs text-brand uppercase font-mono tracking-wider mb-4">Views Generated</div>

                <p className="text-xs text-gray-300 font-light leading-relaxed">{ch.highlight}</p>
              </div>

              <div className="pt-4 border-t border-white/5 flex items-center justify-between text-xs text-gray-400 font-mono">
                <span>{ch.followers} Followers</span>
                <span>{ch.videos} Videos</span>
              </div>
            </motion.div>
          );
        })}
      </div>

      {/* Global Social Metric Banner */}
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
        {slide.content.metrics?.map((m, idx) => (
          <div key={idx} className="p-4 rounded-xl bg-dark-surface1/80 border border-white/10 text-center shadow-lg">
            <div className="text-2xl font-display font-light text-brand">{m.value}</div>
            <div className="text-xs text-gray-200 font-light mt-0.5">{m.label}</div>
            <div className="text-[10px] text-gray-400 font-mono mt-0.5">{m.detail}</div>
          </div>
        ))}
      </div>
    </div>
  );
};
