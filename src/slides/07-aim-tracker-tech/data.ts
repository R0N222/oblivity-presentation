import { SlideData } from '../../types/slide';

export const aimTrackerTechSlide: SlideData = {
  id: 'aim-tracker-tech',
  type: 'standard',
  layout: 'tech-pipeline',
  badge: 'Computer Vision & ML',
  title: 'Aim Tracker: The Technical Pipeline',
  subtitle: 'Extracting granular mechanical data directly from raw gameplay video',
  totalSteps: 4,
  content: {
    leadText: 'Using computer vision and custom labeled datasets, Aim Tracker inspects gameplay without requiring intrusive game-client hooks.',
    pipelineSteps: [
      {
        step: '01',
        title: 'Video Capture Stream',
        description: 'High-framerate gameplay video feed ingested directly from user screen recordings or live OBS streams.',
        tag: 'Input Layer',
      },
      {
        step: '02',
        title: 'Roboflow ML Detection',
        description: 'Fine-tuned convolutional & YOLO models detect enemy hitboxes, head positions, and crosshairs frame-by-frame.',
        tag: 'Model Inference',
      },
      {
        step: '03',
        title: 'Trajectory Segmentation',
        description: 'Mathematical segmentation of the mouse path: isolating reaction latency, flick velocity, and micro-corrections.',
        tag: 'Algorithmic Decomposition',
      },
      {
        step: '04',
        title: 'Objective Aim Telemetry',
        description: 'Generates structured mechanical metrics: path efficiency, click timing, over/undershoot percentages.',
        tag: 'Data Output',
      },
    ],
  },
};
