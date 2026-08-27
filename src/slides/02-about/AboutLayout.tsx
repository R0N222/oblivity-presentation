import React from 'react';
import { motion } from 'framer-motion';
import { SlideData } from '../../types/slide';
import { usePresentation } from '../../context/PresentationContext';

interface LayoutProps {
  slide: SlideData;
}

export const AboutLayout: React.FC<LayoutProps> = ({ slide }) => {
  const { currentStepIndex } = usePresentation();

  const isStep1Active = currentStepIndex === 1;
  const isStep2Active = currentStepIndex === 2;

  const timelineItems = [
    { year: '2022', isMajor: true, step: 1 },
    { year: '2023', isMajor: false, step: 0 },
    { year: '2024', isMajor: false, step: 0 },
    { year: '2025', isMajor: false, step: 0 },
    { year: '2026', isMajor: true, step: 2, subLabel: '27.08.2026' },
  ];

  return (
    <div className="relative max-w-7xl mx-auto w-full px-6 lg:px-12 py-8 flex flex-col justify-between min-h-[calc(100vh-140px)] overflow-hidden">
      {/* Background Steam Image - Visible in all aspect ratios in the background */}
      <motion.div
        initial={{ opacity: 0, x: 40 }}
        animate={{ opacity: 0.85, x: 0 }}
        transition={{ duration: 1, ease: [0.16, 1, 0.3, 1] }}
        className="absolute right-0 top-8 bottom-16 w-[80%] sm:w-[65%] lg:w-[54%] pointer-events-none select-none z-0 overflow-hidden"
        style={{
          maskImage: 'linear-gradient(to right, transparent 0%, transparent 18%, rgba(0,0,0,0.5) 42%, black 75%)',
          WebkitMaskImage: 'linear-gradient(to right, transparent 0%, transparent 18%, rgba(0,0,0,0.5) 42%, black 75%)',
        }}
      >
        <div className="relative w-full h-full flex items-center justify-end">
          <img
            src="/assets/brand/steam-page.png"
            alt="Oblivity on Steam"
            className="w-full max-h-[92%] object-cover object-left-top rounded-xl shadow-2xl"
          />
        </div>
      </motion.div>

      {/* Top Header - Clean, No Badge, No AI Dashes */}
      <motion.div
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
        className="relative z-10 max-w-3xl space-y-4 pt-2"
      >
        <h2 className="text-4xl sm:text-5xl lg:text-6xl font-display font-light text-white tracking-tight leading-tight">
          {slide.title}
        </h2>

        <p className="text-lg sm:text-xl text-gray-300 font-sans font-light leading-relaxed max-w-2xl">
          {slide.subtitle || slide.content.leadText}
        </p>
      </motion.div>

      {/* Timeline Section - Lifted higher up in viewport */}
      <div className="relative z-20 pt-10 pb-28 sm:pb-32 lg:pb-36">
        <div className="relative px-8 sm:px-16 w-full">
          {/* Main Horizontal Timeline Bar & Track */}
          <div className="relative w-full h-8 flex items-center">
            {/* Background line extending before 2022 and after 2026 */}
            <div className="absolute top-1/2 -translate-y-1/2 -left-8 -right-8 h-[1px] bg-white/15" />

            {/* Glowing Active Track from 2022 to 2026 */}
            <motion.div
              initial={{ scaleX: 0 }}
              animate={{ scaleX: 1 }}
              transition={{ duration: 1, ease: [0.16, 1, 0.3, 1] }}
              className="absolute top-1/2 -translate-y-1/2 left-0 right-0 h-[1px] bg-gradient-to-r from-white via-white/80 to-brand origin-left"
            />

            {/* Timeline Dots Grid */}
            <div className="relative w-full flex justify-between items-center z-10">
              {timelineItems.map((item) => {
                const is2022 = item.year === '2022';
                const is2026 = item.year === '2026';
                const isActive = (is2022 && isStep1Active) || (is2026 && isStep2Active);

                return (
                  <div
                    key={item.year}
                    className={`relative flex flex-col items-center justify-center ${
                      is2022
                        ? 'items-start'
                        : is2026
                        ? 'items-end'
                        : 'hidden sm:flex'
                    }`}
                  >
                    {/* Milestone Text Box Above 2022 with Vertical Connection Line */}
                    {is2022 && (
                      <motion.div
                        initial={{ opacity: 0, y: 15 }}
                        animate={{
                          opacity: currentStepIndex === 0 || isStep1Active ? 1 : 0.4,
                          y: 0,
                        }}
                        transition={{ duration: 0.5 }}
                        className="absolute bottom-6 left-0 flex flex-col items-start min-w-[300px] pointer-events-none"
                      >
                        <div className="space-y-1">
                          <div className="text-xl sm:text-2xl font-display font-light text-white tracking-tight">
                            Oblivity Launch
                          </div>
                          <div className="text-sm font-sans font-light text-gray-300">
                            24. March 2022 • Founded in school
                          </div>
                        </div>
                        {/* Vertical Connection Line Going Down to Dot */}
                        <div className="w-[1px] h-8 bg-gradient-to-b from-white/80 to-white/20 mt-3 ml-[7px]" />
                      </motion.div>
                    )}

                    {/* Milestone Text Box Above 2026 with Vertical Connection Line */}
                    {is2026 && (
                      <motion.div
                        initial={{ opacity: 0, y: 15 }}
                        animate={{
                          opacity: currentStepIndex === 0 || isStep2Active ? 1 : 0.4,
                          y: 0,
                        }}
                        transition={{ duration: 0.5 }}
                        className="absolute bottom-6 right-0 flex flex-col items-end min-w-[300px] text-right pointer-events-none"
                      >
                        <div className="space-y-1">
                          <div className="text-xl sm:text-2xl font-display font-light text-white tracking-tight">
                            200,000+ Players
                          </div>
                          <div className="text-sm font-sans font-light text-emerald-400">
                            Very Positive (1,440+ reviews)
                          </div>
                        </div>
                        {/* Vertical Connection Line Going Down to Dot */}
                        <div className="w-[1px] h-8 bg-gradient-to-b from-brand to-brand/20 mt-3 mr-[7px]" />
                      </motion.div>
                    )}

                    {/* The Dot (Centered right on the line) */}
                    <div className="flex items-center justify-center">
                      {is2022 ? (
                        <div
                          className={`w-4 h-4 rounded-full border transition-all duration-300 ${
                            isActive
                              ? 'bg-white border-brand ring-4 ring-brand/30 scale-125'
                              : 'bg-white border-white/60 ring-2 ring-white/20'
                          }`}
                        />
                      ) : is2026 ? (
                        <div
                          className={`w-4 h-4 rounded-full border transition-all duration-300 ${
                            isActive
                              ? 'bg-brand border-white ring-4 ring-brand/40 scale-125'
                              : 'bg-brand border-brand/60 ring-2 ring-brand/20'
                          }`}
                        />
                      ) : (
                        <div className="w-2 h-2 rounded-full bg-white/40" />
                      )}
                    </div>

                    {/* Year Label below the dot */}
                    <div
                      className={`absolute top-6 flex flex-col ${
                        is2022
                          ? 'items-start'
                          : is2026
                          ? 'items-end'
                          : 'items-center'
                      }`}
                    >
                      <span className="font-mono text-xs text-gray-400 font-light tracking-wider">
                        {item.year}
                      </span>
                      {item.subLabel && (
                        <span className="font-mono text-[11px] text-gray-500 mt-0.5 whitespace-nowrap">
                          {item.subLabel}
                        </span>
                      )}
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
