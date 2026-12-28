"use no memo";

import { Component, Suspense, useMemo, useRef } from 'react';
import { Canvas, useFrame } from '@react-three/fiber';
import { ContactShadows, Environment, Lightformer, Sparkles, useGLTF } from '@react-three/drei';
import * as THREE from 'three';
import { playBellNote, playGiftPop, playSquish } from './festiveAudio';

class Story3DBoundary extends Component {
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

const MODELS = {
  procksy: '/models/procksy.glb',
  cat: '/models/cat.glb',
  cow: '/models/cow.glb',
};

Object.values(MODELS).forEach((url) => useGLTF.preload(url));

function useCenteredModel(url, targetHeight = 2.0) {
  const gltf = useGLTF(url);
  return useMemo(() => {
    const clone = gltf.scene.clone(true);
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
    const s = targetHeight / maxDim;

    return {
      scene: clone,
      scale: s,
      centerOffset: [-center.x * s, -center.y * s, -center.z * s],
    };
  }, [gltf.scene, targetHeight]);
}

function bandWeight(p, start, peakIn, peakOut, end) {
  if (p <= start || p >= end) return 0;
  if (p < peakIn) return THREE.MathUtils.smoothstep(p, start, peakIn);
  if (p > peakOut) return 1 - THREE.MathUtils.smoothstep(p, peakOut, end);
  return 1;
}

function TakeoverActor({
  url,
  targetHeight,
  range,
  baseRotY = -0.35,
  pointerRef,
  scrollRef,
  mode,
  soundKind,
  onTap,
}) {
  const { scene, scale, centerOffset } = useCenteredModel(url, targetHeight);
  const groupRef = useRef(null);
  const pulseRef = useRef(0);
  const spinRef = useRef(0);

  useFrame((state, delta) => {
    const g = groupRef.current;
    if (!g) return;
    const t = state.clock.elapsedTime;
    const p = scrollRef.current;
    const damp = 1 - Math.exp(-delta * 8);

    const [start, peakIn, peakOut, end] = range;
    const w = bandWeight(p, start, peakIn, peakOut, end);

    g.visible = w > 0.01;
    if (!g.visible) return;

    pulseRef.current = Math.max(0, pulseRef.current - delta * 2.1);
    spinRef.current = Math.max(0, spinRef.current - delta * 2.2);

    const narrow = state.size.width < 860;
    const heroX = narrow ? 0 : Math.min(1.45, state.viewport.width * 0.22);

    // Smooth entry from right/bottom and exit to left/top on scroll
    const enterOffset = p < peakIn ? (1 - w) * 2.2 : 0;
    const exitOffset = p > peakOut ? -(1 - w) * 2.2 : 0;
    const targetX = heroX + enterOffset + exitOffset + pointerRef.current.x * 0.24;

    const isBounce = mode === 'party';
    const isTurbo = mode === 'turbo';
    const idleY = (narrow ? 0.35 : 0.05) + (isBounce ? Math.abs(Math.sin(t * 4.8)) * 0.26 : Math.sin(t * 1.8) * 0.06);
    const tapHop = Math.sin(pulseRef.current * Math.PI) * 0.34;
    const targetY = idleY + tapHop + pointerRef.current.y * -0.14 - (1 - w) * 0.65;

    const targetZ = (1 - w) * -1.4 + pulseRef.current * 0.4;

    g.position.x += (targetX - g.position.x) * damp;
    g.position.y += (targetY - g.position.y) * damp;
    g.position.z += (targetZ - g.position.z) * damp;

    const baseSpin = isTurbo ? 3.2 : 0.45;
    g.rotation.y += delta * (baseSpin + spinRef.current * 6.5);
    g.rotation.z += (-pointerRef.current.x * 0.14 - g.rotation.z) * damp;
    g.rotation.x += (pointerRef.current.y * 0.1 - g.rotation.x) * damp;

    const tapSquish = Math.sin(pulseRef.current * Math.PI);
    const finalScale = w * (narrow ? 0.85 : 1);
    const sx = finalScale * (1 + tapSquish * 0.16);
    const sy = finalScale * (1 - tapSquish * 0.14);
    const sz = finalScale * (1 + tapSquish * 0.16);

    g.scale.x += (sx - g.scale.x) * damp;
    g.scale.y += (sy - g.scale.y) * damp;
    g.scale.z += (sz - g.scale.z) * damp;
    void baseRotY;
  });

  const handleClick = (e) => {
    e.stopPropagation();
    pulseRef.current = 1;
    spinRef.current = 1.1;
    if (soundKind === 'squish') playSquish();
    else if (soundKind === 'gift') playGiftPop();
    else playBellNote(4);
    onTap?.();
  };

  return (
    <group ref={groupRef} onClick={handleClick}>
      <group position={centerOffset} scale={scale}>
        <primitive object={scene} />
      </group>
    </group>
  );
}

export default function StoryStage3D({ pointerRef, scrollRef, mode, active, onTap }) {
  return (
    <div className="lux-story-canvas">
      <Story3DBoundary>
        <Suspense fallback={null}>
          <Canvas
            shadows
            dpr={[1, 1.6]}
            frameloop={active ? 'always' : 'never'}
            camera={{ position: [0, 0.2, 5.2], fov: 36 }}
            gl={{ antialias: true, alpha: true, powerPreference: 'high-performance' }}
            onCreated={({ gl }) => gl.setClearColor(0x000000, 0)}
          >
            <ambientLight intensity={0.55} />
            <directionalLight position={[4, 7, 5]} intensity={1.6} castShadow shadow-mapSize={[1024, 1024]} />
            <pointLight position={[-3, 1.5, 3]} intensity={1.2} color="#7dd3fc" />

            <Environment resolution={256}>
              <group rotation={[-Math.PI / 3, 0, 1]}>
                <Lightformer form="rect" intensity={2.7} color="#ffffff" position={[0, 5, -9]} scale={[10, 5, 1]} />
                <Lightformer form="rect" intensity={1.9} color="#7dd3fc" position={[-6, 2, 4]} scale={[6, 4, 1]} />
                <Lightformer form="ring" intensity={1.5} color="#fef08a" position={[6, 4, 2]} scale={4} />
              </group>
            </Environment>

            <Sparkles
              count={mode === 'turbo' ? 42 : 22}
              scale={[7, 4.2, 3.5]}
              size={mode === 'turbo' ? 3.4 : 2.2}
              speed={mode === 'turbo' ? 1.2 : 0.4}
              color="#38bdf8"
            />

            {/* Act 1: Procksy (0.00 -> 0.36) */}
            <TakeoverActor
              url={MODELS.procksy}
              targetHeight={2.15}
              range={[-0.2, 0.0, 0.24, 0.39]}
              pointerRef={pointerRef}
              scrollRef={scrollRef}
              mode={mode}
              soundKind="bell"
              onTap={() => onTap?.('Procksy')}
            />

            {/* Act 2: Kitty Takeover (0.29 -> 0.71) */}
            <TakeoverActor
              url={MODELS.cat}
              targetHeight={1.85}
              range={[0.29, 0.42, 0.58, 0.71]}
              pointerRef={pointerRef}
              scrollRef={scrollRef}
              mode={mode}
              soundKind="squish"
              onTap={() => onTap?.('Kitty')}
            />

            {/* Act 3: Cow Takeover (0.61 -> 1.20) */}
            <TakeoverActor
              url={MODELS.cow}
              targetHeight={1.95}
              range={[0.61, 0.74, 1.05, 1.25]}
              pointerRef={pointerRef}
              scrollRef={scrollRef}
              mode={mode}
              soundKind="gift"
              onTap={() => onTap?.('Cow')}
            />

            <ContactShadows position={[0, -1.12, 0]} opacity={0.28} scale={8} blur={2.4} far={3} color="#0b253c" />
          </Canvas>
        </Suspense>
      </Story3DBoundary>
    </div>
  );
}
