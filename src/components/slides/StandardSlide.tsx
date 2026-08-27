import React from 'react';
import { SlideData } from '../../config/slides.config';
import { FeatureGallery } from './FeatureGallery';
import {
  AboutLayout,
  TilesLayout,
  AimTrainerLayout,
  SensitivityLayout,
  TechPipelineLayout,
  DataMeasurementLayout,
  NextGenLayout,
  TrainingPathLayout,
  MistakeRecognitionLayout,
  BigDataLayout,
  HardwareTrackingLayout,
  SocialStatsLayout,
  SponsorshipLayout,
  DefaultSlideLayout,
} from './layouts';

interface StandardSlideProps {
  slide: SlideData;
}

export const StandardSlide: React.FC<StandardSlideProps> = ({ slide }) => {
  switch (slide.layout) {
    case 'about':
      return <AboutLayout slide={slide} />;
    case 'aim-trainer':
      return <AimTrainerLayout slide={slide} />;
    case 'tiles':
      return <TilesLayout slide={slide} />;
    case 'sensitivity':
      return <SensitivityLayout slide={slide} />;
    case 'gallery':
      return <FeatureGallery slide={slide} />;
    case 'tech-pipeline':
      return <TechPipelineLayout slide={slide} />;
    case 'data-measurement':
      return <DataMeasurementLayout slide={slide} />;
    case 'next-gen':
      return <NextGenLayout slide={slide} />;
    case 'training-path':
      return <TrainingPathLayout slide={slide} />;
    case 'mistake-recognition':
      return <MistakeRecognitionLayout slide={slide} />;
    case 'big-data':
      return <BigDataLayout slide={slide} />;
    case 'hardware-tracking':
      return <HardwareTrackingLayout slide={slide} />;
    case 'social-stats':
      return <SocialStatsLayout slide={slide} />;
    case 'sponsorship':
      return <SponsorshipLayout slide={slide} />;
    default:
      return <DefaultSlideLayout slide={slide} />;
  }
};
