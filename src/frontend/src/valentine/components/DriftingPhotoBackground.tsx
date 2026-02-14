const PHOTO_ASSETS = [
  '/assets/generated/transition-photo-1-framed.dim_900x900.png',
  '/assets/generated/transition-photo-2-framed.dim_900x900.png',
  '/assets/generated/transition-photo-3-framed.dim_900x900.png',
  '/assets/generated/transition-photo-4-framed.dim_900x900.png',
];

interface PhotoCopy {
  id: number;
  photoIndex: number;
  left: number;
  top: number;
  size: number;
  duration: number;
  delay: number;
}

interface DriftingPhotoBackgroundProps {
  emphasized?: boolean;
}

export function DriftingPhotoBackground({ emphasized = false }: DriftingPhotoBackgroundProps) {
  // Generate pseudo-random positions for photo copies
  const photoPositions: PhotoCopy[] = [];
  let id = 0;
  
  // Create 16 copies (4 photos × 4 copies each)
  for (let photoIndex = 0; photoIndex < 4; photoIndex++) {
    for (let copy = 0; copy < 4; copy++) {
      photoPositions.push({
        id: id++,
        photoIndex,
        left: (id * 17 + copy * 23) % 90,
        top: (id * 13 + copy * 19) % 90,
        size: 60 + (id % 3) * 20,
        duration: 20 + (id % 5) * 5,
        delay: (id * 2) % 10,
      });
    }
  }

  const opacityClass = emphasized ? 'opacity-40' : 'opacity-15';

  return (
    <div className="absolute inset-0 overflow-hidden pointer-events-none z-0">
      {photoPositions.map((photo) => (
        <img
          key={photo.id}
          src={PHOTO_ASSETS[photo.photoIndex]}
          alt=""
          className={`absolute ${opacityClass} animate-drift-photo transition-opacity duration-1000`}
          style={{
            left: `${photo.left}%`,
            top: `${photo.top}%`,
            width: `${photo.size}px`,
            height: `${photo.size}px`,
            animationDuration: `${photo.duration}s`,
            animationDelay: `${photo.delay}s`,
          }}
        />
      ))}
    </div>
  );
}
