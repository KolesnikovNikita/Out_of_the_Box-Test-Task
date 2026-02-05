import { useRef, useEffect, useState, useMemo } from 'react';
import { gsap } from 'gsap';
import { VideoBackground } from './VideoBackground';

// Video from assets
import heroVideo from '../assets/854228-hd_1920_1080_30fps.mp4';

interface HeroSectionProps {
  onEnter: () => void;
}

// Generate particle data outside render
function generateParticles(count: number) {
  return Array.from({ length: count }, () => ({
    width: Math.random() * 3 + 1,
    height: Math.random() * 3 + 1,
    left: Math.random() * 100,
    top: Math.random() * 100,
    duration: Math.random() * 10 + 10,
    delay: Math.random() * 10,
  }));
}

export function HeroSection({ onEnter }: HeroSectionProps) {
  const containerRef = useRef<HTMLDivElement>(null);
  const titleRef = useRef<HTMLHeadingElement>(null);
  const subtitleRef = useRef<HTMLParagraphElement>(null);
  const buttonRef = useRef<HTMLButtonElement>(null);
  const [isExiting, setIsExiting] = useState(false);
  
  // Generate particles once
  const particles = useMemo(() => generateParticles(20), []);

  useEffect(() => {
    const ctx = gsap.context(() => {
      // Initial state
      gsap.set([titleRef.current, subtitleRef.current, buttonRef.current], {
        opacity: 0,
        y: 50,
      });

      // Animate in sequence
      const tl = gsap.timeline({ delay: 0.5 });

      tl.to(titleRef.current, {
        opacity: 1,
        y: 0,
        duration: 1.2,
        ease: 'power3.out',
      })
        .to(
          subtitleRef.current,
          {
            opacity: 1,
            y: 0,
            duration: 0.8,
            ease: 'power3.out',
          },
          '-=0.6'
        )
        .to(
          buttonRef.current,
          {
            opacity: 1,
            y: 0,
            duration: 0.8,
            ease: 'power3.out',
          },
          '-=0.4'
        );
    }, containerRef);

    return () => ctx.revert();
  }, []);

  const handleEnter = () => {
    setIsExiting(true);

    const tl = gsap.timeline({
      onComplete: onEnter,
    });

    tl.to(containerRef.current, {
      opacity: 0,
      scale: 1.1,
      duration: 0.8,
      ease: 'power2.inOut',
    });
  };

  return (
    <div
      ref={containerRef}
      style={{
        position: 'fixed',
        inset: 0,
        zIndex: 1000,
        background: '#000',
        display: 'flex',
        flexDirection: 'column',
        alignItems: 'center',
        justifyContent: 'center',
        overflow: 'hidden',
        pointerEvents: isExiting ? 'none' : 'auto',
      }}
    >
      {/* Video background */}
      <VideoBackground
        visible={true}
        src={heroVideo}
        overlay={true}
        overlayOpacity={0.5}
      />

      {/* Animated gradient overlay */}
      <div
        style={{
          position: 'absolute',
          inset: 0,
          background:
            'radial-gradient(ellipse at center, rgba(30, 30, 60, 0.4) 0%, transparent 70%)',
          animation: 'pulse 4s ease-in-out infinite',
          zIndex: 3,
        }}
      />

      {/* Content */}
      <div
        style={{
          position: 'relative',
          zIndex: 10,
          textAlign: 'center',
          padding: '2rem',
        }}
      >
        <h1
          ref={titleRef}
          style={{
            fontFamily: '"Montserrat", sans-serif',
            fontSize: 'clamp(3rem, 12vw, 10rem)',
            fontWeight: 900,
            letterSpacing: '0.05em',
            textTransform: 'uppercase',
            color: '#fff',
            margin: 0,
            lineHeight: 1,
            textShadow: '0 0 60px rgba(255, 255, 255, 0.3)',
          }}
        >
          Out of the
          <br />
          <span
            style={{
              background: 'linear-gradient(135deg, #fff 0%, #888 100%)',
              WebkitBackgroundClip: 'text',
              WebkitTextFillColor: 'transparent',
              backgroundClip: 'text',
            }}
          >
            Box Systems
          </span>
        </h1>

        <p
          ref={subtitleRef}
          style={{
            fontFamily: '"Inter", sans-serif',
            fontSize: 'clamp(0.875rem, 2vw, 1.25rem)',
            fontWeight: 300,
            letterSpacing: '0.3em',
            textTransform: 'uppercase',
            color: 'rgba(255, 255, 255, 0.6)',
            margin: '2rem 0 3rem',
          }}
        >
          A Cinematic Journey
        </p>

        <button
          ref={buttonRef}
          onClick={handleEnter}
          style={{
            fontFamily: '"Montserrat", sans-serif',
            fontSize: 'clamp(0.75rem, 1.5vw, 1rem)',
            fontWeight: 600,
            letterSpacing: '0.2em',
            textTransform: 'uppercase',
            color: '#fff',
            background: 'transparent',
            border: '1px solid rgba(255, 255, 255, 0.4)',
            padding: '1.25rem 3rem',
            cursor: 'pointer',
            position: 'relative',
            overflow: 'hidden',
            transition: 'all 0.4s cubic-bezier(0.165, 0.84, 0.44, 1)',
          }}
          onMouseEnter={(e) => {
            e.currentTarget.style.background = '#fff';
            e.currentTarget.style.color = '#000';
            e.currentTarget.style.borderColor = '#fff';
            e.currentTarget.style.transform = 'scale(1.05)';
          }}
          onMouseLeave={(e) => {
            e.currentTarget.style.background = 'transparent';
            e.currentTarget.style.color = '#fff';
            e.currentTarget.style.borderColor = 'rgba(255, 255, 255, 0.4)';
            e.currentTarget.style.transform = 'scale(1)';
          }}
        >
          Enter
        </button>
      </div>

      {/* Floating particles */}
      <div style={{ position: 'absolute', inset: 0, overflow: 'hidden', pointerEvents: 'none' }}>
        {particles.map((p, i) => (
          <div
            key={i}
            style={{
              position: 'absolute',
              width: p.width + 'px',
              height: p.height + 'px',
              background: 'rgba(255, 255, 255, 0.5)',
              borderRadius: '50%',
              left: p.left + '%',
              top: p.top + '%',
              animation: `float ${p.duration}s linear infinite`,
              animationDelay: `-${p.delay}s`,
            }}
          />
        ))}
      </div>

      <style>{`
        @keyframes pulse {
          0%, 100% { opacity: 0.5; transform: scale(1); }
          50% { opacity: 0.8; transform: scale(1.1); }
        }
        @keyframes float {
          0% { transform: translateY(100vh) rotate(0deg); opacity: 0; }
          10% { opacity: 1; }
          90% { opacity: 1; }
          100% { transform: translateY(-100vh) rotate(720deg); opacity: 0; }
        }
      `}</style>
    </div>
  );
}
