import React, { useState, useRef } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { SlideData } from '../../config/slides.config';
import { getMediaUrl } from '../../utils/media';

interface LayoutProps {
  slide: SlideData;
}

export const AimTrainerLayout: React.FC<LayoutProps> = ({ slide }) => {
  const clips = slide.content.videoClips || [];
  const [activeClipIndex, setActiveClipIndex] = useState(0);
  const videoRef = useRef<HTMLVideoElement>(null);

  const activeClip = clips[activeClipIndex] || clips[0];

  const handleNextClip = () => {
    setActiveClipIndex((prev) => (prev + 1) % clips.length);
  };

  return (
    <div className="relative w-full max-w-6xl mx-auto h-[78vh] flex flex-col justify-center gap-3 select-none">
      {/* Subtitle placed above the video element on the White Mode canvas */}
      <motion.div
        initial={{ opacity: 0, y: -8 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
        className="px-1"
      >
        <p className="text-base sm:text-lg md:text-xl leading-relaxed tracking-normal flex flex-wrap items-center">
          {/* Main Title Prefix - Strongest Grounded Studio Drop Shadow */}
          <span 
            className="font-medium text-[#0E1117] tracking-tight"
            style={{
              filter: 'drop-shadow(0 2px 3px rgba(0,0,0,0.38)) drop-shadow(0 6px 14px rgba(0,0,0,0.24)) drop-shadow(0 14px 28px rgba(0,0,0,0.14))'
            }}
          >
            The Aim Trainer
          </span>

          {/* Kinetic Slash Separator - Subtle Crimson Tinted Depth */}
          <span 
            className="text-brand font-light mx-2.5 select-none font-mono"
            style={{
              filter: 'drop-shadow(0 2px 4px rgba(250,20,47,0.40)) drop-shadow(0 4px 10px rgba(0,0,0,0.20))'
            }}
          >
            //
          </span>

          {/* Subtitle Segment 1 (Metric) - Medium Strong Shadow */}
          <span 
            className="font-normal text-gray-900"
            style={{
              filter: 'drop-shadow(0 2px 3px rgba(0,0,0,0.28)) drop-shadow(0 5px 10px rgba(0,0,0,0.16))'
            }}
          >
            2,400+ scenarios&nbsp;
          </span>

          {/* Subtitle Segment 2 (In-house) - Softening Shadow */}
          <span 
            className="font-normal text-gray-800"
            style={{
              filter: 'drop-shadow(0 1.5px 2.5px rgba(0,0,0,0.20)) drop-shadow(0 4px 8px rgba(0,0,0,0.10))'
            }}
          >
            created in-house&nbsp;
          </span>

          {/* Subtitle Segment 3 (Community) - Light Diffuse Ambient Shadow */}
          <span 
            className="font-light text-gray-700"
            style={{
              filter: 'drop-shadow(0 1px 2px rgba(0,0,0,0.14)) drop-shadow(0 3px 6px rgba(0,0,0,0.06))'
            }}
          >
            and by our community
          </span>
        </p>
      </motion.div>

      {/* Clean Full-Canvas Video Player Segment */}
      <div className="relative w-full h-[70vh] rounded-xl overflow-hidden shadow-[0_45px_110px_-20px_rgba(0,0,0,0.88),0_25px_55px_-10px_rgba(0,0,0,0.65)] select-none bg-dark-canvas">
        <AnimatePresence mode="wait">
          <motion.div
            key={activeClip?.src}
            initial={{ opacity: 0, scale: 1.01 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.45, ease: 'easeOut' }}
            className="absolute inset-0 w-full h-full bg-black"
          >
            <video
              ref={videoRef}
              src={getMediaUrl(activeClip?.src)}
              autoPlay
              muted
              playsInline
              preload="auto"
              onEnded={handleNextClip}
              className="w-full h-full object-cover object-center filter brightness-[1.03] contrast-[1.05]"
            />
          </motion.div>
        </AnimatePresence>
      </div>
    </div>
  );
};
