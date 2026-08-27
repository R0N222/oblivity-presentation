import React from 'react';
import { motion } from 'framer-motion';
import { SlideData } from '../../types/slide';
import { SlideHeader } from '../../components/slides/SlideHeader';
import duolingoPathImg from '../../assets/Duolingo Path/duolingo-path.png';

interface LayoutProps {
  slide: SlideData;
}

export const TrainingPathLayout: React.FC<LayoutProps> = ({ slide }) => {
  const points = slide.content.bulletPoints || [];

  return (
    <div className="w-full max-w-[1660px] mx-auto px-4 sm:px-8 lg:px-12 relative pt-8 md:pt-12 translate-x-3 sm:translate-x-6 md:translate-x-10 lg:translate-x-14">
      {/* Top Left: Slide Header */}
      <SlideHeader title={slide.title} subtitle={slide.subtitle} />

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start mt-6 md:mt-8">
        {/* Left Column: 4 Clean and Simple Feature Highlights with small red dots */}
        <div className="lg:col-span-5 xl:col-span-5 space-y-3.5 z-20 max-w-xl">
          {points.map((text, idx) => (
            <motion.div
              key={idx}
              initial={{ opacity: 0, x: -16 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.35, delay: idx * 0.06 }}
              className="px-4 py-3.5 sm:px-5 sm:py-4 rounded-xl border transition-all duration-300 flex items-center gap-3.5 bg-dark-surface1/80 border-white/10 hover:border-white/20 hover:bg-dark-surface2/60 shadow-md"
            >
              {/* Small brand crimson dot */}
              <div className="flex items-center justify-center shrink-0 w-3.5">
                <div className="rounded-full w-2 h-2 bg-brand shadow-[0_0_6px_rgba(250,20,47,0.6)]" />
              </div>

              <div className="flex-1 min-w-0">
                <p className="text-sm sm:text-base font-light leading-snug text-gray-200">
                  {text}
                </p>
              </div>

              <span className="font-mono text-xs font-light shrink-0 text-gray-500">
                0{idx + 1}
              </span>
            </motion.div>
          ))}
        </div>

        {/* Right Column: Path image scaled down by another 10% and moved up */}
        <div className="lg:col-span-7 xl:col-span-7 flex justify-end items-start relative z-10 pointer-events-none">
          <motion.div
            initial={{ opacity: 0, scale: 0.96, y: -10 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
            className="w-full flex justify-end items-start -mt-40 sm:-mt-52 md:-mt-64 lg:-mt-[21.5rem] xl:-mt-[22.5rem] lg:translate-x-20 xl:translate-x-32 2xl:translate-x-44"
          >
            <img
              src={duolingoPathImg}
              alt="Oblivity Duolingo Style Aim Progression Path"
              className="h-[100vh] sm:h-[110vh] lg:h-[118vh] xl:h-[123vh] max-h-[1360px] w-auto object-contain object-top select-none drop-shadow-[0_20px_50px_rgba(0,0,0,0.7)]"
            />
          </motion.div>
        </div>
      </div>
    </div>
  );
};