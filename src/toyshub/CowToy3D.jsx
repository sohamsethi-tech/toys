"use no memo";

import { Component, Suspense, useEffect, useMemo, useRef, useState } from 'react';
import { Canvas, useFrame } from '@react-three/fiber';
import { ContactShadows, Environment, Lightformer, OrbitControls, useAnimations, useGLTF } from '@react-three/drei';
import * as THREE from 'three';
import { clone as cloneSkinned } from 'three/examples/jsm/utils/SkeletonUtils.js';
import { playSquish } from './festiveAudio';

class PlushBoundary extends Component {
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

const MODELS = {
  cat: '/models/cat.glb',
  cow: '/models/cow.glb',
};

function NormalizedPlush({ petType, squishSignal, onSquish }) {
  const gltf = useGLTF(MODELS[petType] || MODELS.cat);
  const animRootRef = useRef(null);
  const squishRef = useRef(0);

  // Use SkeletonUtils.clone so SkinnedMesh bones & animations stay bound
  const { clonedScene, scale, centerOffset } = useMemo(() => {
    const cloned = cloneSkinned(gltf.scene);
    cloned.updateMatrixWorld(true);
    cloned.traverse((obj) => {
      if (obj.isMesh) {
        obj.castShadow = true;
        obj.receiveShadow = true;
        obj.frustumCulled = false;
      }
    });

    const box = new THREE.Box3().setFromObject(cloned);
    const size = new THREE.Vector3();
    const center = new THREE.Vector3();
    box.getSize(size);
    box.getCenter(center);

    const maxDim = Math.max(size.x, size.y, size.z) || 1;
    const targetSpan = petType === 'cow' ? 2.35 : 1.75;
    const s = targetSpan / maxDim;

    return {
      clonedScene: cloned,
      scale: s,
      centerOffset: [-center.x * s, -box.min.y * s - 0.72, -center.z * s],
    };
  }, [gltf.scene, petType]);

  const { actions } = useAnimations(gltf.animations, animRootRef);

  // Start natural Idle animation
  useEffect(() => {
    const idleName =
      petType === 'cat'
        ? 'CharacterArmature|Idle'
        : actions?.['AnimalArmature|Idle']
          ? 'AnimalArmature|Idle'
          : 'Idle';
    const idle = actions?.[idleName];
    if (idle) {
      idle.reset().fadeIn(0.25).play();
    }
    return () => {
      idle?.fadeOut(0.2);
    };
  }, [actions, petType]);

  // Play cute Jump / Dance animation on tap
  useEffect(() => {
    if (squishSignal <= 0) return undefined;
    squishRef.current = 1;

    const actionName =
      petType === 'cat'
        ? squishSignal % 2 === 1
          ? 'CharacterArmature|Jump'
          : 'CharacterArmature|Dance'
        : actions?.['AnimalArmature|Gallop_Jump']
          ? 'AnimalArmature|Gallop_Jump'
          : 'Gallop_Jump';

    const idleName =
      petType === 'cat'
        ? 'CharacterArmature|Idle'
        : actions?.['AnimalArmature|Idle']
          ? 'AnimalArmature|Idle'
          : 'Idle';

    const act = actions?.[actionName];
    const idle = actions?.[idleName];
    if (act) {
      idle?.fadeOut(0.15);
      act.reset().setLoop(THREE.LoopOnce, 1).fadeIn(0.15).play();
      const durMs = Math.min(1400, (act.getClip().duration || 0.9) * 1000);
      const t = window.setTimeout(() => {
        act.fadeOut(0.25);
        idle?.reset().fadeIn(0.25).play();
      }, durMs);
      return () => window.clearTimeout(t);
    }
    return undefined;
  }, [squishSignal, actions, petType]);

  useFrame((_, delta) => {
    const g = animRootRef.current;
    if (!g) return;
    squishRef.current = Math.max(0, squishRef.current - delta * 2.6);
    const sWave = Math.sin(squishRef.current * Math.PI);
    g.scale.set(
      scale * (1 + sWave * 0.12),
      scale * (1 - sWave * 0.14),
      scale * (1 + sWave * 0.12)
    );
  });

  return (
    <group
      rotation={[0, petType === 'cow' ? -0.58 : -0.38, 0]}
      onClick={(e) => {
        e.stopPropagation();
        playSquish();
        onSquish?.();
      }}
    >
      <primitive ref={animRootRef} object={clonedScene} position={centerOffset} scale={scale} />
    </group>
  );
}

useGLTF.preload(MODELS.cat);
useGLTF.preload(MODELS.cow);

const CAT_REACTIONS = ['Purr~ 💙', 'Meow! ✨', 'So Soft! 🐱', 'Cuddle Time! 🤍'];
const COW_REACTIONS = ['Mooo~ 💙', 'So Squishy! 🐮', 'Boing! ✨', 'Plush Pal! 🤍'];

export default function CowToy3D({ petType = 'cat', squishSignal = 0, onSquish }) {
  const wrapRef = useRef(null);
  const [visible, setVisible] = useState(true);
  const [reaction, setReaction] = useState(null);

  useEffect(() => {
    const node = wrapRef.current;
    if (!node) return undefined;
    const obs = new IntersectionObserver(([entry]) => setVisible(entry.isIntersecting), { threshold: 0.05 });
    obs.observe(node);
    return () => obs.disconnect();
  }, []);

  useEffect(() => {
    if (squishSignal <= 0) return undefined;
    const list = petType === 'cat' ? CAT_REACTIONS : COW_REACTIONS;
    const label = list[squishSignal % list.length];
    const showId = window.setTimeout(() => {
      setReaction({ id: squishSignal, label });
    }, 0);
    const hideId = window.setTimeout(() => {
      setReaction((curr) => (curr?.id === squishSignal ? null : curr));
    }, 950);
    return () => {
      window.clearTimeout(showId);
      window.clearTimeout(hideId);
    };
  }, [squishSignal, petType]);

  const fallback = <img src="/images/squishy.jpg" alt="Squishy Toys" />;

  return (
    <div className="lux-cow-stage" ref={wrapRef}>
      <PlushBoundary fallback={fallback}>
        <Suspense fallback={fallback}>
          <Canvas
            shadows
            dpr={[1, 1.6]}
            frameloop={visible ? 'always' : 'never'}
            camera={{ position: [2.1, 0.95, 4.4], fov: 34 }}
            gl={{ antialias: true, alpha: true, powerPreference: 'high-performance' }}
            onCreated={({ gl }) => gl.setClearColor(0x000000, 0)}
          >
            <ambientLight intensity={0.55} />
            <directionalLight position={[4, 7, 5]} intensity={1.55} castShadow shadow-mapSize={[1024, 1024]} />

            <Environment resolution={256}>
              <group rotation={[-Math.PI / 3, 0, 1]}>
                <Lightformer form="rect" intensity={2.6} color="#ffffff" position={[0, 5, -9]} scale={[10, 5, 1]} />
                <Lightformer form="rect" intensity={1.9} color="#bae6fd" position={[-6, 2, 4]} scale={[6, 4, 1]} />
                <Lightformer form="ring" intensity={1.4} color="#fbcfe8" position={[6, 4, 2]} scale={4} />
              </group>
            </Environment>

            <NormalizedPlush petType={petType} squishSignal={squishSignal} onSquish={onSquish} />

            <ContactShadows position={[0, -0.73, 0]} opacity={0.3} scale={6} blur={2.4} far={3} color="#0b253c" />

            <OrbitControls
              target={[0, 0, 0]}
              enablePan={false}
              enableZoom={false}
              enableDamping
              autoRotate
              autoRotateSpeed={0.85}
              minPolarAngle={Math.PI * 0.25}
              maxPolarAngle={Math.PI * 0.48}
            />
          </Canvas>
        </Suspense>
      </PlushBoundary>

      {reaction && (
        <span key={reaction.id} className="lux-plush-pop" role="status">
          {reaction.label}
        </span>
      )}
    </div>
  );
}
