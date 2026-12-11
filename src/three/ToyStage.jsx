"use no memo";

import { Component, useRef } from "react";
import { Canvas, useFrame } from "@react-three/fiber";
import { ContactShadows, useTexture } from "@react-three/drei";
import { PRODUCTS } from "../data";
import {
  STORY_FOCUS_END,
  STORY_FOCUS_START,
  STORY_IDS,
  lerp,
  prepareStageTexture,
  smoothstep,
  stageSrc,
} from "./stage";

const FOCUS_ID = 5;

class PhotoBoundary extends Component {
  constructor(props) {
    super(props);
    this.state = { failed: false };
  }

  static getDerivedStateFromError() {
    return { failed: true };
  }

  render() {
    if (this.state.failed) {
      return (
        <mesh position={[0, 0, 0.012]}>
          <planeGeometry args={[this.props.width * 0.9, this.props.height * 0.9]} />
          <meshBasicMaterial ref={this.props.photo} color={this.props.product.bg} transparent opacity={0} />
        </mesh>
      );
    }
    return this.props.children;
  }
}

function ProductPhoto({ product, width, height, photo }) {
  const texture = useTexture(stageSrc(product.img), prepareStageTexture);

  return (
    <mesh position={[0, 0, 0.012]}>
      <planeGeometry args={[width * 0.9, height * 0.9]} />
      <meshBasicMaterial ref={photo} map={texture} toneMapped={false} transparent opacity={0} />
    </mesh>
  );
}

function PhotoCard({ product, index, count, progressRef, introRef, pointerRef }) {
  const group = useRef(null);
  const slab = useRef(null);
  const photo = useRef(null);
  const wide = index % 3 === 0;
  const width = wide ? 1.62 : 1.28;
  const height = width * 1.18;

  useFrame((state, delta) => {
    const groupNode = group.current;
    if (!groupNode) return;
    const damping = 1 - Math.exp(-delta * 5.2);

    const progress = progressRef.current;
    const intro = introRef.current;
    const narrow = state.size.width < 860;
    const focus = smoothstep(STORY_FOCUS_START, STORY_FOCUS_END, progress);
    const idle =
      state.clock.elapsedTime * 0.11 * (1 - Math.min(1, progress * 4));
    const spin = progress * Math.PI * 1.2 + idle;
    const orbitAngle = count === 2 ? (index === 0 ? -0.32 : 1.02) : (index / count) * Math.PI * 2;
    const angle = orbitAngle + spin;
    const radius = (narrow ? 2.12 : 2.38) * (0.72 + intro * 0.28) + smoothstep(0.12, 0.4, progress) * 0.25;
    const primary = product.id === FOCUS_ID;

    let x = Math.cos(angle) * radius + (primary ? 0 : 1.15);
    let y = Math.sin(angle) * radius * (narrow ? 0.58 : 0.5) + (primary ? 0 : 0.34);
    let z = (primary ? 0.35 : -1.05) + Math.sin(angle * 2) * 0.28 - progress * 0.35;
    let rotY = Math.atan2(-x, 7.2 - z);
    let scale = (primary ? 1.12 : 0.82) * (0.76 + intro * 0.24) * (narrow ? 0.68 : 1);
    const tilt = primary ? -0.035 : 0.065;
    y -= (1 - intro) * 1.35;

    if (primary) {
      const shift = narrow ? 0 : Math.min(2.15, state.viewport.width * 0.3);
      x = lerp(x, narrow ? 0 : -shift, narrow ? 1 : focus);
      y = lerp(y, narrow ? 1.05 : 0.06, focus);
      z = lerp(z, 1.2, focus);
      rotY = lerp(rotY, pointerRef.current.x * 0.18, focus);
      scale = lerp(scale, narrow ? 1.12 : 1.38, focus);
    } else {
      const away = 1 + focus * 0.62;
      x *= away;
      y *= away;
      z -= focus * 1.7;
      scale *= 1 - focus * 0.28;
    }

    const sway = pointerRef.current.x * 0.12;
    const lift = pointerRef.current.y * -0.08;
    const introLift = narrow ? (1 - focus) * 0.65 : 0;
    const float = Math.sin(state.clock.elapsedTime * 0.82 + index * 1.7) * 0.1 * (1 - focus);
    const bank = tilt + Math.sin(state.clock.elapsedTime * 0.55 + index * 1.3) * 0.035 * (1 - focus);
    groupNode.position.x += (x + sway - groupNode.position.x) * damping;
    groupNode.position.y += (y + lift + float + introLift - groupNode.position.y) * damping;
    groupNode.position.z += (z - groupNode.position.z) * damping;
    groupNode.rotation.y += (rotY - groupNode.rotation.y) * damping;
    groupNode.rotation.x += (-pointerRef.current.y * 0.08 - groupNode.rotation.x) * damping;
    groupNode.rotation.z += (bank - groupNode.rotation.z) * damping;
    groupNode.scale.x += (scale - groupNode.scale.x) * damping;
    groupNode.scale.y += (scale - groupNode.scale.y) * damping;
    groupNode.scale.z += (scale - groupNode.scale.z) * damping;

    const opacity = Math.min(1, intro * (primary ? 1 : 1 - focus * 0.55));
    if (slab.current) {
      slab.current.opacity = opacity;
      slab.current.transparent = opacity < 0.98;
    }
    if (photo.current) {
      photo.current.opacity = opacity;
      photo.current.transparent = opacity < 0.98;
    }
  });

  return (
    <group ref={group}>
      <mesh castShadow position={[0, 0, -0.03]}>
          <boxGeometry args={[width + 0.07, height + 0.07, 0.12]} />
        <meshPhysicalMaterial
          ref={slab}
          color={product.bg}
          roughness={0.38}
          metalness={0.05}
          clearcoat={0.3}
          clearcoatRoughness={0.32}
          transparent
          opacity={0}
        />
      </mesh>
      <PhotoBoundary product={product} width={width} height={height} photo={photo}>
        <ProductPhoto product={product} width={width} height={height} photo={photo} />
      </PhotoBoundary>
    </group>
  );
}

function CameraRig({ progressRef, pointerRef, compact }) {
  const look = useRef({ x: 0, y: 0 });

  useFrame((state, delta) => {
    const progress = progressRef.current;
    const focus = smoothstep(STORY_FOCUS_START, STORY_FOCUS_END, progress);
    const damping = 1 - Math.exp(-delta * 3.8);
    const targetX = pointerRef.current.x * (compact ? 0.22 : 0.62) - focus * 0.3 - (compact ? 0 : (1 - focus) * 0.72);
    const targetY = 0.16 - pointerRef.current.y * (compact ? 0.13 : 0.34) + progress * 0.12;
    const targetZ = 8.05 - progress * 1.05 - focus * 1.45 + pointerRef.current.y * 0.08;
    const camera = state.camera;
    camera.position.x += (targetX - camera.position.x) * damping;
    camera.position.y += (targetY - camera.position.y) * damping;
    camera.position.z += (targetZ - camera.position.z) * damping;
    look.current.x += (pointerRef.current.x * 0.22 - focus * 0.36 - look.current.x) * damping;
    look.current.y += (-pointerRef.current.y * 0.12 - look.current.y) * damping;
    camera.lookAt(look.current.x, look.current.y, 0);
  });

  return null;
}

function Scene({ progressRef, introRef, pointerRef, compact }) {
  const ids = compact ? STORY_IDS.slice(0, 1) : STORY_IDS;
  const products = ids.map((id) => PRODUCTS.find((item) => item.id === id)).filter(Boolean);

  return (
    <>
      <ambientLight intensity={1.08} />
      <directionalLight
        position={[3.6, 6.4, 5.2]}
        intensity={1.55}
        color="#ffffff"
        castShadow={!compact}
        shadow-mapSize-width={1024}
        shadow-mapSize-height={1024}
        shadow-camera-near={0.5}
        shadow-camera-far={22}
        shadow-camera-left={-7}
        shadow-camera-right={7}
        shadow-camera-top={7}
        shadow-camera-bottom={-7}
        shadow-bias={-0.0004}
      />
      <directionalLight position={[-5.2, 1.6, 2.4]} intensity={0.55} color="#5bf1ee" />
      <pointLight position={[0.2, 0.4, 4.2]} intensity={1.4} distance={12} color="#ff52d1" />
      <CameraRig progressRef={progressRef} pointerRef={pointerRef} compact={compact} />
      {products.map((product, index) => (
        <PhotoCard
          key={product.id}
          product={product}
          index={index}
          count={products.length}
          progressRef={progressRef}
          introRef={introRef}
          pointerRef={pointerRef}
        />
      ))}
      <ContactShadows
        position={[0, -2.35, 0]}
        opacity={0.28}
        scale={14}
        blur={2.4}
        far={4.5}
        color="#090909"
        frames={compact ? 1 : Infinity}
      />
    </>
  );
}

STORY_IDS.forEach((id) => {
  const product = PRODUCTS.find((item) => item.id === id);
  if (product) useTexture.preload(stageSrc(product.img));
});

export default function ToyStage({ progressRef, introRef, pointerRef, active, compact }) {
  return (
    <Canvas
      shadows={!compact}
      dpr={compact ? [1, 1.25] : [1, 1.6]}
      frameloop={active ? "always" : "never"}
      camera={{ position: [0, 0.16, 8.05], fov: compact ? 38 : 31, near: 0.1, far: 40 }}
      gl={{ antialias: true, alpha: true, powerPreference: "high-performance" }}
      onCreated={({ gl }) => gl.setClearColor(0x000000, 0)}
    >
      <Scene progressRef={progressRef} introRef={introRef} pointerRef={pointerRef} compact={compact} />
    </Canvas>
  );
}
