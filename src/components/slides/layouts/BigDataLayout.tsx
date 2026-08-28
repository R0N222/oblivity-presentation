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
                            {/* Top Left Badge with Red Dot */}
                            <div className="absolute top-3 left-3 px-2.5 py-1 rounded bg-black/85 border border-white/15 text-[10px] font-mono text-gray-200 flex items-center gap-1.5 pointer-events-none">
                              <span className="w-1.5 h-1.5 rounded-full bg-brand animate-pulse" />
                              Lock-Step Replay
                            </div>
                          </div>

                          {/* Clean Side Text (No Extra Boxes) */}
                          <div className="lg:col-span-4 flex flex-col justify-center space-y-4 text-left">
                            <div>
                              <h4 className="text-base sm:text-lg font-display font-medium text-white tracking-wide mb-2">
                                Real-Time Rewind
                              </h4>
                              <p className="text-sm font-sans font-light text-gray-300 leading-relaxed">
                                The replay is recorded in realtime, allowing entering mid-scenario with one click. Allows to rewind and rewatch your runs.
                              </p>
                            </div>

                            <div className="pt-3 border-t border-white/10">
                              <p className="text-sm font-sans font-light text-gray-400 leading-relaxed">
                                Allows you to continue playing from an older position.
                              </p>
                            </div>
                          </div>
                        </div>
                      )}

                      {/* ============================================================ */}
                      {/* STEP 2: Process Recorded Data (Full-Width Animated Trajectory on Full-Body Grid) */}
                      {/* ============================================================ */}
                      {idx === 1 && (
                        <div className="relative w-full overflow-hidden rounded-xl min-h-[340px] flex flex-col justify-between p-5 sm:p-6 select-none bg-[#090C12]">
                          {/* Full-Body Subtle Coordinate Grid Pattern */}
                          <div className="absolute inset-0 bg-[linear-gradient(to_right,#ffffff06_1px,transparent_1px),linear-gradient(to_bottom,#ffffff06_1px,transparent_1px)] bg-[size:28px_28px] pointer-events-none" />

                          {/* Text Overlay directly over the grid in the top-left */}
                          <div className="relative z-10 max-w-2xl text-left">
                            <p className="text-sm sm:text-base font-sans font-light text-gray-200 leading-relaxed">
                              {step.description || 'Segment movements into micro-movements. Analyze and evaluate performance scores in real time.'}
                            </p>
                          </div>

                          {/* Full-Width SVG Trajectory Drawing */}
                          <div className="relative z-10 w-full my-auto flex items-center justify-center py-4">
                            <svg
                              viewBox="0 0 960 220"
                              className="w-full h-auto max-h-[240px] overflow-visible select-none"
                            >
                              <defs>
                                {/* Trajectory Gradient */}
                                <linearGradient id="trajGradWide" x1="0%" y1="0%" x2="100%" y2="0%">
                                  <stop offset="0%" stopColor="#FA142F" stopOpacity="0.8" />
                                  <stop offset="65%" stopColor="#FA142F" />
                                  <stop offset="85%" stopColor="#FF4D61" />
                                  <stop offset="100%" stopColor="#10B981" />
                                </linearGradient>

                                {/* Target Glow */}
                                <radialGradient id="targetGlowWide" cx="50%" cy="50%" r="50%">
                                  <stop offset="0%" stopColor="#10B981" stopOpacity="0.4" />
                                  <stop offset="100%" stopColor="#10B981" stopOpacity="0" />
                                </radialGradient>
                              </defs>

                              {/* Origin / Start Point Crosshair (100, 160) */}
                              <circle cx="100" cy="160" r="15" fill="none" stroke="rgba(255,255,255,0.15)" strokeWidth="1" strokeDasharray="2 2" />
                              <circle cx="100" cy="160" r="4" fill="#FFFFFF" />
                              <text x="100" y="195" textAnchor="middle" fill="#9CA3AF" fontSize="11" fontFamily="monospace">
                                Start (T₀)
                              </text>

                              {/* Ideal Straight Path (Dashed White Line) */}
                              <line
                                x1="100"
                                y1="160"
                                x2="800"
                                y2="65"
                                stroke="rgba(255,255,255,0.15)"
                                strokeWidth="1.5"
                                strokeDasharray="4 4"
                              />

                              {/* Actual Aim Trajectory Path with Overshoot Curve */}
                              <motion.path
                                d="M 100 160 C 240 145, 380 110, 520 90 C 640 75, 740 45, 840 40 C 855 38, 850 80, 800 65"
                                fill="none"
                                stroke="url(#trajGradWide)"
                                strokeWidth="2.5"
                                initial={{ pathLength: 0 }}
                                animate={{ pathLength: 1 }}
                                transition={{ duration: 2.4, ease: "easeInOut", repeat: Infinity, repeatDelay: 1 }}
                              />

                              {/* Target Outer Boundary Ring & Center (800, 65) */}
                              <circle cx="800" cy="65" r="32" fill="url(#targetGlowWide)" />
                              <circle cx="800" cy="65" r="26" fill="none" stroke="rgba(16,185,129,0.4)" strokeWidth="1" strokeDasharray="3 3" />
                              <circle cx="800" cy="65" r="16" fill="rgba(16,185,129,0.15)" stroke="#10B981" strokeWidth="1.5" />
                              <circle cx="800" cy="65" r="4" fill="#10B981" />
                              <text x="800" y="115" textAnchor="middle" fill="#10B981" fontSize="11" fontFamily="monospace" fontWeight="500">
                                Target
                              </text>

                              {/* Overshoot Annotation Dot & Delta Marker at (840, 40) */}
                              <circle cx="840" cy="40" r="5" fill="#FA142F" stroke="#FFFFFF" strokeWidth="1" />
                              <line x1="800" y1="65" x2="840" y2="40" stroke="#FA142F" strokeWidth="1" strokeDasharray="2 2" />

                              {/* Overlay Callout 1: Path Efficiency (Midway) */}
                              <g transform="translate(340, 80)">
                                <rect x="-4" y="-14" width="136" height="22" rx="4" fill="#161B24" stroke="rgba(255,255,255,0.15)" />
                                <text x="8" y="1" fill="#E5E7EB" fontSize="10.5" fontFamily="monospace">
                                  Path Effic: <tspan fill="#10B981" fontWeight="bold">98.2%</tspan>
                                </text>
                              </g>

                              {/* Overlay Callout 2: Smoothness Variance */}
                              <g transform="translate(560, 115)">
                                <rect x="-4" y="-14" width="130" height="22" rx="4" fill="#161B24" stroke="rgba(255,255,255,0.15)" />
                                <text x="8" y="1" fill="#E5E7EB" fontSize="10.5" fontFamily="monospace">
                                  Smooth: <tspan fill="#60A5FA" fontWeight="bold">0.042</tspan>
                                </text>
                              </g>

                              {/* Overlay Callout 3: Overshoot Delta */}
                              <g transform="translate(800, 15)">
                                <rect x="-4" y="-14" width="125" height="22" rx="4" fill="#161B24" stroke="rgba(250,20,47,0.35)" />
                                <text x="8" y="1" fill="#FA142F" fontSize="10.5" fontFamily="monospace" fontWeight="500">
                                  Overshoot: +1.8px
                                </text>
                              </g>
                            </svg>
                          </div>

                          {/* Canvas Legend (Clean, No Bloat) */}
                          <div className="relative z-10 pt-3 border-t border-white/5 flex items-center justify-between text-[11px] font-mono text-gray-400">
                            <div className="flex items-center gap-5">
                              <div className="flex items-center gap-1.5">
                                <span className="w-3.5 h-0.5 bg-brand rounded-full" />
                                <span>Actual Trajectory</span>
                              </div>
                              <div className="flex items-center gap-1.5">
                                <span className="w-3.5 h-0.5 bg-white/30 border-b border-dashed border-white" />
                                <span>Optimal Path</span>
                              </div>
                              <div className="flex items-center gap-1.5">
                                <span className="w-2 h-2 rounded-full bg-brand" />
                                <span>Overshoot Delta</span>
                              </div>
                            </div>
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

