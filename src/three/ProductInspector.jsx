"use no memo";

import { Suspense, useEffect, useRef, useState } from "react";
import { Canvas, useFrame } from "@react-three/fiber";
import { useTexture } from "@react-three/drei";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { prepareStageTexture, stageSrc } from "./stage";
import StageBoundary from "./StageBoundary";
import { usePrefersReducedMotion } from "../hooks/usePrefersReducedMotion";

gsap.registerPlugin(ScrollTrigger);

function InspectCard({ product, dragRef, scrollRef, reduced }) {
  const texture = useTexture(stageSrc(product.img), prepareStageTexture);
  const group = useRef(null);

  useFrame((state, delta) => {
    const node = group.current;
    if (!node) return;
    const idle = reduced || dragRef.current.active ? 0 : Math.sin(state.clock.elapsedTime * 0.7) * 0.1;
    const target = dragRef.current.rotation + scrollRef.current + idle;
    node.rotation.y += (target - node.rotation.y) * Math.min(1, delta * 6);
    node.rotation.x += (-0.08 - node.rotation.x) * 0.08;
  });

  return (
    <group ref={group} rotation={[0, 0.42, 0]}>
      <mesh castShadow position={[0, 0, -0.04]}>
        <boxGeometry args={[1.7, 2.05, 0.07]} />
        <meshStandardMaterial color={product.bg} roughness={0.42} metalness={0.04} />
      </mesh>
      <mesh position={[0, 0, 0.02]}>
        <planeGeometry args={[1.52, 1.84]} />
        <meshBasicMaterial map={texture} toneMapped={false} />
      </mesh>
    </group>
  );
}

export default function ProductInspector({ product, reactToScroll = false }) {
  const reduced = usePrefersReducedMotion();
  const wrap = useRef(null);
  const dragRef = useRef({ active: false, rotation: 0.42, lastX: 0 });
  const scrollRef = useRef(0);
  const [active, setActive] = useState(true);

  useEffect(() => {
    const node = wrap.current;
    if (!node) return undefined;
    const observer = new IntersectionObserver(([entry]) => setActive(entry.isIntersecting), { threshold: 0.05 });
    observer.observe(node);
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    if (!reactToScroll || reduced) return undefined;
    const trigger = ScrollTrigger.create({
      trigger: ".launches",
      start: "top bottom",
      end: "bottom top",
      scrub: true,
      onUpdate: (self) => {
        scrollRef.current = (self.progress - 0.5) * 0.85;
      },
    });
    return () => trigger.kill();
  }, [reactToScroll, reduced, product.id]);

  const onPointerDown = (event) => {
    dragRef.current.active = true;
    dragRef.current.lastX = event.clientX;
  };

  const onPointerMove = (event) => {
    if (!dragRef.current.active) return;
    const delta = event.clientX - dragRef.current.lastX;
    dragRef.current.lastX = event.clientX;
    dragRef.current.rotation += delta * 0.008;
  };

  const endDrag = () => {
    dragRef.current.active = false;
  };

  return (
    <div
      className="inspector"
      ref={wrap}
      onPointerDown={onPointerDown}
      onPointerMove={onPointerMove}
      onPointerUp={endDrag}
      onPointerLeave={endDrag}
      role="img"
      aria-label={`${product.n}. Drag sideways to turn the product photo.`}
    >
      <Canvas
        dpr={[1, 1.5]}
        frameloop={active ? "always" : "never"}
        camera={{ position: [0, 0, 3.35], fov: 32 }}
        gl={{ antialias: true, alpha: true, powerPreference: "high-performance" }}
        onCreated={({ gl }) => gl.setClearColor(0x000000, 0)}
      >
        <ambientLight intensity={1.2} />
        <directionalLight position={[2.4, 3.2, 4]} intensity={1.25} color="#ffffff" />
        <pointLight position={[-1.6, 0.4, 2.2]} intensity={0.7} color="#5bf1ee" />
        <pointLight position={[1.4, -0.2, 2]} intensity={0.45} color="#ff52d1" />
        <StageBoundary
          fallback={
            <mesh castShadow>
              <boxGeometry args={[1.7, 2.05, 0.08]} />
              <meshStandardMaterial color={product.bg} roughness={0.42} metalness={0.04} />
            </mesh>
          }
        >
          <Suspense fallback={null}>
            <InspectCard product={product} dragRef={dragRef} scrollRef={scrollRef} reduced={reduced} />
          </Suspense>
        </StageBoundary>
      </Canvas>
      <p className="inspector-hint">{reduced ? "Product photo" : "Drag to turn"}</p>
    </div>
  );
}
