"use no memo";

import { Component, Suspense, useEffect, useMemo, useRef, useState } from 'react';
import { Canvas, useFrame } from '@react-three/fiber';
import { ContactShadows, Environment, Lightformer, OrbitControls, useGLTF } from '@react-three/drei';
import { Box, RotateCcw, ZoomIn, ZoomOut } from 'lucide-react';
import * as THREE from 'three';
import { playGiftPop, playSwitchClick } from './festiveAudio';

const COLORWAYS = [
  { id: 'sky', label: 'Sky Blue', hex: '#0ea5e9' },
  { id: 'gold', label: 'Champagne', hex: '#eab308' },
  { id: 'crimson', label: 'Crimson', hex: '#dc2626' },
  { id: 'midnight', label: 'Midnight', hex: '#1e293b' },
];

class GlbErrorBoundary extends Component {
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

function CollectorModel({ unboxed, colorHex }) {
  const gltf = useGLTF('/models/toy-showcase.glb');
  const cloned = useMemo(() => gltf.scene.clone(true), [gltf.scene]);
  const lidRef = useRef(null);
  const carRef = useRef(null);

  useEffect(() => {
    lidRef.current = cloned.getObjectByName('CollectorLid') || null;
    carRef.current = cloned.getObjectByName('HeroCar') || null;

    cloned.traverse((obj) => {
      if (obj.isMesh) {
        obj.castShadow = true;
        obj.receiveShadow = true;
      }
    });
  }, [cloned]);

  useEffect(() => {
    if (!carRef.current) return;
    const bodyMesh = carRef.current.children[0];
    if (bodyMesh?.material) {
      bodyMesh.material = bodyMesh.material.clone();
      bodyMesh.material.color = new THREE.Color(colorHex);
    }
  }, [colorHex]);

  useFrame((_, delta) => {
    const lid = lidRef.current;
    if (lid) {
      const targetY = unboxed ? 1.85 : 0;
      const targetOpacity = unboxed ? 0 : 0.28;
      lid.position.y += (targetY - lid.position.y) * Math.min(1, delta * 6);
      lid.traverse((child) => {
        if (child.isMesh && child.material?.transparent) {
          child.material.opacity += (targetOpacity - child.material.opacity) * Math.min(1, delta * 7);
        }
      });
    }
  });

  return <primitive object={cloned} position={[0, -0.58, 0]} />;
}

function StudioRig({ controlsRef, unboxed, colorHex, autoRotate }) {
  return (
    <>
      <ambientLight intensity={0.45} />
      <directionalLight position={[4, 7, 5]} intensity={1.45} castShadow shadow-mapSize={[1024, 1024]} />

      {/* Offline-safe procedural studio HDRI softboxes */}
      <Environment resolution={256}>
        <group rotation={[-Math.PI / 3, 0, 1]}>
          <Lightformer form="rect" intensity={2.6} color="#ffffff" position={[0, 5, -9]} scale={[10, 5, 1]} />
          <Lightformer form="rect" intensity={1.8} color="#bae6fd" position={[-6, 2, 4]} scale={[6, 4, 1]} />
          <Lightformer form="ring" intensity={1.4} color="#fef3c7" position={[6, 4, 2]} scale={4} />
        </group>
      </Environment>

      <CollectorModel unboxed={unboxed} colorHex={colorHex} />

      <ContactShadows position={[0, -0.59, 0]} opacity={0.34} scale={6.5} blur={2.2} far={3} color="#0c4a6e" />

      <OrbitControls
        ref={controlsRef}
        enablePan={false}
        enableZoom
        minDistance={2.8}
        maxDistance={7.5}
        autoRotate={autoRotate}
        autoRotateSpeed={0.85}
        minPolarAngle={Math.PI * 0.18}
        maxPolarAngle={Math.PI * 0.48}
      />
    </>
  );
}

useGLTF.preload('/models/toy-showcase.glb');

export default function GlbToyInspector() {
  const wrapRef = useRef(null);
  const controlsRef = useRef(null);
  const [visible, setVisible] = useState(true);
  const [unboxed, setUnboxed] = useState(false);
  const [colorway, setColorway] = useState(COLORWAYS[0]);
  const [autoRotate, setAutoRotate] = useState(true);

  useEffect(() => {
    const node = wrapRef.current;
    if (!node) return undefined;
    const obs = new IntersectionObserver(([entry]) => setVisible(entry.isIntersecting), { threshold: 0.05 });
    obs.observe(node);
    return () => obs.disconnect();
  }, []);

  const zoomBy = (factor) => {
    const ctrl = controlsRef.current;
    if (!ctrl) return;
    const cam = ctrl.object;
    const dir = cam.position.clone().sub(ctrl.target);
    const nextLen = Math.max(2.8, Math.min(7.5, dir.length() * factor));
    dir.setLength(nextLen);
    cam.position.copy(ctrl.target).add(dir);
    ctrl.update();
  };

  const resetCamera = () => {
    const ctrl = controlsRef.current;
    if (!ctrl) return;
    ctrl.object.position.set(2.9, 1.85, 3.8);
    ctrl.target.set(0, 0, 0);
    ctrl.update();
    playSwitchClick();
  };

  const fallback = (
    <div className="glb-fallback">
      <img src="/images/toyshub-studio-hero.jpg" alt="ToysHub 3D Toy Display" />
    </div>
  );

  return (
    <section className="glb-studio-section" id="studio-3d" ref={wrapRef} aria-label="3D GLB Toy Inspector">
      <div className="glb-studio-grid">
        <div className="glb-viewport-card">
          <div className="glb-canvas-wrap">
            <GlbErrorBoundary fallback={fallback}>
              <Suspense fallback={<div className="glb-loading">Loading 3D GLB Asset…</div>}>
                <Canvas
                  shadows
                  dpr={[1, 1.6]}
                  frameloop={visible ? 'always' : 'never'}
                  camera={{ position: [2.9, 1.85, 3.8], fov: 35 }}
                  gl={{ antialias: true, alpha: true, powerPreference: 'high-performance' }}
                  onCreated={({ gl }) => gl.setClearColor(0x000000, 0)}
                >
                  <StudioRig
                    controlsRef={controlsRef}
                    unboxed={unboxed}
                    colorHex={colorway.hex}
                    autoRotate={autoRotate}
                  />
                </Canvas>
              </Suspense>
            </GlbErrorBoundary>
          </div>

          <div className="glb-toolbar">
            <span className="glb-hint">Drag to spin 360° • Scroll to zoom</span>
            <div className="glb-tool-btns">
              <button type="button" onClick={() => zoomBy(0.82)} aria-label="Zoom in">
                <ZoomIn size={15} />
              </button>
              <button type="button" onClick={() => zoomBy(1.22)} aria-label="Zoom out">
                <ZoomOut size={15} />
              </button>
              <button type="button" onClick={resetCamera} aria-label="Reset 3D view">
                <RotateCcw size={15} />
              </button>
            </div>
          </div>
        </div>

        <div className="glb-copy-col">
          <span className="gf-kicker">True 3D · GLB Studio Viewer</span>
          <h2>Inspect, Unbox &amp; Spin in Real 3D</h2>
          <p>
            Real-time PBR studio lighting on a binary <code>.glb</code> collector model — lift the glass display dome, switch finishes, and inspect every angle.
          </p>

          <div className="glb-control-block">
            <span className="glb-label">Finish Colorway</span>
            <div className="glb-swatches">
              {COLORWAYS.map((c) => (
                <button
                  key={c.id}
                  type="button"
                  className={colorway.id === c.id ? 'active' : ''}
                  onClick={() => {
                    playSwitchClick();
                    setColorway(c);
                  }}
                >
                  <i style={{ background: c.hex }} />
                  <span>{c.label}</span>
                </button>
              ))}
            </div>
          </div>

          <div className="glb-actions">
            <button
              type="button"
              className="btn yellow"
              onClick={() => {
                playGiftPop();
                setUnboxed((u) => !u);
              }}
            >
              <Box size={16} />
              <span>{unboxed ? 'Seal Display Case' : 'Unbox Collector Case'}</span>
            </button>

            <button
              type="button"
              className="glb-secondary-btn"
              onClick={() => {
                playSwitchClick();
                setAutoRotate((r) => !r);
              }}
            >
              {autoRotate ? 'Pause Spin' : 'Auto Spin'}
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}
