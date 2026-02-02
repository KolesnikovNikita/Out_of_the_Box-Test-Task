import { useState } from 'react';

interface NavigationMenuProps {
  visible: boolean;
  sections: string[];
  onShowHero?: () => void;
}

export function NavigationMenu({ visible, sections, onShowHero }: NavigationMenuProps) {
  const [isOpen, setIsOpen] = useState(false);

  if (!visible) return null;

  const scrollToSection = (index: number) => {
    // Index 0 is "Out of the Box" - show HeroSection
    if (index === 0 && onShowHero) {
      onShowHero();
      setIsOpen(false);
      return;
    }
    // For portal sections (index 1+), scroll to (index - 1) * sectionHeight
    const sectionHeight = window.innerHeight;
    const targetScroll = (index - 1) * sectionHeight;
    window.scrollTo({
      top: targetScroll,
      behavior: 'smooth',
    });
    setIsOpen(false);
  };

  return (
    <>
      {/* Menu toggle button */}
      <button
        onClick={() => setIsOpen(!isOpen)}
        style={{
          position: 'fixed',
          top: '1.5rem',
          right: '6rem',
          zIndex: 200,
          width: '40px',
          height: '40px',
          background: 'transparent',
          border: 'none',
          cursor: 'pointer',
          padding: 0,
        }}
        aria-label="Toggle navigation menu"
      >
        <span
          style={{
            position: 'absolute',
            left: '50%',
            top: '50%',
            width: '24px',
            height: '2px',
            background: '#fff',
            transition: 'all 0.3s ease',
            transform: isOpen
              ? 'translate(-50%, -50%) rotate(45deg)'
              : 'translate(-50%, calc(-50% - 6px))',
          }}
        />
        <span
          style={{
            position: 'absolute',
            left: '50%',
            top: '50%',
            width: '24px',
            height: '2px',
            background: '#fff',
            transition: 'all 0.3s ease',
            opacity: isOpen ? 0 : 1,
            transform: 'translate(-50%, -50%)',
          }}
        />
        <span
          style={{
            position: 'absolute',
            left: '50%',
            top: '50%',
            width: '24px',
            height: '2px',
            background: '#fff',
            transition: 'all 0.3s ease',
            transform: isOpen
              ? 'translate(-50%, -50%) rotate(-45deg)'
              : 'translate(-50%, calc(-50% + 6px))',
          }}
        />
      </button>

      {/* Navigation overlay */}
      <div
        style={{
          position: 'fixed',
          inset: 0,
          zIndex: 150,
          background: 'rgba(0, 0, 0, 0.95)',
          opacity: isOpen ? 1 : 0,
          visibility: isOpen ? 'visible' : 'hidden',
          transition: 'all 0.4s cubic-bezier(0.165, 0.84, 0.44, 1)',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
        }}
      >
        <nav>
          <ul
            style={{
              listStyle: 'none',
              margin: 0,
              padding: 0,
              textAlign: 'center',
            }}
          >
            {sections.map((section, index) => (
              <li
                key={index}
                style={{
                  opacity: isOpen ? 1 : 0,
                  transform: isOpen ? 'translateY(0)' : 'translateY(20px)',
                  transition: `all 0.4s ease ${index * 0.1}s`,
                }}
              >
                <button
                  onClick={() => scrollToSection(index)}
                  style={{
                    fontFamily: '"Montserrat", sans-serif',
                    fontSize: 'clamp(1.5rem, 4vw, 3rem)',
                    fontWeight: 700,
                    letterSpacing: '0.05em',
                    textTransform: 'uppercase',
                    color: 'rgba(255, 255, 255, 0.6)',
                    background: 'none',
                    border: 'none',
                    padding: '1rem 2rem',
                    cursor: 'pointer',
                    display: 'block',
                    width: '100%',
                    transition: 'all 0.3s ease',
                  }}
                  onMouseEnter={(e) => {
                    e.currentTarget.style.color = '#fff';
                    e.currentTarget.style.transform = 'scale(1.05)';
                  }}
                  onMouseLeave={(e) => {
                    e.currentTarget.style.color = 'rgba(255, 255, 255, 0.6)';
                    e.currentTarget.style.transform = 'scale(1)';
                  }}
                >
                  <span style={{ opacity: 0.4, marginRight: '1rem', fontSize: '0.6em' }}>
                    {String(index + 1).padStart(2, '0')}
                  </span>
                  {section}
                </button>
              </li>
            ))}
            <li
              style={{
                opacity: isOpen ? 1 : 0,
                transform: isOpen ? 'translateY(0)' : 'translateY(20px)',
                transition: `all 0.4s ease ${sections.length * 0.1}s`,
                marginTop: '2rem',
              }}
            >
              <button
                onClick={() => {
                  window.scrollTo({
                    top: document.documentElement.scrollHeight,
                    behavior: 'smooth',
                  });
                  setIsOpen(false);
                }}
                style={{
                  fontFamily: '"Inter", sans-serif',
                  fontSize: '0.875rem',
                  fontWeight: 500,
                  letterSpacing: '0.2em',
                  textTransform: 'uppercase',
                  color: 'rgba(255, 255, 255, 0.4)',
                  background: 'none',
                  border: '1px solid rgba(255, 255, 255, 0.2)',
                  padding: '1rem 2rem',
                  cursor: 'pointer',
                  transition: 'all 0.3s ease',
                }}
                onMouseEnter={(e) => {
                  e.currentTarget.style.color = '#fff';
                  e.currentTarget.style.borderColor = '#fff';
                }}
                onMouseLeave={(e) => {
                  e.currentTarget.style.color = 'rgba(255, 255, 255, 0.4)';
                  e.currentTarget.style.borderColor = 'rgba(255, 255, 255, 0.2)';
                }}
              >
                Outro
              </button>
            </li>
          </ul>
        </nav>
      </div>
    </>
  );
}
