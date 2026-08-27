import React, { useRef, useEffect } from 'react';
import { motion } from 'framer-motion';
import { SlideData } from '../../../config/slides.config';
import { usePresentation } from '../../../context/PresentationContext';
import { SlideHeader } from '../SlideHeader';
import { Brain, Activity, Sparkles, VolumeX, Flame, LucideIcon } from 'lucide-react';

const iconMap: Record<string, LucideIcon> = {
  Brain,
  Activity,
  Sparkles,
  Flame,
};

interface LayoutProps {
  slide: SlideData;
}

export const VideoShowcaseLayout: React.FC<LayoutProps> = ({ slide }) => {
  const { currentStepIndex } = usePresentation();
  const videoRef = useRef<HTMLVideoElement>(null);
  const bgVideoRef = useRef<HTMLVideoElement>(null);

  const videoSrc = slide.content.mediaUrl || '/assets/content/Grip Strength_1.mp4';

  useEffect(() => {
    if (videoRef.current) {
      videoRef.current.play().catch(() => {});
    }
    if (bgVideoRef.current) {
      bgVideoRef.current.play().catch(() => {});
    }
  }, [videoSrc]);

  return (
    <div className="relative max-w-6xl mx-auto w-full px-4 sm:px-6">
      {/* Ambient background glow from video */}
      <div className="absolute -inset-4 sm:-inset-8 pointer-events-none opacity-20 blur-3xl overflow-hidden -z-10 rounded-3xl">
        <video
          ref={bgVideoRef}
          src={videoSrc}
          autoPlay
          muted
          loop
          playsInline
          className="w-full h-full object-cover scale-125"
        />
      </div>

      <SlideHeader title={slide.title} subtitle={slide.subtitle} />

      {/* Main Content Grid: Video Showcase on Left, Data & Insights on Right */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-center">
        {/* Left Column: Phone / Video Frame (5 cols on large screens) */}
        <div className="lg:col-span-5 flex justify-center">
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
            className="relative w-full max-w-[280px] sm:max-w-[320px] aspect-[9/16] rounded-2xl overflow-hidden bg-dark-surface1 border border-white/15 shadow-[0_25px_60px_-15px_rgba(0,0,0,0.8)] ring-1 ring-white/10 group"
          >
            {/* Background Video */}
            <video
              ref={videoRef}
              src={videoSrc}
              autoPlay
              muted
              loop
              playsInline
              className="w-full h-full object-cover"
            />

            {/* Subtle Gradient Overlays */}
            <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-black/40 pointer-events-none" />

            {/* Top Video Status Badges */}
            <div className="absolute top-3.5 left-3.5 right-3.5 flex items-center justify-between pointer-events-none">
              <div className="flex items-center gap-1.5 px-2.5 py-1 rounded-full bg-black/60 backdrop-blur-md border border-white/15 text-[10px] font-mono text-white">
                <span className="w-2 h-2 rounded-full bg-brand animate-pulse" />
                <span>2.6M Views</span>
              </div>
              <div className="flex items-center gap-1 px-2 py-1 rounded-full bg-black/60 backdrop-blur-md border border-white/15 text-[10px] font-mono text-gray-300">
                <VolumeX className="w-3 h-3 text-gray-400" />
                <span>Muted</span>
              </div>
            </div>

            {/* Bottom Floating Pill inside Video */}
            <div className="absolute bottom-3.5 left-3.5 right-3.5 pointer-events-none">
              <div className="p-3 rounded-xl bg-black/70 backdrop-blur-md border border-white/15">
                <div className="text-[11px] font-mono text-brand font-normal uppercase tracking-wider mb-0.5">
                  Viral Case Study
                </div>
                <div className="text-xs text-white font-light line-clamp-1">
                  Biomechanical Grip Strength & Aim Mechanics
                </div>
              </div>
            </div>
          </motion.div>
        </div>

        {/* Right Column: Performance Metrics & Key Pillars (7 cols on large screens) */}
        <div className="lg:col-span-7 flex flex-col justify-center space-y-5">
          {/* 3 Metric Stat Badges */}
          <div className="grid grid-cols-3 gap-3">
            {slide.content.metrics?.map((metric, idx) => (
              <motion.div
                key={idx}
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.4, delay: idx * 0.08 }}
                className="p-3.5 sm:p-4 rounded-xl bg-dark-surface1 border border-white/10 shadow-lg text-center"
              >
                <div className="text-xl sm:text-2xl font-display font-light text-brand">
                  {metric.value}
                </div>
                <div className="text-xs text-white font-light mt-0.5">
                  {metric.label}
                </div>
                <div className="text-[10px] text-gray-400 font-mono mt-0.5 hidden sm:block">
                  {metric.detail}
                </div>
              </motion.div>
            ))}
          </div>

          {/* Lead Context */}
          {slide.content.leadText && (
            <p className="text-xs sm:text-sm text-gray-300 font-light leading-relaxed bg-dark-surface1/60 border border-white/5 p-3.5 rounded-xl">
              {slide.content.leadText}
            </p>
          )}

          {/* 3 Deep Dive Insight Pillars */}
          <div className="space-y-3">
            {slide.content.pillars?.map((pillar, idx) => {
              const isHighlighted = currentStepIndex === idx + 1;
              const Icon = iconMap[pillar.icon] || Sparkles;

              return (
                <motion.div
                  key={idx}
                  initial={{ opacity: 0, x: 15 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ duration: 0.4, delay: idx * 0.08 }}
                  className={`p-4 rounded-xl border transition-all duration-300 flex items-start gap-4 ${
                    isHighlighted
                      ? 'bg-dark-surface2 border-brand/60 shadow-brand-glow ring-1 ring-brand/40'
                      : 'bg-dark-surface1/80 border-white/10 hover:border-white/20'
                  }`}
                >
                  <div
                    className={`p-2.5 rounded-lg shrink-0 mt-0.5 transition-colors ${
                      isHighlighted
                        ? 'bg-brand text-white shadow-brand-glow'
                        : 'bg-brand-subtle text-brand border border-brand/20'
                    }`}
                  >
                    <Icon className="w-4 h-4 sm:w-5 sm:h-5" />
                  </div>

                  <div className="flex-1 min-w-0">
                    <div className="flex items-center justify-between gap-2 mb-1">
                      <h4 className="text-sm font-display font-light md:font-normal text-white">
                        {pillar.title}
                      </h4>
                      {pillar.highlight && (
                        <span className="text-[10px] font-mono uppercase tracking-wider text-brand px-2 py-0.5 rounded bg-brand/10 border border-brand/20">
                          {pillar.highlight}
                        </span>
                      )}
                    </div>
                    <p className="text-xs sm:text-xs text-gray-300 font-light leading-relaxed">
                      {pillar.description}
                    </p>
                  </div>
                </motion.div>
              );
            })}
          </div>
        </div>
      </div>
    </div>
  );
};
