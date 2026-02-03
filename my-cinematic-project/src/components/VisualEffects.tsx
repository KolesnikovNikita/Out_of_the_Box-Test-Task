interface VisualEffectsProps {
  visible: boolean;
}

export function VisualEffects({ visible }: VisualEffectsProps) {
  if (!visible) return null;

  return (
    <>
      {/* Scanlines overlay */}
      <div
        style={{
          position: 'fixed',
          inset: 0,
          zIndex: 1001,
          pointerEvents: 'none',
          background: `repeating-linear-gradient(
            0deg,
            transparent,
            transparent 2px,
            rgba(0, 0, 0, 0.03) 2px,
            rgba(0, 0, 0, 0.03) 4px
          )`,
          opacity: 0.5,
        }}
      />

      {/* Vignette effect */}
      <div
        style={{
          position: 'fixed',
          inset: 0,
          zIndex: 1000,
          pointerEvents: 'none',
          background: `radial-gradient(
            ellipse at center,
            transparent 0%,
            transparent 40%,
            rgba(0, 0, 0, 0.4) 100%
          )`,
        }}
      />

      {/* Ambient glow */}
      <div
        style={{
          position: 'fixed',
          inset: 0,
          zIndex: 999,
          pointerEvents: 'none',
          background: `
            radial-gradient(ellipse at 20% 20%, rgba(100, 100, 255, 0.05) 0%, transparent 50%),
            radial-gradient(ellipse at 80% 80%, rgba(255, 100, 100, 0.03) 0%, transparent 50%)
          `,
        }}
      />

    </>
  );
}
