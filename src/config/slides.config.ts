export interface PillarItem {
  icon: string;
  title: string;
  description: string;
}

export interface MetricItem {
  value: string;
  label: string;
}

export interface SlideData {
  id: string;
  type: 'hero' | 'split' | 'pillars' | 'showcase' | 'cta';
  badge?: string;
  title: string;
  subtitle?: string;
  totalSteps: number;
  content: {
    tagline?: string;
    leadText?: string;
    bulletPoints?: string[];
    pillars?: PillarItem[];
    metrics?: MetricItem[];
    showcaseTitle?: string;
    showcaseDescription?: string;
    ctaButtonText?: string;
    ctaContactEmail?: string;
    ctaWebsite?: string;
    notes?: string;
  };
}

export const initialSlides: SlideData[] = [
  {
    id: 'hero',
    type: 'hero',
    badge: 'Brand Presentation',
    title: 'Oblivity',
    subtitle: 'Your concise brand subtitle goes here',
    totalSteps: 1, // Step 0: Hero Title & Logo, Step 1: Subtitle & CTA pill
    content: {
      tagline: 'Precision. Impact. Clarity.',
      ctaButtonText: 'Start Presentation'
    }
  },
  {
    id: 'vision',
    type: 'split',
    badge: 'Vision & Mission',
    title: 'What Drives Oblivity',
    subtitle: 'Core vision and problem statement overview',
    totalSteps: 2, // Step 0: Layout, Step 1: Point 1, Step 2: Point 2
    content: {
      leadText: 'Add your primary vision statement or executive summary here.',
      bulletPoints: [
        'Key Pillar / Strategic Point 1 — Describe your main focus or solution.',
        'Key Pillar / Strategic Point 2 — Highlight what sets your brand apart.'
      ]
    }
  },
  {
    id: 'pillars',
    type: 'pillars',
    badge: 'Core Value Pillars',
    title: 'The Pillars of Oblivity',
    subtitle: 'Three foundational strengths driving our brand',
    totalSteps: 3, // Step 1: Card 1, Step 2: Card 2, Step 3: Card 3
    content: {
      pillars: [
        {
          icon: 'Zap',
          title: 'Pillar One',
          description: 'Short description of your first core strength or product capability.'
        },
        {
          icon: 'Layers',
          title: 'Pillar Two',
          description: 'Short description of your second key advantage or design standard.'
        },
        {
          icon: 'TrendingUp',
          title: 'Pillar Three',
          description: 'Short description of your third metric, value driver, or goal.'
        }
      ]
    }
  },
  {
    id: 'showcase',
    type: 'showcase',
    badge: 'Showcase / Features',
    title: 'Product & Capabilities',
    subtitle: 'Key highlights, deliverables, and performance markers',
    totalSteps: 2, // Step 0: Title, Step 1: Feature block, Step 2: Metrics
    content: {
      showcaseTitle: 'Core Deliverables',
      showcaseDescription: 'A brief summary of your featured product, service offering, or milestone.',
      metrics: [
        { value: '100%', label: 'Metric Label A' },
        { value: '2.5x', label: 'Metric Label B' },
        { value: '24/7', label: 'Metric Label C' }
      ]
    }
  },
  {
    id: 'cta',
    type: 'cta',
    badge: 'Next Steps',
    title: 'Ready for the Future',
    subtitle: 'Get in touch or learn more about Oblivity',
    totalSteps: 1, // Step 0: Title, Step 1: Contact details
    content: {
      ctaContactEmail: 'contact@oblivity.com',
      ctaWebsite: 'www.oblivity.com'
    }
  }
];
