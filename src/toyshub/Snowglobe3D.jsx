"use no memo";

import { Component, Suspense, useEffect, useMemo, useRef, useState } from 'react';
import { Canvas, useFrame } from '@react-three/fiber';
import { Float, OrbitControls } from '@react-three/drei';
import * as THREE from 'three';

const LIGHT_PALETTES = {
  gold: ['#ffd970', '#fff2b8', '#ff9d47', '#ffd970'],
  candy: ['#ff3b4e', '#ffffff', '#ff5964', '#ffd970'],
  aurora: ['#5ef2d6', '#72b8ff', '#a78bfa', '#d8fff4'],
  party: ['#ff477e', '#ffbe0b', '#00f5d4', '#8338ec'],
};

const TREE_ORNAMENTS = [
  [0, 1.38, 0.25],
  [-0.24, 1.12, 0.26],
  [0.25, 1.08, 0.22],
  [0.02, 0.96, -0.34],
  [-0.42, 0.72, 0.28],
  [0.44, 0.7, 0.26],
  [-0.18, 0.65, -0.44],
  [0.28, 0.66, -0.38],
  [-0.58, 0.28, 0.34],
  [0.56, 0.26, 0.35],
  [0.04, 0.24, 0.62],
  [-0.46, 0.25, -0.45],
  [0.48, 0.24, -0.42],
  [-0.68, -0.15, 0.32],
  [0.68, -0.14, 0.3],
  [0, -0.12, 0.74],
];

class GlobeErrorBoundary extends Component {
  constructor(props) {
    super(props);
    this.state = { failed: false };
  }

  static getDerivedStateFromError() {
    return { failed: true };
  }

  render() {
    if (this.state.failed) return this.props.fallback;
    return this.props.children;
  }
}

function createFlakeSeeds(count) {
  const arr = [];
  for (let i = 0; i < count; i += 1) {
    const phi = ((i * 137.5) % 360) * (Math.PI / 180);
    const r = 0.35 + ((i * 29) % 100) / 100 * 1.48;
    const y = -0.3 + ((i * 53) % 100) / 100 * 2.3;
    arr.push({
      x: Math.cos(phi) * r,
      y,
      z: Math.sin(phi) * r,
      speed: 0.35 + ((i * 17) % 10) * 0.06,
      phase: i * 0.45,
      size: 0.022 + (i % 4) * 0.008,
    });
  }
  return arr;
}

function GlobeSnow({ swirlRef }) {
  const meshRef = useRef(null);
  const count = 90;
  const seeds = useMemo(() => createFlakeSeeds(count), []);
  const dummy = useMemo(() => new THREE.Object3D(), []);
  const stateRef = useRef(seeds.map((s) => ({ ...s })));

  useFrame((state, delta) => {
    const mesh = meshRef.current;
    if (!mesh) return;
    const swirl = swirlRef.current;
    swirlRef.current = Math.max(0, swirl - delta * 0.45);
    const t = state.clock.elapsedTime;
    const flakes = stateRef.current;

    for (let i = 0; i < count; i += 1) {
      const f = flakes[i];
      const boost = 1 + swirl * 4.5;
      f.y -= delta * f.speed * (0.65 + swirl * 0.9);

      if (swirl > 0.1) {
        const angle = delta * swirl * 3.4;
        const cos = Math.cos(angle);
        const sin = Math.sin(angle);
        const nx = f.x * cos - f.z * sin;
        const nz = f.x * sin + f.z * cos;
        f.x = nx;
        f.z = nz;
        f.y += Math.sin(t * 4 + f.phase) * delta * swirl * 1.5;
      }

      if (f.y < -0.55) {
        f.y = 1.75;
      }
      const dist = Math.hypot(f.x, f.y - 0.55, f.z);
      if (dist > 1.72) {
        const k = 1.66 / dist;
        f.x *= k;
        f.y = 0.55 + (f.y - 0.55) * k;
        f.z *= k;
      }

      dummy.position.set(
        f.x + Math.sin(t * 1.5 + f.phase) * 0.04 * boost,
        f.y,
        f.z + Math.cos(t * 1.3 + f.phase) * 0.04 * boost
      );
      dummy.scale.setScalar(f.size * (1 + swirl * 0.35));
      dummy.updateMatrix();
      mesh.setMatrixAt(i, dummy.matrix);
    }
    mesh.instanceMatrix.needsUpdate = true;
  });

  return (
    <instancedMesh ref={meshRef} args={[null, null, count]}>
      <sphereGeometry args={[1, 8, 8]} />
      <meshBasicMaterial color="#ffffff" transparent opacity={0.92} />
    </instancedMesh>
  );
}

function ToyExpressOrbit({ swirlRef }) {
  const trainRef = useRef(null);

  useFrame((state) => {
    const node = trainRef.current;
    if (!node) return;
    const speed = 0.55 + swirlRef.current * 1.3;
    const angle = state.clock.elapsedTime * speed;
    const radius = 1.18;
    node.position.x = Math.cos(angle) * radius;
    node.position.z = Math.sin(angle) * radius;
    node.position.y = -0.45 + Math.sin(angle * 4) * 0.015;
    node.rotation.y = -angle;
  });

  return (
    <group>
      <mesh position={[0, -0.52, 0]} rotation={[-Math.PI / 2, 0, 0]}>
        <torusGeometry args={[1.18, 0.025, 10, 48]} />
        <meshStandardMaterial color="#d8a24a" roughness={0.35} metalness={0.65} />
      </mesh>
      <group ref={trainRef}>
        <mesh position={[0, 0.08, 0]} castShadow>
          <boxGeometry args={[0.16, 0.14, 0.28]} />
          <meshStandardMaterial color="#d92638" roughness={0.35} />
        </mesh>
        <mesh position={[0, 0.19, 0.07]} castShadow>
          <cylinderGeometry args={[0.035, 0.045, 0.12, 12]} />
          <meshStandardMaterial color="#1f2937" roughness={0.4} />
        </mesh>
        <mesh position={[0, 0.15, -0.07]} castShadow>
          <boxGeometry args={[0.17, 0.14, 0.12]} />
          <meshStandardMaterial color="#f5b800" roughness={0.3} />
        </mesh>
        <mesh position={[0, 0.07, -0.26]} castShadow>
          <boxGeometry args={[0.14, 0.12, 0.18]} />
          <meshStandardMaterial color="#1f9d63" roughness={0.35} />
        </mesh>
      </group>
    </group>
  );
}

function InteractiveTree({ lightMode, pulseRef, onTreeClick }) {
  const groupRef = useRef(null);
  const starRef = useRef(null);
  const bulbRefs = useRef([]);
  const palette = LIGHT_PALETTES[lightMode] || LIGHT_PALETTES.gold;

  useFrame((state, delta) => {
    const t = state.clock.elapsedTime;
    pulseRef.current = Math.max(0, pulseRef.current - delta * 2.2);
    if (groupRef.current) {
      const bounce = 1 + Math.sin(pulseRef.current * Math.PI) * 0.08;
      groupRef.current.scale.set(bounce, 1 + (bounce - 1) * 1.2, bounce);
    }
    if (starRef.current) {
      starRef.current.rotation.y = t * 0.9;
      const s = 1 + Math.sin(t * 3.5) * 0.1;
      starRef.current.scale.setScalar(s);
    }
    bulbRefs.current.forEach((mat, idx) => {
      if (!mat) return;
      const wave = 0.55 + 0.45 * Math.sin(t * 3.8 + idx * 0.8);
      mat.emissiveIntensity = 0.65 + wave * 1.45 + pulseRef.current * 1.8;
    });
  });

  return (
    <group
      ref={groupRef}
      position={[0, -0.08, 0]}
      onClick={(e) => {
        e.stopPropagation();
        onTreeClick?.();
      }}
    >
      {/* Trunk */}
      <mesh position={[0, -0.36, 0]} castShadow>
        <cylinderGeometry args={[0.13, 0.18, 0.36, 16]} />
        <meshStandardMaterial color="#5c3317" roughness={0.85} />
      </mesh>

      {/* Pine tiers */}
      {[
        { y: 0.05, r: 0.78, h: 0.66, c: '#0f4c3a' },
        { y: 0.46, r: 0.64, h: 0.6, c: '#145c46' },
        { y: 0.85, r: 0.48, h: 0.54, c: '#186d52' },
        { y: 1.2, r: 0.32, h: 0.46, c: '#1f8061' },
      ].map((tier, idx) => (
        <mesh key={idx} position={[0, tier.y, 0]} castShadow>
          <coneGeometry args={[tier.r, tier.h, 24]} />
          <meshStandardMaterial color={tier.c} roughness={0.62} />
        </mesh>
      ))}

      {/* Golden Star Topper */}
      <mesh ref={starRef} position={[0, 1.56, 0]}>
        <octahedronGeometry args={[0.15, 0]} />
        <meshStandardMaterial
          color="#ffe066"
          emissive="#ffbe0b"
          emissiveIntensity={1.6}
          roughness={0.2}
          metalness={0.65}
        />
      </mesh>

      {/* Glowing Ornaments */}
      {TREE_ORNAMENTS.map(([x, y, z], idx) => {
        const col = palette[idx % palette.length];
        return (
          <mesh key={idx} position={[x, y, z]}>
            <sphereGeometry args={[0.058, 14, 14]} />
            <meshStandardMaterial
              ref={(el) => {
                bulbRefs.current[idx] = el;
              }}
              color={col}
              emissive={col}
              emissiveIntensity={1.2}
              roughness={0.2}
            />
          </mesh>
        );
      })}
    </group>
  );
}

function InteractivePresent({ open, onToggle }) {
  const lidRef = useRef(null);
  const starRef = useRef(null);

  useFrame((state, delta) => {
    const targetY = open ? 0.34 : 0.14;
    const targetRot = open ? -0.45 : 0;
    if (lidRef.current) {
      lidRef.current.position.y += (targetY - lidRef.current.position.y) * Math.min(1, delta * 7);
      lidRef.current.rotation.z += (targetRot - lidRef.current.rotation.z) * Math.min(1, delta * 7);
      lidRef.current.position.x += ((open ? 0.16 : 0) - lidRef.current.position.x) * Math.min(1, delta * 7);
    }
    if (starRef.current) {
      starRef.current.rotation.y = state.clock.elapsedTime * 1.8;
      starRef.current.position.y = (open ? 0.36 : 0.05) + Math.sin(state.clock.elapsedTime * 3) * 0.04;
      const sc = open ? 1 : 0.01;
      starRef.current.scale.setScalar(starRef.current.scale.x + (sc - starRef.current.scale.x) * Math.min(1, delta * 8));
    }
  });

  return (
    <group
      position={[-0.62, -0.42, 0.56]}
      rotation={[0, 0.35, 0]}
      onClick={(e) => {
        e.stopPropagation();
        onToggle?.();
      }}
    >
      {/* Box body */}
      <mesh position={[0, 0, 0]} castShadow>
        <boxGeometry args={[0.32, 0.24, 0.32]} />
        <meshStandardMaterial color="#d62839" roughness={0.38} />
      </mesh>
      <mesh position={[0, 0, 0]}>
        <boxGeometry args={[0.33, 0.245, 0.07]} />
        <meshStandardMaterial color="#ffd166" roughness={0.25} metalness={0.5} />
      </mesh>
      <mesh position={[0, 0, 0]}>
        <boxGeometry args={[0.07, 0.245, 0.33]} />
        <meshStandardMaterial color="#ffd166" roughness={0.25} metalness={0.5} />
      </mesh>

      {/* Lid */}
      <group ref={lidRef} position={[0, 0.14, 0]}>
        <mesh castShadow>
          <boxGeometry args={[0.36, 0.08, 0.36]} />
          <meshStandardMaterial color="#b51d2c" roughness={0.35} />
        </mesh>
        <mesh position={[0, 0.055, 0]}>
          <torusGeometry args={[0.06, 0.018, 10, 24]} />
          <meshStandardMaterial color="#ffd166" roughness={0.25} metalness={0.5} />
        </mesh>
      </group>

      {/* Surprise popping toy */}
      <mesh ref={starRef} position={[0, 0.1, 0]} scale={0.01}>
        <dodecahedronGeometry args={[0.11, 0]} />
        <meshStandardMaterial color="#ffe066" emissive="#ffb703" emissiveIntensity={1.4} roughness={0.2} />
      </mesh>
    </group>
  );
}

function CuteSnowman() {
  return (
    <Float speed={2} floatIntensity={0.06} rotationIntensity={0.05}>
      <group position={[0.66, -0.35, 0.48]} rotation={[0, -0.45, 0]}>
        <mesh position={[0, 0, 0]} castShadow>
          <sphereGeometry args={[0.18, 20, 20]} />
          <meshStandardMaterial color="#f8fbff" roughness={0.55} />
        </mesh>
        <mesh position={[0, 0.24, 0]} castShadow>
          <sphereGeometry args={[0.13, 20, 20]} />
          <meshStandardMaterial color="#ffffff" roughness={0.55} />
        </mesh>
        {/* Scarf */}
        <mesh position={[0, 0.14, 0]} rotation={[Math.PI / 2, 0, 0]}>
          <torusGeometry args={[0.11, 0.028, 10, 24]} />
          <meshStandardMaterial color="#e63946" roughness={0.5} />
        </mesh>
        {/* Carrot nose */}
        <mesh position={[0, 0.24, 0.14]} rotation={[Math.PI / 2, 0, 0]}>
          <coneGeometry args={[0.025, 0.09, 10]} />
          <meshStandardMaterial color="#f77f00" roughness={0.45} />
        </mesh>
        {/* Top hat */}
        <mesh position={[0, 0.36, 0]}>
          <cylinderGeometry args={[0.12, 0.12, 0.02, 16]} />
          <meshStandardMaterial color="#1d1e2c" roughness={0.5} />
        </mesh>
        <mesh position={[0, 0.43, 0]}>
          <cylinderGeometry args={[0.075, 0.08, 0.14, 16]} />
          <meshStandardMaterial color="#1d1e2c" roughness={0.5} />
        </mesh>
      </group>
    </Float>
  );
}

function GlobeScene({ lightMode, giftOpen, swirlRef, pulseRef, onTreeClick, onGiftClick, onGlobeClick }) {
  return (
    <>
      <ambientLight intensity={0.85} />
      <directionalLight position={[4, 6, 5]} intensity={1.7} color="#fff7e6" castShadow />
      <pointLight position={[-2.5, 2.2, 2.5]} intensity={1.3} color="#ffd166" />
      <pointLight position={[2.4, 0.8, 2.6]} intensity={0.9} color="#72efdd" />

      <group position={[0, -0.46, 0]}>
        {/* Pedestal */}
        <mesh position={[0, -0.82, 0]}>
          <cylinderGeometry args={[1.56, 1.72, 0.44, 48]} />
          <meshStandardMaterial color="#6e1622" roughness={0.34} metalness={0.22} />
        </mesh>
        <mesh position={[0, -0.6, 0]}>
          <cylinderGeometry args={[1.59, 1.62, 0.08, 48]} />
          <meshStandardMaterial color="#e0ac48" roughness={0.26} metalness={0.78} />
        </mesh>
        <mesh position={[0, -1.04, 0]}>
          <cylinderGeometry args={[1.74, 1.78, 0.07, 48]} />
          <meshStandardMaterial color="#e0ac48" roughness={0.26} metalness={0.78} />
        </mesh>

        {/* Snow floor inside dome */}
        <mesh position={[0, -0.54, 0]}>
          <cylinderGeometry args={[1.48, 1.5, 0.12, 48]} />
          <meshStandardMaterial color="#f0f6ff" roughness={0.82} />
        </mesh>

        <InteractiveTree lightMode={lightMode} pulseRef={pulseRef} onTreeClick={onTreeClick} />
        <InteractivePresent open={giftOpen} onToggle={onGiftClick} />
        <CuteSnowman />
        <ToyExpressOrbit swirlRef={swirlRef} />
        <GlobeSnow swirlRef={swirlRef} />

        {/* Crystal Glass Dome */}
        <mesh
          position={[0, 0.48, 0]}
          onClick={(e) => {
            e.stopPropagation();
            onGlobeClick?.();
          }}
        >
          <sphereGeometry args={[1.82, 48, 48]} />
          <meshPhysicalMaterial
            color="#e8f6ff"
            transparent
            opacity={0.17}
            roughness={0.07}
            metalness={0.05}
            clearcoat={1}
            clearcoatRoughness={0.08}
            depthWrite={false}
          />
        </mesh>
      </group>

      <OrbitControls enableZoom={false} enablePan={false} autoRotate autoRotateSpeed={0.85} maxPolarAngle={Math.PI * 0.62} minPolarAngle={Math.PI * 0.25} />
    </>
  );
}

function SvgFallbackGlobe({ lightMode, giftOpen, onTreeClick, onGiftClick }) {
  const palette = LIGHT_PALETTES[lightMode] || LIGHT_PALETTES.gold;
  return (
    <div className="sg-fallback" onClick={onTreeClick} role="button" tabIndex={0} onKeyDown={(e) => (e.key === 'Enter' || e.key === ' ') && onTreeClick?.()}>
      <svg viewBox="0 0 320 340" aria-label="Interactive Christmas Snowglobe">
        <defs>
          <radialGradient id="sgGlass" cx="35%" cy="30%" r="70%">
            <stop offset="0%" stopColor="#ffffff" stopOpacity="0.32" />
            <stop offset="70%" stopColor="#8ecae6" stopOpacity="0.12" />
            <stop offset="100%" stopColor="#0f2d47" stopOpacity="0.45" />
          </radialGradient>
        </defs>
        <circle cx="160" cy="145" r="126" fill="url(#sgGlass)" stroke="rgba(255,255,255,0.45)" strokeWidth="3" />
        <ellipse cx="160" cy="242" rx="108" ry="22" fill="#eef6ff" />
        <polygon points="160,55 104,160 216,160" fill="#186d52" />
        <polygon points="160,95 88,205 232,205" fill="#145c46" />
        <polygon points="160,140 76,240 244,240" fill="#0f4c3a" />
        <polygon points="160,34 166,48 181,49 169,59 173,73 160,65 147,73 151,59 139,49 154,48" fill="#ffd166" />
        {[[160, 115], [135, 150], [185, 150], [118, 192], [160, 185], [202, 192], [104, 224], [150, 222], [198, 224]].map(([cx, cy], idx) => (
          <circle key={idx} cx={cx} cy={cy} r="5.5" fill={palette[idx % palette.length]} />
        ))}
        <g
          onClick={(e) => {
            e.stopPropagation();
            onGiftClick?.();
          }}
          style={{ cursor: 'pointer' }}
        >
          <rect x="86" y="218" width="34" height="28" rx="4" fill="#d62839" />
          <rect x="100" y="218" width="6" height="28" fill="#ffd166" />
          <rect x="83" y={giftOpen ? 202 : 212} width="40" height="8" rx="3" fill="#b51d2c" />
        </g>
        <path d="M62 256 h196 l14 38 H48 Z" fill="#6e1622" stroke="#e0ac48" strokeWidth="3" />
        <text x="160" y="280" textAnchor="middle" fill="#ffe08a" fontSize="12" fontWeight="800" letterSpacing="2">
          TOYSHUB
        </text>
      </svg>
    </div>
  );
}

export default function Snowglobe3D({
  lightMode = 'gold',
  giftOpen = false,
  shakeTick = 0,
  onTreeClick,
  onGiftClick,
  onGlobeShake,
}) {
  const wrapRef = useRef(null);
  const swirlRef = useRef(0.25);
  const pulseRef = useRef(0);
  const [active, setActive] = useState(true);

  useEffect(() => {
    if (!shakeTick) return;
    swirlRef.current = 1.65;
    pulseRef.current = 1.1;
  }, [shakeTick]);

  useEffect(() => {
    const node = wrapRef.current;
    if (!node) return undefined;
    const obs = new IntersectionObserver(([entry]) => setActive(entry.isIntersecting), { threshold: 0.05 });
    obs.observe(node);
    return () => obs.disconnect();
  }, []);

  const handleTreeTap = () => {
    pulseRef.current = 1.1;
    onTreeClick?.();
  };

  const handleGlobeTap = () => {
    swirlRef.current = 1.65;
    onGlobeShake?.();
  };

  const fallback = (
    <SvgFallbackGlobe
      lightMode={lightMode}
      giftOpen={giftOpen}
      onTreeClick={handleTreeTap}
      onGiftClick={onGiftClick}
    />
  );

  return (
    <div className="snowglobe-wrap" ref={wrapRef}>
      <GlobeErrorBoundary fallback={fallback}>
        <Suspense fallback={fallback}>
          <Canvas
            shadows
            dpr={[1, 1.5]}
            frameloop={active ? 'always' : 'never'}
            camera={{ position: [0, 0.34, 6.2], fov: 35 }}
            gl={{ antialias: true, alpha: true, powerPreference: 'high-performance' }}
            onCreated={({ gl }) => gl.setClearColor(0x000000, 0)}
          >
            <GlobeScene
              lightMode={lightMode}
              giftOpen={giftOpen}
              swirlRef={swirlRef}
              pulseRef={pulseRef}
              onTreeClick={handleTreeTap}
              onGiftClick={onGiftClick}
              onGlobeClick={handleGlobeTap}
            />
          </Canvas>
        </Suspense>
      </GlobeErrorBoundary>
    </div>
  );
}
