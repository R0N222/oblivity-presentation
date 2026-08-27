import React from 'react';
import { motion } from 'framer-motion';
import { SlideData } from '../../../config/slides.config';
import { shortsThumbnails, longformThumbnails } from '../../../slides/18-hero-social-media/thumbnails';

interface ContentCreationHeroProps {
  slide: SlideData;
}

interface MarqueeRowProps {
  images: string[];
  type: 'longform' | 'short';
  direction: 'left' | 'right';
  durationSeconds: number;
}

const MarqueeRow: React.FC<MarqueeRowProps> = ({
  images,
  type,
  direction,
  durationSeconds,
}) => {
  // Duplicate array 4 times for a seamless, continuous infinite scroll on all screen resolutions
  const repeatedImages = [...images, ...images, ...images, ...images];

  return (
    <div className="relative w-full overflow-hidden flex whitespace-nowrap pointer-events-none py-1">
      <motion.div
        className="flex gap-4 sm:gap-6 items-center will-change-transform"
        animate={{
          x: direction === 'left' ? ['0%', '-50%'] : ['-50%', '0%'],
        }}
        transition={{
          repeat: Infinity,
          ease: 'linear',
          duration: durationSeconds,
        }}
      >
        {repeatedImages.map((thumbUrl, idx) => (
          <div
            key={idx}
            className={`relative flex-shrink-0 overflow-hidden rounded-2xl sm:rounded-[20px] bg-dark-surface1 border border-white/10 shadow-[0_10px_30px_rgba(0,0,0,0.7)] ${
              type === 'short'
                ? 'w-[130px] h-[231px] sm:w-[150px] sm:h-[267px] md:w-[165px] md:h-[293px]'
                : 'w-[280px] h-[158px] sm:w-[320px] sm:h-[180px] md:w-[360px] md:h-[203px]'
            }`}
          >
            <img
              src={thumbUrl}
              alt=""
              aria-hidden="true"
              className="w-full h-full object-cover object-center select-none pointer-events-none filter brightness-95 contrast-105"
              loading="eager"
            />
            {/* Subtle glass rim */}
            <div className="absolute inset-0 ring-1 ring-inset ring-white/10 rounded-2xl sm:rounded-[20px] pointer-events-none" />
          </div>
        ))}
      </motion.div>
    </div>
  );
};

export const ContentCreationHero: React.FC<ContentCreationHeroProps> = ({ slide }) => {
  // Offset slices for staggered variety between rows
  const longformRow1 = longformThumbnails;
  const longformRow2 = [...longformThumbnails.slice(4), ...longformThumbnails.slice(0, 4)];
  const shortsRow1 = shortsThumbnails;
  const shortsRow2 = [...shortsThumbnails.slice(8), ...shortsThumbnails.slice(0, 8)];

  return (
    <div className="relative w-full h-full min-h-[82vh] flex items-center justify-center select-none">
      {/* Full-Bleed Moving Thumbnail Backdrop (Breaks out to top, bottom, and side edges) */}
      <div className="absolute -top-32 -bottom-32 -left-8 md:-left-16 -right-8 md:-right-16 overflow-hidden flex flex-col justify-between py-4 gap-6 sm:gap-8 md:gap-10 opacity-40 pointer-events-none select-none z-0">
        {/* Row 1: Longform (16:9) drifting Left */}
        <MarqueeRow
          images={longformRow1}
          type="longform"
          direction="left"
          durationSeconds={130}
        />

        {/* Row 2: Shorts (9:16) drifting Right - Very Slow & Smooth */}
        <MarqueeRow
          images={shortsRow1}
          type="short"
          direction="right"
          durationSeconds={170}
        />

        {/* Row 3: Longform (16:9) drifting Left - Distinct Pace */}
        <MarqueeRow
          images={longformRow2}
          type="longform"
          direction="left"
          durationSeconds={110}
        />

        {/* Row 4: Shorts (9:16) drifting Right - Very Slow & Smooth */}
        <MarqueeRow
          images={shortsRow2}
          type="short"
          direction="right"
          durationSeconds={150}
        />
      </div>

      {/* Atmospheric Radial Depth Overlays - Slightly Darker Tone */}
      <div
        className="absolute -top-32 -bottom-32 -left-8 md:-left-16 -right-8 md:-right-16 pointer-events-none z-0"
        style={{
          background:
            'radial-gradient(ellipse at center, rgba(14, 17, 23, 0.81) 0%, rgba(14, 17, 23, 0.60) 50%, rgba(14, 17, 23, 0.92) 100%)',
        }}
      />
      <div className="absolute -top-32 inset-x-0 h-30 bg-gradient-to-b from-dark-canvas/90 via-dark-canvas/55 to-transparent pointer-events-none z-0" />
      <div className="absolute -bottom-32 inset-x-0 h-30 bg-gradient-to-t from-dark-canvas/90 via-dark-canvas/55 to-transparent pointer-events-none z-0" />

      {/* Pure Floating Center Content (No extra card background or borders) */}
      <motion.div
        initial={{ opacity: 0, scale: 0.96, y: 15 }}
        animate={{ opacity: 1, scale: 1, y: 0 }}
        transition={{ duration: 0.65, ease: [0.16, 1, 0.3, 1] }}
        className="relative z-10 max-w-4xl mx-auto w-full flex flex-col items-center text-center px-4 sm:px-6 my-auto"
      >
        {/* Main Header */}
        <h1 className="text-4xl sm:text-5xl md:text-6xl font-display font-light md:font-normal text-white tracking-tight leading-tight mb-8 sm:mb-10 drop-shadow-[0_4px_24px_rgba(0,0,0,0.95)]">
          {slide.title || 'Oblivity Content Creation'}
        </h1>

        {/* Combined Views Hero Metric (The Biggest Number) */}
        <div className="flex flex-col items-center justify-center my-2 sm:my-3">
          <div className="text-7xl sm:text-8xl md:text-9xl font-display font-light tracking-tight text-white drop-shadow-[0_0_45px_rgba(250,20,47,0.45)] drop-shadow-[0_8px_32px_rgba(0,0,0,0.95)] leading-none">
            150M+
          </div>
          <div className="text-xs sm:text-sm md:text-base font-mono uppercase tracking-[0.25em] text-gray-300 font-light mt-3 sm:mt-4 drop-shadow-[0_2px_12px_rgba(0,0,0,0.95)]">
            Combined Views
          </div>
        </div>

        {/* Followers Stats Row (Minimalist & Clean, no heavy box) */}
        <div className="flex flex-wrap items-center justify-center gap-6 sm:gap-10 md:gap-14 mt-10 sm:mt-12">
          {/* TikTok */}
          <div className="flex items-center gap-2.5 drop-shadow-[0_4px_16px_rgba(0,0,0,0.95)]">
            <svg className="w-5 h-5 text-[#00F2FE]" viewBox="0 0 24 24" fill="currentColor">
              <path d="M19.59 6.69a4.83 4.83 0 0 1-3.77-4.25V2h-3.45v13.67a2.89 2.89 0 0 1-5.2 1.74 2.89 2.89 0 0 1 2.31-4.64c.29 0 .58.04.85.12V9.4a6.33 6.33 0 0 0-.85-.05A6.34 6.34 0 0 0 3.1 15.69a6.34 6.34 0 0 0 10.79 4.49 6.27 6.27 0 0 0 1.89-4.49V8.69a8.18 8.18 0 0 0 4.81 1.55v-3.55z" />
            </svg>
            <div className="flex items-baseline gap-1.5">
              <span className="text-xs sm:text-sm font-mono text-gray-300 font-light">TikTok</span>
              <span className="text-xl sm:text-2xl font-display font-normal text-white">215k</span>
            </div>
          </div>

          {/* Divider */}
          <div className="hidden sm:block w-[1px] h-6 bg-white/20 shadow-sm" />

          {/* YouTube */}
          <div className="flex items-center gap-2.5 drop-shadow-[0_4px_16px_rgba(0,0,0,0.95)]">
            <svg className="w-5 h-5 text-[#FF0000]" viewBox="0 0 24 24" fill="currentColor">
              <path d="M23.498 6.186a3.016 3.016 0 0 0-2.122-2.136C19.505 3.545 12 3.545 12 3.545s-7.505 0-9.377.505A3.017 3.017 0 0 0 .502 6.186C0 8.07 0 12 0 12s0 3.93.502 5.814a3.016 3.016 0 0 0 2.122 2.136c1.871.505 9.376.505 9.376.505s7.505 0 9.377-.505a3.015 3.015 0 0 0 2.122-2.136C24 15.93 24 12 24 12s0-3.93-.502-5.814zM9.545 15.568V8.432L15.818 12l-6.273 3.568z" />
            </svg>
            <div className="flex items-baseline gap-1.5">
              <span className="text-xs sm:text-sm font-mono text-gray-300 font-light">YouTube</span>
              <span className="text-xl sm:text-2xl font-display font-normal text-white">45k</span>
            </div>
          </div>

          {/* Divider */}
          <div className="hidden sm:block w-[1px] h-6 bg-white/20 shadow-sm" />

          {/* Instagram */}
          <div className="flex items-center gap-2.5 drop-shadow-[0_4px_16px_rgba(0,0,0,0.95)]">
            <svg className="w-5 h-5 text-[#E1306C]" viewBox="0 0 24 24" fill="currentColor">
              <path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zm0-2.163c-3.259 0-3.667.014-4.947.072-4.358.2-6.78 2.618-6.98 6.98-.059 1.281-.073 1.689-.073 4.948 0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98 1.281.058 1.689.072 4.948.072 3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98-1.281-.059-1.69-.073-4.949-.073zm0 5.838c-3.403 0-6.162 2.759-6.162 6.162s2.759 6.163 6.162 6.163 6.162-2.759 6.162-6.163c0-3.403-2.759-6.162-6.162-6.162zm0 10.162c-2.209 0-4-1.79-4-4 0-2.209 1.791-4 4-4s4 1.791 4 4c0 2.21-1.791 4-4 4zm6.406-11.845c-.796 0-1.441.645-1.441 1.44s.645 1.44 1.441 1.44c.795 0 1.439-.645 1.439-1.44s-.644-1.44-1.439-1.44z"/>
            </svg>
            <div className="flex items-baseline gap-1.5">
              <span className="text-xs sm:text-sm font-mono text-gray-300 font-light">Instagram</span>
              <span className="text-xl sm:text-2xl font-display font-normal text-white">43k</span>
            </div>
          </div>
        </div>
      </motion.div>
    </div>
  );
};
