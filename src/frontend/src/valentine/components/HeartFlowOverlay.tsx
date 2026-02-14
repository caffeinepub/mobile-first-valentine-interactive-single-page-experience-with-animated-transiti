import { Heart } from 'lucide-react';

interface HeartParticle {
  id: number;
  left: number;
  size: number;
  duration: number;
  delay: number;
  color: 'pink' | 'red';
}

export function HeartFlowOverlay() {
  // Generate flowing hearts
  const hearts: HeartParticle[] = [];
  
  for (let i = 0; i < 20; i++) {
    hearts.push({
      id: i,
      left: (i * 5) % 100,
      size: 16 + (i % 4) * 8,
      duration: 8 + (i % 4) * 2,
      delay: (i * 0.5) % 8,
      color: i % 2 === 0 ? 'pink' : 'red',
    });
  }

  return (
    <div className="absolute inset-0 overflow-hidden pointer-events-none z-10">
      {hearts.map((heart) => (
        <div
          key={heart.id}
          className="absolute animate-flow-heart"
          style={{
            left: `${heart.left}%`,
            animationDuration: `${heart.duration}s`,
            animationDelay: `${heart.delay}s`,
          }}
        >
          <Heart
            className={heart.color === 'pink' ? 'text-valentine-pink' : 'text-valentine-rose'}
            size={heart.size}
            fill="currentColor"
            style={{ opacity: 0.4 }}
          />
        </div>
      ))}
    </div>
  );
}
