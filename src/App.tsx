import React from 'react';
import { PresentationProvider } from './context/PresentationContext';
import { useKeyboardControls } from './hooks/useKeyboardControls';
import { AmbientBackground } from './components/canvas/AmbientBackground';
import { SlideCanvas } from './components/canvas/SlideCanvas';
import { FloatingControls } from './components/navigation/FloatingControls';
import { ProgressBar } from './components/navigation/ProgressBar';
import { OverviewModal } from './components/navigation/OverviewModal';

const PresentationApp: React.FC = () => {
  // Activate global presentation keyboard shortcuts
  useKeyboardControls();

  return (
    <div className="relative w-screen h-screen overflow-hidden bg-dark-canvas text-gray-100 flex flex-col justify-between select-none">
      <AmbientBackground />
      <ProgressBar />
      <SlideCanvas />
      <FloatingControls />
      <OverviewModal />
    </div>
  );
};

export default function App() {
  return (
    <PresentationProvider>
      <PresentationApp />
    </PresentationProvider>
  );
}
