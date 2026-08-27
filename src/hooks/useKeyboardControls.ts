import { useEffect } from 'react';
import { usePresentation } from '../context/PresentationContext';

export const useKeyboardControls = () => {
  const {
    nextStepOrSlide,
    prevStepOrSlide,
    toggleOverview,
    closeOverview,
    toggleFullscreen,
    goToSlide,
    slides,
    isOverviewOpen
  } = usePresentation();

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      // Don't trigger if user is typing in an input/textarea
      if (['INPUT', 'TEXTAREA'].includes((e.target as HTMLElement)?.tagName)) {
        return;
      }

      switch (e.code) {
        case 'ArrowDown':
        case 'ArrowRight':
        case 'Space':
        case 'PageDown':
          e.preventDefault();
          nextStepOrSlide();
          break;

        case 'ArrowUp':
        case 'ArrowLeft':
        case 'Backspace':
        case 'PageUp':
          e.preventDefault();
          prevStepOrSlide();
          break;

        case 'KeyF':
          e.preventDefault();
          toggleFullscreen();
          break;

        case 'KeyO':
          e.preventDefault();
          toggleOverview();
          break;

        case 'Escape':
          if (isOverviewOpen) {
            e.preventDefault();
            closeOverview();
          }
          break;

        case 'Home':
          e.preventDefault();
          goToSlide(0, 0);
          break;

        case 'End':
          e.preventDefault();
          goToSlide(slides.length - 1, 0);
          break;

        default:
          // Check for number keys 1-9 to quickly jump to slides
          if (e.key >= '1' && e.key <= '9') {
            const slideNum = parseInt(e.key, 10) - 1;
            if (slideNum < slides.length) {
              goToSlide(slideNum, 0);
            }
          }
          break;
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [
    nextStepOrSlide,
    prevStepOrSlide,
    toggleOverview,
    closeOverview,
    toggleFullscreen,
    goToSlide,
    slides.length,
    isOverviewOpen
  ]);
};
