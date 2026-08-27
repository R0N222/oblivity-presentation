import { SlideData } from '../../types/slide';

export const ourFormatsSlide: SlideData = {
  id: 'our-formats',
  type: 'standard',
  layout: 'our-formats',
  title: 'Our Formats',
  totalSteps: 0,
  content: {
    formats: [
      {
        title: 'Performance Tips',
        subtitle: 'Form and ergonomics',
        imageUrl: '/assets/content/Formats/find_your_from.png',
      },
      {
        title: 'Esports Case Studies',
        subtitle: 'Research based testing and analysis',
        imageUrl: '/assets/content/Formats/Crosshair Vs target.png',
      },
      {
        title: 'Warm Ups & Routines',
        subtitle: 'Research-based warm ups and aim training routines',
        imageUrl: '/assets/content/Formats/Warmup.png',
      },
    ],
  },
};
