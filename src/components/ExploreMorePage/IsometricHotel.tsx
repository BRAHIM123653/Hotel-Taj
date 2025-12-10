import React, { useRef, useEffect } from "react";
import * as THREE from "three"; // ✅ استيراد namespace THREE
import { Canvas, useFrame } from "@react-three/fiber";
import { Edges, OrbitControls } from "@react-three/drei";

export default function IsometricHotel() {
  return (
    <Canvas
      camera={{ position: [3.5, 2.2, 6], fov: 45 }}
      style={{ height: "100vh", width: "100%" }}
    >
      <ambientLight intensity={0.8} />
      <directionalLight position={[5, 6, 3]} intensity={1.0} />
      <group position={[0, -0.6, 0]}>
        <HotelOutline />
      </group>
      <OrbitControls enablePan={false} enableZoom={false} enableRotate={false} />
    </Canvas>
  );
}

function HotelOutline() {
  // ✅ Ref من نوع THREE.Group
  const ref = useRef<THREE.Group>(null);

  // حركة بسيطة مع الماوس
  useEffect(() => {
    const onMove = (e: MouseEvent) => {
      if (!ref.current) return;
      const nx = (e.clientX / window.innerWidth - 0.5) * 0.6;
      const ny = (e.clientY / window.innerHeight - 0.5) * -0.3;
      ref.current.rotation.y = nx;
      ref.current.rotation.x = ny;
    };
    window.addEventListener("mousemove", onMove);
    return () => window.removeEventListener("mousemove", onMove);
  }, []);

  // حركة طفيفة صاعدة وهابطة
  useFrame(({ clock }: { clock: THREE.Clock }) => {
    if (!ref.current) return;
    ref.current.position.y = Math.sin(clock.getElapsedTime() * 0.5) * 0.03;
  });

  return (
    <group ref={ref}>
      {/* Base platform */}
      <mesh position={[0, -0.08, 0]}>
        <boxGeometry args={[6.2, 0.12, 4.2]} />
        <meshStandardMaterial color="#f6f7fb" roughness={0.6} metalness={0.1} />
      </mesh>

      {/* Main building block */}
      <mesh position={[0, 0.6, 0]}>
        <boxGeometry args={[3.2, 1.6, 1.4]} />
        <meshStandardMaterial color="#ffffff" roughness={0.3} metalness={0.4} />
        <Edges threshold={15} color="#cfe4ff" />
      </mesh>

      {/* Left wing */}
      <mesh position={[-2, 0.4, -0.2]}>
        <boxGeometry args={[1.2, 0.9, 1.0]} />
        <meshStandardMaterial color="#fbfbfd" roughness={0.35} metalness={0.35} />
        <Edges threshold={15} color="#dfeeff" />
      </mesh>

      {/* Right wing */}
      <mesh position={[2, 0.35, -0.2]}>
        <boxGeometry args={[1.0, 0.8, 1.0]} />
        <meshStandardMaterial color="#fcfcff" roughness={0.36} metalness={0.36} />
        <Edges threshold={15} color="#e6f0ff" />
      </mesh>

      {/* Simple tower */}
      <mesh position={[0, 1.6, -0.2]}>
        <boxGeometry args={[0.9, 1.0, 0.8]} />
        <meshStandardMaterial color="#ffffff" roughness={0.28} metalness={0.45} />
        <Edges threshold={15} color="#cfe4ff" />
      </mesh>

      {/* Decorative outline strokes (wireframe boxes) */}
      <mesh position={[0, 0.6, 0]}>
        <boxGeometry args={[3.3, 1.7, 1.5]} />
        <meshBasicMaterial wireframe color="#d0e0ff" transparent opacity={0.9} />
      </mesh>
    </group>
  );
}
