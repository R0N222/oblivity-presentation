import { SlideData } from '../../types/slide';

export const focusTargetCrosshairSlide: SlideData = {
  id: 'focus-target-crosshair',
  type: 'standard',
  layout: 'case-study-gallery',
  badge: 'Case Study',
  title: 'Should you Focus on Target or Crosshair?',
  subtitle: 'A YouTube Long-Form Case Study',
  totalSteps: 0,
  content: {
    galleryImages: [
      {
        url: '/assets/content/crosshair vs target focus/thumbnail_target_crosshair_focus.png',
        alt: 'Focus on Target or Crosshair YouTube Video Thumbnail',
        row: 'top',
        aspectRatio: 889 / 642,
      },
      {
        url: '/assets/content/crosshair vs target focus/scenario_target_crosshair.png',
        alt: 'Controlled Testing Scenarios Benchmark',
        row: 'top',
        aspectRatio: 2048 / 952,
      },
      {
        url: '/assets/content/crosshair vs target focus/eyetracker.png',
        alt: 'Eye-Tracking Hardware Setup',
        row: 'bottom',
        aspectRatio: 3199 / 1949,
      },
      {
        url: '/assets/content/crosshair vs target focus/woot_interviwe.png',
        alt: 'Team Heretics Pro Player Interview',
        row: 'bottom',
        aspectRatio: 2048 / 1129,
      },
      {
        url: '/assets/content/crosshair vs target focus/zowie_interview.png',
        alt: 'Pro Player Esports Interview',
        row: 'bottom',
        aspectRatio: 1552 / 1778,
      },
    ],
  },
};

