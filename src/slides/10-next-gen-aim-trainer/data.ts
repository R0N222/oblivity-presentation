import { SlideData } from '../../types/slide';

export const nextGenAimTrainerSlide: SlideData = {
  id: 'next-gen-aim-trainer',
  type: 'standard',
  layout: 'next-gen',
  badge: 'Oblivity 2.0 Vision',
  title: 'Building the Next Gen Aim Trainer',
  subtitle: 'Transitioning to a Freemium model with an intelligent automated AI Coach',
  totalSteps: 4,
  content: {
    leadText: 'Oblivity 2.0 transforms aim training from manual repetition into an automated, guided educational journey.',
    pillars: [
      {
        icon: 'Unlock',
        title: 'Going Freemium',
        description: 'Lowering the barrier to entry to onboard millions of competitive players into the Oblivity ecosystem.',
      },
      {
        icon: 'Bot',
        title: 'The Digital Aim Coach',
        description: 'An AI mentor that diagnoses your specific mechanics, explains your mistakes, and structures daily training.',
      },
      {
        icon: 'MessageSquareText',
        title: 'Text -> Scenario AI',
        description: 'Natural language generator: prompt "Valorant Bind B-Site retake with fast jiggle peaks" to instantly spawn drills.',
      },
      {
        icon: 'Repeat',
        title: 'Deterministic Replay Loop',
        description: 'Instantly replay the exact round you missed with identical target speeds to build muscle memory.',
      },
    ],
  },
};
