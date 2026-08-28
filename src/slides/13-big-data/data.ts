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
        title: 'Record Everything in Lock-Step Replays',
        description: 'The replay is recorded in realtime, allowing entering midscenario with one click. Allows to Rewind and Rewatch your runs.',
        videoUrl: '/assets/Oblivity_2/Replaysystem.mov',
      },
      {
        id: 'process-recorded-data',
        stepNumber: '02',
        title: 'Process the Recorded Data',
        description: 'Segment movements into micro-movements. Analyze and evaluate performance scores in real time.',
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
        title: 'Compare Against Thousands of Other Players in the Same Skill Level to Find Strengths and Weaknesses',
        comparisons: [
          {
            metric: 'Path Efficiency',
            delta: '+10%',
            isPositive: true,
            detail: 'Better in Path Efficiency',
          },
          {
            metric: 'Target Estimation',
            delta: '-4%',
            isPositive: false,
            detail: 'Worse in Target Estimation',
          },
        ],
      },
    ],
  },
};

