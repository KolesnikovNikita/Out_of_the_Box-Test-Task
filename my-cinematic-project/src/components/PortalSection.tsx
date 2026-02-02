import { useRef, useEffect, useState } from 'react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

interface PortalSectionProps {
  imageUrl: string;
  title?: string;
  isLast?: boolean;
}

export function PortalSection({ imageUrl, title, isLast }: PortalSectionProps) {
  const sectionRef = useRef<HTMLDivElement>(null);
  const imageRef = useRef<HTMLDivElement>(null);
  const [localProgress, setLocalProgress] = useState(0);

  useEffect(() => {
    if (!sectionRef.current || !imageRef.current) return;

    const trigger = ScrollTrigger.create({
      trigger: sectionRef.current,
      start: 'top top',
      end: isLast ? '+=100%' : 'bottom top',
      pin: isLast,
      scrub: true,
      onUpdate: (self) => {
        setLocalProgress(self.progress);
      },
    });

    return () => {
      trigger.kill();
    };
  }, [isLast]);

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
            width: 'max(100vw, 100vh)',
            height: 'max(100vw, 100vh)',
            aspectRatio: '1 / 1',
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
            fontFamily: '"Montserrat", sans-serif',
            fontSize: 'clamp(2rem, 6vw, 5rem)',
            fontWeight: 800,
            letterSpacing: '0.05em',
            textTransform: 'uppercase',
            textShadow: '0 4px 30px rgba(0, 0, 0, 0.8)',
            opacity: localProgress < 0.3 ? 1 - localProgress / 0.3 : 0,
            transform: `scale(${1 - localProgress * 0.5})`,
            transition: 'opacity 0.1s ease-out',
          }}
        >
          {title}
        </h2>
      )}

    </section>
  );
}
