import { Suspense, useRef, useState } from "react";
import { Canvas, useFrame } from "@react-three/fiber";
import { ContactShadows, Float } from "@react-three/drei";

function Ball({ position, scale = 1, color, roughness = 0.55 }) {
  return (
    <mesh position={position} scale={scale} castShadow>
      <sphereGeometry args={[1, 32, 32]} />
      <meshStandardMaterial color={color} roughness={roughness} />
    </mesh>
  );
}

function Bear({ pulse }) {
  const inner = useRef();

  useFrame((state, delta) => {
    if (!inner.current) return;
    const targetScale = pulse.current > 0 ? 1.09 : 1;
    const current = inner.current.scale.x;
    const next = current + (targetScale - current) * Math.min(1, delta * 7);
    inner.current.scale.set(next, next, next);
  });

  return (
    <group ref={inner} position={[0, 0.15, 0]} scale={1.18}>
      <Ball position={[0, -0.48, 0]} scale={[1.05, 1.18, 0.86]} color="#c98a55" />
      <Ball position={[0, -0.42, 0.66]} scale={[0.58, 0.7, 0.3]} color="#f2d0a3" />
      <Ball position={[0, 0.82, 0]} scale={0.78} color="#c98a55" />
      <Ball position={[-0.5, 1.36, 0]} scale={0.28} color="#c98a55" />
      <Ball position={[0.5, 1.36, 0]} scale={0.28} color="#c98a55" />
      <Ball position={[-0.5, 1.36, 0.13]} scale={0.14} color="#f3a7a1" roughness={0.65} />
      <Ball position={[0.5, 1.36, 0.13]} scale={0.14} color="#f3a7a1" roughness={0.65} />
      <Ball position={[0, 0.67, 0.69]} scale={[0.31, 0.24, 0.2]} color="#f2d0a3" />
      <Ball position={[0, 0.76, 0.83]} scale={[0.1, 0.07, 0.07]} color="#201713" />
      <Ball position={[-0.25, 1, 0.69]} scale={0.075} color="#201713" />
      <Ball position={[0.25, 1, 0.69]} scale={0.075} color="#201713" />
      <Ball position={[-1, -0.35, 0.18]} scale={[0.31, 0.52, 0.31]} color="#c98a55" />
      <Ball position={[1, -0.35, 0.18]} scale={[0.31, 0.52, 0.31]} color="#c98a55" />
      <Ball position={[-0.5, -1.38, 0.34]} scale={[0.39, 0.3, 0.47]} color="#b87a49" />
      <Ball position={[0.5, -1.38, 0.34]} scale={[0.39, 0.3, 0.47]} color="#b87a49" />
    </group>
  );
}

function ToyField({ pulse }) {
  const group = useRef();

  useFrame((state, delta) => {
    if (!group.current) return;
    const damping = 1 - Math.exp(-delta * 5);
    group.current.rotation.y += (state.pointer.x * 0.22 - group.current.rotation.y) * damping;
    group.current.rotation.x += (-state.pointer.y * 0.08 - group.current.rotation.x) * damping;
  });

  return (
    <group ref={group}>
      <Float speed={1.8} floatIntensity={0.38} rotationIntensity={0.08}>
        <Bear pulse={pulse} />
      </Float>

      <Float speed={2.1} floatIntensity={0.55} position={[-2.05, 1.45, -0.7]}>
        <mesh castShadow>
          <sphereGeometry args={[0.42, 24, 24]} />
          <meshStandardMaterial color="#e85d3f" roughness={0.48} />
        </mesh>
      </Float>
      <Float speed={1.7} floatIntensity={0.48} position={[2.05, 0.9, -0.5]}>
        <mesh castShadow>
          <boxGeometry args={[0.72, 0.72, 0.72]} />
          <meshStandardMaterial color="#f2c94c" roughness={0.42} />
        </mesh>
      </Float>
      <Float speed={1.9} floatIntensity={0.52} position={[-2, -1.1, 0.1]}>
        <mesh castShadow>
          <torusGeometry args={[0.42, 0.14, 18, 36]} />
          <meshStandardMaterial color="#7a9a82" roughness={0.5} />
        </mesh>
      </Float>
    </group>
  );
}

function Scene({ active, pulse }) {
  return (
    <>
      <hemisphereLight args={["#fffaf1", "#d8c5ad", 1.35]} />
      <directionalLight position={[4, 6, 5]} intensity={2.2} castShadow color="#fff7e8" />
      <directionalLight position={[-5, 2, 3]} intensity={0.7} color="#f2c94c" />

      {active && <ToyField pulse={pulse} />}

      <ContactShadows
        position={[0, -1.68, 0]}
        opacity={0.34}
        scale={7.5}
        blur={2.6}
        far={4}
        resolution={256}
        frames={active ? 1 : 0}
      />
    </>
  );
}

export default function ToyScene({ active = true }) {
  const pulse = useRef(0);
  const [bumped, setBumped] = useState(false);

  const bump = () => {
    pulse.current = 1;
    setBumped(true);
    window.setTimeout(() => {
      pulse.current = 0;
      setBumped(false);
    }, 420);
  };

  return (
    <div
      className="th-3d"
      role="button"
      tabIndex={0}
      aria-label="Interactive Toys Hub bear. Press to make it bounce."
      onClick={bump}
      onKeyDown={(event) => {
        if (event.key === "Enter" || event.key === " ") bump();
      }}
    >
      <img className="th-3d-image" src="/images/product-5.jpg" alt="" />
      <Canvas
        dpr={[1, 1.5]}
        frameloop={active ? "always" : "never"}
        camera={{ position: [0, 0.2, 6.1], fov: 38 }}
        gl={{ antialias: true, alpha: true, powerPreference: "high-performance" }}
        onCreated={({ gl }) => gl.setClearColor(0x000000, 0)}
      >
        <Suspense fallback={null}>
          <Scene active={active} pulse={pulse} />
        </Suspense>
      </Canvas>
      <span className={bumped ? "th-bounce-label on" : "th-bounce-label"}>Nice!</span>
    </div>
  );
}
