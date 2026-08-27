import React from 'react';
import { motion } from 'framer-motion';
import { SlideData } from '../../../config/slides.config';
import { SlideHeader } from '../SlideHeader';

interface OurFormatsLayoutProps {
  slide: SlideData;
}

export const OurFormatsLayout: React.FC<OurFormatsLayoutProps> = ({ slide }) => {
  const formats = slide.content.formats || [];

  return (
    <div className="relative max-w-7xl mx-auto w-full px-4 sm:px-6 md:px-8 flex flex-col justify-center select-none">
      {/* Slide Header (Clean, without badge pill) */}
      <SlideHeader
        title={slide.title}
        subtitle={slide.subtitle}
      />

      {/* 3-Column Clean Formats Showcase (Without individual card panel backgrounds) */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6 sm:gap-7 lg:gap-9 w-full mt-2 sm:mt-4 items-start">
        {formats.map((format, idx) => (
          <motion.div
            key={idx}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{
              duration: 0.5,
              delay: idx * 0.12,
              ease: [0.16, 1, 0.3, 1],
            }}
            className="group flex flex-col cursor-default"
          >
            {/* Title & Subtitle */}
            <div className="flex flex-col mb-3.5 sm:mb-4">
              <h3 className="text-xl sm:text-2xl font-display font-light md:font-normal text-white tracking-tight leading-snug group-hover:text-brand-bright transition-colors">
                {format.title}
              </h3>

              {format.subtitle && (
                <p className="text-xs sm:text-sm font-sans font-light text-gray-400 mt-1 leading-relaxed line-clamp-2">
                  {format.subtitle}
                </p>
              )}
            </div>

            {/* Big Uncropped Thumbnail Image */}
            <div className="relative w-full rounded-2xl overflow-hidden bg-black/40 border border-white/10 shadow-[0_20px_50px_-10px_rgba(0,0,0,0.85)] group-hover:border-brand/40 group-hover:shadow-[0_25px_60px_-10px_rgba(250,20,47,0.22)] transition-all duration-300">
              <img
                src={format.imageUrl}
                alt={format.title}
                className="w-full h-auto block select-none pointer-events-none transition-transform duration-500 ease-out group-hover:scale-[1.03]"
                loading="eager"
              />

              {/* Subtle inner glass rim highlight */}
              <div className="absolute inset-0 ring-1 ring-inset ring-white/10 rounded-2xl pointer-events-none" />
            </div>
          </motion.div>
        ))}
      </div>
    </div>
  );
};
