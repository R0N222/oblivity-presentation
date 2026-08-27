import { SlideData } from '../../types/slide';

export const bigDataSlide: SlideData = {
  id: 'big-data',
  type: 'standard',
  layout: 'big-data',
  title: 'Big Data Makes It Possible',
  totalSteps: 2,
  content: {
    bigDataSteps: [
      {
        id: 'record-lock-step',
        stepNumber: '01',
        title: 'Record everything in Lock Step Replays',
        description: 'They allow in realtime to rewind, and continue playing from an older position.',
        videoUrl: '/assets/Oblivity_2/Replaysystem.mov',
      },
      {
        id: 'process-recorded-data',
        stepNumber: '02',
        title: 'Process the Recorded Data',
        metrics: [
          { name: 'Path Efficiency', value: '98.2%', detail: 'Direct path vs actual trajectory' },
          { name: 'Smoothness', value: '0.042', detail: 'Micro-jitter velocity variance' },
          { name: 'Overshoot', value: '+1.8 px', detail: 'Target entry overshoot deviation' },
          { name: 'Undershoot', value: '-0.4 px', detail: 'Correction deceleration delta' },
          { name: 'Target Order Score', value: '94.5', detail: 'Optimal acquisition sequence' },
        ],
      },
      {
        id: 'compare-peer-data',
        stepNumber: '03',
        title: 'Compare it against thousands of other players in the same skill level to find strengths and weaknesses',
        comparisons: [
          {
            metric: 'Path Efficiency',
            delta: '+10%',
            isPositive: true,
            detail: 'Better than peer skill tier average',
          },
          {
            metric: 'Target Estimation',
            delta: '-4%',
            isPositive: false,
            detail: 'Worse than peer skill tier average',
          },
        ],
      },
    ],
  },
};

