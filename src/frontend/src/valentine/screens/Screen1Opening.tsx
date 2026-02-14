import { useState } from 'react';
import { Button } from '@/components/ui/button';
import { DriftingPhotoBackground } from '../components/DriftingPhotoBackground';
import { HeartFlowOverlay } from '../components/HeartFlowOverlay';

interface Screen1OpeningProps {
  onComplete: () => void;
}

export function Screen1Opening({ onComplete }: Screen1OpeningProps) {
  const [noClickCount, setNoClickCount] = useState(0);

  const handleNoClick = () => {
    setNoClickCount(prev => prev + 1);
  };

  const handleYesClick = () => {
    onComplete();
  };

  // Calculate button scales based on click count
  const noScale = Math.max(0.4, 1 - noClickCount * 0.12);
  const yesScale = Math.min(2, 1 + noClickCount * 0.15);

  return (
    <div className="relative w-full h-full bg-gradient-to-br from-valentine-pink via-valentine-light to-valentine-rose overflow-hidden">
      {/* Drifting Photo Background */}
      <DriftingPhotoBackground />

      {/* Heart Flow Overlay */}
      <HeartFlowOverlay />

      {/* Floating Teddy Bears */}
      <div className="absolute inset-0 pointer-events-none z-20">
        {[...Array(6)].map((_, i) => (
          <img
            key={i}
            src="/assets/generated/teddy-sticker.dim_512x512.png"
            alt=""
            className="absolute w-16 h-16 animate-float-teddy opacity-40"
            style={{
              left: `${10 + (i * 15) % 80}%`,
              top: `${15 + (i * 20) % 70}%`,
              animationDelay: `${i * 0.7}s`,
              animationDuration: `${5 + (i % 2)}s`,
            }}
          />
        ))}
      </div>

      {/* Glowing Hearts Particles */}
      <div className="absolute inset-0 pointer-events-none opacity-20 z-20">
        <img
          src="/assets/generated/hearts-particles.dim_512x512.png"
          alt=""
          className="absolute top-10 left-10 w-32 h-32 animate-glow-pulse"
        />
        <img
          src="/assets/generated/hearts-particles.dim_512x512.png"
          alt=""
          className="absolute bottom-20 right-10 w-32 h-32 animate-glow-pulse"
          style={{ animationDelay: '1s' }}
        />
      </div>

      {/* Main Content */}
      <div className="relative z-30 flex flex-col items-center justify-center h-full px-6 text-center">
        <h1 className="text-4xl md:text-5xl font-bold text-valentine-deep mb-12 animate-fade-in font-valentine leading-tight">
          Will you be my Valentine Reem?
        </h1>

        <div className="flex flex-col sm:flex-row gap-6 items-center justify-center">
          <Button
            onClick={handleYesClick}
            size="lg"
            className="bg-valentine-rose hover:bg-valentine-deep text-white font-semibold px-12 py-6 text-xl rounded-full shadow-valentine transition-all duration-300 hover:scale-105 min-h-[56px]"
            style={{
              transform: `scale(${yesScale})`,
              transition: 'transform 0.3s ease-out',
            }}
          >
            Yes
          </Button>

          <Button
            onClick={handleNoClick}
            size="lg"
            variant="outline"
            className="border-2 border-valentine-rose text-valentine-rose hover:bg-valentine-rose/10 font-semibold px-12 py-6 text-xl rounded-full shadow-valentine transition-all duration-300 min-h-[56px]"
            style={{
              transform: `scale(${noScale})`,
              transition: 'transform 0.3s ease-out',
            }}
          >
            No
          </Button>
        </div>
      </div>
    </div>
  );
}
