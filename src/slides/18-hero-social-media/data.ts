import { SlideData } from '../../types/slide';

export const heroSocialMediaSlide: SlideData = {
  id: 'hero-social-media',
  type: 'hero',
  layout: 'content-creation-hero',
  badge: 'Segment 04',
  segmentNumber: '04 / 04',
  title: 'Oblivity Content Creation',
  subtitle: 'Massive Organic Reach & Dedicated Community',
  totalSteps: 0,
  content: {
    heroVariant: 'segment',
    tagline: '150M+ Combined Views Across All Platforms',
    ctaButtonText: 'Explore Channels',
    metrics: [
      { value: '150M+', label: 'Combined Views', detail: 'Organic Video Views' },
      { value: '215k', label: 'TikTok', detail: '@oblivity' },
      { value: '45k', label: 'YouTube', detail: '@oblivityofficial' },
      { value: '43k', label: 'Instagram', detail: '@oblivity_official' },
    ],
  },
};
