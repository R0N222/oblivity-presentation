import React from 'react';
import { motion } from 'framer-motion';
import { SlideData } from '../../config/slides.config';
import { brandConfig } from '../../config/brand.config';
import { usePresentation } from '../../context/PresentationContext';
import { ArrowRight, Sparkles, Compass, Crosshair, Bot, Share2, Target, Zap } from 'lucide-react';
import { ContentCreationHero } from './layouts/ContentCreationHero';
import { AimTrackerHeroLayout } from './layouts/AimTrackerHeroLayout';
import { OblivityCoachHeroLayout } from './layouts/OblivityCoachHeroLayout';

interface SlideProps {
  slide: SlideData;
}

const segmentIconMap: Record<string, any> = {
  'hero-front': Sparkles,
  'hero-aim-tracker': Crosshair,
  'hero-oblivity-coach': Bot,
  'hero-social-media': Share2,
};

export const HeroSlide: React.FC<SlideProps> = ({ slide }) => {
  const { currentStepIndex, nextStepOrSlide, goToSlide, slides } = usePresentation();
  const isFront = slide.content.heroVariant === 'front' || !slide.segmentNumber;
  const SegmentIcon = segmentIconMap[slide.id] || Compass;

  // Dedicated Aim Tracker Hero Slide with 2x2 Image Grid & Floating Studio Canvas
  if (slide.id === 'hero-aim-tracker' || slide.layout === 'aim-tracker-hero') {
    return <AimTrackerHeroLayout slide={slide} />;
  }

  // Dedicated Content Creation Hero Slide with Multi-Row Infinite Moving Thumbnail Carousels
  if (slide.id === 'hero-social-media' || slide.layout === 'content-creation-hero') {
    return <ContentCreationHero slide={slide} />;
  }

  // Dedicated Oblivity Coach Hero Slide with Full-Bleed Borderless Canvas & Smooth Color Waves
  if (slide.id === 'hero-oblivity-coach' || slide.layout === 'coach-hero') {
    return <OblivityCoachHeroLayout slide={slide} />;
  }

  // Front Hero Slide (Slide 1) - Borderless Floating Canvas with Strong Studio Drop Shadow
  if (isFront) {
    const agendaColumns = [
      {
        title: '01. OBLIVITY 1.0',
        items: ['About Us', 'Aim Trainer', 'Sensitivity Finder'],
        targetSlideId: 'about-oblivity',
        fallbackIndex: 1,
      },
      {
        title: '02. AIM TRACKER',
        items: ['Image Interpretation Pipeline', 'Mechanical Performance Stats'],
        targetSlideId: 'hero-aim-tracker',
        fallbackIndex: 5,
      },
      {
        title: '03. OBLIVITY COACH',
        items: ['Next Gen Aim Trainer', 'Individual Aim Training Journey', 'Big Data'],
        targetSlideId: 'hero-oblivity-coach',
        fallbackIndex: 8,
      },
      {
        title: '04. CONTENT & MEDIA PLATFORM',
        items: ['Oblivitys Reach', 'Case Study Projects', 'Zowie & Oblivity Collaboration'],
        targetSlideId: 'hero-social-media',
        fallbackIndex: 15,
      }
    ];

    return (
      <div className="relative w-full max-w-6xl mx-auto h-[78vh] rounded-xl overflow-hidden shadow-[0_45px_110px_-20px_rgba(0,0,0,0.88),0_25px_55px_-10px_rgba(0,0,0,0.65)] flex flex-col justify-between p-6 sm:p-10 select-none bg-dark-canvas">
        {/* Background Artwork (OblivityHero1) - Crisp & Bright with Zero Red Glow */}
        <div className="absolute inset-0 z-0 overflow-hidden">
          <img
            src={brandConfig.assets.targetEnvironment}
            alt="Oblivity Hero Background"
            className="w-full h-full object-cover object-center transform scale-100 filter brightness-[1.04] contrast-[1.06] saturate-[1.08]"
          />
          
          {/* Gentle Top Vignette for Header Legibility */}
          <div className="absolute top-0 inset-x-0 h-32 bg-gradient-to-b from-black/55 via-black/20 to-transparent pointer-events-none" />

          {/* Smooth Bottom Gradient Base for Editorial Columns */}
          <div className="absolute bottom-0 inset-x-0 h-72 bg-gradient-to-t from-[#0E1117] via-[#0E1117]/85 via-45% to-transparent pointer-events-none" />
        </div>

        {/* Center: Bright White Oblivity Logo Text with Crisp Studio Drop Shadow & Subtle Left-Center Specular Shine */}
        <motion.div
          initial={{ opacity: 0, scale: 0.95, y: 10 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          transition={{ duration: 0.7, ease: [0.16, 1, 0.3, 1] }}
          className="relative z-10 w-full flex flex-col items-center justify-center text-center my-auto py-4"
        >
          <div className="relative group cursor-default translate-y-12 sm:translate-y-18 inline-block opacity-85">
            {/* 0. Studio Drop Shadow Silhouette Layer (Unmasked to Guarantee Zero Box Artifact) */}
            <img
              src={brandConfig.assets.logoWordmarkWhite}
              alt=""
              aria-hidden="true"
              className="h-12 sm:h-16 md:h-20 lg:h-24 w-auto object-contain select-none absolute inset-0 z-0 pointer-events-none"
              style={{
                filter: 'brightness(0) drop-shadow(0 3px 8px rgba(0,0,0,0.80)) drop-shadow(0 8px 24px rgba(0,0,0,0.72)) drop-shadow(0 20px 55px rgba(0,0,0,0.60))',
                opacity: 0.95,
              }}
            />

            {/* 1. Core Sharp White Text Layer (Crisp letterforms with gentle transition at outer tips) */}
            <img
              src={brandConfig.assets.logoWordmarkWhite}
              alt="Oblivity"
              className="h-12 sm:h-16 md:h-20 lg:h-24 w-auto object-contain select-none relative z-10"
              style={{
                filter: 'brightness(0) invert(1)',
                maskImage: 'linear-gradient(to right, rgba(0,0,0,0.65) 0%, rgba(0,0,0,0.9) 6%, rgba(0,0,0,1) 12%, rgba(0,0,0,1) 84%, rgba(0,0,0,0.8) 92%, rgba(0,0,0,0.4) 100%)',
                WebkitMaskImage: 'linear-gradient(to right, rgba(0,0,0,0.65) 0%, rgba(0,0,0,0.9) 6%, rgba(0,0,0,1) 12%, rgba(0,0,0,1) 84%, rgba(0,0,0,0.8) 92%, rgba(0,0,0,0.4) 100%)',
              }}
            />

            {/* 2. Optical Blurred Edge Layer (Subtler on left 'o', stronger on right 'y') */}
            <img
              src={brandConfig.assets.logoWordmarkWhite}
              alt=""
              aria-hidden="true"
              className="h-12 sm:h-16 md:h-20 lg:h-24 w-auto object-contain select-none absolute inset-0 z-10 pointer-events-none"
              style={{
                opacity: 0.60,
                filter: 'brightness(0) invert(1) blur(0.95px)',
                maskImage: 'linear-gradient(to right, rgba(0,0,0,0.5) 0%, rgba(0,0,0,0.3) 6%, rgba(0,0,0,0) 14%, rgba(0,0,0,0) 82%, rgba(0,0,0,0.7) 92%, rgba(0,0,0,1) 100%)',
                WebkitMaskImage: 'linear-gradient(to right, rgba(0,0,0,0.5) 0%, rgba(0,0,0,0.3) 6%, rgba(0,0,0,0) 14%, rgba(0,0,0,0) 82%, rgba(0,0,0,0.7) 92%, rgba(0,0,0,1) 100%)',
              }}
            />

            {/* 3. Speed Ghost Trail - Left Outer Edge ('o', reduced subtlety) */}
            <img
              src={brandConfig.assets.logoWordmarkWhite}
              alt=""
              aria-hidden="true"
              className="h-12 sm:h-16 md:h-20 lg:h-24 w-auto object-contain select-none absolute inset-0 z-10 pointer-events-none -translate-x-0.5 sm:-translate-x-1"
              style={{
                opacity: 0.18,
                filter: 'brightness(0) invert(1) blur(0.9px)',
                maskImage: 'linear-gradient(to right, rgba(0,0,0,1) 0%, rgba(0,0,0,0.4) 6%, rgba(0,0,0,0) 14%)',
                WebkitMaskImage: 'linear-gradient(to right, rgba(0,0,0,1) 0%, rgba(0,0,0,0.4) 6%, rgba(0,0,0,0) 14%)',
              }}
            />

            {/* 4. Speed Ghost Trail - Right Outer Edge ('y') */}
            <img
              src={brandConfig.assets.logoWordmarkWhite}
              alt=""
              aria-hidden="true"
              className="h-12 sm:h-16 md:h-20 lg:h-24 w-auto object-contain select-none absolute inset-0 z-10 pointer-events-none translate-x-1 sm:translate-x-1.5"
              style={{
                opacity: 0.26,
                filter: 'brightness(0) invert(1) blur(1.2px)',
                maskImage: 'linear-gradient(to left, rgba(0,0,0,1) 0%, rgba(0,0,0,0.5) 8%, rgba(0,0,0,0) 18%)',
                WebkitMaskImage: 'linear-gradient(to left, rgba(0,0,0,1) 0%, rgba(0,0,0,0.5) 8%, rgba(0,0,0,0) 18%)',
              }}
            />

            {/* 5. Shine Layer: Balanced Specular Gleam on left-center (33%) */}
            <img
              src={brandConfig.assets.logoWordmarkWhite}
              alt=""
              aria-hidden="true"
              className="h-12 sm:h-16 md:h-20 lg:h-24 w-auto object-contain select-none absolute inset-0 z-20 pointer-events-none"
              style={{
                opacity: 0.75,
                filter: 'brightness(0) invert(1) drop-shadow(0 0 2.5px rgba(255,255,255,0.90))',
                maskImage: 'linear-gradient(to right, rgba(0,0,0,0) 10%, rgba(0,0,0,0.65) 22%, rgba(0,0,0,1) 33%, rgba(0,0,0,0.65) 44%, rgba(0,0,0,0) 58%)',
                WebkitMaskImage: 'linear-gradient(to right, rgba(0,0,0,0) 10%, rgba(0,0,0,0.65) 22%, rgba(0,0,0,1) 33%, rgba(0,0,0,0.65) 44%, rgba(0,0,0,0) 58%)',
                mixBlendMode: 'screen',
              }}
            />
          </div>
        </motion.div>

        {/* Bottom Section: Editorial Columns & Action Pill */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.25 }}
          className="relative z-10 w-full pt-4"
        >
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4 sm:gap-6 pb-4">
            {agendaColumns.map((col, idx) => (
              <div 
                key={idx} 
                onClick={(e) => {
                  e.stopPropagation();
                  const targetIdx = slides.findIndex((s) => s.id === col.targetSlideId);
                  goToSlide(targetIdx !== -1 ? targetIdx : col.fallbackIndex, 0);
                }}
                className="group cursor-pointer space-y-1.5"
              >
                <div className="flex items-center justify-between pb-1.5 border-b border-white/20 group-hover:border-brand/60 transition-colors">
                  <span className="font-mono text-[11px] sm:text-xs text-gray-200 font-normal uppercase tracking-wider group-hover:text-white transition-colors">
                    {col.title}
                  </span>
                </div>
                <div className="space-y-0.5">
                  {col.items.map((item, itemIdx) => (
                    <div key={itemIdx} className="text-[11px] sm:text-xs text-gray-400 font-light group-hover:text-gray-200 transition-colors">
                      {item}
                    </div>
                  ))}
                </div>
              </div>
            ))}
          </div>

          {/* Bottom Action Row */}
          <div className="pt-3 border-t border-white/10 flex items-center justify-end">
            <button
              onClick={(e) => {
                e.stopPropagation();
                nextStepOrSlide();
              }}
              className="inline-flex items-center gap-2 px-5 py-2.5 rounded-lg bg-white/10 hover:bg-brand text-white border border-white/20 hover:border-brand text-xs font-normal transition-all duration-200 backdrop-blur-md shadow-lg hover:shadow-brand-glow hover:scale-105 active:scale-95"
            >
              <span>{slide.content.ctaButtonText || 'Begin Presentation'}</span>
              <ArrowRight className="w-3.5 h-3.5" />
            </button>
          </div>
        </motion.div>
      </div>
    );
  }

  // Segment Hero Slides (Segment 02, 03, 04 Dividers) - Borderless with Deep Studio Shadow
  return (
    <div className="relative w-full max-w-5xl mx-auto min-h-[62vh] rounded-xl overflow-hidden shadow-[0_45px_110px_-20px_rgba(0,0,0,0.88),0_25px_55px_-10px_rgba(0,0,0,0.65)] flex flex-col items-center justify-center text-center p-8 sm:p-12 select-none bg-[#12151D]">
      {/* Background Subtle Depth */}
      <div className="absolute inset-0 bg-gradient-to-b from-white/[0.03] to-transparent pointer-events-none" />

      {/* Main Logo & Title Block */}
      <motion.div
        initial={{ opacity: 0, scale: 0.94, y: 20 }}
        animate={{ opacity: 1, scale: 1, y: 0 }}
        transition={{ duration: 0.65, ease: [0.16, 1, 0.3, 1] }}
        className="relative z-10 flex flex-col items-center mb-6"
      >
        <div className="mb-4 flex items-center gap-3">
          <img
            src={brandConfig.assets.logoIconMarkRed}
            alt="Oblivity"
            className="h-10 md:h-12 w-auto object-contain drop-shadow-[0_8px_20px_rgba(250,20,47,0.4)]"
          />
        </div>
        
        <h1 className="text-4xl sm:text-5xl md:text-7xl font-display font-light tracking-tight text-white/95 leading-tight">
          {slide.title}
        </h1>
      </motion.div>

      {/* Subtitle & Action Block */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
        className="relative z-10 space-y-6 max-w-2xl"
      >
        {slide.subtitle && (
          <p className="text-lg sm:text-xl md:text-2xl text-gray-300 font-light leading-relaxed">
            {slide.subtitle}
          </p>
        )}

        {slide.content.tagline && (
          <div className="inline-block px-4 py-1.5 rounded-lg bg-dark-surface2/90 border border-white/10 text-xs sm:text-sm font-mono font-light tracking-wider text-brand-bright shadow-sm">
            {slide.content.tagline}
          </div>
        )}

        <div className="pt-4">
          <button
            onClick={(e) => {
              e.stopPropagation();
              nextStepOrSlide();
            }}
            className="inline-flex items-center gap-2.5 px-6 py-3 rounded-lg bg-brand hover:bg-brand-bright text-white font-normal text-sm transition-all duration-200 shadow-brand-glow hover:scale-105 active:scale-95"
          >
            <span>{slide.content.ctaButtonText || 'Continue to Segment'}</span>
            <ArrowRight className="w-4 h-4" />
          </button>
        </div>
      </motion.div>
    </div>
  );
};
