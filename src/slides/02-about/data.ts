import { SlideData } from '../../types/slide';

export const aboutSlide: SlideData = {
  id: 'about-oblivity',
  type: 'standard',
  layout: 'about',
  title: 'About Us and Oblivity v1',
  subtitle: 'Founded in school and since then developed for over 4+ years now.',
  totalSteps: 2,
  content: {
    leadText: 'Founded in school and since then developed for over 4+ years now.',
    timeline: [
      {
        year: '2022',
        title: 'Oblivity Launch',
        subtitle: '24. March 2022 • Founded in school',
        description: 'Born as a high school physics project to scientifically determine optimal sensitivity.',
        tag: '2022',
      },
      {
        year: '2026',
        title: '200,000+ Players',
        subtitle: 'Very Positive (1,440+ reviews)',
        description: '27.08.2026',
        tag: 'Today',
      },
    ],
    metrics: [
      { value: '200,000+', label: 'Players', detail: 'Steam' },
      { value: 'Very Positive', label: '1,440+ Reviews', detail: 'Steam Store' },
    ],
    mediaUrl: '/assets/brand/steam-page.png',
  },
};
