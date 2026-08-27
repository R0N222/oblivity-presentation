import React, { useState, useEffect, useRef } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { SlideData } from '../../config/slides.config';
import { ChevronLeft, ChevronRight } from 'lucide-react';

import imgOptimalMousePath from '../../assets/Features/aim-trajectory-telemetry.png';
import imgRecoilSpray from '../../assets/Features/spray-settings-pattern.png';
import imgNodeScenario from '../../assets/Features/target-movement-behavior.png';
import imgWristWarmup from '../../assets/Features/wrist-eye-warmup.png';
import imgReplays from '../../assets/Features/replay-analytics-system.png';
import imgSmartPlay from '../../assets/Features/smart-play-dynamic-scaling.png';

interface FeatureItem {
  id: string;
  number: string;
  tag: string;
  name: string;
  description: string;
  image: string;
}

const features: FeatureItem[] = [
  {
    id: 'optimal-mouse-path',
    number: '01',
    tag: 'AIM TRAJECTORY & TELEMETRY',
    name: 'Optimal Mouse Path',
    description: 'Sub-pixel cursor path efficiency, velocity slope & reaction latency segmentation.',
    image: imgOptimalMousePath,
  },
  {
    id: 'recoil-spray-patterns',
    number: '02',
    tag: 'SCENARIO CREATOR',
    name: 'Recoil & Spray Patterns',
    description: 'Granular pattern editor for mastering game-specific weapon recoil & spread curves.',
    image: imgRecoilSpray,
  },
  {
    id: 'node-scenario-creator',
    number: '03',
    tag: 'VISUAL SCRIPTING',
    name: 'Node-based Scenario Creator',
    description: 'Infinite logic customization with modular target behaviors, conditions & dynamic pathways.',
    image: imgNodeScenario,
  },
  {
    id: 'wrist-eye-warmups',
    number: '04',
    tag: 'BIOMECHANICAL HEALTH',
    name: 'Wrist & Eye Warmups',
    description: 'Pre-match physical routines designed to prevent RSI, enhance blood flow & reduce fatigue.',
    image: imgWristWarmup,
  },
  {
    id: 'replays',
    number: '05',
    tag: 'REPLAY ANALYTICS',
    name: 'Replays',
    description: '1000Hz millisecond-exact round reproduction to diagnose mistakes with ghost comparison.',
    image: imgReplays,
  },
  {
    id: 'smart-play',
    number: '06',
    tag: 'ADAPTIVE LEARNING',
    name: 'Smart Play',
    description: 'Auto-adjusts scenario difficulty in real-time to keep aimers in their optimal neuroplastic zone.',
    image: imgSmartPlay,
  },
];

interface FeatureGalleryProps {
  slide: SlideData;
}

const INTERVAL_MS = 2500;

export const FeatureGallery: React.FC<FeatureGalleryProps> = ({ slide }) => {
  const [currentIndex, setCurrentIndex] = useState<number>(0);
  const [isPaused, setIsPaused] = useState<boolean>(false);
  const [cardBaseWidth, setCardBaseWidth] = useState<number>(450);
  const timerRef = useRef<ReturnType<typeof setInterval> | null>(null);

  // Responsive card dimensions matching design breakpoints
  useEffect(() => {
    const updateSize = () => {
      const w = window.innerWidth;
      if (w >= 1024) {
        setCardBaseWidth(450);
      } else if (w >= 768) {
        setCardBaseWidth(415);
      } else if (w >= 640) {
        setCardBaseWidth(360);
      } else {
        setCardBaseWidth(290);
      }
    };

    updateSize();
    window.addEventListener('resize', updateSize);
    return () => window.removeEventListener('resize', updateSize);
  }, []);

  // Auto-cycle timer every 2.5 seconds
  useEffect(() => {
    if (isPaused) {
      if (timerRef.current) clearInterval(timerRef.current);
      return;
    }

    timerRef.current = setInterval(() => {
      setCurrentIndex((prev) => prev + 1);
    }, INTERVAL_MS);

    return () => {
      if (timerRef.current) clearInterval(timerRef.current);
    };
  }, [isPaused]);

  const activeIndex = ((currentIndex % features.length) + features.length) % features.length;
  const currentFeature = features[activeIndex];

  // Dynamic spacing gap according to screen size
  const gap = cardBaseWidth >= 415 ? 8 : cardBaseWidth >= 360 ? 6 : 4;

  // Compute exact center-to-center offset x positions accounting for scale gradation
  const getOffsetPosition = (offset: number, baseWidth: number, gapSize: number) => {
    if (offset === 0) return 0;
    const sign = Math.sign(offset);
    const absOffset = Math.abs(offset);

    const scales = [1.0, 0.83, 0.76, 0.68, 0.61];

    let x = 0;
    for (let i = 0; i < absOffset; i++) {
      const currentScale = scales[Math.min(i, scales.length - 1)];
      const nextScale = scales[Math.min(i + 1, scales.length - 1)];
      x += (baseWidth * currentScale) / 2 + gapSize + (baseWidth * nextScale) / 2;
    }

    return sign * x;
  };

  const getCardScale = (dist: number) => {
    if (dist === 0) return 1.0;
    if (dist === 1) return 0.83;
    if (dist === 2) return 0.76;
    if (dist === 3) return 0.68;
    return 0.61;
  };

  const getCardOpacity = (dist: number) => {
    if (dist === 0) return 1.0;
    if (dist === 1) return 0.70;
    if (dist === 2) return 0.45;
    if (dist === 3) return 0.25;
    return 0;
  };

  const getCardZIndex = (dist: number) => {
    if (dist === 0) return 20;
    if (dist === 1) return 10;
    if (dist === 2) return 5;
    if (dist === 3) return 1;
    return 0;
  };

  // 9 visible slots [-4, -3, -2, -1, 0, 1, 2, 3, 4] for seamless edge sliding
  const visibleOffsets = [-4, -3, -2, -1, 0, 1, 2, 3, 4];

  const handlePrev = (e: React.MouseEvent) => {
    e.stopPropagation();
    setCurrentIndex((prev) => prev - 1);
  };

  const handleNext = (e: React.MouseEvent) => {
    e.stopPropagation();
    setCurrentIndex((prev) => prev + 1);
  };

  return (
    <div className="w-full flex flex-col justify-between items-center select-none py-1 group">
      {/* Top Anchor (Above Center Card) - Only Feature Name */}
      <div className="w-[290px] sm:w-[360px] md:w-[415px] lg:w-[450px] mb-1 flex items-center justify-start text-left px-1">
        <AnimatePresence mode="wait">
          <motion.div
            key={currentFeature.id + '-tag'}
            initial={{ opacity: 0, y: -3 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: 3 }}
            transition={{ duration: 0.2, ease: 'easeOut' }}
          >
            <span className="text-sm sm:text-base md:text-lg font-sans font-thin tracking-wide text-gray-200">
              {currentFeature.name}
            </span>
          </motion.div>
        </AnimatePresence>
      </div>

      {/* Full-Bleed Carousel Viewport */}
      <div
        className="w-[calc(100%+2rem)] md:w-[calc(100%+6rem)] -mx-4 md:-mx-12 relative overflow-hidden pt-2.5 pb-8 md:pt-3.5 md:pb-12 flex items-center justify-center"
        style={{
          maskImage:
            'linear-gradient(to right, transparent 0%, black 5%, black 95%, transparent 100%)',
          WebkitMaskImage:
            'linear-gradient(to right, transparent 0%, black 5%, black 95%, transparent 100%)',
        }}
        onMouseEnter={() => setIsPaused(true)}
        onMouseLeave={() => setIsPaused(false)}
      >
        {/* Floating Navigation Chevrons (Fade in on hover) */}
        <button
          onClick={handlePrev}
          aria-label="Previous Feature"
          className="absolute left-6 md:left-12 z-30 p-2.5 rounded-full bg-dark-surface1/85 hover:bg-dark-surface2 border border-white/10 hover:border-brand text-gray-300 hover:text-white transition-all opacity-0 group-hover:opacity-100 shadow-xl backdrop-blur-md hover:scale-105 active:scale-95 cursor-pointer"
        >
          <ChevronLeft className="w-5 h-5" />
        </button>

        <button
          onClick={handleNext}
          aria-label="Next Feature"
          className="absolute right-6 md:right-12 z-30 p-2.5 rounded-full bg-dark-surface1/85 hover:bg-dark-surface2 border border-white/10 hover:border-brand text-gray-300 hover:text-white transition-all opacity-0 group-hover:opacity-100 shadow-xl backdrop-blur-md hover:scale-105 active:scale-95 cursor-pointer"
        >
          <ChevronRight className="w-5 h-5" />
        </button>

        {/* Continuous Horizontal Row with Smooth Spring Movement & Lock-In Effect */}
        <div className="relative flex items-center justify-center w-full min-h-[190px] sm:min-h-[235px] md:min-h-[270px] lg:min-h-[295px]">
          {visibleOffsets.map((offset) => {
            const virtualIndex = currentIndex + offset;
            const itemIndex = ((virtualIndex % features.length) + features.length) % features.length;
            const feature = features[itemIndex];
            const isCenter = offset === 0;
            const dist = Math.abs(offset);

            return (
              <motion.div
                key={virtualIndex}
                onClick={() => setCurrentIndex(virtualIndex)}
                initial={false}
                animate={{
                  x: getOffsetPosition(offset, cardBaseWidth, gap),
                  scale: getCardScale(dist),
                  opacity: getCardOpacity(dist),
                  zIndex: getCardZIndex(dist),
                }}
                transition={{
                  x: {
                    type: 'spring',
                    stiffness: 190,
                    damping: 20,
                    mass: 0.85,
                  },
                  scale: {
                    type: 'spring',
                    stiffness: 190,
                    damping: 20,
                    mass: 0.85,
                  },
                  opacity: {
                    duration: 0.45,
                    ease: 'easeOut',
                  },
                }}
                style={{
                  position: 'absolute',
                  left: '50%',
                  marginLeft: -cardBaseWidth / 2,
                  width: cardBaseWidth,
                }}
                className={`cursor-pointer overflow-hidden rounded-md bg-dark-surface1 aspect-[16/10] select-none ${
                  isCenter
                    ? 'shadow-[0_24px_50px_-10px_rgba(0,0,0,0.85),0_10px_22px_-6px_rgba(0,0,0,0.65)]'
                    : dist === 1
                    ? 'shadow-[0_14px_30px_-6px_rgba(0,0,0,0.6)] hover:opacity-90'
                    : dist === 2
                    ? 'shadow-[0_8px_20px_-4px_rgba(0,0,0,0.45)] hover:opacity-70'
                    : ''
                }`}
              >
                <img
                  src={feature.image}
                  alt={feature.name}
                  className="w-full h-full object-cover select-none pointer-events-none rounded-md"
                  draggable={false}
                />
              </motion.div>
            );
          })}
        </div>
      </div>

      {/* Bottom Text Block: Small Title above Big Subtitle */}
      <div className="max-w-6xl mx-auto w-full px-6 sm:px-8 mt-5 md:mt-7 flex flex-col items-start text-left space-y-1.5">
        <span className="text-sm sm:text-base md:text-lg text-gray-400 font-light tracking-wide">
          {slide.title}
        </span>
        {slide.subtitle && (
          <h2 className="text-xl sm:text-2xl md:text-3xl lg:text-4xl font-display font-light md:font-normal tracking-tight text-white leading-snug max-w-4xl">
            {slide.subtitle}
          </h2>
        )}
      </div>
    </div>
  );
};

