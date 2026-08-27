import React from 'react';
import { motion } from 'framer-motion';
import { SlideData } from '../../types/slide';
import { usePresentation } from '../../context/PresentationContext';

interface LayoutProps {
  slide: SlideData;
}

export const AboutLayout: React.FC<LayoutProps> = ({ slide }) => {
  const { currentStepIndex } = usePresentation();

  // Step 0: 2020 selected on slide entry
  // Step 1: 2022 Launch selected on first click
  // Step 2: 2026 200k Players selected on second click
  const isStep1Active = currentStepIndex === 0;
  const isStep2Active = currentStepIndex === 1;
  const isStep3Active = currentStepIndex === 2;

  const timelineItems = [
    { year: '2020', isMajor: true },
    { year: '2021', isMajor: false },
    { year: '2022', isMajor: true, subLabel: '24.03.2022' },
    { year: '2023', isMajor: false },
    { year: '2024', isMajor: false },
    { year: '2025', isMajor: false },
    { year: '2026', isMajor: true, subLabel: '27.08.2026' },
  ];

  return (
    <div className="relative max-w-7xl mx-auto w-full px-6 lg:px-12 py-6 flex flex-col justify-between min-h-[calc(100vh-140px)] overflow-hidden">
      {/* Background Images for Each Checkpoint - Consistent Sizing with Clean Side Fades */}

      {/* 1. First Checkpoint Background: Old Oblivity Logo (Left) */}
      <motion.div
        initial={{ opacity: 0, scale: 0.95 }}
        animate={{
          opacity: isStep1Active ? 0.55 : 0,
          scale: isStep1Active ? 1.02 : 0.98,
        }}
        transition={{ duration: 0.7, ease: [0.16, 1, 0.3, 1] }}
        className="absolute left-0 lg:left-2 top-0 bottom-20 w-[75%] sm:w-[60%] lg:w-[52%] pointer-events-none select-none z-0 overflow-hidden"
        style={{
          maskImage: 'linear-gradient(to right, transparent 0%, black 8%, black 85%, transparent 100%), linear-gradient(to bottom, transparent 0%, black 10%, black 88%, transparent 100%)',
          WebkitMaskImage: 'linear-gradient(to right, transparent 0%, black 8%, black 85%, transparent 100%), linear-gradient(to bottom, transparent 0%, black 10%, black 88%, transparent 100%)',
          maskComposite: 'intersect',
          WebkitMaskComposite: 'destination-in',
        }}
      >
        <div className="relative w-full h-full flex items-center justify-start">
          <img
            src="/assets/brand/oblivity-old-logo.png"
            alt="Original Oblivity Logo"
            className="w-full max-h-[92%] object-contain object-left rounded-xl drop-shadow-2xl brightness-95"
          />
        </div>
      </motion.div>

      {/* 2. Middle Checkpoint Background: Steam Page Release (Left-Middle / Centered on 2022) */}
      <motion.div
        initial={{ opacity: 0, scale: 0.95 }}
        animate={{
          opacity: isStep2Active ? 0.55 : 0,
          scale: isStep2Active ? 1.02 : 0.98,
        }}
        transition={{ duration: 0.7, ease: [0.16, 1, 0.3, 1] }}
        className="absolute left-[25%] -translate-x-1/2 top-0 bottom-20 w-[75%] sm:w-[60%] lg:w-[52%] pointer-events-none select-none z-0 overflow-hidden"
        style={{
          maskImage: 'linear-gradient(to right, transparent 0%, black 10%, black 88%, transparent 100%), linear-gradient(to bottom, transparent 0%, black 8%, black 50%, transparent 90%)',
          WebkitMaskImage: 'linear-gradient(to right, transparent 0%, black 10%, black 88%, transparent 100%), linear-gradient(to bottom, transparent 0%, black 8%, black 50%, transparent 90%)',
          maskComposite: 'intersect',
          WebkitMaskComposite: 'destination-in',
        }}
      >
        <div className="relative w-full h-full flex items-center justify-center">
          <img
            src="/assets/brand/steam-page-release.png"
            alt="Oblivity Release on Steam"
            className="w-full max-h-[92%] object-cover object-left-top rounded-xl shadow-2xl brightness-95"
          />
        </div>
      </motion.div>

      {/* 3. Third Checkpoint Background: Steam Page Today (Right) */}
      <motion.div
        initial={{ opacity: 0, x: 40 }}
        animate={{
          opacity: isStep3Active ? 0.55 : 0,
          x: 0,
          scale: isStep3Active ? 1.02 : 0.98,
        }}
        transition={{ duration: 0.7, ease: [0.16, 1, 0.3, 1] }}
        className="absolute right-0 top-0 bottom-20 w-[75%] sm:w-[60%] lg:w-[52%] pointer-events-none select-none z-0 overflow-hidden"
        style={{
          maskImage: 'linear-gradient(to right, transparent 0%, transparent 6%, black 24%, black 92%, transparent 100%), linear-gradient(to bottom, transparent 0%, black 10%, black 88%, transparent 100%)',
          WebkitMaskImage: 'linear-gradient(to right, transparent 0%, transparent 6%, black 24%, black 92%, transparent 100%), linear-gradient(to bottom, transparent 0%, black 10%, black 88%, transparent 100%)',
          maskComposite: 'intersect',
          WebkitMaskComposite: 'destination-in',
        }}
      >
        <div className="relative w-full h-full flex items-center justify-end">
          <img
            src="/assets/brand/steam-page.png"
            alt="Oblivity on Steam"
            className="w-full max-h-[92%] object-cover object-left-top rounded-xl shadow-2xl brightness-95"
          />
        </div>
      </motion.div>

      {/* Top Header */}
      <motion.div
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
        className="relative z-10 max-w-3xl space-y-3 pt-2"
      >
        <h2 className="text-4xl sm:text-5xl lg:text-6xl font-display font-light text-white tracking-tight leading-tight">
          {slide.title}
        </h2>

        <p className="text-lg sm:text-xl text-gray-300 font-sans font-light leading-relaxed max-w-2xl">
          {slide.subtitle || slide.content.leadText}
        </p>
      </motion.div>

      {/* Timeline Section */}
      <motion.div
        initial={{ opacity: 0, y: 18 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.45, ease: [0.16, 1, 0.3, 1] }}
        className="relative z-20 pt-8 pb-20 sm:pb-24 lg:pb-28"
      >
        <div className="relative w-full">
          {/* Main Horizontal Timeline Bar & Track */}
          <div className="relative w-full h-10 flex items-center">
            {/* Background line extending slightly past bounds */}
            <div className="absolute top-1/2 -translate-y-1/2 -left-6 -right-6 lg:-left-12 lg:-right-12 h-[1px] bg-white/20" />

            {/* Glowing Active Track from 2020 to 2026 */}
            <motion.div
              initial={{ scaleX: 0 }}
              animate={{ scaleX: 1 }}
              transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
              className="absolute top-1/2 -translate-y-1/2 left-0 right-0 h-[1.5px] bg-gradient-to-r from-white via-white/90 to-brand origin-left"
            />

            {/* Timeline Dots Grid */}
            <div className="relative w-full flex justify-between items-center z-10">
              {timelineItems.map((item, idx) => {
                const is2020 = item.year === '2020';
                const is2022 = item.year === '2022';
                const is2026 = item.year === '2026';
                const isActive =
                  (is2020 && isStep1Active) ||
                  (is2022 && isStep2Active) ||
                  (is2026 && isStep3Active);

                return (
                  <motion.div
                    key={item.year}
                    initial={{ opacity: 0, scale: 0.7 }}
                    animate={{ opacity: 1, scale: 1 }}
                    transition={{ duration: 0.35, delay: 0.06 + idx * 0.04, ease: [0.16, 1, 0.3, 1] }}
                    className={`relative flex flex-col items-center justify-center ${
                      is2020
                        ? 'items-start'
                        : is2026
                        ? 'items-end'
                        : is2022
                        ? 'items-center'
                        : 'hidden sm:flex'
                    }`}
                  >
                    {/* Milestone 1: 2020 (Animates up when selected, rests low when unselected) */}
                    {is2020 && (
                      <div className="absolute bottom-6 left-0 pointer-events-none min-w-[300px] flex flex-col items-start justify-end">
                        <motion.div
                          initial={{ opacity: 0, y: 12 }}
                          animate={{
                            opacity: isStep1Active ? 1 : 0.55,
                            y: isStep1Active ? -8 : 0,
                          }}
                          transition={{ duration: 0.45, delay: 0.1, ease: [0.16, 1, 0.3, 1] }}
                          className="flex flex-col items-start"
                        >
                          <div className="space-y-1">
                            <div className="text-2xl sm:text-3xl font-display font-light text-white tracking-tight">
                              Started Working
                            </div>
                            <div className="text-base sm:text-lg font-sans font-light text-gray-300">
                              Founded in school
                            </div>
                          </div>

                          {/* Vertical Connection Line - extends upwards smoothly on selection */}
                          <motion.div
                            animate={{
                              height: isStep1Active ? 52 : 18,
                              opacity: isStep1Active ? 1 : 0.45,
                            }}
                            transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
                            className="w-[1.5px] bg-gradient-to-b from-white/90 to-white/20 mt-3 ml-[8px]"
                          />
                        </motion.div>
                      </div>
                    )}

                    {/* Milestone 2: 2022 (Animates up when selected, rests low when unselected) */}
                    {is2022 && (
                      <div className="absolute bottom-6 left-1/2 -translate-x-1/2 pointer-events-none min-w-[260px] flex flex-col items-center justify-end">
                        <motion.div
                          initial={{ opacity: 0, y: 12 }}
                          animate={{
                            opacity: isStep2Active ? 1 : 0.55,
                            y: isStep2Active ? -8 : 0,
                          }}
                          transition={{ duration: 0.45, delay: 0.18, ease: [0.16, 1, 0.3, 1] }}
                          className="flex flex-col items-center text-center"
                        >
                          <div className="space-y-1">
                            <div className="text-2xl sm:text-3xl font-display font-light text-white tracking-tight whitespace-nowrap">
                              Oblivity Launch
                            </div>
                            <div className="text-base sm:text-lg font-sans font-light text-gray-300 whitespace-nowrap">
                              24. March 2022
                            </div>
                          </div>

                          {/* Vertical Connection Line - extends upwards smoothly on selection */}
                          <motion.div
                            animate={{
                              height: isStep2Active ? 52 : 18,
                              opacity: isStep2Active ? 1 : 0.45,
                            }}
                            transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
                            className="w-[1.5px] bg-gradient-to-b from-white/90 to-white/20 mt-3 mx-auto"
                          />
                        </motion.div>
                      </div>
                    )}

                    {/* Milestone 3: 2026 (Animates up when selected, rests low when unselected) */}
                    {is2026 && (
                      <div className="absolute bottom-6 right-0 pointer-events-none min-w-[300px] flex flex-col items-end justify-end">
                        <motion.div
                          initial={{ opacity: 0, y: 12 }}
                          animate={{
                            opacity: isStep3Active ? 1 : 0.55,
                            y: isStep3Active ? -8 : 0,
                          }}
                          transition={{ duration: 0.45, delay: 0.26, ease: [0.16, 1, 0.3, 1] }}
                          className="flex flex-col items-end text-right"
                        >
                          <div className="space-y-1">
                            <div className="text-2xl sm:text-3xl font-display font-light text-white tracking-tight whitespace-nowrap">
                              200k+ Players
                            </div>
                            <div className="text-base sm:text-lg font-sans font-light text-emerald-400 whitespace-nowrap">
                              Very Positive (1440 Reviews)
                            </div>
                          </div>

                          {/* Vertical Connection Line - extends upwards smoothly on selection */}
                          <motion.div
                            animate={{
                              height: isStep3Active ? 52 : 18,
                              opacity: isStep3Active ? 1 : 0.45,
                            }}
                            transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
                            className="w-[1.5px] bg-gradient-to-b from-brand to-brand/20 mt-3 mr-[8px]"
                          />
                        </motion.div>
                      </div>
                    )}

                    {/* The Dot (Centered right on the line) */}
                    <div className="flex items-center justify-center">
                      {is2020 || is2022 ? (
                        <div
                          className={`w-5 h-5 rounded-full border transition-all duration-300 ${
                            isActive
                              ? 'bg-white border-brand ring-4 ring-brand/40 scale-125 shadow-lg shadow-brand/25'
                              : 'bg-white/90 border-white/60 ring-2 ring-white/20 scale-100 opacity-80'
                          }`}
                        />
                      ) : is2026 ? (
                        <div
                          className={`w-5 h-5 rounded-full border transition-all duration-300 ${
                            isActive
                              ? 'bg-brand border-white ring-4 ring-brand/50 scale-125 shadow-lg shadow-brand/35'
                              : 'bg-brand/85 border-brand/60 ring-2 ring-brand/30 scale-100 opacity-85'
                          }`}
                        />
                      ) : (
                        <div className="w-2.5 h-2.5 rounded-full bg-white/40" />
                      )}
                    </div>

                    {/* Year Label below the dot */}
                    <div
                      className={`absolute top-7 flex flex-col ${
                        is2020
                          ? 'items-start left-0'
                          : is2026
                          ? 'items-end right-0'
                          : 'items-center left-1/2 -translate-x-1/2'
                      }`}
                    >
                      <span className={`font-mono text-sm transition-colors duration-300 tracking-wider whitespace-nowrap ${
                        isActive ? 'text-white font-semibold' : 'text-gray-400 font-normal'
                      }`}>
                        {item.year}
                      </span>
                      {item.subLabel && (
                        <span className={`font-mono text-xs transition-colors duration-300 mt-1 whitespace-nowrap ${
                          isActive ? 'text-gray-200' : 'text-gray-400'
                        }`}>
                          {item.subLabel}
                        </span>
                      )}
                    </div>
                  </motion.div>
                );
              })}
            </div>
          </div>
        </div>
      </motion.div>
    </div>
  );
};
