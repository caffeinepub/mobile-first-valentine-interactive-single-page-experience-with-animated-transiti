import { Heart } from 'lucide-react';

export function ScreenTransitionLayer() {
  // Generate hearts for transition animation
  const transitionHearts = Array.from({ length: 30 }, (_, i) => ({
    id: i,
    left: (i * 3.33) % 100,
    size: 20 + (i % 5) * 6,
    delay: (i * 0.05) % 1.5,
    color: i % 3 === 0 ? 'pink' : 'red',
  }));

  return (
    <div className="absolute inset-0 z-50 bg-valentine-pink/20 backdrop-blur-sm animate-transition-fade">
      <div className="absolute inset-0 overflow-hidden">
        {transitionHearts.map((heart) => (
          <div
            key={heart.id}
            className="absolute animate-transition-heart-flow"
            style={{
              left: `${heart.left}%`,
              animationDelay: `${heart.delay}s`,
            }}
          >
            <Heart
              className={heart.color === 'pink' ? 'text-valentine-pink' : 'text-valentine-rose'}
              size={heart.size}
              fill="currentColor"
            />
          </div>
        ))}
      </div>
    </div>
  );
}
