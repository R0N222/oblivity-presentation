export type SlideType = 'hero' | 'standard';

export interface PillarItem {
  icon?: string;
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

export interface TimelineItem {
  year: string;
  title: string;
  subtitle?: string;
  description?: string;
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

export interface SensitivityPhaseItem {
  id: string;
  stepNumber: string;
  title: string;
  videoUrl: string;
  tag?: string;
  description?: string;
}

export interface SensitivityPhase {
  phaseNumber: string;
  title: string;
  subtitle?: string;
  description?: string;
  items?: SensitivityPhaseItem[];
  placeholder?: boolean;
  placeholderText?: string;
}

export interface VideoClip {
  id: string;
  title: string;
  tag: string;
  description: string;
  src: string;
}

export interface BigDataStep {
  id: string;
  stepNumber: string;
  title: string;
  description?: string;
  videoUrl?: string;
  metrics?: Array<{
    name: string;
    value: string;
    detail?: string;
  }>;
  comparisons?: Array<{
    metric: string;
    delta: string;
    isPositive: boolean;
    detail?: string;
  }>;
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
    | 'video-showcase'
    | 'sponsorship'
    | 'case-study-gallery'
    | 'mouse-finder-folds'
    | 'content-creation-hero'
    | 'aim-tracker-hero'
    | 'coach-hero'
    | 'our-formats';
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
    timeline?: TimelineItem[];
    mediaUrl?: string;
    pipelineSteps?: PipelineStep[];
    detectionSystems?: DetectionSystemItem[];
    socialChannels?: SocialChannel[];
    videoClips?: VideoClip[];
    formats?: Array<{
      title: string;
      subtitle?: string;
      description?: string;
      imageUrl: string;
      tag?: string;
    }>;
    galleryImages?: Array<{
      url: string;
      title?: string;
      caption?: string;
      tag?: string;
      alt: string;
      row: 'top' | 'bottom';
      aspectRatio?: number;
    }>;
    folds?: Array<{
      id: string;
      title: string;
      subtitle?: string;
      tag?: string;
      images: Array<{
        url: string;
        alt: string;
        aspectRatio?: number;
      }>;
    }>;
    sensitivityPhases?: SensitivityPhase[];
    bigDataSteps?: BigDataStep[];
    ctaButtonText?: string;
    ctaWebsite?: string;
    alignmentSentence?: string;
    alignmentTags?: string[];
    containerTitle?: string;
    collaborationIdeas?: Array<{
      title: string;
      secondaryText?: string;
      description?: string;
      icon?: string;
      bullets?: string[];
    }>;
    notes?: string;
    additionalDetails?: Record<string, any>;
  };
}
