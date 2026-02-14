import { useEffect, useState } from 'react';

interface TeddyProposalAnimationProps {
  onComplete: () => void;
}

export function TeddyProposalAnimation({ onComplete }: TeddyProposalAnimationProps) {
  const [frame, setFrame] = useState(0);
  const totalFrames = 16; // 4x4 sprite sheet
  const frameDuration = 200; // ms per frame

  useEffect(() => {
    const interval = setInterval(() => {
      setFrame(prev => {
        if (prev >= totalFrames - 1) {
          clearInterval(interval);
          setTimeout(onComplete, 500);
          return prev;
        }
        return prev + 1;
      });
    }, frameDuration);

    return () => clearInterval(interval);
  }, [onComplete]);

  // Calculate sprite position (4x4 grid)
  const row = Math.floor(frame / 4);
  const col = frame % 4;
  const spriteSize = 512; // Each frame is 512x512 in the 2048x2048 sheet

  return (
    <div className="relative w-80 h-80 md:w-96 md:h-96">
      <div
        className="w-full h-full bg-no-repeat"
        style={{
          backgroundImage: 'url(/assets/generated/teddy-proposal-spritesheet.dim_2048x2048.png)',
          backgroundSize: '400% 400%',
          backgroundPosition: `${col * 33.33}% ${row * 33.33}%`,
          imageRendering: 'crisp-edges',
        }}
      />
    </div>
  );
}
