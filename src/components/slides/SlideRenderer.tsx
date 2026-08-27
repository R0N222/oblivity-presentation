import React from 'react';
import { SlideData } from '../../config/slides.config';
import { HeroSlide } from './HeroSlide';
import { StandardSlide } from './StandardSlide';

interface SlideRendererProps {
  slide: SlideData;
}

export const SlideRenderer: React.FC<SlideRendererProps> = ({ slide }) => {
  switch (slide.type) {
    case 'hero':
      return <HeroSlide slide={slide} />;
    case 'standard':
    default:
      return <StandardSlide slide={slide} />;
  }
};
