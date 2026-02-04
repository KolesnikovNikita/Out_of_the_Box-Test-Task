import { useEffect, useRef, useState } from 'react';
import Lenis from 'lenis';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { HeroSection } from './components/HeroSection';
import { Header } from './components/Header';
import { NavigationMenu } from './components/NavigationMenu';
import { PortalSection } from './components/PortalSection';
import { OutroSection } from './components/OutroSection';
import { VisualEffects } from './components/VisualEffects';
import { CanvasEffects } from './components/CanvasEffects';
import { WebGLEffects } from './components/WebGLEffects';
import './App.css';

gsap.registerPlugin(ScrollTrigger);

// High-quality space images
const portalImages = [
  'https://images.unsplash.com/photo-1462331940025-496dfbfc7564?w=1920&q=80', // Galaxy
  'https://images.unsplash.com/photo-1451187580459-43490279c0fa?w=1920&q=80', // Earth from space
  'https://images.unsplash.com/photo-1419242902214-272b3f66ee7a?w=1920&q=80', // Stars
  'https://images.unsplash.com/photo-1446776811953-b23d57bd21aa?w=1920&q=80', // Space station
  'https://images.unsplash.com/photo-1507400492013-162706c8c05e?w=1920&q=80', // Nebula
];

const sectionTitles = [
  'Out of the Box',
  'Enter the Void',
  'Beyond Earth',
  'Stellar Dreams',
  'The Station',
  'Infinite Cosmos',
];

function App() {
  const [showHero, setShowHero] = useState(true);
  const [contentReady, setContentReady] = useState(false);
  const [scrollProgress, setScrollProgress] = useState(0);
  const lenisRef = useRef<Lenis | null>(null);

  const handleEnter = () => {
    // Reset scroll to top
    window.scrollTo(0, 0);
    setShowHero(false);
    setContentReady(true);
  };

  const handleShowHero = () => {
    setShowHero(true);
  };

  // Block scroll while Hero is shown
  useEffect(() => {
    if (showHero) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = '';
    }
    return () => {
      document.body.style.overflow = '';
    };
  }, [showHero]);

  useEffect(() => {
    if (!contentReady) return;

    // Initialize Lenis after hero is dismissed
    const lenis = new Lenis({
      duration: 1.2,
      easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
      smoothWheel: true,
    });

    lenisRef.current = lenis;

    // Sync Lenis with ScrollTrigger and track progress
    lenis.on('scroll', (e: { progress: number; }) => {
      ScrollTrigger.update();
      setScrollProgress(e.progress);
    });

    // Use GSAP ticker for animation sync
    const rafCallback = (time: number) => {
      lenis.raf(time * 1000);
    };
    gsap.ticker.add(rafCallback);
    gsap.ticker.lagSmoothing(0);

    // Refresh ScrollTrigger after content is ready
    setTimeout(() => {
      ScrollTrigger.refresh();
    }, 100);

    // Cleanup
    return () => {
      lenis.destroy();
      gsap.ticker.remove(rafCallback);
    };
  }, [contentReady]);

  return (
    <>
      {/* Hero Section */}
      {showHero && <HeroSection onEnter={handleEnter} />}

      {/* Main Content */}
      <div
        style={{
          minHeight: '600vh',
          background: '#000',
          opacity: contentReady ? 1 : 0,
          transition: 'opacity 0.5s ease-out',
        }}
      >
        {/* Header with progress */}
        <Header visible={contentReady} onShowHero={handleShowHero} />

        {/* Navigation menu */}
        <NavigationMenu visible={contentReady} sections={sectionTitles} onShowHero={handleShowHero} />

        {/* Portal sections */}
        {portalImages.map((imageUrl, index) => (
          <PortalSection
            key={index}
            imageUrl={imageUrl}
            title={sectionTitles[index + 1]}
            isLast={index === portalImages.length - 1}
          />
        ))}

        {/* Outro section */}
        <OutroSection />
      </div>

      {/* Visual effects overlay */}
      <VisualEffects visible={contentReady} />

      {/* Canvas-based visual effects */}
      <CanvasEffects visible={contentReady} />

      {/* WebGL shader effects */}
      <WebGLEffects visible={contentReady} scrollProgress={scrollProgress} />

      {/* Mobile orientation message */}
      <div
        className="orientation-message"
        style={{
          display: 'none',
          position: 'fixed',
          inset: 0,
          zIndex: 9999,
          background: '#000',
          alignItems: 'center',
          justifyContent: 'center',
          textAlign: 'center',
          padding: '2rem',
        }}
      >
        <div>
          <p
            style={{
              fontFamily: '"Inter", sans-serif',
              fontSize: '1rem',
              color: 'rgba(255, 255, 255, 0.8)',
              marginBottom: '1rem',
            }}
          >
            📱
          </p>
          <p
            style={{
              fontFamily: '"Inter", sans-serif',
              fontSize: '1rem',
              color: 'rgba(255, 255, 255, 0.8)',
            }}
          >
            Please rotate your device to portrait mode for the best experience.
          </p>
        </div>
      </div>
    </>
  );
}

export default App;
