import React, { useRef, useEffect } from 'react';
import { SlideData } from '../../../config/slides.config';
import { usePresentation } from '../../../context/PresentationContext';
import { getMediaUrl } from '../../../utils/media';

interface LayoutProps {
  slide: SlideData;
}

export const MistakeRecognitionLayout: React.FC<LayoutProps> = ({ slide }) => {
  const { currentSlideIndex, slides } = usePresentation();
  const videoRef = useRef<HTMLVideoElement>(null);

  const isCurrentSlide = slides[currentSlideIndex]?.id === slide.id;

  // Autoplay/pause sync when slide is active
  useEffect(() => {
    if (videoRef.current) {
      if (isCurrentSlide) {
        videoRef.current.currentTime = 0;
        videoRef.current.play().catch(() => {});
      } else {
        videoRef.current.pause();
      }
    }
  }, [isCurrentSlide]);

  const videoSrc = getMediaUrl(slide.content.mediaUrl || '/assets/Oblivity_2/aiming-mistakes-detection.mov');

  return (
    <div className="max-w-6xl mx-auto w-full px-4 sm:px-6 select-none flex flex-col justify-center">
      {/* Title - Clean, Left-Aligned */}
      <div className="w-full text-left mb-6">
        <h2 className="text-2xl sm:text-3xl md:text-5xl font-display font-light md:font-normal tracking-tight text-white leading-tight">
          {slide.title}
        </h2>
      </div>

      {/* Big Video Player Container */}
      <div className="w-full relative rounded-2xl overflow-hidden bg-black border border-white/15 shadow-[0_25px_60px_-15px_rgba(0,0,0,0.9)] aspect-video">
        <video
          ref={videoRef}
          src={videoSrc}
          autoPlay
          muted
          loop
          playsInline
          className="w-full h-full object-cover select-none pointer-events-none"
        />

        {/* Subtle Bottom Fade */}
        <div className="absolute inset-x-0 bottom-0 h-10 bg-gradient-to-t from-black/40 to-transparent pointer-events-none" />
      </div>
    </div>
  );
};

