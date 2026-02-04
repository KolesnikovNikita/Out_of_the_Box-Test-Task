import { useRef, useMemo } from 'react';
import { Canvas, useFrame, useThree } from '@react-three/fiber';
import * as THREE from 'three';

// Vertex Shader
const vertexShader = `
  varying vec2 vUv;
  
  void main() {
    vUv = uv;
    gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
  }
`;

// Fragment Shader with distortion and noise
const fragmentShader = `
  precision highp float;
  
  varying vec2 vUv;
  uniform float uTime;
  uniform float uScroll;
  uniform vec2 uResolution;
  uniform vec2 uMouse;
  
  // Simplex 2D noise
  vec3 permute(vec3 x) { return mod(((x*34.0)+1.0)*x, 289.0); }
  
  float snoise(vec2 v) {
    const vec4 C = vec4(0.211324865405187, 0.366025403784439,
                        -0.577350269189626, 0.024390243902439);
    vec2 i  = floor(v + dot(v, C.yy));
    vec2 x0 = v - i + dot(i, C.xx);
    vec2 i1 = (x0.x > x0.y) ? vec2(1.0, 0.0) : vec2(0.0, 1.0);
    vec4 x12 = x0.xyxy + C.xxzz;
    x12.xy -= i1;
    i = mod(i, 289.0);
    vec3 p = permute(permute(i.y + vec3(0.0, i1.y, 1.0)) + i.x + vec3(0.0, i1.x, 1.0));
    vec3 m = max(0.5 - vec3(dot(x0,x0), dot(x12.xy,x12.xy), dot(x12.zw,x12.zw)), 0.0);
    m = m*m;
    m = m*m;
    vec3 x = 2.0 * fract(p * C.www) - 1.0;
    vec3 h = abs(x) - 0.5;
    vec3 ox = floor(x + 0.5);
    vec3 a0 = x - ox;
    m *= 1.79284291400159 - 0.85373472095314 * (a0*a0 + h*h);
    vec3 g;
    g.x = a0.x * x0.x + h.x * x0.y;
    g.yz = a0.yz * x12.xz + h.yz * x12.yw;
    return 130.0 * dot(m, g);
  }
  
  // Fractal Brownian Motion
  float fbm(vec2 p) {
    float value = 0.0;
    float amplitude = 0.5;
    float frequency = 1.0;
    for (int i = 0; i < 5; i++) {
      value += amplitude * snoise(p * frequency);
      amplitude *= 0.5;
      frequency *= 2.0;
    }
    return value;
  }
  
  void main() {
    vec2 uv = vUv;
    vec2 center = vec2(0.5);
    
    // Distance from center for vignette
    float dist = distance(uv, center);
    
    // Scroll-based distortion intensity
    float scrollIntensity = sin(uScroll * 3.14159) * 0.5 + 0.5;
    float distortionStrength = scrollIntensity * 0.03;
    
    // Time-based animation
    float time = uTime * 0.3;
    
    // Create flowing noise distortion
    float noise1 = fbm(uv * 3.0 + time);
    float noise2 = fbm(uv * 2.0 - time * 0.7);
    
    // Distort UV coordinates
    vec2 distortion = vec2(
      snoise(uv * 4.0 + vec2(time, 0.0)),
      snoise(uv * 4.0 + vec2(0.0, time))
    ) * distortionStrength;
    
    vec2 distortedUV = uv + distortion;
    
    // Chromatic aberration based on scroll
    float aberrationStrength = scrollIntensity * 0.008;
    vec2 redOffset = vec2(aberrationStrength, 0.0);
    vec2 blueOffset = vec2(-aberrationStrength, 0.0);
    
    // Create color channels with different noise patterns
    float r = fbm(distortedUV * 2.5 + redOffset + time * 0.5) * 0.5 + 0.5;
    float g = fbm(distortedUV * 2.5 + time * 0.5) * 0.5 + 0.5;
    float b = fbm(distortedUV * 2.5 + blueOffset + time * 0.5) * 0.5 + 0.5;
    
    // Color palette - cosmic blues and purples
    vec3 color1 = vec3(0.1, 0.15, 0.4);  // Deep blue
    vec3 color2 = vec3(0.3, 0.1, 0.5);   // Purple
    vec3 color3 = vec3(0.05, 0.2, 0.3);  // Teal
    
    // Mix colors based on noise
    vec3 finalColor = mix(color1, color2, r);
    finalColor = mix(finalColor, color3, g * 0.5);
    
    // Add subtle highlights
    float highlight = pow(snoise(distortedUV * 8.0 + time) * 0.5 + 0.5, 3.0);
    finalColor += vec3(0.3, 0.4, 0.6) * highlight * 0.15;
    
    // Vignette effect
    float vignette = smoothstep(0.8, 0.2, dist);
    
    // Edge glow on scroll
    float edgeGlow = smoothstep(0.3, 0.7, dist) * scrollIntensity;
    finalColor += vec3(0.2, 0.1, 0.4) * edgeGlow * 0.3;
    
    // Alpha based on scroll and position
    float alpha = scrollIntensity * 0.15 * vignette;
    
    // Add pulsing effect
    float pulse = sin(uTime * 2.0) * 0.5 + 0.5;
    alpha *= 0.8 + pulse * 0.2;
    
    gl_FragColor = vec4(finalColor, alpha);
  }
`;

interface ShaderPlaneProps {
  scroll: number;
}

function ShaderPlane({ scroll }: ShaderPlaneProps) {
  const meshRef = useRef<THREE.Mesh>(null);
  const { viewport, size } = useThree();

  const uniforms = useMemo(() => ({
    uTime: { value: 0 },
    uScroll: { value: 0 },
    uResolution: { value: new THREE.Vector2(size.width, size.height) },
    uMouse: { value: new THREE.Vector2(0.5, 0.5) },
  }), [size.width, size.height]);

  useFrame((state) => {
    if (meshRef.current) {
      const material = meshRef.current.material as THREE.ShaderMaterial;
      material.uniforms.uTime.value = state.clock.elapsedTime;
      material.uniforms.uScroll.value = scroll;
    }
  });

  return (
    <mesh ref={meshRef} scale={[viewport.width, viewport.height, 1]}>
      <planeGeometry args={[1, 1, 32, 32]} />
      <shaderMaterial
        vertexShader={vertexShader}
        fragmentShader={fragmentShader}
        uniforms={uniforms}
        transparent={true}
        blending={THREE.AdditiveBlending}
        depthWrite={false}
      />
    </mesh>
  );
}

interface WebGLEffectsProps {
  visible: boolean;
  scrollProgress?: number;
}

export function WebGLEffects({ visible, scrollProgress = 0 }: WebGLEffectsProps) {
  if (!visible) return null;

  return (
    <div
      style={{
        position: 'fixed',
        inset: 0,
        zIndex: 997,
        pointerEvents: 'none',
      }}
    >
      <Canvas
        gl={{
          antialias: true,
          alpha: true,
          powerPreference: 'high-performance',
        }}
        camera={{ position: [0, 0, 1] }}
        style={{ background: 'transparent', pointerEvents: 'none' }}
        onCreated={({ gl }) => {
          gl.domElement.style.pointerEvents = 'none';
        }}
      >
        <ShaderPlane scroll={scrollProgress} />
      </Canvas>
    </div>
  );
}
