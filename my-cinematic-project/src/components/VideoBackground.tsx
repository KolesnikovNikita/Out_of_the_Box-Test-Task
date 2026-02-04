import { useRef, useEffect, useState, useCallback } from 'react';

interface VideoBackgroundProps {
  visible: boolean;
  src: string;
  overlay?: boolean;
  overlayOpacity?: number;
  crossfadeDuration?: number;
}

export function VideoBackground({
  visible,
  src,
  overlay = true,
  overlayOpacity = 0.6,
  crossfadeDuration = 1.5, // seconds before end to start crossfade
}: VideoBackgroundProps) {
  const video1Ref = useRef<HTMLVideoElement>(null);
  const video2Ref = useRef<HTMLVideoElement>(null);
  const [isLoaded, setIsLoaded] = useState(false);
  const [activeVideo, setActiveVideo] = useState<1 | 2>(1);

  const videoStyle: React.CSSProperties = {
    position: 'absolute',
    top: '50%',
    left: '50%',
    transform: 'translate(-50%, -50%)',
    minWidth: '100%',
    minHeight: '100%',
    width: 'auto',
    height: 'auto',
    objectFit: 'cover',
    transition: `opacity ${crossfadeDuration}s ease-in-out`,
  };

  const handleTimeUpdate = useCallback((e: Event) => {
    const video = e.target as HTMLVideoElement;
    const timeLeft = video.duration - video.currentTime;

    // Start crossfade when approaching the end
    if (timeLeft <= crossfadeDuration && timeLeft > 0) {
      const otherVideo = activeVideo === 1 ? video2Ref.current : video1Ref.current;

      if (otherVideo && otherVideo.paused) {
        otherVideo.currentTime = 0;
        otherVideo.play().catch(() => { });
        setActiveVideo(activeVideo === 1 ? 2 : 1);
      }
    }
  }, [activeVideo, crossfadeDuration]);

  useEffect(() => {
    const video1 = video1Ref.current;
    const video2 = video2Ref.current;
    if (!video1 || !video2) return;

    const handleCanPlay = () => {
      setIsLoaded(true);
    };

    video1.addEventListener('canplaythrough', handleCanPlay);
    video1.addEventListener('timeupdate', handleTimeUpdate);
    video2.addEventListener('timeupdate', handleTimeUpdate);

    // Start first video
    const playVideo = async () => {
      try {
        await video1.play();
      } catch (error) {
        console.log('Autoplay prevented:', error);
      }
    };

    if (visible) {
      playVideo();
    }

    return () => {
      video1.removeEventListener('canplaythrough', handleCanPlay);
      video1.removeEventListener('timeupdate', handleTimeUpdate);
      video2.removeEventListener('timeupdate', handleTimeUpdate);
    };
  }, [visible, handleTimeUpdate]);

  if (!visible) return null;

  return (
    <div
      style={{
        position: 'absolute',
        inset: 0,
        overflow: 'hidden',
        zIndex: 0,
      }}
    >
      {/* Video 1 */}
      <video
        ref={video1Ref}
        muted
        playsInline
        preload="auto"
        style={{
          ...videoStyle,
          opacity: isLoaded && activeVideo === 1 ? 1 : 0,
          zIndex: activeVideo === 1 ? 1 : 0,
        }}
      >
        <source src={src} type="video/mp4" />
      </video>

      {/* Video 2 (for seamless loop) */}
      <video
        ref={video2Ref}
        muted
        playsInline
        preload="auto"
        style={{
          ...videoStyle,
          opacity: isLoaded && activeVideo === 2 ? 1 : 0,
          zIndex: activeVideo === 2 ? 1 : 0,
        }}
      >
        <source src={src} type="video/mp4" />
      </video>

      {/* Dark overlay for better text readability */}
      {overlay && (
        <div
          style={{
            position: 'absolute',
            inset: 0,
            background: `rgba(0, 0, 0, ${overlayOpacity})`,
            zIndex: 2,
          }}
        />
      )}

      {/* Gradient overlay for cinematic feel */}
      <div
        style={{
          position: 'absolute',
          inset: 0,
          background: `
            radial-gradient(ellipse at center, transparent 0%, rgba(0, 0, 0, 0.3) 100%),
            linear-gradient(to bottom, rgba(0, 0, 0, 0.2) 0%, transparent 30%, transparent 70%, rgba(0, 0, 0, 0.4) 100%)
          `,
          zIndex: 3,
        }}
      />
    </div>
  );
}
