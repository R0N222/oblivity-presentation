import React from 'react';
import { motion } from 'framer-motion';
import { SlideData } from '../../../config/slides.config';
import { SlideHeader } from '../SlideHeader';
import { Trophy, FlaskConical, LucideIcon } from 'lucide-react';

const iconMap: Record<string, LucideIcon> = {
  Trophy,
  FlaskConical,
};

interface LayoutProps {
  slide: SlideData;
}

export const SponsorshipLayout: React.FC<LayoutProps> = ({ slide }) => {
  const alignmentSentence =
    slide.content.alignmentSentence || 'We believe Zowie and Oblivity align exceptionally well!';
  const alignmentTags = slide.content.alignmentTags || [
    'Peripherals enthusiasts',
    'Aim nerd communities',
    'The desire to learn more about esports science',
  ];
  const containerTitle =
    slide.content.containerTitle || 'Content Collaboration & Sponsorship Ideas';
  const collaborationIdeas = slide.content.collaborationIdeas || [];

  return (
    <div className="max-w-6xl mx-auto w-full px-4 sm:px-6 flex flex-col justify-center select-none py-2">
      {/* Slide Title */}
      <SlideHeader title={slide.title} subtitle={slide.subtitle} badge={slide.badge} />

      {/* Top Element: Alignment Statement & Demographic Tags */}
      <motion.div
        initial={{ opacity: 0, y: 12 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.45, ease: [0.16, 1, 0.3, 1] }}
        className="mb-7"
      >
        {/* Statement (Single line, slightly greyish) */}
        <p className="text-base sm:text-lg md:text-xl font-display font-light text-gray-300 tracking-tight whitespace-nowrap mb-3.5">
          {alignmentSentence}
        </p>

        {/* Tags Row Below Sentence */}
        <div className="flex flex-wrap items-center gap-2 sm:gap-3">
          {alignmentTags.map((tag, idx) => (
            <div
              key={idx}
              className="px-3.5 py-1.5 rounded-full bg-white/[0.04] hover:bg-white/[0.08] border border-white/10 hover:border-brand/40 text-xs sm:text-[13px] font-sans font-light text-gray-300 transition-all duration-200 flex items-center gap-2 shadow-sm"
            >
              <span className="w-1.5 h-1.5 rounded-full bg-brand/80" />
              <span>{tag}</span>
            </div>
          ))}
        </div>
      </motion.div>

      {/* Bottom Element: Collaboration & Sponsorship Ideas Container */}
      <motion.div
        initial={{ opacity: 0, y: 15 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5, delay: 0.08, ease: [0.16, 1, 0.3, 1] }}
        className="p-6 sm:p-7 rounded-2xl bg-dark-surface1/70 border border-white/10 shadow-[0_25px_50px_-15px_rgba(0,0,0,0.7)] backdrop-blur-md relative overflow-hidden"
      >
        {/* Container Header */}
        <div className="flex items-center mb-5 border-b border-white/10 pb-3.5">
          <div className="flex items-center gap-2.5">
            <span className="w-2 h-2 rounded-full bg-brand shadow-brand-glow" />
            <h3 className="text-sm sm:text-base font-display font-normal text-white tracking-wide uppercase">
              {containerTitle}
            </h3>
          </div>
        </div>

        {/* 2 Ideas Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-5 sm:gap-6">
          {collaborationIdeas.map((idea, idx) => {
            const Icon = (idea.icon && iconMap[idea.icon]) || Trophy;

            return (
              <motion.div
                key={idx}
                initial={{ opacity: 0, y: 15 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.45, delay: 0.12 + idx * 0.08 }}
                className="p-5 sm:p-6 md:p-7 rounded-xl border flex flex-col justify-between min-h-[120px] sm:min-h-[135px] transition-all duration-300 relative group bg-black/30 hover:bg-black/45 border-white/10 hover:border-white/20 hover:shadow-lg"
              >
                <div className="flex items-center gap-4 sm:gap-5 my-auto">
                  {/* Icon */}
                  <div className="p-2.5 rounded-lg shrink-0 transition-all duration-300 bg-brand-subtle text-brand-bright border border-brand/20 group-hover:border-brand/40 group-hover:bg-brand group-hover:text-white group-hover:shadow-brand-glow">
                    <Icon className="w-4 h-4 sm:w-5 sm:h-5" />
                  </div>

                  {/* Title & Secondary Text */}
                  <div className="flex-1">
                    <h4 className="text-base sm:text-lg md:text-xl font-display font-light md:font-normal text-white leading-snug tracking-tight">
                      <span>{idea.title}</span>{' '}
                      {idea.secondaryText && (
                        <span className="text-sm sm:text-base text-gray-400 font-light font-sans inline">
                          {idea.secondaryText}
                        </span>
                      )}
                    </h4>
                  </div>
                </div>

                {/* Bottom Accent Bar */}
                <div className="h-1 w-full rounded-full mt-4 transition-all duration-300 bg-white/5 group-hover:bg-brand/60" />
              </motion.div>
            );
          })}
        </div>
      </motion.div>
    </div>
  );
};

