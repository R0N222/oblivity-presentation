import React from 'react';
import { SlideData } from '../../config/slides.config';
import { HeroSlide } from './HeroSlide';
import { SplitSlide } from './SplitSlide';
import { PillarsSlide } from './PillarsSlide';
import { ShowcaseSlide } from './ShowcaseSlide';
import { CTASlide } from './CTASlide';

interface SlideRendererProps {
  slide: SlideData;
}

export const SlideRenderer: React.FC<SlideRendererProps> = ({ slide }) => {
  switch (slide.type) {
    case 'hero':
      return <HeroSlide slide={slide} />;
    case 'split':
      return <SplitSlide slide={slide} />;
    case 'pillars':
      return <PillarsSlide slide={slide} />;
    case 'showcase':
      return <ShowcaseSlide slide={slide} />;
    case 'cta':
      return <CTASlide slide={slide} />;
    default:
      return <HeroSlide slide={slide} />;
  }
};
