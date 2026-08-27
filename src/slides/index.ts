import { SlideData } from '../types/slide';
import { heroFrontSlide } from './01-hero-front/data';
import { aboutSlide } from './02-about/data';
import { aimTrainerSlide } from './03-aim-trainer/data';
import { sensitivityFinderSlide } from './04-sensitivity-finder/data';
import { featureGallerySlide } from './05-feature-gallery/data';
import { heroAimTrackerSlide } from './06-hero-aim-tracker/data';
import { aimTrackerTechSlide } from './07-aim-tracker-tech/data';
import { aimTrackerDataSlide } from './08-aim-tracker-data/data';
import { heroOblivityCoachSlide } from './09-hero-oblivity-coach/data';
import { nextGenAimTrainerSlide } from './10-next-gen-aim-trainer/data';
import { trainingPathSlide } from './11-training-path/data';
import { mistakeRecognitionSlide } from './12-mistake-recognition/data';
import { bigDataSlide } from './13-big-data/data';
import { hardwareTrackingSlide } from './14-hardware-tracking/data';
import { heroSocialMediaSlide } from './15-hero-social-media/data';
import { socialChannelsSlide } from './16-social-channels/data';
import { gripStrengthSlide } from './19-example-grip-strength/data';
import { focusTargetCrosshairSlide } from './20-focus-target-crosshair/data';
import { mouseFinderCaseStudySlide } from './21-mouse-finder-case-study/data';
import { zowieCollaborationSlide } from './18-zowie-collaboration/data';

export const slides: SlideData[] = [
  heroFrontSlide,
  aboutSlide,
  aimTrainerSlide,
  sensitivityFinderSlide,
  featureGallerySlide,
  heroAimTrackerSlide,
  aimTrackerTechSlide,
  aimTrackerDataSlide,
  heroOblivityCoachSlide,
  nextGenAimTrainerSlide,
  trainingPathSlide,
  mistakeRecognitionSlide,
  bigDataSlide,
  hardwareTrackingSlide,
  heroSocialMediaSlide,
  socialChannelsSlide,
  gripStrengthSlide,
  focusTargetCrosshairSlide,
  mouseFinderCaseStudySlide,
  zowieCollaborationSlide,
];

export const initialSlides = slides;
export * from '../types/slide';
