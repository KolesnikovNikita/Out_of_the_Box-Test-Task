import { useEffect, useRef } from 'react';
import Lenis from 'lenis';
import { PortalSection } from './components/PortalSection';
import './App.css';

// Sample images - replace with your own
const portalImages = [
  'https://images.unsplash.com/photo-1462331940025-496dfbfc7564?w=1920&q=80', // Galaxy
  'https://images.unsplash.com/photo-1451187580459-43490279c0fa?w=1920&q=80', // Earth from space
  'https://images.unsplash.com/photo-1419242902214-272b3f66ee7a?w=1920&q=80', // Stars
  'https://images.unsplash.com/photo-1446776811953-b23d57bd21aa?w=1920&q=80', // Space station
  'https://images.unsplash.com/photo-1507400492013-162706c8c05e?w=1920&q=80', // Nebula
];

const sectionTitles = [
  'Enter the Void',
  'Beyond Earth',
  'Stellar Dreams',
  'The Station',
  'Infinite Cosmos',
];

function App() {
  const lenisRef = useRef<Lenis | null>(null);

  useEffect(() => {
    // Initialize Lenis
    const lenis = new Lenis({
      duration: 1.2,
      easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
      smoothWheel: true,
    });

    lenisRef.current = lenis;

    // RAF loop for Lenis
    function raf(time: number) {
      lenis.raf(time);
      requestAnimationFrame(raf);
    }

    requestAnimationFrame(raf);

    // Cleanup
    return () => {
      lenis.destroy();
    };
  }, []);

  return (
    <div style={{ minHeight: '500vh', background: '#000' }}>
      {portalImages.map((imageUrl, index) => (
        <PortalSection
          key={index}
          imageUrl={imageUrl}
          index={index}
          title={sectionTitles[index]}
        />
      ))}
    </div>
  );
}

export default App;
