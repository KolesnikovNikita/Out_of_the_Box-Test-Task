import { useEffect, useRef, useCallback } from 'react';

interface Particle {
  x: number;
  y: number;
  size: number;
  speedX: number;
  speedY: number;
  opacity: number;
  pulse: number;
  pulseSpeed: number;
}

interface CanvasEffectsProps {
  visible: boolean;
  particleCount?: number;
  showGrain?: boolean;
  showParticles?: boolean;
}

export function CanvasEffects({
  visible,
  particleCount = 80,
  showGrain = true,
  showParticles = true,
}: CanvasEffectsProps) {
  const particleCanvasRef = useRef<HTMLCanvasElement>(null);
  const grainCanvasRef = useRef<HTMLCanvasElement>(null);
  const particlesRef = useRef<Particle[]>([]);
  const animationFrameRef = useRef<number | undefined>(undefined);
  const scrollRef = useRef(0);

  // Initialize particles
  const initParticles = useCallback((width: number, height: number) => {
    const particles: Particle[] = [];
    for (let i = 0; i < particleCount; i++) {
      particles.push({
        x: Math.random() * width,
        y: Math.random() * height,
        size: Math.random() * 2 + 0.5,
        speedX: (Math.random() - 0.5) * 0.3,
        speedY: (Math.random() - 0.5) * 0.2 - 0.1,
        opacity: Math.random() * 0.5 + 0.2,
        pulse: Math.random() * Math.PI * 2,
        pulseSpeed: Math.random() * 0.02 + 0.01,
      });
    }
    particlesRef.current = particles;
  }, [particleCount]);

  // Draw particles
  const drawParticles = useCallback((ctx: CanvasRenderingContext2D, width: number, height: number) => {
    ctx.clearRect(0, 0, width, height);

    const scrollOffset = scrollRef.current * 0.1;

    particlesRef.current.forEach((particle) => {
      // Update position
      particle.x += particle.speedX;
      particle.y += particle.speedY - scrollOffset * 0.01;
      particle.pulse += particle.pulseSpeed;

      // Wrap around screen
      if (particle.x < 0) particle.x = width;
      if (particle.x > width) particle.x = 0;
      if (particle.y < 0) particle.y = height;
      if (particle.y > height) particle.y = 0;

      // Calculate pulsing opacity
      const pulseOpacity = particle.opacity * (0.7 + 0.3 * Math.sin(particle.pulse));

      // Draw particle with glow
      const gradient = ctx.createRadialGradient(
        particle.x, particle.y, 0,
        particle.x, particle.y, particle.size * 3
      );
      gradient.addColorStop(0, `rgba(255, 255, 255, ${pulseOpacity})`);
      gradient.addColorStop(0.3, `rgba(200, 220, 255, ${pulseOpacity * 0.5})`);
      gradient.addColorStop(1, 'rgba(100, 150, 255, 0)');

      ctx.beginPath();
      ctx.arc(particle.x, particle.y, particle.size * 3, 0, Math.PI * 2);
      ctx.fillStyle = gradient;
      ctx.fill();

      // Draw core
      ctx.beginPath();
      ctx.arc(particle.x, particle.y, particle.size, 0, Math.PI * 2);
      ctx.fillStyle = `rgba(255, 255, 255, ${pulseOpacity})`;
      ctx.fill();
    });
  }, []);

  // Generate film grain
  const generateGrain = useCallback((ctx: CanvasRenderingContext2D, width: number, height: number) => {
    const imageData = ctx.createImageData(width, height);
    const data = imageData.data;

    for (let i = 0; i < data.length; i += 4) {
      const noise = Math.random() * 30;
      data[i] = noise;     // Red
      data[i + 1] = noise; // Green
      data[i + 2] = noise; // Blue
      data[i + 3] = Math.random() * 15; // Alpha (very subtle)
    }

    ctx.putImageData(imageData, 0, 0);
  }, []);

  // Track scroll position
  useEffect(() => {
    const handleScroll = () => {
      scrollRef.current = window.scrollY;
    };

    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  // Main animation loop for particles
  useEffect(() => {
    if (!visible || !showParticles) return;

    const canvas = particleCanvasRef.current;
    if (!canvas) return;

    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    const resize = () => {
      canvas.width = window.innerWidth;
      canvas.height = window.innerHeight;
      initParticles(canvas.width, canvas.height);
    };

    resize();
    window.addEventListener('resize', resize);

    const animate = () => {
      drawParticles(ctx, canvas.width, canvas.height);
      animationFrameRef.current = requestAnimationFrame(animate);
    };

    animate();

    return () => {
      window.removeEventListener('resize', resize);
      if (animationFrameRef.current) {
        cancelAnimationFrame(animationFrameRef.current);
      }
    };
  }, [visible, showParticles, initParticles, drawParticles]);

  // Grain animation loop
  useEffect(() => {
    if (!visible || !showGrain) return;

    const canvas = grainCanvasRef.current;
    if (!canvas) return;

    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    // Lower resolution for performance
    const scale = 0.5;
    canvas.width = window.innerWidth * scale;
    canvas.height = window.innerHeight * scale;

    let grainFrame: number;
    let lastTime = 0;
    const fps = 24; // Film-like frame rate
    const interval = 1000 / fps;

    const animateGrain = (time: number) => {
      if (time - lastTime >= interval) {
        generateGrain(ctx, canvas.width, canvas.height);
        lastTime = time;
      }
      grainFrame = requestAnimationFrame(animateGrain);
    };

    animateGrain(0);

    const resize = () => {
      canvas.width = window.innerWidth * scale;
      canvas.height = window.innerHeight * scale;
    };

    window.addEventListener('resize', resize);

    return () => {
      window.removeEventListener('resize', resize);
      cancelAnimationFrame(grainFrame);
    };
  }, [visible, showGrain, generateGrain]);

  if (!visible) return null;

  return (
    <>
      {/* Particles canvas */}
      {showParticles && (
        <canvas
          ref={particleCanvasRef}
          style={{
            position: 'fixed',
            inset: 0,
            zIndex: 998,
            pointerEvents: 'none',
            opacity: 0.8,
          }}
        />
      )}

      {/* Film grain canvas */}
      {showGrain && (
        <canvas
          ref={grainCanvasRef}
          style={{
            position: 'fixed',
            inset: 0,
            zIndex: 1003,
            pointerEvents: 'none',
            opacity: 0.08,
            mixBlendMode: 'overlay',
            width: '100%',
            height: '100%',
          }}
        />
      )}
    </>
  );
}
