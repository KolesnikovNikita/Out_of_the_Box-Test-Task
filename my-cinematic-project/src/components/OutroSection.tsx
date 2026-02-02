import { useRef, useEffect } from 'react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

export function OutroSection() {
  const sectionRef = useRef<HTMLDivElement>(null);
  const contentRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!sectionRef.current || !contentRef.current) return;

    const ctx = gsap.context(() => {
      gsap.from(contentRef.current?.children || [], {
        y: 60,
        opacity: 0,
        stagger: 0.2,
        duration: 1,
        ease: 'power3.out',
        scrollTrigger: {
          trigger: sectionRef.current,
          start: 'top 60%',
          toggleActions: 'play none none reverse',
        },
      });
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  return (
    <section
      ref={sectionRef}
      style={{
        minHeight: '100vh',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        background: '#000',
        position: 'relative',
        overflow: 'hidden',
      }}
    >
      {/* Background gradient */}
      <div
        style={{
          position: 'absolute',
          inset: 0,
          background: `
            radial-gradient(ellipse at center, rgba(30, 30, 60, 0.3) 0%, transparent 60%)
          `,
        }}
      />

      <div
        ref={contentRef}
        style={{
          textAlign: 'center',
          padding: '2rem',
          position: 'relative',
          zIndex: 10,
          maxWidth: '800px',
        }}
      >
        <p
          style={{
            fontFamily: '"Inter", sans-serif',
            fontSize: 'clamp(0.75rem, 1.5vw, 1rem)',
            fontWeight: 400,
            letterSpacing: '0.3em',
            textTransform: 'uppercase',
            color: 'rgba(255, 255, 255, 0.5)',
            margin: '0 0 1.5rem',
          }}
        >
          Thank you for exploring
        </p>

        <h2
          style={{
            fontFamily: '"Montserrat", sans-serif',
            fontSize: 'clamp(2rem, 6vw, 5rem)',
            fontWeight: 800,
            letterSpacing: '0.02em',
            textTransform: 'uppercase',
            color: '#fff',
            margin: '0 0 2rem',
            lineHeight: 1.1,
          }}
        >
          The Journey
          <br />
          <span style={{ opacity: 0.6 }}>Continues</span>
        </h2>

        <p
          style={{
            fontFamily: '"Inter", sans-serif',
            fontSize: 'clamp(1rem, 2vw, 1.25rem)',
            fontWeight: 300,
            lineHeight: 1.8,
            color: 'rgba(255, 255, 255, 0.7)',
            margin: '0 0 3rem',
          }}
        >
          This cinematic experience was crafted with React, GSAP, and Lenis.
          <br />
          Scroll to explore. Dream without limits.
        </p>

        {/* Social/Links */}
        <div
          style={{
            display: 'flex',
            gap: '2rem',
            justifyContent: 'center',
            flexWrap: 'wrap',
          }}
        >
          {[
            { label: 'GitHub', href: 'https://github.com/obox-systems/test_task_frontend_interactive_dev_nikita_kolesnikov/tree/master' },
            { label: 'Portfolio', href: 'https://docs.google.com/document/d/10nNvCwvRW8tzv7Nune206L7mWXmI_OCmtz2BnM1Aytg/edit?tab=t.0#heading=h.lo0vuxp7mprk' },
            { label: 'Contact', href: 'https://t.me/Kolesnikov_Nik' },
          ].map(({ label, href }) => (
            <a
              key={label}
              href={href}
              target="_blank"
              rel="noopener noreferrer"
              style={{
                fontFamily: '"Inter", sans-serif',
                fontSize: '0.875rem',
                fontWeight: 500,
                letterSpacing: '0.1em',
                textTransform: 'uppercase',
                color: 'rgba(255, 255, 255, 0.6)',
                textDecoration: 'none',
                padding: '0.5rem 1rem',
                border: '1px solid rgba(255, 255, 255, 0.2)',
                transition: 'all 0.3s ease',
              }}
              onMouseEnter={(e) => {
                e.currentTarget.style.color = '#fff';
                e.currentTarget.style.borderColor = '#fff';
              }}
              onMouseLeave={(e) => {
                e.currentTarget.style.color = 'rgba(255, 255, 255, 0.6)';
                e.currentTarget.style.borderColor = 'rgba(255, 255, 255, 0.2)';
              }}
            >
              {label}
            </a>
          ))}
        </div>
      </div>

      {/* Footer */}
      <footer
        style={{
          position: 'absolute',
          bottom: '2rem',
          left: 0,
          right: 0,
          textAlign: 'center',
        }}
      >
        <p
          style={{
            fontFamily: '"Inter", sans-serif',
            fontSize: '0.75rem',
            fontWeight: 400,
            letterSpacing: '0.1em',
            color: 'rgba(255, 255, 255, 0.3)',
            margin: 0,
          }}
        >
          © 2026 Out of the Box Systems. All rights reserved.
        </p>
      </footer>
    </section>
  );
}
