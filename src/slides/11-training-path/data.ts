import { SlideData } from '../../types/slide';

export const trainingPathSlide: SlideData = {
  id: 'training-path',
  type: 'standard',
  layout: 'training-path',
  badge: 'Gamified Progression',
  title: 'Duolingo-Style Adaptive Path',
  subtitle: 'Individualized skill progression tree dynamically adapted to your weaknesses',
  totalSteps: 3,
  content: {
    leadText: 'A visual, gamified learning path that replaces guesswork with clear, structured milestones.',
    bulletPoints: [
      'Personalized Skill Tree — Branching curriculum covering Click-Timing, Speed Flicking, Dynamic Tracking, and Target Switching.',
      'Adaptive Lesson Generation — When you struggle with micro-adjustments, the system branches into specialized remedy drills.',
      'Bite-Sized Interactive Units — Daily 10-15 minute routines optimized for neuroplasticity and habit retention.',
      'Multiplayer Progression & Leagues — Weekly competitive tier ladders and head-to-head async challenges.',
    ],
  },
};
