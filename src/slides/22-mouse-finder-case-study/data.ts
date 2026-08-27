import { SlideData } from '../../types/slide';

export const mouseFinderCaseStudySlide: SlideData = {
  id: 'mouse-finder-case-study',
  type: 'standard',
  layout: 'mouse-finder-folds',
  badge: 'Upcoming Case Study',
  title: 'Mouse Finder Case Study',
  subtitle: 'Upcoming YouTube Video',
  totalSteps: 2,
  content: {
    folds: [
      {
        id: 'mouse-shape',
        title: 'Mouse Shape',
        subtitle: 'Curvature, hump placement & ergonomic grip compatibility',
        tag: 'Grip & Curvature',
        images: [
          {
            url: '/assets/content/Mouse Guide/mouse-shape-2.png',
            alt: 'Mouse Shape Biomechanical Analysis',
            aspectRatio: 902 / 494,
          },
        ],
      },
      {
        id: 'mouse-weight',
        title: 'Mouse Weight',
        subtitle: 'Inertia balance, flick acceleration & micro-adjustment stopping power',
        tag: 'Mass & Acceleration',
        images: [
          {
            url: '/assets/content/Mouse Guide/mouse_weigth.png',
            alt: 'Mouse Weight Inertia vs Dynamic Control Analysis',
            aspectRatio: 2048 / 1325,
          },
        ],
      },
      {
        id: 'mouse-length',
        title: 'Mouse Length',
        subtitle: 'Hand size scaling, palm contact & vertical range of motion freedom',
        tag: 'Hand Proportions',
        images: [
          {
            url: '/assets/content/Mouse Guide/mouse_length.png',
            alt: 'Mouse Length vs Hand Dimension Fitting Curve',
            aspectRatio: 2048 / 1100,
          },
        ],
      },
    ],
  },
};
