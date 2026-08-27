import React from 'react';
import { motion } from 'framer-motion';
import { SlideData } from '../../../config/slides.config';
import { SlideHeader } from '../SlideHeader';

interface CaseStudyGalleryLayoutProps {
  slide: SlideData;
}

export const CaseStudyGalleryLayout: React.FC<CaseStudyGalleryLayoutProps> = ({ slide }) => {
  const images = slide.content.galleryImages || [];
  const topImages = images.filter((img) => img.row === 'top');
  const bottomImages = images.filter((img) => img.row === 'bottom');

  return (
    <div className="relative max-w-6xl mx-auto w-full px-4 sm:px-6 flex flex-col justify-center select-none">
      {/* Slide Header */}
      <SlideHeader title={slide.title} subtitle={slide.subtitle} />

      {/* Main Gallery Container */}
      <div className="w-full flex flex-col gap-4 sm:gap-5 mt-1">
        {/* Top Row: Natural Aspect Ratio Proportional Flex */}
        <div className="flex flex-col sm:flex-row w-full gap-4 sm:gap-5 items-stretch">
          {topImages.map((item, idx) => (
            <motion.div
              key={`top-${idx}`}
              style={{ flex: item.aspectRatio || 1 }}
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              whileHover={{ scale: 1.035, zIndex: 30 }}
              transition={{ duration: 0.35, ease: [0.16, 1, 0.3, 1] }}
              className="relative overflow-hidden rounded-xl bg-dark-surface1 border border-white/10 hover:border-white/30 shadow-[0_12px_32px_-8px_rgba(0,0,0,0.7)] hover:shadow-[0_25px_60px_-10px_rgba(0,0,0,0.9)] cursor-pointer"
            >
              <div
                style={{ aspectRatio: item.aspectRatio ? `${item.aspectRatio}` : undefined }}
                className="relative w-full h-full overflow-hidden"
              >
                <img
                  src={item.url}
                  alt={item.alt || 'Case Study Visual'}
                  className="w-full h-full object-cover select-none pointer-events-none"
                  draggable={false}
                />
              </div>
            </motion.div>
          ))}
        </div>

        {/* Bottom Row: Natural Aspect Ratio Proportional Flex */}
        <div className="flex flex-col sm:flex-row w-full gap-4 sm:gap-5 items-stretch">
          {bottomImages.map((item, idx) => (
            <motion.div
              key={`bottom-${idx}`}
              style={{ flex: item.aspectRatio || 1 }}
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              whileHover={{ scale: 1.04, zIndex: 30 }}
              transition={{ duration: 0.35, ease: [0.16, 1, 0.3, 1] }}
              className="relative overflow-hidden rounded-xl bg-dark-surface1 border border-white/10 hover:border-white/30 shadow-[0_12px_32px_-8px_rgba(0,0,0,0.7)] hover:shadow-[0_25px_60px_-10px_rgba(0,0,0,0.9)] cursor-pointer"
            >
              <div
                style={{ aspectRatio: item.aspectRatio ? `${item.aspectRatio}` : undefined }}
                className="relative w-full h-full overflow-hidden"
              >
                <img
                  src={item.url}
                  alt={item.alt || 'Case Study Visual'}
                  className="w-full h-full object-cover select-none pointer-events-none"
                  draggable={false}
                />
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </div>
  );
};

