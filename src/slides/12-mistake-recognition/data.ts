import { SlideData } from '../../types/slide';

export const mistakeRecognitionSlide: SlideData = {
  id: 'mistake-recognition',
  type: 'standard',
  layout: 'mistake-recognition',
  badge: 'Automated Diagnosis',
  title: 'Aiming Mistake Recognition Engine',
  subtitle: 'Real-time diagnostic feedback loop with instant round replay injection',
  totalSteps: 3,
  content: {
    leadText: 'Instead of generic scorecards, Oblivity Coach analyzes your mechanical errors immediately after each session.',
    bulletPoints: [
      'Post-Session Coach Callout — "We noticed consistent under-shooting on wide left flicks during Phase 2. Would you like to fix this?"',
      'Exact Mistake Round Replay — 1-click jump to replay the exact missed targets with ghost overlay comparison.',
      'Automated Lecture Re-weighting — Automatically injects 3 custom remediation drills into your next training session.',
    ],
  },
};
