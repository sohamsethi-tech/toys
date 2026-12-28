"use no memo";

import { Component, Suspense, useEffect, useMemo, useRef, useState } from 'react';
import { Canvas, useFrame } from '@react-three/fiber';
import { ContactShadows, Environment, Lightformer, OrbitControls, Sparkles, useGLTF } from '@react-three/drei';
import * as THREE from 'three';

class Hero3DBoundary extends Component {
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

function CenteredProcksy({ pointerRef, mode, onTap }) {
  const gltf = useGLTF('/models/procksy.glb');
  const groupRef = useRef(null);
  const pulseRef = useRef(0);
  const spinVelocity = useRef(0);

  const { scene, scale, centerOffset } = useMemo(() => {
    const clone = gltf.scene.clone(true);
    clone.updateMatrixWorld(true);
    clone.traverse((obj) => {
      if (obj.isMesh) {
        obj.castShadow = true;
        obj.receiveShadow = true;
      }
    });

    const box = new THREE.Box3().setFromObject(clone);
    const size = new THREE.Vector3();
    const center = new THREE.Vector3();
    box.getSize(size);
    box.getCenter(center);

    const maxDim = Math.max(size.x, size.y, size.z) || 1;
    const s = 2.05 / maxDim;

    return {
      scene: clone,
      scale: s,
      centerOffset: [-center.x * s, -center.y * s, -center.z * s],
    };
  }, [gltf.scene]);

  useFrame((state, delta) => {
    const g = groupRef.current;
    if (!g) return;
    const t = state.clock.elapsedTime;
    const damp = 1 - Math.exp(-delta * 6.5);

    pulseRef.current = Math.max(0, pulseRef.current - delta * 1.8);
    spinVelocity.current = Math.max(0, spinVelocity.current - delta * 2.2);

    const isTurbo = mode === 'turbo';
    const isParty = mode === 'party';

    const narrow = state.size.width < 860;
    const targetX = (narrow ? 0 : Math.min(1.45, state.viewport.width * 0.22)) + pointerRef.current.x * 0.22;
    const bounceWave = isParty ? Math.abs(Math.sin(t * 4.8)) * 0.26 : Math.sin(t * 1.7) * 0.06;
    const tapHop = Math.sin(pulseRef.current * Math.PI) * 0.3;
    const targetY = (narrow ? 0.32 : 0.05) + bounceWave + tapHop + pointerRef.current.y * -0.14;

    g.position.x += (targetX - g.position.x) * damp;
    g.position.y += (targetY - g.position.y) * damp;

    const baseSpin = isTurbo ? 3.4 : isParty ? 1.1 : 0.32;
    g.rotation.y += delta * (baseSpin + spinVelocity.current * 6.5);
    g.rotation.z += (-pointerRef.current.x * 0.14 - g.rotation.z) * damp;
    g.rotation.x += (pointerRef.current.y * 0.1 - g.rotation.x) * damp;

    const pulseScale = (narrow ? 0.86 : 1) * (1 + Math.sin(pulseRef.current * Math.PI) * 0.14);
    g.scale.setScalar(g.scale.x + (pulseScale - g.scale.x) * damp);
  });

  return (
    <group
      ref={groupRef}
      onClick={(e) => {
        e.stopPropagation();
        pulseRef.current = 1;
        spinVelocity.current = 1.15;
        onTap?.();
      }}
    >
      <group position={centerOffset} scale={scale}>
        <primitive object={scene} />
      </group>
    </group>
  );
}

useGLTF.preload('/models/procksy.glb');

export default function HeroToy3D({ pointerRef, mode, onTap }) {
  const wrapRef = useRef(null);
  const [visible, setVisible] = useState(true);

  useEffect(() => {
    const node = wrapRef.current;
    if (!node) return undefined;
    const obs = new IntersectionObserver(([entry]) => setVisible(entry.isIntersecting), { threshold: 0.02 });
    obs.observe(node);
    return () => obs.disconnect();
  }, []);

  return (
    <div className="lux-floating-3d-stage" ref={wrapRef}>
      <Hero3DBoundary>
        <Suspense fallback={null}>
          <Canvas
            shadows
            dpr={[1, 1.6]}
            frameloop={visible ? 'always' : 'never'}
            camera={{ position: [0, 0.18, 5.2], fov: 36 }}
            gl={{ antialias: true, alpha: true, powerPreference: 'high-performance' }}
            onCreated={({ gl }) => gl.setClearColor(0x000000, 0)}
          >
            <ambientLight intensity={0.5} />
            <directionalLight position={[4, 7, 5]} intensity={1.65} castShadow shadow-mapSize={[1024, 1024]} />
            <pointLight
              position={[-3, 1.5, 3]}
              intensity={mode === 'party' ? 2.2 : 1.1}
              color={mode === 'party' ? '#38bdf8' : '#e0f2fe'}
            />

            <Environment resolution={256}>
              <group rotation={[-Math.PI / 3, 0, 1]}>
                <Lightformer form="rect" intensity={2.8} color="#ffffff" position={[0, 5, -9]} scale={[10, 5, 1]} />
                <Lightformer form="rect" intensity={2} color="#7dd3fc" position={[-6, 2, 4]} scale={[6, 4, 1]} />
                <Lightformer form="ring" intensity={1.5} color="#fef08a" position={[6, 4, 2]} scale={4} />
              </group>
            </Environment>

            <Sparkles
              count={mode === 'turbo' ? 40 : 20}
              scale={[7, 4.2, 3.5]}
              size={mode === 'turbo' ? 3.4 : 2.2}
              speed={mode === 'turbo' ? 1.2 : 0.4}
              color="#38bdf8"
            />

            <CenteredProcksy pointerRef={pointerRef} mode={mode} onTap={onTap} />

            <ContactShadows position={[0, -1.16, 0]} opacity={0.28} scale={8} blur={2.4} far={3.2} color="#0b253c" />
            <OrbitControls enablePan={false} enableZoom={false} enableRotate={false} />
          </Canvas>
        </Suspense>
      </Hero3DBoundary>
    </div>
  );
}
