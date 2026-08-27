import React, { createContext, useContext, useState, useEffect, useCallback } from 'react';
import { initialSlides, SlideData } from '../config/slides.config';

interface PresentationContextType {
  slides: SlideData[];
  currentSlideIndex: number;
  currentStepIndex: number;
  currentSlide: SlideData;
  direction: number; // 1 for forward, -1 for backward
  isOverviewOpen: boolean;
  isFullscreen: boolean;
  progressPercent: number;
  nextStepOrSlide: () => void;
  prevStepOrSlide: () => void;
  goToSlide: (slideIndex: number, stepIndex?: number) => void;
  toggleOverview: () => void;
  toggleFullscreen: () => void;
  closeOverview: () => void;
}

const PresentationContext = createContext<PresentationContextType | undefined>(undefined);

export const PresentationProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [slides] = useState<SlideData[]>(initialSlides);
  const [currentSlideIndex, setCurrentSlideIndex] = useState<number>(0);
  const [currentStepIndex, setCurrentStepIndex] = useState<number>(0);
  const [direction, setDirection] = useState<number>(1);
  const [isOverviewOpen, setIsOverviewOpen] = useState<boolean>(false);
  const [isFullscreen, setIsFullscreen] = useState<boolean>(false);

  const currentSlide = slides[currentSlideIndex] || slides[0];

  // Calculate overall presentation progress percentage
  const totalSlides = slides.length;
  const progressPercent = Math.min(
    100,
    Math.round(((currentSlideIndex + (currentSlide.totalSteps > 0 ? currentStepIndex / (currentSlide.totalSteps + 1) : 0)) / totalSlides) * 100)
  );

  const nextStepOrSlide = useCallback(() => {
    if (isOverviewOpen) return;
    
    // Check if current slide has more steps to reveal
    if (currentStepIndex < currentSlide.totalSteps) {
      setCurrentStepIndex((prev) => prev + 1);
    } else if (currentSlideIndex < slides.length - 1) {
      // Advance to next slide
      setDirection(1);
      setCurrentSlideIndex((prev) => prev + 1);
      setCurrentStepIndex(0);
    }
  }, [currentStepIndex, currentSlide.totalSteps, currentSlideIndex, slides.length, isOverviewOpen]);

  const prevStepOrSlide = useCallback(() => {
    if (isOverviewOpen) return;

    if (currentStepIndex > 0) {
      setCurrentStepIndex((prev) => prev - 1);
    } else if (currentSlideIndex > 0) {
      // Step back to previous slide
      setDirection(-1);
      const prevIndex = currentSlideIndex - 1;
      const prevSlideSteps = slides[prevIndex].totalSteps;
      setCurrentSlideIndex(prevIndex);
      setCurrentStepIndex(prevSlideSteps); // Show all steps when stepping backward
    }
  }, [currentStepIndex, currentSlideIndex, slides, isOverviewOpen]);

  const goToSlide = useCallback((slideIndex: number, stepIndex: number = 0) => {
    if (slideIndex < 0 || slideIndex >= slides.length) return;
    setDirection(slideIndex >= currentSlideIndex ? 1 : -1);
    setCurrentSlideIndex(slideIndex);
    setCurrentStepIndex(stepIndex);
    setIsOverviewOpen(false);
  }, [currentSlideIndex, slides.length]);

  const toggleOverview = useCallback(() => {
    setIsOverviewOpen((prev) => !prev);
  }, []);

  const closeOverview = useCallback(() => {
    setIsOverviewOpen(false);
  }, []);

  const toggleFullscreen = useCallback(() => {
    if (!document.fullscreenElement) {
      document.documentElement.requestFullscreen().catch(() => {});
      setIsFullscreen(true);
    } else {
      if (document.exitFullscreen) {
        document.exitFullscreen().catch(() => {});
        setIsFullscreen(false);
      }
    }
  }, []);

  // Expose for testing/scripts
  useEffect(() => {
    (window as any).__goToSlide = goToSlide;
  }, [goToSlide]);

  // Sync fullscreen state if user exits via ESC
  useEffect(() => {
    const handleFullscreenChange = () => {
      setIsFullscreen(!!document.fullscreenElement);
    };
    document.addEventListener('fullscreenchange', handleFullscreenChange);
    return () => document.removeEventListener('fullscreenchange', handleFullscreenChange);
  }, []);

  return (
    <PresentationContext.Provider
      value={{
        slides,
        currentSlideIndex,
        currentStepIndex,
        currentSlide,
        direction,
        isOverviewOpen,
        isFullscreen,
        progressPercent,
        nextStepOrSlide,
        prevStepOrSlide,
        goToSlide,
        toggleOverview,
        toggleFullscreen,
        closeOverview,
      }}
    >
      {children}
    </PresentationContext.Provider>
  );
};

export const usePresentation = (): PresentationContextType => {
  const context = useContext(PresentationContext);
  if (!context) {
    throw new Error('usePresentation must be used within a PresentationProvider');
  }
  return context;
};
