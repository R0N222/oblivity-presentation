import React, { useRef, useEffect, useState } from 'react';
import { getMediaUrl } from '../../utils/media';

interface SlideVideoProps {
  src: string;
  poster?: string;
  className?: string;
  containerClassName?: string;
  autoPlay?: boolean;
  loop?: boolean;
  muted?: boolean;
  playsInline?: boolean;
  preload?: 'auto' | 'metadata' | 'none';
  isActive?: boolean;
}

export const SlideVideo: React.FC<SlideVideoProps> = ({
  src,
  poster,
  className = 'w-full h-full object-cover rounded-xl',
  containerClassName = 'relative w-full h-full overflow-hidden rounded-xl bg-dark-surface-2/40',
  autoPlay = true,
  loop = true,
  muted = true,
  playsInline = true,
  preload = 'metadata',
  isActive = true,
}) => {
  const videoSrc = getMediaUrl(src);
  const videoRef = useRef<HTMLVideoElement>(null);
  const [isLoaded, setIsLoaded] = useState(false);
  const [hasError, setHasError] = useState(false);

  // Play when active, pause when navigating away to conserve GPU/CPU resources
  useEffect(() => {
    const video = videoRef.current;
    if (!video) return;

    if (isActive && autoPlay) {
      const playPromise = video.play();
      if (playPromise !== undefined) {
        playPromise.catch(() => {
          // Autoplay policy fallback
        });
      }
    } else {
      video.pause();
    }
  }, [isActive, autoPlay]);

  return (
    <div className={containerClassName}>
      <video
        ref={videoRef}
        src={videoSrc}
        poster={poster}
        autoPlay={autoPlay && isActive}
        loop={loop}
        muted={muted}
        playsInline={playsInline}
        preload={preload}
        onLoadedData={() => setIsLoaded(true)}
        onError={() => setHasError(true)}
        className={`${className} transition-opacity duration-300 ${
          isLoaded ? 'opacity-100' : 'opacity-0'
        }`}
      />
      {!isLoaded && !hasError && (
        <div className="absolute inset-0 flex items-center justify-center bg-dark-surface-1/50 animate-pulse">
          <div className="w-8 h-8 border-2 border-red-500/30 border-t-red-500 rounded-full animate-spin" />
        </div>
      )}
      {hasError && (
        <div className="absolute inset-0 flex flex-col items-center justify-center bg-dark-surface-1/80 text-gray-400 text-xs p-4 text-center">
          <span>Failed to load clip</span>
          <span className="font-mono text-[10px] text-gray-500 mt-1 truncate max-w-full">{videoSrc}</span>
        </div>
      )}
    </div>
  );
};
