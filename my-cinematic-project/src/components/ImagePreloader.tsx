import { useEffect } from 'react';

interface ImagePreloaderProps {
  images: string[];
  onComplete?: () => void;
}

export function ImagePreloader({ images, onComplete }: ImagePreloaderProps) {
  useEffect(() => {
    let loadedCount = 0;
    const totalImages = images.length;

    const preloadImage = (src: string) => {
      return new Promise<void>((resolve) => {
        const img = new Image();
        img.onload = () => {
          loadedCount++;
          if (loadedCount === totalImages && onComplete) {
            onComplete();
          }
          resolve();
        };
        img.onerror = () => {
          loadedCount++;
          if (loadedCount === totalImages && onComplete) {
            onComplete();
          }
          resolve();
        };
        img.src = src;
      });
    };

    // Preload all images in parallel
    images.forEach(preloadImage);
  }, [images, onComplete]);

  return null;
}

// Utility function to add preload hints to document head
export function addPreloadHints(images: string[]) {
  images.forEach((src) => {
    const link = document.createElement('link');
    link.rel = 'preload';
    link.as = 'image';
    link.href = src;
    document.head.appendChild(link);
  });
}
