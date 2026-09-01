import React, { useState, useRef, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { SlideData } from '../../../config/slides.config';
import { usePresentation } from '../../../context/PresentationContext';
import { getMediaUrl } from '../../../utils/media';

interface LayoutProps {
  slide: SlideData;
}

interface CyclingShortProps {
  phaseIndex: number;
  isActive: boolean;
  title: string;
  items: Array<{
    id: string;
    stepNumber: string;
    title: string;
    videoUrl: string;
  }>;
  onSelect: () => void;
  widthClass?: string;
  aspectClass?: string;
  intervalMs?: number;
}

const CyclingShort: React.FC<CyclingShortProps> = ({
  phaseIndex,
  isActive,
  title,
  items,
  onSelect,
  widthClass = 'w-[250px] sm:w-[270px] lg:w-[280px]',
  aspectClass = 'aspect-[9/16]',
  intervalMs,
}) => {
  const [activeSubIndex, setActiveSubIndex] = useState<number>(0);
  const videoRef = useRef<HTMLVideoElement>(null);

  const currentItem = items[activeSubIndex] || items[0];

  // Natural completion handler for clips without explicit interval
  const handleVideoEnded = () => {
    if (isActive && items.length > 1 && !intervalMs) {
      setActiveSubIndex((prev) => (prev + 1) % items.length);
    }
  };

  // Interval timer for scenario cycling (Category 2)
  useEffect(() => {
    if (!isActive || items.length <= 1 || !intervalMs) return;
    const interval = setInterval(() => {
      setActiveSubIndex((prev) => (prev + 1) % items.length);
    }, intervalMs);
    return () => clearInterval(interval);
  }, [isActive, items.length, intervalMs]);

  // Synchronize playback with active state and sub-step changes
  useEffect(() => {
    if (videoRef.current) {
      if (isActive) {
        videoRef.current.currentTime = 0;
        const playPromise = videoRef.current.play();
        if (playPromise !== undefined) {
          playPromise.catch(() => {});
        }
      } else {
        videoRef.current.pause();
      }
    }
  }, [isActive, activeSubIndex]);

  return (
    <div
      onClick={onSelect}
      className={`flex flex-col items-center cursor-pointer transition-all duration-500 ${widthClass} ${
        isActive ? 'opacity-100 scale-100' : 'opacity-25 grayscale scale-[0.98] hover:opacity-45'
      }`}
    >
      {/* Category Title Above Video (Centered relative to the short) */}
      <div className="w-full mb-3 text-center">
        <h3 className="text-sm sm:text-base md:text-lg font-display font-light text-white tracking-wide">
          {title}
        </h3>
      </div>

      {/* Video Frame (Matching height across all 3 categories, clean neutral border) */}
      <div
        className={`relative w-full ${aspectClass} rounded-2xl overflow-hidden bg-black/90 shadow-2xl transition-all duration-500 border ${
          isActive
            ? 'border-white/30 shadow-[0_20px_50px_-10px_rgba(0,0,0,0.85)]'
            : 'border-white/10 shadow-lg'
        }`}
      >
        <video
          ref={videoRef}
          key={currentItem.videoUrl}
          src={getMediaUrl(currentItem.videoUrl)}
          autoPlay={isActive}
          muted
          loop={items.length === 1}
          playsInline
          onEnded={handleVideoEnded}
          className="w-full h-full object-cover select-none pointer-events-none"
        />

        {/* Subtle Bottom Fade */}
        <div className="absolute inset-x-0 bottom-0 h-12 bg-gradient-to-t from-black/60 to-transparent pointer-events-none" />
      </div>

      {/* Cycle Sub-step Text & Indicator UNDER the Video (Aligned to Middle of Short) */}
      <div className="w-full mt-3.5 flex flex-col items-center justify-center text-center min-h-[48px]">
        <AnimatePresence mode="wait">
          <motion.span
            key={currentItem.id}
            initial={{ opacity: 0, y: -2 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: 2 }}
            transition={{ duration: 0.2 }}
            className="text-xs sm:text-sm font-mono font-light text-gray-300 tracking-tight"
          >
            {currentItem.stepNumber}. {currentItem.title}
          </motion.span>
        </AnimatePresence>

        {/* Sub-step Progress Bars/Dots */}
        {items.length > 1 && (
          <div className="flex items-center justify-center gap-1.5 mt-2">
            {items.map((it, idx) => (
              <button
                key={it.id}
                onClick={(e) => {
                  e.stopPropagation();
                  onSelect();
                  setActiveSubIndex(idx);
                }}
                className={`h-1 rounded-full transition-all duration-300 ${
                  activeSubIndex === idx
                    ? 'w-5 bg-white'
                    : 'w-1.5 bg-white/20 hover:bg-white/40'
                }`}
                title={it.title}
              />
            ))}
          </div>
        )}
      </div>
    </div>
  );
};

export const SensitivityLayout: React.FC<LayoutProps> = ({ slide }) => {
  const { currentStepIndex, goToSlide, currentSlideIndex } = usePresentation();
  const [selectedPhase, setSelectedPhase] = useState<number>(1);

  // Sync with keyboard/slide steps (0 -> 1, 1 -> 2, 2 -> 3)
  useEffect(() => {
    setSelectedPhase(currentStepIndex + 1);
  }, [currentStepIndex]);

  const phases = slide.content.sensitivityPhases || [];
  const phase1 = phases.find((p) => p.phaseNumber === '01') || phases[0];
  const phase2 = phases.find((p) => p.phaseNumber === '02') || phases[1];
  const phase3 = phases.find((p) => p.phaseNumber === '03') || phases[2];

  const handleSelectPhase = (phaseNum: number) => {
    setSelectedPhase(phaseNum);
    goToSlide(currentSlideIndex, phaseNum - 1);
  };

  return (
    <div className="max-w-7xl mx-auto w-full px-6 sm:px-8 select-none flex flex-col items-start justify-center">
      {/* Title only - Aligned on Left, No Subheading, No Badge */}
      <div className="w-full text-left mb-6 md:mb-8">
        <h2 className="text-2xl sm:text-3xl md:text-5xl font-display font-light md:font-normal tracking-tight text-white leading-tight">
          {slide.title}
        </h2>
      </div>

      {/* 3 Categories / Shorts Row */}
      <div className="w-full flex flex-col md:flex-row items-start justify-start gap-6 sm:gap-8 md:gap-10 lg:gap-12 pb-10 md:pb-16">
        {/* ============================================================ */}
        {/* CATEGORY 1: Setting Up a Profile (Slim 9:16 Short) */}
        {/* ============================================================ */}
        {phase1?.items && (
          <CyclingShort
            phaseIndex={1}
            isActive={selectedPhase === 1}
            title={phase1.title}
            items={phase1.items}
            widthClass="w-[240px] sm:w-[260px] lg:w-[275px]"
            aspectClass="aspect-[9/16]"
            onSelect={() => handleSelectPhase(1)}
          />
        )}

        {/* ============================================================ */}
        {/* CATEGORY 2: Multi-Day Game Specific Scenarios (Wider Short format with matching height) */}
        {/* ============================================================ */}
        {phase2?.items && (
          <CyclingShort
            phaseIndex={2}
            isActive={selectedPhase === 2}
            title={phase2.title}
            items={phase2.items}
            widthClass="w-[330px] sm:w-[360px] lg:w-[370px]"
            aspectClass="aspect-[3/4]"
            intervalMs={2200}
            onSelect={() => handleSelectPhase(2)}
          />
        )}

        {/* ============================================================ */}
        {/* CATEGORY 3: Finding the Optimal Sensitivity (Slim 9:16 Short) */}
        {/* ============================================================ */}
        {phase3?.items && (
          <CyclingShort
            phaseIndex={3}
            isActive={selectedPhase === 3}
            title={phase3.title}
            items={phase3.items}
            widthClass="w-[240px] sm:w-[260px] lg:w-[275px]"
            aspectClass="aspect-[9/16]"
            onSelect={() => handleSelectPhase(3)}
          />
        )}
      </div>
    </div>
  );
};





