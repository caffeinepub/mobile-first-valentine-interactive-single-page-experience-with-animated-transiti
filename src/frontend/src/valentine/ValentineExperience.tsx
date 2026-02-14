import { useState } from 'react';
import { Screen1Opening } from './screens/Screen1Opening';
import { Screen2Message } from './screens/Screen2Message';
import { Screen3Proposal } from './screens/Screen3Proposal';
import { ScreenTransitionLayer } from './components/ScreenTransitionLayer';
import { usePreloadImages } from './hooks/usePreloadImages';

type Screen = 'screen1' | 'screen2' | 'screen3' | 'end';

const PHOTO_ASSETS = [
  '/assets/generated/transition-photo-1-framed.dim_900x900.png',
  '/assets/generated/transition-photo-2-framed.dim_900x900.png',
  '/assets/generated/transition-photo-3-framed.dim_900x900.png',
  '/assets/generated/transition-photo-4-framed.dim_900x900.png',
];

export function ValentineExperience() {
  const [currentScreen, setCurrentScreen] = useState<Screen>('screen1');
  const [isTransitioning, setIsTransitioning] = useState(false);

  // Preload photo assets
  usePreloadImages(PHOTO_ASSETS);

  const handleTransition = (nextScreen: Screen) => {
    setIsTransitioning(true);
    
    // Wait for transition animation to complete
    setTimeout(() => {
      setCurrentScreen(nextScreen);
      setIsTransitioning(false);
    }, 1500);
  };

  const handleScreen1Complete = () => {
    handleTransition('screen2');
  };

  const handleScreen2Complete = () => {
    handleTransition('screen3');
  };

  const handleScreen3Complete = () => {
    handleTransition('end');
  };

  return (
    <div className="relative w-full h-screen overflow-hidden">
      {/* Current Screen */}
      <div className={`absolute inset-0 transition-opacity duration-500 ${isTransitioning ? 'opacity-0' : 'opacity-100'}`}>
        {currentScreen === 'screen1' && <Screen1Opening onComplete={handleScreen1Complete} />}
        {currentScreen === 'screen2' && <Screen2Message onComplete={handleScreen2Complete} />}
        {currentScreen === 'screen3' && <Screen3Proposal onComplete={handleScreen3Complete} />}
        {currentScreen === 'end' && (
          <div className="fixed inset-0 bg-black z-50" />
        )}
      </div>

      {/* Transition Layer */}
      {isTransitioning && <ScreenTransitionLayer />}
    </div>
  );
}
