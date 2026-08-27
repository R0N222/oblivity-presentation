import { SlideData } from '../../types/slide';

export const aboutSlide: SlideData = {
  id: 'about-oblivity',
  type: 'standard',
  layout: 'about',
  badge: 'Oblivity 1.0 Heritage',
  title: 'About Us — Oblivity v1',
  subtitle: 'From a high school passion project to an industry-disrupting aim platform',
  totalSteps: 3,
  content: {
    leadText: 'Oblivity was born to solve a fundamental problem: standard aim trainers isolate mechanics in artificial environments without measuring true biomechanical data.',
    bulletPoints: [
      'Started in school as a software engineering experiment dedicated to precision mouse tracking.',
      'Official Steam release in 2022, rapidly building a dedicated competitive following.',
      'Over 200,000+ all-time players with a Very Positive review rating from hardcore aimers.',
    ],
    metrics: [
      { value: '200K+', label: 'All-Time Players', detail: 'Organic Steam community' },
      { value: '2022', label: 'Initial Launch', detail: 'Self-published release' },
      { value: '167M+', label: 'Media Impressions', detail: 'Across social ecosystem' },
    ],
  },
};
