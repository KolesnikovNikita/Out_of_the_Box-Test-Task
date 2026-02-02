import { useRef, useEffect, useState } from 'react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

interface PortalSectionProps {
  imageUrl: string;
  index: number;
  title?: string;
}

export function PortalSection({ imageUrl, index, title }: PortalSectionProps) {
  const sectionRef = useRef<HTMLDivElement>(null);
  const imageRef = useRef<HTMLDivElement>(null);
  const [localProgress, setLocalProgress] = useState(0);

  useEffect(() => {
    if (!sectionRef.current || !imageRef.current) return;

    const trigger = ScrollTrigger.create({
      trigger: sectionRef.current,
      start: 'top top',
      end: 'bottom top',
      scrub: true,
      onUpdate: (self) => {
        setLocalProgress(self.progress);
      },
    });

    return () => {
      trigger.kill();
    };
  }, []);

  // Calculate scale: starts at 0.1 (10% size), scales up to 10 (1000%)
  const scale = 0.1 + localProgress * 9.9;

  // Calculate opacity: fully visible until 70% progress, then fades out
  const opacity = localProgress > 0.7 ? 1 - (localProgress - 0.7) / 0.3 : 1;

  return (
    <section
      ref={sectionRef}
      style={{
        height: '100vh',
        position: 'relative',
        overflow: 'hidden',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
      }}
    >
      {/* Portal image container */}
      <div
        ref={imageRef}
        style={{
          position: 'absolute',
          inset: 0,
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          pointerEvents: 'none',
        }}
      >
        <div
          style={{
            width: '100vw',
            height: '100vh',
            minWidth: '100vw',
            minHeight: '100vh',
            backgroundImage: `url(${imageUrl})`,
            backgroundSize: 'cover',
            backgroundPosition: 'center',
            borderRadius: scale < 5 ? '50%' : '0%',
            transform: `scale(${scale})`,
            opacity,
            transition: 'border-radius 0.3s ease-out',
            willChange: 'transform, opacity',
          }}
        />
      </div>

      {/* Title overlay */}
      {title && (
        <h2
          style={{
            position: 'relative',
            zIndex: 10,
            color: 'white',
            fontSize: 'clamp(2rem, 5vw, 4rem)',
            fontWeight: 700,
            textShadow: '0 2px 20px rgba(0, 0, 0, 0.8)',
            opacity: localProgress < 0.3 ? 1 - localProgress / 0.3 : 0,
            transform: `scale(${1 - localProgress * 0.5})`,
            transition: 'opacity 0.1s ease-out',
          }}
        >
          {title}
        </h2>
      )}

      {/* Debug info (optional - can be removed) */}
      <div
        style={{
          position: 'absolute',
          bottom: 20,
          left: 20,
          color: 'white',
          fontSize: '12px',
          opacity: 0.5,
          zIndex: 20,
        }}
      >
        Section {index + 1} | Progress: {(localProgress * 100).toFixed(0)}%
      </div>
    </section>
  );
}
