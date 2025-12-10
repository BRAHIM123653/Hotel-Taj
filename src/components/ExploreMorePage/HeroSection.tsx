import React, { useEffect, useRef, useState, Suspense } from "react";
import { Canvas, useFrame } from "@react-three/fiber";
import { MeshWobbleMaterial, OrbitControls, Environment } from "@react-three/drei";
import { motion } from "framer-motion";
import type { JSX } from "react";


// Note: This component uses Tailwind CSS utilities. It also expects the following
// dependencies to be installed in your project:
// - three
// - @react-three/fiber
// - @react-three/drei
// - framer-motion
// You can tune/replace the 3D scene with a video or a remote glTF/WebGL scene.

// ------------------ Helper 3D Scene ------------------
function DreamPlane({ mouse = { current: [0, 0] } }: { mouse?: any }) {
  const ref = useRef<any>(null);
  useFrame((state, delta) => {
    // slow, cinematic bob and slight rotation reacting to mouse position
    if (!ref.current) return;
    const [mx, my] = mouse.current;
    ref.current.rotation.x = 0.08 * Math.sin(state.clock.elapsedTime * 0.2) + (my * 0.02 - 0.01);
    ref.current.rotation.y = -0.15 * Math.sin(state.clock.elapsedTime * 0.12) + (mx * 0.02 - 0.01);
    ref.current.position.y = -0.3 + Math.sin(state.clock.elapsedTime * 0.4) * 0.08;
  });
  return (
    <mesh ref={ref} position={[0, -0.2, 0]}> 
      <planeGeometry args={[18, 10, 32, 32]} />
      {/* MeshWobbleMaterial provides a subtle vertex displacement for liquid-like motion */}
      <MeshWobbleMaterial factor={0.8} speed={0.2} roughness={0.4} metalness={0.2} envMapIntensity={0.6} attach="material">
        {/* fallback-like effect: color will be overridden by environment, keep luminous blue-ish base */}
      </MeshWobbleMaterial>
    </mesh>
  );
}

function Particles({ count = 120 }: { count?: number }) {
  const ref = useRef<any>(null);
  // positions buffer
  const positions = new Float32Array(count * 3);
  for (let i = 0; i < count; i++) {
    positions[i * 3 + 0] = (Math.random() - 0.5) * 20; // x
    positions[i * 3 + 1] = Math.random() * 6 - 1; // y
    positions[i * 3 + 2] = (Math.random() - 0.5) * 6; // z
  }
  useFrame((state) => {
    if (!ref.current) return;
    const t = state.clock.elapsedTime * 0.05;
    for (let i = 0; i < count; i++) {
      ref.current.geometry.attributes.position.array[i * 3 + 1] += Math.sin(t + i) * 0.002; // subtle drift
      // slowly wrap
      if (ref.current.geometry.attributes.position.array[i * 3 + 1] > 4) ref.current.geometry.attributes.position.array[i * 3 + 1] = -1;
    }
    ref.current.geometry.attributes.position.needsUpdate = true;
  });
  return (
    <points ref={ref} position={[0, 0, -1]}>
  <bufferGeometry>
    <bufferAttribute
      attach="attributes-position"
      args={[positions, 3]}
    />
  </bufferGeometry>
  <pointsMaterial size={0.06} sizeAttenuation transparent opacity={0.9} />
</points>

  );
}


function useIsLowPowerDevice() {
  const [low, setLow] = React.useState(false);

  useEffect(() => {
    const smallScreen = window.innerWidth < 768; // mobile
    const weakCPU = navigator.hardwareConcurrency && navigator.hardwareConcurrency <= 4;

    // check WebGL support
    const canvas = document.createElement("canvas");
    const gl = canvas.getContext("webgl") || canvas.getContext("experimental-webgl");
    const noWebGL = !gl;

    if (smallScreen || weakCPU || noWebGL) {
      setLow(true);
    }
  }, []);

  return low;
}

// ------------------ Main Component ------------------
export default function HeroSection() {
  const containerRef = useRef<HTMLDivElement | null>(null);
  const mouse = useRef<[number, number]>([0, 0]);
  const [mounted, setMounted] = useState(false);
  const isLowPower = useIsLowPowerDevice();

  useEffect(() => {
    setMounted(true);
    const el = containerRef.current;
    if (!el) return;

    // track pointer for parallax and sparkle follow
    function onMove(e: PointerEvent) {
      if (!el) return;
      const r = el.getBoundingClientRect();
      const x = (e.clientX - r.left) / r.width - 0.5;
      const y = (e.clientY - r.top) / r.height - 0.5;
      mouse.current = [x, y];
      spawnSparkle(e.clientX, e.clientY);
    }

    el.addEventListener("pointermove", onMove);

    return () => {
      el.removeEventListener("pointermove", onMove);
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  // simple cursor-follow sparkle (DOM-based, lightweight)
  function spawnSparkle(pageX: number, pageY: number) {
    const sparkle = document.createElement("div");
    sparkle.className = "hero-sparkle";
    sparkle.style.left = `${pageX}px`;
    sparkle.style.top = `${pageY}px`;
    document.body.appendChild(sparkle);
    setTimeout(() => sparkle.remove(), 900);
  }

  return (
    <section
      ref={containerRef}
      aria-label="Explore More - Hero"
      className="relative w-screen h-screen overflow-hidden bg-gradient-to-b from-[#fbfbfd] via-[#f0fbff] to-[#f7fbff]"
    >
      {/* Cinematic fade in */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 1.2, ease: "easeOut" }}
        className="absolute inset-0"
      >
        

        {/* Subtle gold-blue particles layer (CSS) */}
        <div className="absolute inset-0 pointer-events-none">
          <div className="absolute -left-20 top-10 w-[500px] h-[500px] blur-3xl opacity-30 bg-gradient-to-br from-[#cbeaff] to-[#fff2d6] rounded-full mix-blend-screen animate-blob" />
        </div>

        {/* Foreground content */}
        <div className="relative z-10 flex items-center justify-center h-full px-6 md:px-12">
          <div className="max-w-3xl text-center">
            <motion.h1
              initial={{ opacity: 0, y: 18 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.25, duration: 0.9, ease: "easeOut" }}
              className="text-4xl sm:text-6xl lg:text-7xl leading-tight tracking-tight"
              style={{ fontFamily: '"Playfair Display", Georgia, serif', color: "#06263b" }}
            >
              Discover Serenity in Every Detail.
            </motion.h1>

            <motion.p
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.6, duration: 0.9 }}
              className="mt-6 text-lg sm:text-xl max-w-2xl mx-auto font-sans text-[#294a5b]/90"
              style={{ fontFamily: 'Inter, ui-sans-serif, system-ui, -apple-system' }}
            >
              Immerse yourself in elegance, design, and timeless comfort.
            </motion.p>

            {/* CTA */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 1.0, duration: 0.8 }}
              className="mt-10 flex items-center justify-center gap-6"
            >
              <button
                aria-label="Explore More"
                className="relative group overflow-hidden px-8 py-3 rounded-2xl backdrop-blur-md bg-white/12 border border-white/10 shadow-lg glass-cta"
                style={{
                  WebkitBackdropFilter: "blur(6px)",
                  backdropFilter: "blur(6px)",
                }}
                onClick={() => {
                  // integrate with your router / scroll behaviour
                  const target = document.getElementById("explore-section");
                  if (target) target.scrollIntoView({ behavior: "smooth" });
                }}
              >
                <span className="relative z-10 font-semibold tracking-wide text-sm sm:text-base text-[#073045]">Explore More</span>
                {/* golden shimmer */}
                <span className="absolute inset-0 -translate-x-full group-hover:translate-x-0 transition-transform duration-1600 ease-in-out shimmer" aria-hidden />
                <span className="absolute -bottom-2 -right-2 w-3 h-3 rounded-full bg-gradient-to-br from-[#ffdca8] to-[#b7e1ff] opacity-80 blur-md animate-pulse-slow" />
              </button>

              {/* Secondary subtle control */}
              <a
                href="#rooms"
                className="text-sm sm:text-base underline decoration-dashed decoration-1 text-[#06364a]/80 hover:text-[#0a5063]"
              >
                See Rooms
              </a>
            </motion.div>

            {/* floating icons orbiting */}
            <div aria-hidden className="pointer-events-none">
              <svg className="floating-icons" width="0" height="0" />
              <div className="absolute inset-0 flex items-center justify-center -z-0">
                <div className="relative w-full h-full max-w-4xl max-h-[420px]">
                  {/* Four animated SVGs positioned around text */}
                  <IconOrbit className="icon-orbit top-[20%] left-[10%]" type="wave" delay={0} />
                  <IconOrbit className="icon-orbit top-[12%] right-[12%]" type="leaf" delay={0.2} />
                  <IconOrbit className="icon-orbit bottom-[20%] left-[14%]" type="key" delay={0.4} />
                  <IconOrbit className="icon-orbit bottom-[10%] right-[20%]" type="bed" delay={0.6} />
                </div>
              </div>
            </div>
          </div>
        </div>
      </motion.div>

      {/* minimal accessibility helper: skip link anchor */}
      <a id="explore-section" className="sr-only" />

      {/*=========== Inline styles for animations & polish ===========*/}
      <style>{`
        .font-['Playfair_Display']{ font-family: 'Playfair Display', serif }
        /* shimmer animation for the CTA */
        .shimmer{
          background: linear-gradient(120deg, rgba(255,255,255,0.06) 0%, rgba(255,230,180,0.16) 50%, rgba(255,255,255,0.06) 100%);
          transform: translateX(-120%);
          mix-blend-mode: overlay;
          pointer-events: none;
        }
        .shimmer{ transition: transform 1.6s cubic-bezier(.22,.9,.32,1) }
        .group:hover .shimmer{ transform: translateX(120%); }

        /* floating icons */
        .icon-orbit{ position:absolute; width:56px; height:56px; display:flex; align-items:center; justify-content:center; opacity:0.92; }
        .icon-orbit svg{ width:48px; height:48px; filter: drop-shadow(0 6px 18px rgba(2,20,30,0.12)); }
        .icon-orbit{ animation: orbitFloat 8s ease-in-out infinite; }
        .icon-orbit:nth-child(1){ animation-delay: .2s; }
        .icon-orbit:nth-child(2){ animation-delay: .6s; }
        .icon-orbit:nth-child(3){ animation-delay: 1.0s; }
        .icon-orbit:nth-child(4){ animation-delay: 1.4s; }
        @keyframes orbitFloat{
          0%{ transform: translateY(0) scale(1) rotate(0deg); }
          50%{ transform: translateY(-10px) scale(1.04) rotate(5deg); }
          100%{ transform: translateY(0) scale(1) rotate(0deg); }
        }

        /* subtle wave svg animation */
        .animate-waves path{ transform: translateX(0); animation: waveMove 14s linear infinite; }
        @keyframes waveMove{ 0%{ transform: translateX(-6%);} 50%{ transform: translateX(6%);} 100%{ transform: translateX(-6%);} }

        /* blob animation */
        .animate-blob{ animation: blob 9s ease-in-out infinite; }
        @keyframes blob{ 0%{ transform: translateY(0) scale(1);} 33%{ transform: translateY(-12px) scale(1.06);} 66%{ transform: translateY(6px) scale(.98);} 100%{ transform: translateY(0) scale(1);} }

        /* sparkles created on pointer move */
        .hero-sparkle{
          position: fixed;
          width: 10px;
          height: 10px;
          pointer-events: none;
          border-radius: 50%;
          transform: translate(-50%, -50%) scale(0.6);
          background: radial-gradient(circle at 30% 25%, #fff9e6 0%, rgba(255,246,220,0.9) 10%, rgba(183,225,255,0.5) 35%, rgba(183,225,255,0.0) 70%);
          box-shadow: 0 6px 24px rgba(2,20,30,0.18), 0 0 18px rgba(183,225,255,0.12);
          animation: sparklePop 0.9s forwards;
          z-index: 10000;
        }
        @keyframes sparklePop{
          0%{ opacity: 0; transform: translate(-50%, -50%) scale(0.4); }
          10%{ opacity: 1; transform: translate(-50%, -50%) scale(1.05); }
          100%{ opacity: 0; transform: translate(-50%, -50%) scale(1.5); }
        }

        /* pulse slow for gold dot */
        .animate-pulse-slow{ animation: pulse 2.8s ease-in-out infinite; }
        @keyframes pulse{ 0%{ transform: scale(1); opacity: 0.85 } 50%{ transform: scale(1.18); opacity: 1 } 100%{ transform: scale(1); opacity: 0.85 } }

        /* responsive tuning */
        @media (max-width: 640px){ .icon-orbit{ width:44px; height:44px } .icon-orbit svg{ width:36px; height:36px } }
      `}</style>
    </section>
  );
}

// ------------------ Floating Icon Component ------------------
function IconOrbit({ className = "", type = "wave", delay = 0 }: { className?: string; type?: string; delay?: number }) {
  // simple SVG icons (stylized) — can be replaced with inline images or components
  const icons: Record<string, JSX.Element> = {
    wave: (
      <svg viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
        <path d="M2 15c3-3 5-3 7-1 2 2 4 2 6 0 2-2 4-2 6 0" stroke="#0A4E6B" strokeWidth="1.3" strokeLinecap="round" strokeLinejoin="round" />
      </svg>
    ),
    leaf: (
      <svg viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
        <path d="M20 4s-6 1.5-9 6S6 20 6 20" stroke="#0A4E6B" strokeWidth="1.3" strokeLinecap="round" strokeLinejoin="round" />
      </svg>
    ),
    key: (
      <svg viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
        <circle cx="7.5" cy="14.5" r="3" stroke="#0A4E6B" strokeWidth="1.2" />
        <path d="M10 11l6-6" stroke="#0A4E6B" strokeWidth="1.2" strokeLinecap="round" />
      </svg>
    ),
    bed: (
      <svg viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
        <rect x="2" y="7" width="20" height="8" rx="1" stroke="#0A4E6B" strokeWidth="1.2" />
        <path d="M6 7v-2a2 2 0 012-2h0" stroke="#0A4E6B" strokeWidth="1.2" strokeLinecap="round" />
      </svg>
    ),
  };

  // random-ish orbit transform for variety
  const style = {
    animationDelay: `${delay}s`,
  } as React.CSSProperties;

  return (
    <div className={`icon-orbit ${className}`} style={style}>
      <div className="w-full h-full rounded-full bg-white/6 border border-white/6 flex items-center justify-center backdrop-blur-sm">
        <div style={{ width: 34, height: 34, display: "flex", alignItems: "center", justifyContent: "center" }}>{icons[type] || icons.wave}</div>
      </div>
    </div>
  );
}
