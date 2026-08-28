import React from 'react';
import { motion } from 'framer-motion';
import { SlideData } from '../../../config/slides.config';
import { usePresentation } from '../../../context/PresentationContext';
import { SlideHeader } from '../SlideHeader';
import { Users, Video, Trophy, Compass, LucideIcon } from 'lucide-react';

const iconMap: Record<string, LucideIcon> = {
  Users,
  Video,
  Trophy,
  Compass,
};

interface LayoutProps {
  slide: SlideData;
}

export const SponsorshipLayout: React.FC<LayoutProps> = ({ slide }) => {
  const { currentStepIndex } = usePresentation();

  return (
    <div className="max-w-6xl mx-auto w-full px-4 sm:px-6">
      <SlideHeader title={slide.title} subtitle={slide.subtitle} />
      {slide.content.leadText && (
        <div className="p-4 rounded-xl bg-dark-surface1/80 border border-white/10 text-gray-300 font-light text-sm md:text-base mb-6 shadow-lg">
          {slide.content.leadText}
        </div>
      )}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5 mt-4">
        {slide.content.pillars?.map((item, idx) => {
          const isHighlighted = currentStepIndex === idx + 1;
          const Icon = (item.icon && iconMap[item.icon]) || Trophy;
          return (
            <motion.div
              key={idx}
              initial={{ opacity: 0, y: 15 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.4, delay: idx * 0.06 }}
              className={`p-6 rounded-xl border flex flex-col justify-between min-h-[240px] transition-all shadow-[0_20px_45px_-10px_rgba(0,0,0,0.6)] ${
                isHighlighted
                  ? 'bg-dark-surface2 border-brand/60 shadow-brand-glow ring-1 ring-brand/40'
                  : 'bg-dark-surface1 border-white/10'
              }`}
            >
              <div>
                <div className="flex items-center justify-between mb-4">
                  <div className={`p-2.5 rounded-lg ${isHighlighted ? 'bg-brand text-white shadow-brand-glow' : 'bg-brand-subtle text-brand-bright border border-brand/20'}`}>
                    <Icon className="w-5 h-5" />
                  </div>
                  {item.highlight && (
                    <span className="text-[10px] uppercase font-mono px-2 py-0.5 rounded-md bg-brand-subtle text-brand-bright border border-brand/20">
                      {item.highlight}
                    </span>
                  )}
                </div>
                <h3 className="text-base font-display font-light md:font-normal text-white mb-2">{item.title}</h3>
                <p className="text-xs sm:text-sm text-gray-300 font-light leading-relaxed">{item.description}</p>
              </div>
              <div className={`h-1 w-full rounded-full mt-4 transition-all ${isHighlighted ? 'bg-brand shadow-brand-glow' : 'bg-white/10'}`} />
            </motion.div>
          );
        })}
      </div>
    </div>
  );
};
