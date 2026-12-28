"use no memo";

import { Component, Suspense, useRef } from 'react';
import { Canvas, useFrame } from '@react-three/fiber';
import { Float } from '@react-three/drei';

class IntroBoundary extends Component {
  constructor(props) {
    super(props);
    this.state = { failed: false };
  }

  static getDerivedStateFromError() {
    return { failed: true };
  }

  render() {
    if (this.state.failed) return null;
    return this.props.children;
  }
}

const ORNAMENTS = [
  { pos: [-2.6, 1.35, -0.8], r: 0.34, color: '#38bdf8', kind: 'sphere', speed: 1.7 },
  { pos: [2.7, 1.1, -0.5], r: 0.28, color: '#fde047', kind: 'star', speed: 2.1 },
  { pos: [-2.2, -1.25, -0.4], r: 0.26, color: '#fde047', kind: 'star', speed: 1.9 },
  { pos: [2.4, -1.15, -0.9], r: 0.38, color: '#0ea5e9', kind: 'sphere', speed: 1.5 },
  { pos: [-1.1, 1.85, -1.2], r: 0.22, color: '#ffffff', kind: 'sphere', speed: 2.3 },
  { pos: [1.25, -1.65, -0.7], r: 0.24, color: '#7dd3fc', kind: 'star', speed: 1.8 },
  { pos: [0, 2.05, -1.6], r: 0.28, color: '#fbbf24', kind: 'star', speed: 1.6 },
];

function SpinningRing({ pointer }) {
  const ringRef = useRef(null);
  const ring2Ref = useRef(null);

  useFrame((state, delta) => {
    const t = state.clock.elapsedTime;
    if (ringRef.current) {
      ringRef.current.rotation.z = t * 0.22;
      ringRef.current.rotation.x = 0.45 + pointer.current.y * 0.25;
      ringRef.current.rotation.y += (pointer.current.x * 0.35 - ringRef.current.rotation.y) * Math.min(1, delta * 4);
    }
    if (ring2Ref.current) {
      ring2Ref.current.rotation.z = -t * 0.16;
      ring2Ref.current.rotation.x = -0.35 - pointer.current.y * 0.2;
    }
  });

  return (
    <group position={[0, 0, -1.4]}>
      <mesh ref={ringRef}>
        <torusGeometry args={[2.55, 0.04, 16, 80]} />
        <meshPhysicalMaterial color="#7dd3fc" roughness={0.15} metalness={0.35} clearcoat={1} />
      </mesh>
      <mesh ref={ring2Ref}>
        <torusGeometry args={[3.15, 0.028, 14, 80]} />
        <meshPhysicalMaterial color="#fde047" roughness={0.2} metalness={0.45} clearcoat={1} />
      </mesh>
    </group>
  );
}

function FloatingShapes({ pointer }) {
  const groupRef = useRef(null);

  useFrame((_, delta) => {
    if (!groupRef.current) return;
    groupRef.current.rotation.y += (pointer.current.x * 0.28 - groupRef.current.rotation.y) * Math.min(1, delta * 4);
    groupRef.current.rotation.x += (-pointer.current.y * 0.18 - groupRef.current.rotation.x) * Math.min(1, delta * 4);
  });

  return (
    <group ref={groupRef}>
      <SpinningRing pointer={pointer} />
      {ORNAMENTS.map((item, i) => (
        <Float key={i} speed={item.speed} rotationIntensity={0.45} floatIntensity={0.65}>
          <mesh position={item.pos}>
            {item.kind === 'star' ? (
              <octahedronGeometry args={[item.r, 0]} />
            ) : (
              <sphereGeometry args={[item.r, 28, 28]} />
            )}
            <meshPhysicalMaterial
              color={item.color}
              roughness={0.12}
              metalness={0.25}
              clearcoat={1}
              clearcoatRoughness={0.08}
            />
          </mesh>
        </Float>
      ))}
    </group>
  );
}

export default function NewYearIntro3D({ pointer }) {
  return (
    <div className="ny-intro-3d-canvas" aria-hidden="true">
      <IntroBoundary>
        <Suspense fallback={null}>
          <Canvas
            dpr={[1, 1.5]}
            camera={{ position: [0, 0, 6.2], fov: 42 }}
            gl={{ antialias: true, alpha: true, powerPreference: 'high-performance' }}
            onCreated={({ gl }) => gl.setClearColor(0x000000, 0)}
          >
            <ambientLight intensity={1.1} />
            <directionalLight position={[4, 6, 5]} intensity={1.8} color="#ffffff" />
            <pointLight position={[-3, -2, 3]} intensity={1.2} color="#38bdf8" />
            <pointLight position={[3, 2, 3]} intensity={0.9} color="#fde047" />
            <FloatingShapes pointer={pointer} />
          </Canvas>
        </Suspense>
      </IntroBoundary>
    </div>
  );
}
