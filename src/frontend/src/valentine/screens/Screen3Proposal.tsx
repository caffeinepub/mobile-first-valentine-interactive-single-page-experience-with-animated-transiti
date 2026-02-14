import { useState, useEffect } from 'react';
import { TeddyProposalAnimation } from '../components/TeddyProposalAnimation';
import { DriftingPhotoBackground } from '../components/DriftingPhotoBackground';
import { HeartFlowOverlay } from '../components/HeartFlowOverlay';

interface Screen3ProposalProps {
  onComplete: () => void;
}

export function Screen3Proposal({ onComplete }: Screen3ProposalProps) {
  const [showText, setShowText] = useState(false);
  const [showPhotoDrift, setShowPhotoDrift] = useState(false);
  const [fadeToBlack, setFadeToBlack] = useState(false);

  const handleAnimationComplete = () => {
    setShowText(true);
    
    // After showing text, emphasize photo drift
    setTimeout(() => {
      setShowPhotoDrift(true);
      
      // Then fade to black
      setTimeout(() => {
        setFadeToBlack(true);
        
        // Call onComplete after black overlay is fully opaque
        setTimeout(() => {
          onComplete();
        }, 2000);
      }, 2500);
    }, 3000);
  };

  return (
    <div className="relative w-full h-full bg-gradient-to-br from-valentine-pink via-valentine-light to-valentine-rose overflow-hidden">
      {/* Drifting Photo Background */}
      <DriftingPhotoBackground emphasized={showPhotoDrift} />

      {/* Heart Flow Overlay */}
      <HeartFlowOverlay />

      {/* Animation Container */}
      <div className={`absolute inset-0 flex items-center justify-center transition-opacity duration-1000 z-30 ${showText ? 'opacity-0' : 'opacity-100'}`}>
        <TeddyProposalAnimation onComplete={handleAnimationComplete} />
      </div>

      {/* Final Text */}
      {showText && !showPhotoDrift && (
        <div className="absolute inset-0 flex flex-col items-center justify-center px-6 text-center animate-fade-in z-30">
          <p className="text-4xl md:text-5xl font-bold text-valentine-deep mb-6 font-valentine">
            See you soon darling
          </p>
          <p className="text-3xl md:text-4xl font-semibold text-valentine-rose font-valentine">
            I love you…
          </p>
        </div>
      )}

      {/* Black Fade Overlay */}
      <div 
        className={`absolute inset-0 bg-black z-40 transition-opacity duration-2000 ${fadeToBlack ? 'opacity-100' : 'opacity-0'}`}
      />
    </div>
  );
}
