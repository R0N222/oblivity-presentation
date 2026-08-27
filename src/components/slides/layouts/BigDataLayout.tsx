import React, { useState, useEffect, useRef } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { SlideData } from '../../../config/slides.config';
import { usePresentation } from '../../../context/PresentationContext';
import { ChevronDown, Play, Check, TrendingUp, TrendingDown, Activity } from 'lucide-react';

interface LayoutProps {
  slide: SlideData;
}

export const BigDataLayout: React.FC<LayoutProps> = ({ slide }) => {
  const { currentStepIndex, goToSlide, currentSlideIndex } = usePresentation();
  const [activeFoldIndex, setActiveFoldIndex] = useState<number>(0);
  const videoRef = useRef<HTMLVideoElement>(null);

  const steps = slide.content.bigDataSteps || [];

  // Synchronize with keyboard presentation steps (0 -> step 0, 1 -> step 1, 2 -> step 2)
  useEffect(() => {
    const clampedIndex = Math.min(Math.max(0, currentStepIndex), Math.max(0, steps.length - 1));
    setActiveFoldIndex(clampedIndex);
  }, [currentStepIndex, steps.length]);

  // Handle video playback for step 1
  useEffect(() => {
    if (videoRef.current) {
      if (activeFoldIndex === 0) {
        videoRef.current.currentTime = 0;
        videoRef.current.play().catch(() => {});
      } else {
        videoRef.current.pause();
      }
    }
  }, [activeFoldIndex]);

  const handleSelectFold = (idx: number) => {
    setActiveFoldIndex(idx);
    goToSlide(currentSlideIndex, idx);
  };

  return (
    <div className="max-w-6xl mx-auto w-full px-4 sm:px-6 select-none flex flex-col justify-center">
      {/* Slide Title - Clean, Left-Aligned, No Fluff */}
      <div className="w-full text-left mb-6">
        <h2 className="text-2xl sm:text-3xl md:text-5xl font-display font-light md:font-normal tracking-tight text-white leading-tight">
          {slide.title}
        </h2>
      </div>

      {/* 3 Horizontal Foldable Headers / Accordion Stack */}
      <div className="w-full flex flex-col gap-3">
        {steps.map((step, idx) => {
          const isExpanded = activeFoldIndex === idx;

          return (
            <motion.div
              key={step.id}
              layout
              transition={{ duration: 0.35, ease: [0.16, 1, 0.3, 1] }}
              className={`w-full rounded-xl border transition-colors duration-300 overflow-hidden ${
                isExpanded
                  ? 'bg-[#12161F] border-white/20 shadow-2xl'
                  : 'bg-[#0D1117] border-white/10 hover:border-white/20 hover:bg-[#12161F]/60 cursor-pointer shadow-md'
              }`}
            >
              {/* Horizontal Header Bar */}
              <button
                type="button"
                onClick={() => handleSelectFold(idx)}
                className="w-full px-5 py-4 flex items-center justify-between text-left focus:outline-none transition-colors"
              >
                <div className="flex items-center gap-3.5 min-w-0">
                  <span
                    className={`font-mono text-xs px-2 py-0.5 rounded border transition-colors ${
                      isExpanded
                        ? 'bg-white text-black border-white font-medium'
                        : 'bg-white/5 text-gray-400 border-white/10'
                    }`}
                  >
                    {step.stepNumber}
                  </span>
                  <span
                    className={`text-sm sm:text-base md:text-lg font-display tracking-wide truncate transition-colors ${
                      isExpanded ? 'text-white font-normal' : 'text-gray-400 font-light hover:text-gray-200'
                    }`}
                  >
                    {step.title}
                  </span>
                </div>

                <div className="flex items-center gap-3 shrink-0 ml-4">
                  <span className="text-[10px] font-mono uppercase tracking-wider text-gray-500 hidden sm:inline-block">
                    {isExpanded ? 'Active' : 'Unfold'}
                  </span>
                  <motion.div
                    animate={{ rotate: isExpanded ? 180 : 0 }}
                    transition={{ duration: 0.25 }}
                  >
                    <ChevronDown className={`w-4 h-4 ${isExpanded ? 'text-white' : 'text-gray-500'}`} />
                  </motion.div>
                </div>
              </button>

              {/* Unfolded Content Area */}
              <AnimatePresence initial={false}>
                {isExpanded && (
                  <motion.div
                    initial={{ height: 0, opacity: 0 }}
                    animate={{ height: 'auto', opacity: 1 }}
                    exit={{ height: 0, opacity: 0 }}
                    transition={{ duration: 0.35, ease: [0.16, 1, 0.3, 1] }}
                    className="overflow-hidden border-t border-white/10 bg-[#0E121A]"
                  >
                    <div className="p-5 sm:p-6">
                      {/* ============================================================ */}
                      {/* STEP 1: Lock Step Replays Video Prototype */}
                      {/* ============================================================ */}
                      {idx === 0 && (
                        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-center">
                          {/* Video Player */}
                          <div className="lg:col-span-8 rounded-xl overflow-hidden bg-black border border-white/10 aspect-video relative shadow-xl">
                            {step.videoUrl && (
                              <video
                                ref={videoRef}
                                src={step.videoUrl}
                                autoPlay
                                muted
                                loop
                                playsInline
                                className="w-full h-full object-cover"
                              />
                            )}
                            <div className="absolute bottom-2.5 right-2.5 px-2 py-1 rounded bg-black/80 border border-white/10 text-[10px] font-mono text-gray-300 flex items-center gap-1.5 pointer-events-none">
                              <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-pulse" />
                              Lock-Step Replay
                            </div>
                          </div>

                          {/* Explanation Card */}
                          <div className="lg:col-span-4 flex flex-col justify-center space-y-4">
                            <div className="p-4 rounded-xl bg-[#161B24] border border-white/10 space-y-2">
                              <div className="text-xs font-mono uppercase tracking-wider text-gray-400">
                                Realtime Playback
                              </div>
                              <p className="text-sm sm:text-base font-sans font-light text-gray-200 leading-relaxed">
                                {step.description}
                              </p>
                            </div>

                            <div className="p-4 rounded-xl bg-[#161B24] border border-white/10 space-y-2">
                              <div className="text-xs font-mono uppercase tracking-wider text-gray-400">
                                Core Advantage
                              </div>
                              <p className="text-xs sm:text-sm font-sans font-light text-gray-300 leading-relaxed">
                                Practice difficult scenarios immediately without restarting from zero.
                              </p>
                            </div>
                          </div>
                        </div>
                      )}

                      {/* ============================================================ */}
                      {/* STEP 2: Process Recorded Data */}
                      {/* ============================================================ */}
                      {idx === 1 && (
                        <div className="space-y-5">
                          {/* 5 Extracted Telemetry Metrics Grid */}
                          <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-3 sm:gap-4">
                            {step.metrics?.map((m, mIdx) => (
                              <motion.div
                                key={m.name}
                                initial={{ opacity: 0, y: 10 }}
                                animate={{ opacity: 1, y: 0 }}
                                transition={{ duration: 0.25, delay: mIdx * 0.05 }}
                                className="p-4 rounded-xl bg-[#161B24] border border-white/10 flex flex-col justify-between shadow-sm"
                              >
                                <span className="text-xs font-mono text-gray-400 truncate" title={m.name}>
                                  {m.name}
                                </span>
                                <div className="text-xl sm:text-2xl font-mono font-medium text-white my-2 tracking-tight">
                                  {m.value}
                                </div>
                                <span className="text-[11px] font-sans font-light text-gray-500 leading-tight">
                                  {m.detail}
                                </span>
                              </motion.div>
                            ))}
                          </div>

                          {/* Minimal Animated Wave / Trajectory Stream */}
                          <div className="p-4 rounded-xl bg-[#161B24] border border-white/10 flex items-center justify-between">
                            <div className="flex items-center gap-3">
                              <div className="w-8 h-8 rounded-lg bg-white/5 border border-white/10 flex items-center justify-center text-gray-300">
                                <Activity className="w-4 h-4 text-emerald-400" />
                              </div>
                              <div>
                                <div className="text-xs sm:text-sm font-sans font-normal text-white">
                                  Frame-by-Frame Telemetry Processing
                                </div>
                                <div className="text-[11px] font-mono text-gray-400">
                                  Extracting micro-movements, aim path jitter, and deceleration curves
                                </div>
                              </div>
                            </div>
                            <span className="font-mono text-xs text-emerald-400 font-medium px-2.5 py-1 rounded bg-emerald-500/10 border border-emerald-500/20">
                              Active
                            </span>
                          </div>
                        </div>
                      )}

                      {/* ============================================================ */}
                      {/* STEP 3: Compare against thousands of players */}
                      {/* ============================================================ */}
                      {idx === 2 && (
                        <div className="grid grid-cols-1 md:grid-cols-2 gap-4 sm:gap-6">
                          {/* Strength Card: +10% better in Path Efficiency */}
                          <div className="p-5 sm:p-6 rounded-xl bg-[#161B24] border border-emerald-500/30 shadow-lg flex flex-col justify-between space-y-4">
                            <div className="flex items-center justify-between">
                              <span className="text-xs font-mono uppercase tracking-wider text-emerald-400 font-medium flex items-center gap-1.5">
                                <TrendingUp className="w-4 h-4" /> Strength
                              </span>
                              <span className="font-mono text-xs px-2 py-0.5 rounded bg-emerald-500/10 text-emerald-400 border border-emerald-500/20">
                                Top Tier
                              </span>
                            </div>

                            <div>
                              <div className="text-2xl sm:text-4xl font-mono font-medium text-emerald-400 tracking-tight">
                                +10%
                              </div>
                              <div className="text-base sm:text-lg font-sans font-normal text-white mt-1">
                                Better in Path Efficiency
                              </div>
                              <p className="text-xs sm:text-sm font-sans font-light text-gray-400 mt-1">
                                Compared against thousands of aimers in the same competitive skill level.
                              </p>
                            </div>

                            {/* Benchmark Bar */}
                            <div className="space-y-1.5 pt-2 border-t border-white/5">
                              <div className="flex justify-between text-[11px] font-mono text-gray-400">
                                <span>Your Score</span>
                                <span className="text-emerald-400">98.2%</span>
                              </div>
                              <div className="h-1.5 w-full bg-white/10 rounded-full overflow-hidden">
                                <div className="h-full bg-emerald-400 rounded-full w-[90%]" />
                              </div>
                            </div>
                          </div>

                          {/* Weakness Card: -4% worse in Target Estimation */}
                          <div className="p-5 sm:p-6 rounded-xl bg-[#161B24] border border-amber-500/30 shadow-lg flex flex-col justify-between space-y-4">
                            <div className="flex items-center justify-between">
                              <span className="text-xs font-mono uppercase tracking-wider text-amber-400 font-medium flex items-center gap-1.5">
                                <TrendingDown className="w-4 h-4" /> Weakness
                              </span>
                              <span className="font-mono text-xs px-2 py-0.5 rounded bg-amber-500/10 text-amber-400 border border-amber-500/20">
                                Focus Area
                              </span>
                            </div>

                            <div>
                              <div className="text-2xl sm:text-4xl font-mono font-medium text-amber-400 tracking-tight">
                                -4%
                              </div>
                              <div className="text-base sm:text-lg font-sans font-normal text-white mt-1">
                                Worse in Target Estimation
                              </div>
                              <p className="text-xs sm:text-sm font-sans font-light text-gray-400 mt-1">
                                Slower initial target recognition compared to peer rank average.
                              </p>
                            </div>

                            {/* Benchmark Bar */}
                            <div className="space-y-1.5 pt-2 border-t border-white/5">
                              <div className="flex justify-between text-[11px] font-mono text-gray-400">
                                <span>Peer Average Benchmark</span>
                                <span className="text-amber-400">Delta -4.2%</span>
                              </div>
                              <div className="h-1.5 w-full bg-white/10 rounded-full overflow-hidden">
                                <div className="h-full bg-amber-400 rounded-full w-[65%]" />
                              </div>
                            </div>
                          </div>
                        </div>
                      )}
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>
            </motion.div>
          );
        })}
      </div>
    </div>
  );
};

