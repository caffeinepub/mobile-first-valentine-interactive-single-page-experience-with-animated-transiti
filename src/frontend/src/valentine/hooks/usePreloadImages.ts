import { useEffect, useState } from 'react';

export function usePreloadImages(imageUrls: string[]) {
  const [loaded, setLoaded] = useState(false);

  useEffect(() => {
    let isMounted = true;
    const images: HTMLImageElement[] = [];
    let loadedCount = 0;

    imageUrls.forEach((url) => {
      const img = new Image();
      img.src = url;
      img.onload = () => {
        loadedCount++;
        if (loadedCount === imageUrls.length && isMounted) {
          setLoaded(true);
        }
      };
      img.onerror = () => {
        loadedCount++;
        if (loadedCount === imageUrls.length && isMounted) {
          setLoaded(true);
        }
      };
      images.push(img);
    });

    return () => {
      isMounted = false;
    };
  }, [imageUrls]);

  return loaded;
}
