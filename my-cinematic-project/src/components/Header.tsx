import { useEffect, useState } from 'react';

interface HeaderProps {
  visible: boolean;
  onShowHero?: () => void;
}

export function Header({ visible, onShowHero }: HeaderProps) {
  const [scrollProgress, setScrollProgress] = useState(0);

  useEffect(() => {
    const handleScroll = () => {
      const scrollHeight = document.documentElement.scrollHeight - window.innerHeight;
      const progress = scrollHeight > 0 ? window.scrollY / scrollHeight : 0;
      setScrollProgress(Math.min(1, Math.max(0, progress)));
    };

    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  if (!visible) return null;

  return (
    <>
      {/* Header */}
      <header
        style={{
          position: 'fixed',
          top: 0,
          left: 0,
          right: 0,
          zIndex: 100,
          padding: '1.5rem 2rem',
          display: 'flex',
          justifyContent: 'space-between',
          alignItems: 'center',
          pointerEvents: 'none',
        }}
      >
        {/* Logo */}
        <div
          onClick={() => {
            if (onShowHero) {
              onShowHero();
            }
          }}
          style={{
            fontFamily: '"Montserrat", sans-serif',
            fontSize: '0.875rem',
            fontWeight: 700,
            letterSpacing: '0.2em',
            textTransform: 'uppercase',
            color: '#fff',
            pointerEvents: 'auto',
            cursor: 'pointer',
            transition: 'opacity 0.3s ease',
          }}
          onMouseEnter={(e) => {
            e.currentTarget.style.opacity = '0.7';
          }}
          onMouseLeave={(e) => {
            e.currentTarget.style.opacity = '1';
          }}
        >
          Out of the Box
        </div>

        {/* Progress percentage */}
        <div
          style={{
            fontFamily: '"Inter", sans-serif',
            fontSize: '0.75rem',
            fontWeight: 500,
            letterSpacing: '0.1em',
            color: 'rgba(255, 255, 255, 0.7)',
          }}
        >
          {Math.round(scrollProgress * 100)}%
        </div>
      </header>

      {/* Progress bar */}
      <div
        style={{
          position: 'fixed',
          top: 0,
          left: 0,
          width: '100%',
          height: '2px',
          background: 'rgba(255, 255, 255, 0.1)',
          zIndex: 101,
        }}
      >
        <div
          style={{
            height: '100%',
            width: `${scrollProgress * 100}%`,
            background: 'linear-gradient(90deg, #fff 0%, rgba(255, 255, 255, 0.6) 100%)',
            transition: 'width 0.1s ease-out',
          }}
        />
      </div>

      {/* Vertical progress indicator */}
      <div
        style={{
          position: 'fixed',
          right: '2rem',
          top: '50%',
          transform: 'translateY(-50%)',
          zIndex: 100,
          display: 'flex',
          flexDirection: 'column',
          gap: '0.5rem',
          alignItems: 'center',
        }}
      >
        <div
          style={{
            width: '2px',
            height: '100px',
            background: 'rgba(255, 255, 255, 0.2)',
            borderRadius: '1px',
            overflow: 'hidden',
          }}
        >
          <div
            style={{
              width: '100%',
              height: `${scrollProgress * 100}%`,
              background: '#fff',
              transition: 'height 0.1s ease-out',
            }}
          />
        </div>
      </div>
    </>
  );
}
