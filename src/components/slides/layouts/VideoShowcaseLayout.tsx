import React, { useRef, useEffect } from 'react';
import { motion } from 'framer-motion';
import { SlideData } from '../../../config/slides.config';
import { SlideHeader } from '../SlideHeader';
import { Eye, VolumeX } from 'lucide-react';
import { getMediaUrl } from '../../../utils/media';

interface LayoutProps {
  slide: SlideData;
}

export const VideoShowcaseLayout: React.FC<LayoutProps> = ({ slide }) => {
  const videoRef = useRef<HTMLVideoElement>(null);
  const bgVideoRef = useRef<HTMLVideoElement>(null);

  const videoSrc = getMediaUrl(slide.content.mediaUrl || '/assets/content/Grip Strength_1.mp4');

  useEffect(() => {
    if (videoRef.current) {
      videoRef.current.play().catch(() => {});
    }
    if (bgVideoRef.current) {
      bgVideoRef.current.play().catch(() => {});
    }
  }, [videoSrc]);

  return (
    <div className="relative max-w-6xl mx-auto w-full px-4 sm:px-6 flex flex-col items-center justify-center select-none">
      {/* Ambient background glow from video */}
      <div className="absolute -inset-4 sm:-inset-8 pointer-events-none opacity-20 blur-3xl overflow-hidden -z-10 rounded-3xl">
        <video
          ref={bgVideoRef}
          src={videoSrc}
          autoPlay
          muted
          loop
          playsInline
          className="w-full h-full object-cover scale-125"
        />
      </div>

      <div className="w-full flex flex-col items-center text-center">
        <SlideHeader title={slide.title} subtitle={slide.subtitle} />
      </div>

      {/* Main Centered Video Player */}
      <div className="flex justify-center items-center w-full mt-1">
        <motion.div
          initial={{ opacity: 0, scale: 0.95, y: 15 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
          className="relative w-full max-w-[270px] sm:max-w-[300px] md:max-w-[320px] aspect-[9/16] rounded-2xl overflow-hidden bg-dark-surface1 border border-white/15 shadow-[0_25px_60px_-15px_rgba(0,0,0,0.85)] ring-1 ring-white/10 group"
        >
          {/* Video Stream */}
          <video
            ref={videoRef}
            src={videoSrc}
            autoPlay
            muted
            loop
            playsInline
            className="w-full h-full object-cover"
          />

          {/* Subtle Gradient Overlays */}
          <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-transparent to-black/30 pointer-events-none" />

          {/* Top-Right Muted Badge */}
          <div className="absolute top-3.5 right-3.5 flex items-center pointer-events-none">
            <div className="flex items-center gap-1 px-2 py-1 rounded-full bg-black/60 backdrop-blur-md border border-white/15 text-[10px] font-mono text-gray-300">
              <VolumeX className="w-3 h-3 text-gray-400" />
              <span>Muted</span>
            </div>
          </div>

          {/* Bottom-Left TikTok Style View Count with Eye Icon */}
          <div className="absolute bottom-3.5 left-3.5 flex items-center gap-1.5 text-white drop-shadow-[0_2px_6px_rgba(0,0,0,0.9)] pointer-events-none">
            <Eye className="w-4 h-4 text-white/90 stroke-[2.2]" />
            <span className="text-xs sm:text-sm font-sans font-semibold tracking-wide text-white">
              2.6M
            </span>
          </div>
        </motion.div>
      </div>
    </div>
  );
};


