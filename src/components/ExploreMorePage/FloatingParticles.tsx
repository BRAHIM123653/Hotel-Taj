import React, { useRef, useMemo } from "react";
import { Canvas, useFrame } from "@react-three/fiber";
import * as THREE from "three";

function Particles() {
  const ref = useRef<THREE.Group | null>(null);

  const points = useMemo(() => {
    const arr: [number, number, number][] = [];
    for (let i = 0; i < 80; i++) {
      arr.push([
        (Math.random() - 0.5) * 10,
        (Math.random() - 0.5) * 6,
        (Math.random() - 0.5) * 6,
      ]);
    }
    return arr;
  }, []);

  useFrame(({ clock }) => {
    if (!ref.current) return;
    ref.current.rotation.y += 0.001;
    ref.current.children.forEach((p, i) => {
      const scale = 0.03 + Math.sin(clock.getElapsedTime() + i) * 0.015;
      p.scale.set(scale, scale, scale);
    });
  });

  return (
    <group ref={ref}>
      {points.map((p, i) => (
        <mesh key={i} position={p}>
          <sphereGeometry args={[0.03, 16, 16]} />
          <meshStandardMaterial
            color="#a8c7ff"
            emissive="#a8c7ff"
            emissiveIntensity={0.5}
            transparent
            opacity={0.7}
          />
        </mesh>
      ))}
    </group>
  );
}

export default function FloatingParticles() {
  return (
    <Canvas
      className="absolute inset-0 pointer-events-none"
      camera={{ position: [0, 0, 8], fov: 50 }}
    >
      <ambientLight intensity={0.6} />
      <Particles />
    </Canvas>
  );
}
