"use no memo";

import { Component, Suspense, useEffect, useRef, useState } from 'react';
import { Canvas, useFrame } from '@react-three/fiber';
import { ContactShadows, Float, OrbitControls, RoundedBox } from '@react-three/drei';
import { playBellNote, playGiftPop, playSquish } from './festiveAudio';

class StageErrorBoundary extends Component {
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

/* ---------------------------------------------------
   1. 3D PLUSH TEDDY BEAR (Soft matte fur + bow tie)
---------------------------------------------------- */
function TeddyBear3D({ position, scale = 1, focused, onClick }) {
  const ref = useRef(null);
  const pulse = useRef(0);

  useFrame((state, delta) => {
    const g = ref.current;
    if (!g) return;
    pulse.current = Math.max(0, pulse.current - delta * 2.6);
    const bounce = Math.sin(pulse.current * Math.PI) * 0.14;
    const targetScale = scale * (focused ? 1.12 : 1) * (1 + bounce);
    g.scale.x += (targetScale - g.scale.x) * Math.min(1, delta * 8);
    g.scale.y += (targetScale - g.scale.y) * Math.min(1, delta * 8);
    g.scale.z += (targetScale - g.scale.z) * Math.min(1, delta * 8);
    g.rotation.y = Math.sin(state.clock.elapsedTime * 0.8) * 0.12 + pulse.current * 0.6;
  });

  const handleTap = (e) => {
    e.stopPropagation();
    pulse.current = 1;
    playSquish();
    onClick?.('teddy');
  };

  return (
    <group ref={ref} position={position} onClick={handleTap}>
      {/* Torso */}
      <mesh position={[0, 0.42, 0]} scale={[0.92, 1.05, 0.78]} castShadow>
        <sphereGeometry args={[0.48, 28, 28]} />
        <meshStandardMaterial color="#b97f4c" roughness={0.92} metalness={0} />
      </mesh>
      {/* Cream Belly Patch */}
      <mesh position={[0, 0.42, 0.31]} scale={[0.72, 0.86, 0.3]} castShadow>
        <sphereGeometry args={[0.36, 24, 24]} />
        <meshStandardMaterial color="#f5dec0" roughness={0.94} />
      </mesh>
      {/* Head */}
      <mesh position={[0, 1.08, 0]} castShadow>
        <sphereGeometry args={[0.38, 28, 28]} />
        <meshStandardMaterial color="#c48a55" roughness={0.92} />
      </mesh>
      {/* Ears */}
      {[-0.28, 0.28].map((x) => (
        <group key={x} position={[x, 1.38, 0]}>
          <mesh castShadow>
            <sphereGeometry args={[0.14, 20, 20]} />
            <meshStandardMaterial color="#b97f4c" roughness={0.92} />
          </mesh>
          <mesh position={[0, 0, 0.08]} scale={[0.6, 0.6, 0.4]}>
            <sphereGeometry args={[0.12, 16, 16]} />
            <meshStandardMaterial color="#f3d1be" roughness={0.95} />
          </mesh>
        </group>
      ))}
      {/* Snout */}
      <mesh position={[0, 0.99, 0.32]} scale={[1.2, 0.85, 0.7]}>
        <sphereGeometry args={[0.13, 20, 20]} />
        <meshStandardMaterial color="#f5dec0" roughness={0.94} />
      </mesh>
      {/* Nose */}
      <mesh position={[0, 1.03, 0.42]} scale={[1.25, 0.85, 0.8]}>
        <sphereGeometry args={[0.045, 14, 14]} />
        <meshPhysicalMaterial color="#1f1815" roughness={0.18} clearcoat={0.8} />
      </mesh>
      {/* Eyes */}
      {[-0.13, 0.13].map((x) => (
        <mesh key={x} position={[x, 1.16, 0.33]}>
          <sphereGeometry args={[0.042, 16, 16]} />
          <meshPhysicalMaterial color="#16110e" roughness={0.12} clearcoat={1} />
        </mesh>
      ))}
      {/* Sky-Blue Satin Bow Tie */}
      <group position={[0, 0.79, 0.26]}>
        <mesh position={[-0.08, 0, 0]} rotation={[0, 0, 0.35]}>
          <boxGeometry args={[0.14, 0.08, 0.05]} />
          <meshPhysicalMaterial color="#0ea5e9" roughness={0.28} clearcoat={0.6} />
        </mesh>
        <mesh position={[0.08, 0, 0]} rotation={[0, 0, -0.35]}>
          <boxGeometry args={[0.14, 0.08, 0.05]} />
          <meshPhysicalMaterial color="#0ea5e9" roughness={0.28} clearcoat={0.6} />
        </mesh>
        <mesh>
          <sphereGeometry args={[0.042, 14, 14]} />
          <meshPhysicalMaterial color="#0284c7" roughness={0.25} clearcoat={0.7} />
        </mesh>
      </group>
      {/* Arms */}
      {[-0.46, 0.46].map((x) => (
        <mesh key={x} position={[x, 0.52, 0.12]} rotation={[0.3, 0, x < 0 ? 0.55 : -0.55]} castShadow>
          <capsuleGeometry args={[0.12, 0.28, 12, 16]} />
          <meshStandardMaterial color="#b97f4c" roughness={0.92} />
        </mesh>
      ))}
      {/* Feet */}
      {[-0.24, 0.24].map((x) => (
        <group key={x} position={[x, 0.02, 0.22]}>
          <mesh scale={[0.9, 0.72, 1.15]} castShadow>
            <sphereGeometry args={[0.17, 20, 20]} />
            <meshStandardMaterial color="#a86f40" roughness={0.92} />
          </mesh>
          <mesh position={[0, 0, 0.17]} scale={[0.7, 0.55, 0.25]}>
            <sphereGeometry args={[0.12, 14, 14]} />
            <meshStandardMaterial color="#f5dec0" roughness={0.94} />
          </mesh>
        </group>
      ))}
    </group>
  );
}

/* ---------------------------------------------------
   2. 3D RETRO TOY ROCKET (Glossy enamel + glowing jet)
---------------------------------------------------- */
function ToyRocket3D({ position, focused, onClick }) {
  const ref = useRef(null);
  const jetRef = useRef(null);
  const spin = useRef(0);

  useFrame((state, delta) => {
    const g = ref.current;
    if (!g) return;
    spin.current = Math.max(0, spin.current - delta * 1.4);
    g.rotation.y += delta * (0.45 + spin.current * 4.5);
    const targetScale = focused ? 1.16 : 1;
    g.scale.x += (targetScale - g.scale.x) * Math.min(1, delta * 8);
    g.scale.y += (targetScale - g.scale.y) * Math.min(1, delta * 8);
    g.scale.z += (targetScale - g.scale.z) * Math.min(1, delta * 8);
    if (jetRef.current) {
      const flicker = 0.85 + Math.sin(state.clock.elapsedTime * 22) * 0.2 + spin.current * 0.6;
      jetRef.current.scale.set(1, flicker, 1);
    }
  });

  const handleTap = (e) => {
    e.stopPropagation();
    spin.current = 1.2;
    playBellNote(5);
    onClick?.('rocket');
  };

  return (
    <Float speed={2.2} rotationIntensity={0.08} floatIntensity={0.28}>
      <group ref={ref} position={position} onClick={handleTap}>
        {/* Body */}
        <mesh position={[0, 0.62, 0]} castShadow>
          <cylinderGeometry args={[0.24, 0.3, 0.9, 28]} />
          <meshPhysicalMaterial color="#f8fafc" roughness={0.18} clearcoat={1} clearcoatRoughness={0.08} />
        </mesh>
        {/* Nose Cone */}
        <mesh position={[0, 1.32, 0]} castShadow>
          <coneGeometry args={[0.24, 0.52, 28]} />
          <meshPhysicalMaterial color="#0284c7" roughness={0.2} metalness={0.25} clearcoat={1} />
        </mesh>
        {/* Stripe */}
        <mesh position={[0, 0.42, 0]}>
          <cylinderGeometry args={[0.285, 0.295, 0.14, 28]} />
          <meshPhysicalMaterial color="#facc15" roughness={0.22} metalness={0.2} clearcoat={0.9} />
        </mesh>
        {/* Porthole Window */}
        <group position={[0, 0.78, 0.245]}>
          <mesh rotation={[Math.PI / 2, 0, 0]}>
            <torusGeometry args={[0.11, 0.028, 12, 24]} />
            <meshStandardMaterial color="#f59e0b" metalness={0.65} roughness={0.25} />
          </mesh>
          <mesh position={[0, 0, -0.01]} rotation={[Math.PI / 2, 0, 0]}>
            <cylinderGeometry args={[0.095, 0.095, 0.03, 20]} />
            <meshPhysicalMaterial color="#38bdf8" roughness={0.05} metalness={0.3} clearcoat={1} />
          </mesh>
        </group>
        {/* 3 Fins */}
        {[0, (Math.PI * 2) / 3, (Math.PI * 4) / 3].map((angle) => (
          <group key={angle} rotation={[0, angle, 0]}>
            <mesh position={[0.31, 0.24, 0]} rotation={[0, 0, -0.26]} castShadow>
              <boxGeometry args={[0.22, 0.36, 0.06]} />
              <meshPhysicalMaterial color="#0ea5e9" roughness={0.2} clearcoat={0.9} />
            </mesh>
          </group>
        ))}
        {/* Thruster */}
        <mesh position={[0, 0.12, 0]}>
          <cylinderGeometry args={[0.14, 0.2, 0.14, 20]} />
          <meshStandardMaterial color="#334155" metalness={0.75} roughness={0.3} />
        </mesh>
        {/* Glowing flame */}
        <mesh ref={jetRef} position={[0, -0.08, 0]} rotation={[Math.PI, 0, 0]}>
          <coneGeometry args={[0.12, 0.32, 16]} />
          <meshStandardMaterial color="#fbbf24" emissive="#f97316" emissiveIntensity={1.6} transparent opacity={0.9} />
        </mesh>
      </group>
    </Float>
  );
}

/* ---------------------------------------------------
   3. 3D RC MINI TOY CAR (Glossy body + spinning wheels)
---------------------------------------------------- */
function ToyCar3D({ position, focused, onClick }) {
  const ref = useRef(null);
  const wheels = useRef([]);
  const boost = useRef(0);

  useFrame((state, delta) => {
    const g = ref.current;
    if (!g) return;
    boost.current = Math.max(0, boost.current - delta * 1.6);
    g.position.z = position[2] + Math.sin(boost.current * Math.PI * 2) * 0.14;
    const targetScale = focused ? 1.15 : 1;
    g.scale.x += (targetScale - g.scale.x) * Math.min(1, delta * 8);
    g.scale.y += (targetScale - g.scale.y) * Math.min(1, delta * 8);
    g.scale.z += (targetScale - g.scale.z) * Math.min(1, delta * 8);
    wheels.current.forEach((w) => {
      if (w) w.rotation.x += delta * (1.8 + boost.current * 14);
    });
  });

  const handleTap = (e) => {
    e.stopPropagation();
    boost.current = 1;
    playGiftPop();
    onClick?.('car');
  };

  return (
    <group ref={ref} position={position} rotation={[0, -0.5, 0]} onClick={handleTap}>
      {/* Chassis */}
      <RoundedBox args={[0.88, 0.28, 1.32]} radius={0.08} position={[0, 0.26, 0]} castShadow>
        <meshPhysicalMaterial color="#0284c7" roughness={0.14} metalness={0.2} clearcoat={1} clearcoatRoughness={0.05} />
      </RoundedBox>
      {/* Cabin */}
      <RoundedBox args={[0.68, 0.26, 0.68]} radius={0.08} position={[0, 0.49, -0.06]} castShadow>
        <meshPhysicalMaterial color="#e0f2fe" roughness={0.12} clearcoat={1} />
      </RoundedBox>
      {/* Racing Stripe */}
      <mesh position={[0, 0.405, 0.36]}>
        <boxGeometry args={[0.16, 0.02, 0.56]} />
        <meshStandardMaterial color="#facc15" roughness={0.2} />
      </mesh>
      {/* Headlights */}
      {[-0.28, 0.28].map((x) => (
        <mesh key={x} position={[x, 0.27, 0.66]}>
          <sphereGeometry args={[0.065, 14, 14]} />
          <meshStandardMaterial color="#fef9c3" emissive="#fde047" emissiveIntensity={1.2} />
        </mesh>
      ))}
      {/* 4 Wheels */}
      {[
        [-0.46, 0.16, 0.38],
        [0.46, 0.16, 0.38],
        [-0.46, 0.16, -0.38],
        [0.46, 0.16, -0.38],
      ].map((pos, i) => (
        <group
          key={i}
          position={pos}
          ref={(el) => {
            wheels.current[i] = el;
          }}
        >
          <mesh rotation={[0, 0, Math.PI / 2]} castShadow>
            <cylinderGeometry args={[0.17, 0.17, 0.14, 22]} />
            <meshStandardMaterial color="#1e293b" roughness={0.78} />
          </mesh>
          <mesh rotation={[0, 0, Math.PI / 2]}>
            <cylinderGeometry args={[0.09, 0.09, 0.15, 16]} />
            <meshStandardMaterial color="#e2e8f0" metalness={0.85} roughness={0.2} />
          </mesh>
        </group>
      ))}
    </group>
  );
}

/* ---------------------------------------------------
   4. 3D STACKED WOODEN TOY BLOCKS
---------------------------------------------------- */
function ToyBlocks3D({ position, focused, onClick }) {
  const ref = useRef(null);
  const hop = useRef(0);

  useFrame((_, delta) => {
    const g = ref.current;
    if (!g) return;
    hop.current = Math.max(0, hop.current - delta * 2.4);
    g.position.y = position[1] + Math.sin(hop.current * Math.PI) * 0.18;
    const targetScale = focused ? 1.15 : 1;
    g.scale.x += (targetScale - g.scale.x) * Math.min(1, delta * 8);
    g.scale.y += (targetScale - g.scale.y) * Math.min(1, delta * 8);
    g.scale.z += (targetScale - g.scale.z) * Math.min(1, delta * 8);
  });

  const handleTap = (e) => {
    e.stopPropagation();
    hop.current = 1;
    playBellNote(2);
    onClick?.('blocks');
  };

  return (
    <group ref={ref} position={position} onClick={handleTap}>
      <RoundedBox args={[0.46, 0.46, 0.46]} radius={0.05} position={[-0.24, 0.23, 0]} rotation={[0, 0.18, 0]} castShadow>
        <meshStandardMaterial color="#38bdf8" roughness={0.42} />
      </RoundedBox>
      <RoundedBox args={[0.46, 0.46, 0.46]} radius={0.05} position={[0.25, 0.23, 0.08]} rotation={[0, -0.22, 0]} castShadow>
        <meshStandardMaterial color="#facc15" roughness={0.42} />
      </RoundedBox>
      <RoundedBox args={[0.42, 0.42, 0.42]} radius={0.05} position={[0.01, 0.67, 0.02]} rotation={[0, 0.45, 0]} castShadow>
        <meshStandardMaterial color="#f472b6" roughness={0.42} />
      </RoundedBox>
      {/* Cute wooden pyramid ball on top */}
      <mesh position={[0.01, 1.03, 0.02]} castShadow>
        <sphereGeometry args={[0.16, 20, 20]} />
        <meshPhysicalMaterial color="#ffffff" roughness={0.22} clearcoat={0.9} />
      </mesh>
    </group>
  );
}

/* ---------------------------------------------------
   3D STUDIO STAGE
---------------------------------------------------- */
function ToyWorldScene({ activeToy, onSelectToy }) {
  return (
    <>
      <hemisphereLight args={['#f0f9ff', '#bae6fd', 1.35]} />
      <directionalLight position={[4.5, 7, 5]} intensity={1.9} color="#ffffff" castShadow />
      <directionalLight position={[-4.5, 3, 2]} intensity={0.8} color="#7dd3fc" />
      <pointLight position={[0, 2.5, 3.2]} intensity={1.1} color="#fef9c3" />

      <group position={[0, -0.78, 0]}>
        {/* Glossy Sky-Blue Display Podium */}
        <mesh position={[0, -0.14, 0]} receiveShadow>
          <cylinderGeometry args={[2.35, 2.48, 0.26, 64]} />
          <meshPhysicalMaterial color="#e0f2fe" roughness={0.25} clearcoat={0.75} clearcoatRoughness={0.2} />
        </mesh>
        <mesh position={[0, -0.02, 0]}>
          <torusGeometry args={[2.35, 0.032, 12, 64]} />
          <meshStandardMaterial color="#38bdf8" metalness={0.45} roughness={0.25} />
        </mesh>

        <TeddyBear3D position={[0, 0, -0.15]} scale={1.06} focused={activeToy === 'teddy'} onClick={onSelectToy} />
        <ToyRocket3D position={[-1.25, 0.02, 0.15]} focused={activeToy === 'rocket'} onClick={onSelectToy} />
        <ToyCar3D position={[1.18, 0, 0.35]} focused={activeToy === 'car'} onClick={onSelectToy} />
        <ToyBlocks3D position={[-0.78, 0, -0.92]} focused={activeToy === 'blocks'} onClick={onSelectToy} />

        {/* Decorative floating glossy mini spheres */}
        <Float speed={1.9} floatIntensity={0.35} position={[1.45, 1.35, -0.8]}>
          <mesh>
            <sphereGeometry args={[0.16, 20, 20]} />
            <meshPhysicalMaterial color="#38bdf8" roughness={0.1} clearcoat={1} />
          </mesh>
        </Float>
        <Float speed={2.1} floatIntensity={0.3} position={[-1.6, 1.55, -0.7]}>
          <mesh>
            <sphereGeometry args={[0.12, 20, 20]} />
            <meshPhysicalMaterial color="#fde047" roughness={0.15} clearcoat={1} />
          </mesh>
        </Float>

        <ContactShadows position={[0, 0.005, 0]} opacity={0.32} scale={6.5} blur={2.4} far={3.5} color="#0c4a6e" />
      </group>

      <OrbitControls
        enableZoom={false}
        enablePan={false}
        autoRotate
        autoRotateSpeed={0.9}
        minPolarAngle={Math.PI * 0.25}
        maxPolarAngle={Math.PI * 0.48}
      />
    </>
  );
}

const TOY_LABELS = {
  all: { title: 'Interactive 3D Toy World', hint: 'Drag 360° • Tap any 3D toy to play!' },
  teddy: { title: '3D Classic Plush Teddy', hint: 'Tap to squeeze & bounce the teddy bear!' },
  rocket: { title: '3D Retro Space Rocket', hint: 'Tap to ignite & spin the toy rocket!' },
  car: { title: '3D Glossy Mini RC Car', hint: 'Tap to rev the spinning chrome wheels!' },
  blocks: { title: '3D Painted Wooden Blocks', hint: 'Tap to bounce the stacked toy blocks!' },
};

export default function RealToys3D() {
  const wrapRef = useRef(null);
  const [activeToy, setActiveToy] = useState('all');
  const [visible, setVisible] = useState(true);

  useEffect(() => {
    const node = wrapRef.current;
    if (!node) return undefined;
    const obs = new IntersectionObserver(([entry]) => setVisible(entry.isIntersecting), { threshold: 0.05 });
    obs.observe(node);
    return () => obs.disconnect();
  }, []);

  const info = TOY_LABELS[activeToy] || TOY_LABELS.all;

  const fallback = (
    <div className="toys3d-fallback">
      <img src="/images/hero.jpg" alt="ToysHub 3D Toys Showcase" />
    </div>
  );

  return (
    <div className="toys3d-card" ref={wrapRef}>
      <div className="toys3d-canvas-wrap">
        <StageErrorBoundary fallback={fallback}>
          <Suspense fallback={fallback}>
            <Canvas
              shadows
              dpr={[1, 1.5]}
              frameloop={visible ? 'always' : 'never'}
              camera={{ position: [0, 1.75, 5.4], fov: 36 }}
              gl={{ antialias: true, alpha: true, powerPreference: 'high-performance' }}
              onCreated={({ gl }) => gl.setClearColor(0x000000, 0)}
            >
              <ToyWorldScene activeToy={activeToy} onSelectToy={setActiveToy} />
            </Canvas>
          </Suspense>
        </StageErrorBoundary>
      </div>

      <div className="toys3d-footer">
        <div className="toys3d-info">
          <strong>{info.title}</strong>
          <span>{info.hint}</span>
        </div>
        <div className="toys3d-pills" role="group" aria-label="Select 3D toy">
          {[
            ['all', 'All'],
            ['teddy', 'Teddy'],
            ['rocket', 'Rocket'],
            ['car', 'RC Car'],
            ['blocks', 'Blocks'],
          ].map(([key, label]) => (
            <button
              key={key}
              type="button"
              className={activeToy === key ? 'active' : ''}
              onClick={() => {
                setActiveToy(key);
                playBellNote(key.length);
              }}
            >
              {label}
            </button>
          ))}
        </div>
      </div>
    </div>
  );
}
