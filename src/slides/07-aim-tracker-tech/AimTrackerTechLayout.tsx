import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { SlideData } from '../../types/slide';
import { SlideHeader } from '../../components/slides/SlideHeader';

// Main overview diagram
import detectionOverviewImg from '../../assets/AimTracker/aim-tracker-detection.png';

// 3 cycling images for Player Detection
import molotovImg from '../../assets/AimTracker/aim-tracker-molotov-detection.png';
import sniperImg from '../../assets/AimTracker/aim-tracker-sniper-detection.png';
import annotationImg from '../../assets/AimTracker/aim-tracker-annotation-editor.png';

interface LayoutProps {
  slide: SlideData;
}

const playerCarouselImages = [
  {
    src: molotovImg,
    alt: 'Occlusion & Fire Player Detection',
  },
  {
    src: sniperImg,
    alt: 'Sniper Scope Detection',
  },
  {
    src: annotationImg,
    alt: 'Annotation Editor Ground-Truth Labels',
  },
];

export const AimTrackerTechLayout: React.FC<LayoutProps> = ({ slide }) => {
  const [currentImageIdx, setCurrentImageIdx] = useState(0);

  // Auto-cycle the 3 images every 3 seconds
  useEffect(() => {
    const timer = setInterval(() => {
      setCurrentImageIdx((prev) => (prev + 1) % playerCarouselImages.length);
    }, 3000);

    return () => clearInterval(timer);
  }, []);

  const systems = slide.content.detectionSystems || [
    {
      id: 'player-detection',
      title: 'Player Detection',
      color: '#FA145F',
      description: 'Detects T, CT, corpses, and player heads frame-by-frame.',
    },
    {
      id: 'team-detection',
      title: 'Team Detection',
      color: '#14FA17',
      description: 'Interprets the HUD to understand whether T or CT is the enemy.',
    },
    {
      id: 'kill-death-detection',
      title: 'Kill & Death Detection',
      color: '#FAE314',
      description: 'Kill animations identify when a duel was successful.',
    },
    {
      id: 'shot-detection',
      title: 'Shot Detection',
      color: '#1436FA',
      description: 'Shots are detected through real-time changes in the ammo counter.',
    },
  ];

  const playerSystem = systems[0];
  const otherSystems = systems.slice(1);

  return (
    <div className="w-full max-w-[1760px] mx-auto px-4 sm:px-8 lg:px-12 relative pt-2 sm:pt-3 select-none">
      {/* Top Left: Slide Header */}
      <div className="space-y-1.5 mb-3 sm:mb-4">
        <h2 className="text-2xl sm:text-3xl md:text-5xl font-display font-light md:font-normal tracking-tight text-white leading-tight">
          {slide.title}
        </h2>
        {slide.subtitle && (
          <p className="text-sm sm:text-base md:text-lg text-gray-400 font-light leading-relaxed max-w-4xl">
            {slide.subtitle}
          </p>
        )}
      </div>

      {/* Main Grid: Left Main Graphic + Right System Modules */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-8 items-center">
        {/* Left Column (Primary Focus): Scaled up Aim Tracker Main CV Graphic */}
        <motion.div
          initial={{ opacity: 0, scale: 0.98, y: 10 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
          className="lg:col-span-7 xl:col-span-7 flex items-center justify-center relative w-full -mt-2 lg:-mt-4 xl:-mt-6"
        >
          <img
            src={detectionOverviewImg}
            alt="Aim Tracker Multi-System Computer Vision Architecture"
            className="w-full max-w-[1200px] 2xl:max-w-[1350px] h-auto max-h-[80vh] lg:max-h-[85vh] xl:max-h-[90vh] object-contain drop-shadow-[0_25px_60px_rgba(0,0,0,0.85)] select-none pointer-events-none scale-100 lg:scale-[1.10] xl:scale-[1.15] origin-center"
          />
        </motion.div>

        {/* Right Column: Moved further up and nicely balanced */}
        <div className="lg:col-span-5 xl:col-span-5 w-full flex flex-col gap-2.5 sm:gap-3 z-20 -mt-6 lg:-mt-16 xl:-mt-20 2xl:-mt-24 max-w-lg lg:-translate-x-3 xl:-translate-x-6">
          {/* Top Element (Player Detection - #FA145F): Expanded Card with 16:9 3s Cycling Carousel */}
          <motion.div
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.4, delay: 0.05 }}
            className="p-4 sm:p-4.5 rounded-xl border bg-dark-surface1/90 transition-all duration-300 shadow-[0_15px_35px_-5px_rgba(0,0,0,0.5)] relative overflow-hidden"
            style={{
              borderColor: 'rgba(250, 20, 95, 0.4)',
              boxShadow: '0 10px 30px -5px rgba(250, 20, 95, 0.12)',
            }}
          >
            {/* Top Bar: Title & Dot */}
            <div className="flex items-center gap-2.5 mb-1.5">
              <span
                className="w-2.5 h-2.5 rounded-full shrink-0 shadow-[0_0_8px_#FA145F]"
                style={{ backgroundColor: '#FA145F' }}
              />
              <h3 className="text-base sm:text-lg font-display font-medium text-white tracking-tight">
                {playerSystem.title}
              </h3>
            </div>

            {/* Single Sentence Description */}
            <p className="text-xs sm:text-sm text-gray-300 font-light leading-relaxed mb-3">
              {playerSystem.description}
            </p>

            {/* Auto-Cycling Image Carousel (3s interval, true 16:9 ratio, non-stretched) */}
            <div className="relative w-full aspect-video rounded-lg overflow-hidden bg-black/80 border border-white/10 shadow-inner">
              <AnimatePresence mode="wait">
                <motion.div
                  key={playerCarouselImages[currentImageIdx].src}
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  exit={{ opacity: 0 }}
                  transition={{ duration: 0.4, ease: [0.16, 1, 0.3, 1] }}
                  className="absolute inset-0 w-full h-full flex items-center justify-center bg-black"
                >
                  <img
                    src={playerCarouselImages[currentImageIdx].src}
                    alt={playerCarouselImages[currentImageIdx].alt}
                    className="w-full h-full object-cover object-center filter brightness-[1.02] contrast-[1.03]"
                  />
                </motion.div>
              </AnimatePresence>

              {/* Dot Indicators */}
              <div className="absolute bottom-2.5 right-2.5 flex items-center gap-1.5 z-10">
                {playerCarouselImages.map((_, idx) => (
                  <button
                    key={idx}
                    type="button"
                    onClick={() => setCurrentImageIdx(idx)}
                    className="transition-all duration-300 focus:outline-none"
                    aria-label={`Jump to image ${idx + 1}`}
                  >
                    <div
                      className={`rounded-full transition-all duration-300 ${
                        currentImageIdx === idx
                          ? 'w-4 h-1.5 shadow-[0_0_8px_#FA145F]'
                          : 'w-1.5 h-1.5 bg-white/40 hover:bg-white/70'
                      }`}
                      style={{
                        backgroundColor: currentImageIdx === idx ? '#FA145F' : undefined,
                      }}
                    />
                  </button>
                ))}
              </div>
            </div>
          </motion.div>

          {/* 3 Compact System Cards Below */}
          {otherSystems.map((sys, idx) => (
            <motion.div
              key={sys.id}
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.35, delay: 0.1 + idx * 0.05 }}
              className="px-4 py-3 sm:py-3.5 rounded-xl border bg-dark-surface1/85 hover:bg-dark-surface2/60 transition-all duration-300 shadow-md flex items-start gap-3.5 relative overflow-hidden"
              style={{
                borderColor: 'rgba(255, 255, 255, 0.08)',
              }}
            >
              {/* Color accent left indicator strip */}
              <div
                className="w-1.5 self-stretch rounded-full shrink-0 mt-0.5"
                style={{
                  backgroundColor: sys.color,
                  boxShadow: `0 0 8px ${sys.color}80`,
                }}
              />

              <div className="flex-1 min-w-0">
                <h4 className="text-sm sm:text-base font-display font-medium text-white tracking-tight mb-0.5">
                  {sys.title}
                </h4>
                <p className="text-xs text-gray-300 font-light leading-relaxed">
                  {sys.description}
                </p>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </div>
  );
};
