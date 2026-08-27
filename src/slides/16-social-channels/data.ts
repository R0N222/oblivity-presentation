import { SlideData } from '../../types/slide';

export const socialChannelsSlide: SlideData = {
  id: 'social-channels',
  type: 'standard',
  layout: 'social-stats',
  badge: 'Audience & Reach',
  title: 'Oblivity: Grew Our Channels',
  subtitle: 'A dominant organic presence across all major short-form and long-form video platforms',
  totalSteps: 4,
  content: {
    leadText: 'Oblivity established massive brand equity through authentic, educational aim content and viral comparison videos.',
    socialChannels: [
      {
        platform: 'tiktok',
        handle: '@oblivity',
        views: '73.8M',
        followers: '215.6K',
        videos: '460',
        highlight: 'Viral short-form aim tests & pro sensitivity debates',
        color: '#00F2FE',
      },
      {
        platform: 'instagram',
        handle: '@oblivity_official',
        views: '64.1M',
        followers: '43.6K',
        videos: '151',
        highlight: 'High-engagement reels and mechanical breakdown slides',
        color: '#E1306C',
      },
      {
        platform: 'youtube',
        handle: '@oblivityofficial',
        views: '29.7M',
        followers: '45.0K',
        videos: '233',
        highlight: 'Deep-dive analysis, YouTube Shorts & feature reveals',
        color: '#FF0000',
      },
    ],
    metrics: [
      { value: '167.6M', label: 'Total Video Views', detail: '100% Organic Reach' },
      { value: '304K+', label: 'Combined Followers', detail: 'High-intent competitive players' },
      { value: '844', label: 'Published Videos', detail: 'Consistent weekly cadence' },
    ],
  },
};
