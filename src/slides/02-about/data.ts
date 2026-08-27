import { SlideData } from '../../types/slide';

export const aboutSlide: SlideData = {
  id: 'about-oblivity',
  type: 'standard',
  layout: 'about',
  title: 'About Oblivity',
  subtitle: 'Founded in school and developed for over 6+ years.',
  totalSteps: 2,
  content: {
    leadText: 'Founded in school and developed for over 6+ years.',
    timeline: [
      {
        year: '2020',
        title: 'Started Working',
        subtitle: 'Founded in school',
        description: 'Born as a high school physics project to scientifically determine optimal sensitivity.',
        tag: '2020',
      },
      {
        year: '2022',
        title: 'Oblivity Launch',
        subtitle: '24. March 2022',
        description: 'Official release on Steam reaching aim-training enthusiasts worldwide.',
        tag: '2022',
      },
      {
        year: '2026',
        title: '200k+ Players',
        subtitle: 'Very Positive (1440 Reviews)',
        description: '27.08.2026',
        tag: 'Today',
      },
    ],
    metrics: [
      { value: '200k+', label: 'Players', detail: 'Steam' },
      { value: 'Very Positive', label: '1440 Reviews', detail: 'Steam Store' },
    ],
    mediaUrl: '/assets/brand/steam-page.png',
  },
};
