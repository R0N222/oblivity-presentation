import React from 'react';
import { motion } from 'framer-motion';
import { SlideData } from '../../../config/slides.config';
import { usePresentation } from '../../../context/PresentationContext';
import { ArrowRight } from 'lucide-react';

// 4 Hero Images for Aim Tracker (2x2 Grid)
import clipGridImg from '../../../assets/AimTracker Hero/media_1787872735026.png';
import cvDetectionImg from '../../../assets/AimTracker Hero/media_1787872735039.png';
import aimVectorImg from '../../../assets/AimTracker Hero/media_1787872735058.png';
import scatterChartImg from '../../../assets/AimTracker Hero/media_1787872735080.png';

interface AimTrackerHeroLayoutProps {
  slide: SlideData;
}

export const AimTrackerHeroLayout: React.FC<AimTrackerHeroLayoutProps> = ({ slide }) => {
  const { nextStepOrSlide } = usePresentation();

  return (
    <div className="relative w-full max-w-6xl mx-auto h-[78vh] rounded-xl overflow-hidden shadow-[0_45px_110px_-20px_rgba(0,0,0,0.88),0_25px_55px_-10px_rgba(0,0,0,0.65)] flex flex-col justify-between p-6 sm:p-10 select-none bg-dark-canvas">
      {/* 2x2 Image Grid Background Canvas */}
      <div className="absolute inset-0 z-0 overflow-hidden">
        <div className="grid grid-cols-2 grid-rows-2 w-full h-full gap-1 bg-[#0A0C10]">
          {/* Top-Left: Clip Selection & Dataset Grid */}
          <div className="relative w-full h-full overflow-hidden bg-dark-surface1">
            <img
              src={clipGridImg}
              alt="Clip Selection Grid"
              className="w-full h-full object-cover object-center filter brightness-[0.96] contrast-[1.06]"
            />
            <div className="absolute inset-0 ring-1 ring-inset ring-white/[0.08] pointer-events-none" />
          </div>

          {/* Top-Right: Computer Vision AI Detection Overlay */}
          <div className="relative w-full h-full overflow-hidden bg-dark-surface1">
            <img
              src={cvDetectionImg}
              alt="Computer Vision Hitbox Detection"
              className="w-full h-full object-cover object-center filter brightness-[0.98] contrast-[1.06]"
            />
            <div className="absolute inset-0 ring-1 ring-inset ring-white/[0.08] pointer-events-none" />
          </div>

          {/* Bottom-Left: In-Game Targeting & Crosshair Path */}
          <div className="relative w-full h-full overflow-hidden bg-dark-surface1">
            <img
              src={aimVectorImg}
              alt="Aim Trajectory and Target Vector"
              className="w-full h-full object-cover object-center filter brightness-[0.98] contrast-[1.06]"
            />
            <div className="absolute inset-0 ring-1 ring-inset ring-white/[0.08] pointer-events-none" />
          </div>

          {/* Bottom-Right: Aim Data Scatter Plot Performance Chart */}
          <div className="relative w-full h-full overflow-hidden bg-dark-surface1">
            <img
              src={scatterChartImg}
              alt="Aim Data Scatter Plot"
              className="w-full h-full object-cover object-center filter brightness-[1.02] contrast-[1.08]"
            />
            <div className="absolute inset-0 ring-1 ring-inset ring-white/[0.08] pointer-events-none" />
          </div>
        </div>

        {/* Gentle Top Vignette for Visual Framing */}
        <div className="absolute top-0 inset-x-0 h-24 bg-gradient-to-b from-black/50 via-black/15 to-transparent pointer-events-none" />

        {/* Subtle Radial Vignette for Center Blending */}
        <div
          className="absolute inset-0 pointer-events-none"
          style={{
            background:
              'radial-gradient(ellipse at center, rgba(14, 17, 23, 0.2) 0%, rgba(14, 17, 23, 0.5) 60%, rgba(14, 17, 23, 0.88) 100%)',
          }}
        />

        {/* Smooth Bottom Gradient Fade under the title and action row */}
        <div className="absolute bottom-0 inset-x-0 h-72 sm:h-80 bg-gradient-to-t from-[#0E1117] via-[#0E1117]/90 via-50% to-transparent pointer-events-none" />
      </div>

      {/* Spacer to push content towards the bottom mid */}
      <div className="relative z-10 w-full" />

      {/* Bottom Mid: Aim Tracker Header & Red Tagline Box */}
      <motion.div
        initial={{ opacity: 0, scale: 0.96, y: 15 }}
        animate={{ opacity: 1, scale: 1, y: 0 }}
        transition={{ duration: 0.65, ease: [0.16, 1, 0.3, 1] }}
        className="relative z-10 w-full flex flex-col items-center justify-center text-center my-auto pt-8 sm:pt-12 md:pt-14 -translate-y-3 sm:-translate-y-5 pb-2"
      >
        {/* Title (+15% scale) */}
        <h1
          className="text-5xl sm:text-6xl md:text-7xl lg:text-8xl font-display font-light tracking-tight text-white leading-tight"
          style={{
            filter:
              'drop-shadow(0 4px 12px rgba(0,0,0,0.95)) drop-shadow(0 12px 32px rgba(0,0,0,0.88)) drop-shadow(0 24px 60px rgba(0,0,0,0.80))',
          }}
        >
          <span className="text-[1.09em] font-normal text-white inline-block mr-2 sm:mr-3">Aim</span>
          <span className="font-light text-white/90">Tracker</span>
        </h1>

        {/* Red Text in Box (+15% scale) */}
        {(slide.content?.tagline || 'Video input -> Interpretation -> Aim Mechanics Performance Data') && (
          <div className="mt-3.5 sm:mt-4 inline-block px-3.5 sm:px-4.5 py-1.5 sm:py-2 rounded-md bg-[#0E1117]/85 backdrop-blur-md border border-brand/30 text-xs sm:text-[13px] md:text-sm font-mono font-medium tracking-wide text-brand-bright drop-shadow-[0_0_12px_rgba(250,20,79,0.25)] shadow-md">
            {slide.content?.tagline || 'Video input -> Interpretation -> Aim Mechanics Performance Data'}
          </div>
        )}
      </motion.div>

      {/* Bottom Action Row */}
      <motion.div
        initial={{ opacity: 0, y: 15 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5, delay: 0.2 }}
        className="relative z-10 w-full flex items-center justify-end pt-2"
      >
        <button
          onClick={(e) => {
            e.stopPropagation();
            nextStepOrSlide();
          }}
          className="inline-flex items-center gap-2 px-5 py-2.5 rounded-lg bg-white/10 hover:bg-brand text-white border border-white/20 hover:border-brand text-xs font-normal transition-all duration-200 backdrop-blur-md shadow-lg hover:shadow-brand-glow hover:scale-105 active:scale-95"
        >
          <span>{slide.content?.ctaButtonText || 'Explore Aim Tracker'}</span>
          <ArrowRight className="w-3.5 h-3.5" />
        </button>
      </motion.div>
    </div>
  );
};
