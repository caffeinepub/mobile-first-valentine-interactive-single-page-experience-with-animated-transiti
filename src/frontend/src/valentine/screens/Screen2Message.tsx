import { Button } from '@/components/ui/button';
import { DriftingPhotoBackground } from '../components/DriftingPhotoBackground';
import { HeartFlowOverlay } from '../components/HeartFlowOverlay';

interface Screen2MessageProps {
  onComplete: () => void;
}

export function Screen2Message({ onComplete }: Screen2MessageProps) {
  return (
    <div className="relative w-full h-full bg-gradient-to-br from-valentine-light via-valentine-pink to-valentine-rose overflow-hidden">
      {/* Drifting Photo Background */}
      <DriftingPhotoBackground />

      {/* Heart Flow Overlay */}
      <HeartFlowOverlay />

      {/* Decorative Background Elements */}
      <div className="absolute inset-0 pointer-events-none opacity-10 z-20">
        <img
          src="/assets/generated/hearts-particles.dim_512x512.png"
          alt=""
          className="absolute top-0 left-0 w-40 h-40 animate-glow-pulse"
        />
        <img
          src="/assets/generated/hearts-particles.dim_512x512.png"
          alt=""
          className="absolute bottom-0 right-0 w-40 h-40 animate-glow-pulse"
          style={{ animationDelay: '1.5s' }}
        />
      </div>

      {/* Main Content */}
      <div className="relative z-30 flex flex-col items-center justify-center h-full px-6 py-8 overflow-y-auto">
        {/* Bouquet and Rose */}
        <div className="flex items-center justify-center gap-4 mb-8 animate-gentle-sway">
          <img
            src="/assets/generated/bouquet.dim_1024x1024.png"
            alt="Bouquet"
            className="w-32 h-32 md:w-40 md:h-40 object-contain"
          />
          <img
            src="/assets/generated/rose.dim_512x512.png"
            alt="Rose"
            className="w-24 h-24 md:w-32 md:h-32 object-contain"
          />
        </div>

        {/* Message */}
        <div className="max-w-md bg-white/80 backdrop-blur-sm rounded-3xl p-8 shadow-valentine mb-6 animate-fade-in">
          <p className="text-valentine-deep text-lg md:text-xl leading-relaxed font-message text-center">
            I've always loved you as my wife and I want you to be my valentine. I know it's not enough but that's the least I could do. Also sorry for delaying the valentines and teasing you. I'm your husband anyway.
          </p>
        </div>

        {/* Accept Button */}
        <Button
          onClick={onComplete}
          size="lg"
          className="bg-valentine-rose hover:bg-valentine-deep text-white font-semibold px-12 py-6 text-xl rounded-full shadow-valentine transition-all duration-300 hover:scale-105 animate-fade-in min-h-[56px]"
          style={{ animationDelay: '0.5s' }}
        >
          Accept Proposal
        </Button>
      </div>
    </div>
  );
}
