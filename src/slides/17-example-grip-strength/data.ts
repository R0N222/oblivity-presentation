import { SlideData } from '../../types/slide';

export const gripStrengthSlide: SlideData = {
  id: 'example-grip-strength',
  type: 'standard',
  layout: 'video-showcase',
  badge: 'Viral Content Example',
  title: 'Example 1: Science-based Aim Grip Strength Trainer (2.6m views)',
  totalSteps: 3,
  content: {
    mediaUrl: '/assets/content/Grip Strength_1.mp4',
    leadText: 'By grounding aim advice in biomechanics and neuromuscular control, this viral breakdown achieved over 2.6M views while reinforcing Oblivity as the leading scientific aim authority.',
    metrics: [
      { value: '2.6M', label: 'Total Views', detail: 'Organic viral reach across TikTok & Reels' },
      { value: '185K+', label: 'Engagements', detail: 'Likes, saves, and pro player shares' },
      { value: '94%', label: 'Audience Retention', detail: 'High completion rate driving algorithm boost' },
    ],
    pillars: [
      {
        icon: 'Brain',
        title: 'Biomechanical Aim Science',
        description: 'Breaks down how isometric finger tension and forearm fatigue degrade micro-adjustments during high-stakes competitive gunfights.',
        highlight: 'Scientific Authority',
      },
      {
        icon: 'Activity',
        title: 'High-Retention Visual Hook',
        description: 'Combines dynamic motion graphics, live grip strength dynamometer testing, and in-game precision demonstrations.',
        highlight: 'Viral Content Formula',
      },
      {
        icon: 'Sparkles',
        title: 'Conversion & Brand Equity',
        description: 'Drives high-intent players directly from short-form curiosity to downloading Oblivity and exploring specialized sensitivity tools.',
        highlight: 'Organic User Acquisition',
      },
    ],
  },
};
