export type SlideType = 'hero' | 'standard';

export interface PillarItem {
  icon: string;
  title: string;
  description: string;
  highlight?: string;
}

export interface MetricItem {
  value: string;
  label: string;
  change?: string;
  detail?: string;
}

export interface PipelineStep {
  step: string;
  title: string;
  description: string;
  tag?: string;
}

export interface DetectionSystemItem {
  id: string;
  title: string;
  description: string;
  color: string;
  tag?: string;
  images?: string[];
}

export interface SocialChannel {
  platform: 'tiktok' | 'instagram' | 'youtube';
  handle: string;
  views: string;
  followers: string;
  videos: string;
  highlight: string;
  color: string;
}

export interface ScatterPoint {
  player: 'Casual' | 'Monesy' | 'Nocries';
  distance: number;
  speed: number;
}

export interface VideoClip {
  id: string;
  title: string;
  tag: string;
  description: string;
  src: string;
}

export interface SlideData {
  id: string;
  type: SlideType;
  theme?: 'dark' | 'light';
  layout?:
    | 'about'
    | 'tiles'
    | 'aim-trainer'
    | 'sensitivity'
    | 'gallery'
    | 'tech-pipeline'
    | 'data-measurement'
    | 'next-gen'
    | 'training-path'
    | 'mistake-recognition'
    | 'big-data'
    | 'hardware-tracking'
    | 'social-stats'
    | 'sponsorship';
  badge?: string;
  segmentNumber?: string;
  title: string;
  subtitle?: string;
  totalSteps: number;
  content: {
    heroVariant?: 'front' | 'segment';
    tagline?: string;
    leadText?: string;
    bulletPoints?: string[];
    pillars?: PillarItem[];
    metrics?: MetricItem[];
    pipelineSteps?: PipelineStep[];
    detectionSystems?: DetectionSystemItem[];
    socialChannels?: SocialChannel[];
    videoClips?: VideoClip[];
    ctaButtonText?: string;
    ctaWebsite?: string;
    notes?: string;
    additionalDetails?: Record<string, any>;
  };
}
