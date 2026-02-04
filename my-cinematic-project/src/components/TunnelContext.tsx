import { createContext, useContext, useEffect, useRef, useState, type ReactNode } from 'react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

// Register GSAP plugins
gsap.registerPlugin(ScrollTrigger);

interface TunnelContextType {
  progress: number;
  scrollY: number;
  direction: 'up' | 'down' | null;
}

const TunnelContext = createContext<TunnelContextType | null>(null);

interface TunnelProviderProps {
  children: ReactNode;
}

export function TunnelProvider({ children }: TunnelProviderProps) {
  const [progress, setProgress] = useState(0);
  const [scrollY, setScrollY] = useState(0);
  const [direction, setDirection] = useState<'up' | 'down' | null>(null);
  const lastScrollY = useRef(0);

  useEffect(() => {
    // Create a ScrollTrigger that tracks the entire page scroll progress
    const trigger = ScrollTrigger.create({
      start: 'top top',
      end: 'bottom bottom',
      onUpdate: (self) => {
        // Update progress (0 to 1)
        setProgress(self.progress);

        // Update scroll position
        const currentScrollY = window.scrollY;
        setScrollY(currentScrollY);

        // Update scroll direction
        if (currentScrollY > lastScrollY.current) {
          setDirection('down');
        } else if (currentScrollY < lastScrollY.current) {
          setDirection('up');
        }
        lastScrollY.current = currentScrollY;
      },
    });

    // Refresh ScrollTrigger on resize
    const handleResize = () => {
      ScrollTrigger.refresh();
    };
    window.addEventListener('resize', handleResize);

    return () => {
      trigger.kill();
      window.removeEventListener('resize', handleResize);
    };
  }, []);

  return (
    <TunnelContext.Provider value={{ progress, scrollY, direction }}>
      {children}
    </TunnelContext.Provider>
  );
}

export function useTunnel() {
  const context = useContext(TunnelContext);
  if (!context) {
    throw new Error('useTunnel must be used within a TunnelProvider');
  }
  return context;
}

export { TunnelContext };
