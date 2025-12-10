
/* =========================
   Imports (keep minimal)
   ========================= */
import React, {
  useEffect,
  useRef,
  useState,
  Suspense,
  useMemo,
  useCallback,
} from "react";
import type { FC, PropsWithChildren } from "react";
import { Canvas, useFrame, useThree } from "@react-three/fiber";
import { motion, AnimatePresence } from "framer-motion";
/* Note: `@react-three/drei` and heavy extras are lazy-imported with import() for bundle size */

/* =========================
   Types & Defaults
   ========================= */

export type DetailLevel = "low" | "medium" | "high";

export interface UltraTechGlobeProps {
  size?: number | "responsive";
  theme?: { primary: string; accent: string; background?: string };
  autoRotate?: boolean;
  rotateSpeed?: number;
  detail?: DetailLevel;
  interactive?: boolean;
  showHUD?: boolean;
  onHover?: (meta: { point: [number, number, number] | null }) => void;
  onClick?: (meta: { point: [number, number, number] | null }) => void;
  onReady?: () => void;
  reducedMotion?: boolean; // if true, respect reduced motion regardless of system
}

const DEFAULTS = {
  size: "responsive" as number | "responsive",
  theme: { primary: "#00d4ff", accent: "#8b5cf6", background: "#050814" },
  autoRotate: true,
  rotateSpeed: 0.08,
  detail: "medium" as DetailLevel,
  interactive: true,
  showHUD: true,
  reducedMotion: false,
};

/* =========================
   Small helper: computeLOD
   - exported for unit-tests / developer DX
   - simple heuristic using deviceInfo
   ========================= */

/**
 * computeLOD
 * Returns "low" | "medium" | "high" based on deviceInfo heuristics.
 *
 * deviceInfo: { cores?: number; memoryGB?: number; preferPerformance?: boolean }
 *
 * Example:
 *   computeLOD({ cores: navigator.hardwareConcurrency, memoryGB: 8 }) => "medium"
 *
 * This is intentionally conservative (prefer lower detail on mobile / low cores).
 */
export function computeLOD(deviceInfo: {
  cores?: number | null;
  memoryGB?: number | null;
  preferPerformance?: boolean;
}): DetailLevel {
  const cores = deviceInfo.cores ?? (typeof navigator !== "undefined" ? navigator.hardwareConcurrency || 4 : 4);
  const mem = deviceInfo.memoryGB ?? null;
  if (deviceInfo.preferPerformance) return "low";
  // Very small devices -> low
  if (cores <= 2) return "low";
  // If memory is known and small
  if (mem !== null && mem < 2) return "low";
  // Mid tier
  if (cores <= 4) return "medium";
  // Powerful machines -> high
  return "high";
}

/* =========================
   Inline GLSL Shaders (small & optimized)
   - used only for high detail
   - keep short to avoid shader complexity
   ========================= */

/**
 * techLinesVertex: modifies UVs slightly for flowing animation
 * techLinesFragment: draws subtle animated lines using noise-like sin waves + fresnel
 *
 * These shaders are intentionally compact — for production swap with a robust shader
 * and consider precompiling / reusing ShaderMaterial chunks.
 */
const TECH_LINES_VERTEX = /* glsl */ `
  varying vec3 vPos;
  varying vec2 vUv;
  uniform float uTime;
  void main() {
    vUv = uv;
    vPos = position;
    vec3 pos = position;
    // Slight pulsation to give organic feel
    float pulse = 1.0 + 0.003 * sin(uTime * 0.8 + position.y * 4.0);
    pos *= pulse;
    gl_Position = projectionMatrix * modelViewMatrix * vec4(pos, 1.0);
  }
`;

const TECH_LINES_FRAGMENT = /* glsl */ `
  varying vec3 vPos;
  varying vec2 vUv;
  uniform float uTime;
  uniform vec3 uPrimary;
  uniform vec3 uAccent;

  // Simple periodic "striping" function
  float strip(float v, float scale, float speed){
    return smoothstep(0.0, 1.0, 0.5 + 0.5 * sin((v * scale) + (uTime * speed)));
  }

  void main() {
    // Fresnel-like rim
    float rim = pow(1.0 - abs(dot(normalize(vPos), vec3(0.0, 0.0, 1.0))), 2.0);
    float lines = strip(vUv.y, 60.0, 0.6) * 0.6 + strip(vUv.x + vUv.y, 80.0, 1.2) * 0.4;
    vec3 base = mix(uPrimary, uAccent, lines);
    vec3 color = base * (0.5 + 0.5 * rim) + vec3(lines) * 0.9;
    gl_FragColor = vec4(color, 1.0);
  }
`;

/* =========================
   Utility: safeWindow to detect SSR
   ========================= */
const isBrowser = typeof window !== "undefined" && typeof document !== "undefined";

/* =========================
   initPerf: small helper to collect perf hints
   - returns a small object
   - called onReady to surface metrics
   ========================= */
function initPerf(): { frameBudgetMs: number; cores?: number; gpuHint?: string } {
  const cores = isBrowser ? navigator.hardwareConcurrency ?? undefined : undefined;
  const frameBudgetMs = 1000 / 60; // 60fps budget - simplistic
  // Could be extended with GPU APIs; we'll keep a hint
  const gpuHint = (cores && cores <= 2) ? "low" : cores && cores >= 8 ? "high" : "medium";
  // Log to console to help integrators
  // eslint-disable-next-line no-console
  console.log("[UltraTechGlobe] perf init:", { frameBudgetMs, cores, gpuHint });
  return { frameBudgetMs, cores, gpuHint };
}

/* =========================
   Helper Components & Hooks
   ========================= */

/** usePrefersReducedMotion: respects prop override and system preference */
function usePrefersReducedMotion(propReduced?: boolean) {
  const [prefReduced, setPrefReduced] = useState<boolean>(() => {
    if (propReduced === true) return true;
    if (!isBrowser) return false;
    try {
      return window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    } catch {
      return false;
    }
  });
  useEffect(() => {
    if (!isBrowser) return;
    const mq = window.matchMedia("(prefers-reduced-motion: reduce)");
    const handler = () => setPrefReduced(mq.matches || !!propReduced);
    handler();
    mq.addEventListener?.("change", handler);
    return () => mq.removeEventListener?.("change", handler);
  }, [propReduced]);
  return prefReduced;
}

/** throttleRAF: uses RAF to throttle high-frequency events (pointer move) */
function throttleRAF(cb: (e: any) => void) {
  let locked = false;
  let lastArgs: any = null;
  return (e: any) => {
    lastArgs = e;
    if (locked) return;
    locked = true;
    requestAnimationFrame(() => {
      cb(lastArgs);
      locked = false;
    });
  };
}

/* =========================
   Subcomponent: FallbackView
   - shown when WebGL unavailable or SSR
   ========================= */

const FallbackView: FC<{ theme: UltraTechGlobeProps["theme"]; size: number | "responsive" }> = ({ theme, size }) => {
  const primary = theme?.primary ?? DEFAULTS.theme.primary;
  const accent = theme?.accent ?? DEFAULTS.theme.accent;
  const bg = theme?.background ?? DEFAULTS.theme.background;
  // Simple static SVG stylized orb — accessible & lightweight
  return (
    <div
      className="relative flex items-center justify-center rounded-xl"
      style={{
        width: size === "responsive" ? "100%" : size,
        height: size === "responsive" ? 480 : size,
        background: bg,
      }}
      role="img"
      aria-label="Interactive globe not available — static preview"
    >
      <svg
        viewBox="0 0 600 600"
        width={size === "responsive" ? "70%" : size}
        height={size === "responsive" ? "70%" : size}
        preserveAspectRatio="xMidYMid meet"
        className="select-none"
      >
        <defs>
          <radialGradient id="g" cx="30%" cy="30%">
            <stop offset="0%" stopColor={primary} stopOpacity="0.95" />
            <stop offset="60%" stopColor={accent} stopOpacity="0.5" />
            <stop offset="100%" stopColor={bg} stopOpacity="0.2" />
          </radialGradient>
          <filter id="f" x="-20%" y="-20%" width="140%" height="140%">
            <feGaussianBlur stdDeviation="10" result="b" />
            <feMerge>
              <feMergeNode in="b" />
              <feMergeNode in="SourceGraphic" />
            </feMerge>
          </filter>
        </defs>
        <circle cx="300" cy="300" r="220" fill="url(#g)" filter="url(#f)" />
        {/* subtle tech lines - placeholder */}
        <g stroke="rgba(255,255,255,0.07)" strokeWidth="1">
          <path d="M80 300 C180 60 420 60 520 300" fill="none" />
          <path d="M90 360 C210 520 390 520 510 360" fill="none" />
        </g>
      </svg>

      <div className="sr-only" aria-live="polite">
        WebGL not available — showing static preview of the globe.
      </div>
    </div>
  );
};

/* =========================
   Subcomponent: HUD
   - 2D overlay built with HTML + Framer Motion
   - accessible keyboard buttons, icons inline SVG
   ========================= */

const IconReset = ({ size = 18 }: { size?: number }) => (
  <svg viewBox="0 0 24 24" width={size} height={size} aria-hidden="true" focusable="false">
    <path fill="currentColor" d="M12 6V3L8 7l4 4V8c2.8 0 5 2.2 5 5 0 2.8-2.2 5-5 5s-5-2.2-5-5H6c0 4.4 3.6 8 8 8s8-3.6 8-8c0-4.4-3.6-8-8-8z" />
  </svg>
);
const IconRotate = ({ size = 18 }: { size?: number }) => (
  <svg viewBox="0 0 24 24" width={size} height={size} aria-hidden="true" focusable="false">
    <path d="M7 7l10 10M7 17V7h10" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" fill="none" />
  </svg>
);
const IconLabel = ({ size = 18 }: { size?: number }) => (
  <svg viewBox="0 0 24 24" width={size} height={size} aria-hidden="true" focusable="false">
    <path fill="currentColor" d="M3 7h18v2H3zM3 11h12v2H3zM3 15h6v2H3z" />
  </svg>
);
const IconSnapshot = ({ size = 18 }: { size?: number }) => (
  <svg viewBox="0 0 24 24" width={size} height={size} aria-hidden="true" focusable="false">
    <path fill="currentColor" d="M5 7h3l2-2h4l2 2h3v11a1 1 0 0 1-1 1H6a1 1 0 0 1-1-1V7zM12 16a4 4 0 1 0 0-8 4 4 0 0 0 0 8z" />
  </svg>
);
const IconFullscreen = ({ size = 18 }: { size?: number }) => (
  <svg viewBox="0 0 24 24" width={size} height={size} aria-hidden="true" focusable="false">
    <path fill="currentColor" d="M7 14H5v4h4v-2H7v-2zm10 4h-2v2h4v-4h-2v2zM5 5v4h2V7h2V5H5zm14 0h-4v2h2v2h2V5z" />
  </svg>
);

const HUD: FC<{
  theme: UltraTechGlobeProps["theme"];
  autoRotate: boolean;
  setAutoRotate: (b: boolean) => void;
  showLabels: boolean;
  setShowLabels: (b: boolean) => void;
  onSnapshot: () => void;
  onReset: () => void;
  onFullscreen: () => void;
  interactive: boolean;
}> = ({ theme, autoRotate, setAutoRotate, showLabels, setShowLabels, onSnapshot, onReset, onFullscreen, interactive }) => {
  const primary = theme?.primary ?? DEFAULTS.theme.primary;
  const accent = theme?.accent ?? DEFAULTS.theme.accent;
  return (
    <div className="absolute inset-0 pointer-events-none">
      <div className="absolute right-4 top-4 pointer-events-auto">
        <motion.div
          initial={{ opacity: 0, y: -8 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: -8 }}
          transition={{ type: "spring", stiffness: 320, damping: 30 }}
          className="flex flex-col gap-2 bg-black/30 backdrop-blur rounded-xl p-2 shadow-lg"
          role="toolbar"
          aria-label="Globe controls"
        >
          {/* Reset */}
          <button
            onClick={onReset}
            className="w-10 h-10 rounded-lg flex items-center justify-center focus:outline-none focus:ring-2"
            aria-label="Reset view"
            title="Reset view"
            style={{ color: primary }}
          >
            <IconReset />
          </button>

          {/* Auto rotate */}
          <button
            onClick={() => setAutoRotate(!autoRotate)}
            className="w-10 h-10 rounded-lg flex items-center justify-center focus:outline-none focus:ring-2"
            aria-pressed={autoRotate}
            aria-label="Toggle auto rotate"
            title="Toggle auto rotate"
            style={{ color: autoRotate ? accent : "white" }}
          >
            <IconRotate />
          </button>

          {/* Labels */}
          <button
            onClick={() => setShowLabels(!showLabels)}
            className="w-10 h-10 rounded-lg flex items-center justify-center focus:outline-none focus:ring-2"
            aria-pressed={showLabels}
            aria-label="Toggle labels"
            title="Toggle labels"
            style={{ color: showLabels ? accent : "white" }}
          >
            <IconLabel />
          </button>

          {/* Snapshot */}
          <button
            onClick={onSnapshot}
            className="w-10 h-10 rounded-lg flex items-center justify-center focus:outline-none focus:ring-2"
            aria-label="Export snapshot"
            title="Export snapshot"
            style={{ color: primary }}
          >
            <IconSnapshot />
          </button>

          {/* Fullscreen */}
          <button
            onClick={onFullscreen}
            className="w-10 h-10 rounded-lg flex items-center justify-center focus:outline-none focus:ring-2"
            aria-label="Toggle fullscreen"
            title="Toggle fullscreen"
            style={{ color: primary }}
          >
            <IconFullscreen />
          </button>
        </motion.div>
      </div>
    </div>
  );
};

/* =========================
   Subcomponent: GlobeShell
   - houses sphere geometry and shader/material LOD switching
   - uses useFrame for subtle animations
   ========================= */

type GlobeShellProps = {
  detail: DetailLevel;
  theme: UltraTechGlobeProps["theme"];
  timeRef: React.MutableRefObject<number>;
  reducedMotion: boolean;
  interactive: boolean;
};

const GlobeShell: FC<GlobeShellProps> = ({
  detail,
  theme,
  timeRef,
  reducedMotion,
  interactive,
}) => {
  const meshRef = useRef<any>(null);

  // إعداد التفاصيل بناءً على جودة العرض
  const { sphereSegments, useShader } = useMemo(() => {
    if (detail === "low") return { sphereSegments: 16, useShader: false };
    if (detail === "medium") return { sphereSegments: 32, useShader: false };
    return { sphereSegments: 64, useShader: true };
  }, [detail]);

  // نحصل على THREE من البيئة العالمية فقط (بدون استيراد مباشر)
  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  const THREE: any =
    (globalThis as any).THREE ??
    (typeof window !== "undefined" ? (window as any).THREE : undefined);

  // نجهّز الألوان بأمان (بدون إنشاء كلاس داخل new)
  const primaryColor =
    typeof THREE !== "undefined" && THREE?.Color
      ? new THREE.Color(theme?.primary ?? DEFAULTS.theme.primary)
      : theme?.primary ?? DEFAULTS.theme.primary;

  const accentColor =
    typeof THREE !== "undefined" && THREE?.Color
      ? new THREE.Color(theme?.accent ?? DEFAULTS.theme.accent)
      : theme?.accent ?? DEFAULTS.theme.accent;

  // إعداد الـ uniforms
  const uniforms = useMemo(
    () => ({
      uTime: { value: 0 },
      uPrimary: { value: primaryColor },
      uAccent: { value: accentColor },
    }),
    [primaryColor, accentColor]
  );

  // دوران الكرة وتحديث الوقت
  useFrame((_, delta) => {
    timeRef.current += delta;

    // دوران بسيط لإعطاء حركة واقعية (إلا في حال تفعيل reducedMotion)
    if (meshRef.current && !reducedMotion) {
      meshRef.current.rotation.y +=
        delta * 0.05 * (detail === "high" ? 0.6 : 1.0);
    }

    // تحديث uniforms في حال استخدام shader
    if (useShader && meshRef.current?.material?.uniforms) {
      meshRef.current.material.uniforms.uTime.value = timeRef.current;
    }
  });


  /** Note: In medium/high detail we'll use a standard mesh with PBR-ish material.
   * For high detail, overlay a shader material to produce tech-lines.
   *
   * For production:
   * - Replace plain color textures with compressed textures (KTX2)
   * - Bake AO / roughness if possible to reduce shader complexity.
   */

  return (
    <group>
      {/* Base sphere */}
      <mesh ref={meshRef} castShadow receiveShadow>
        <sphereGeometry args={[1, sphereSegments, sphereSegments]} />
        {detail === "low" ? (
          <meshStandardMaterial
            color={theme?.primary ?? DEFAULTS.theme.primary}
            metalness={0.2}
            roughness={0.7}
          />
        ) : (
          // medium/high: more complex PBR material
          <meshPhysicalMaterial
            color={theme?.primary ?? DEFAULTS.theme.primary}
            metalness={0.6}
            roughness={0.35}
            clearcoat={0.2}
            clearcoatRoughness={0.1}
            reflectivity={0.5}
          />
        )}

        {/* High detail overlay: shader plane slightly above surface */}
        {detail === "high" && (() => {
          // use a second mesh with ShaderMaterial
          // We must import THREE dynamically if not present
          // Inline small shader material
          // eslint-disable-next-line react-hooks/rules-of-hooks
          const ShaderOverlay = () => {
            // lazy create material; avoid heavy dependencies
            const matRef = useRef<any>(null);
            useFrame(() => {
              if (matRef.current) matRef.current.uniforms.uTime.value = timeRef.current;
            });
            return (
              <mesh>
                {/* Slightly larger sphere for overlay */}
                <sphereGeometry args={[1.003, 128, 128]} />
                {/* @ts-ignore */}
                <shaderMaterial
                  ref={matRef}
                  vertexShader={TECH_LINES_VERTEX}
                  fragmentShader={TECH_LINES_FRAGMENT}
                  uniforms={{
                    uTime: { value: timeRef.current },
                    uPrimary: { value: new (THREE ? THREE.Color : (class { constructor(public hex: string) {} }))((theme?.primary) || DEFAULTS.theme.primary) },
                    uAccent: { value: new (THREE ? THREE.Color : (class { constructor(public hex: string) {} }))((theme?.accent) || DEFAULTS.theme.accent) },
                  }}
                  transparent={false}
                />
              </mesh>
            );
          };
          return <ShaderOverlay />;
        })()}
      </mesh>
    </group>
  );
};

/* =========================
   Subcomponent: Highlights
   - instanced nodes to reduce draw calls
   ========================= */

const Highlights: FC<{ count?: number; detail: DetailLevel; theme: UltraTechGlobeProps["theme"] }> = ({ count = 120, detail, theme }) => {
  // 👇 تعريف THREE في الأعلى قبل أي useMemo
  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  const THREE: any =
    (globalThis as any).THREE ??
    (typeof window !== "undefined" ? (window as any).THREE : undefined);

  // عدد النقاط حسب مستوى التفاصيل
  const instances =
    detail === "low"
      ? Math.min(40, count)
      : detail === "medium"
      ? Math.min(80, count)
      : count;

  const dummy = useMemo(() => {
    if (typeof THREE !== "undefined" && THREE?.Object3D) {
      return new THREE.Object3D();
    }
    // بديل بسيط عند غياب WebGL (SSR مثلاً)
    return {
      position: { set: () => {} },
      rotation: { set: () => {} },
      updateMatrix: () => {},
    };
  }, [THREE]);

  return (
    // @ts-ignore - instancedMesh is supported through R3F
    <instancedMesh args={[undefined, undefined, instances]}>
      <sphereGeometry args={[0.01, 6, 6]} />
      <meshBasicMaterial color={theme?.accent ?? DEFAULTS.theme.accent} />
      {/* لا نحتاج إلى map هنا؛ instancedMesh يرسم العناصر تلقائيًا */}
    </instancedMesh>
  );
};


/* =========================
   InteractionLayer
   - raycast on pointer move; throttled; emits normalized coords
   ========================= */

const InteractionLayer: FC<{
  onHover?: UltraTechGlobeProps["onHover"];
  onClick?: UltraTechGlobeProps["onClick"];
  interactive?: boolean;
}> = ({ onHover, onClick, interactive }) => {
  const { gl, scene, camera } = useThree();

  // 👇 تعريف آمن لـ THREE في الأعلى قبل أي useCallback
  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  const THREE: any =
    (globalThis as any).THREE ??
    (typeof window !== "undefined" ? (window as any).THREE : undefined);

  // ✅ handleMove
  const handleMove = useCallback(
    throttleRAF((e: PointerEvent) => {
      if (!interactive || !THREE) return; // تأكد أن THREE موجود
      const rect = gl.domElement.getBoundingClientRect();
      const x = ((e.clientX - rect.left) / rect.width) * 2 - 1;
      const y = -((e.clientY - rect.top) / rect.height) * 2 + 1;

      const raycaster = new THREE.Raycaster();
      raycaster.setFromCamera({ x, y }, camera);
      const intersects = raycaster.intersectObjects(scene.children, true);
      const hit = intersects.find((it: any) => it.object.type === "Mesh");

      if (onHover) {
        if (hit) onHover({ point: [hit.point.x, hit.point.y, hit.point.z] });
        else onHover({ point: null });
      }
    }),
    [gl, scene, camera, onHover, interactive, THREE]
  );

  // ✅ handleClick
  const handleClick = useCallback(
    (e: PointerEvent) => {
      if (!interactive || !THREE) return;
      const rect = gl.domElement.getBoundingClientRect();
      const x = ((e.clientX - rect.left) / rect.width) * 2 - 1;
      const y = -((e.clientY - rect.top) / rect.height) * 2 + 1;

      const raycaster = new THREE.Raycaster();
      raycaster.setFromCamera({ x, y }, camera);
      const intersects = raycaster.intersectObjects(scene.children, true);
      const hit = intersects.find((it: any) => it.object.type === "Mesh");

      if (onClick && hit) {
        onClick({ point: [hit.point.x, hit.point.y, hit.point.z] });
      }
    },
    [gl, scene, camera, onClick, interactive, THREE]
  );

  // ✅ تسجيل الأحداث
  useEffect(() => {
    if (!interactive) return;
    const canvas = gl.domElement;
    canvas.addEventListener("pointermove", handleMove);
    canvas.addEventListener("pointerdown", handleClick);
    return () => {
      canvas.removeEventListener("pointermove", handleMove);
      canvas.removeEventListener("pointerdown", handleClick);
    };
  }, [gl, handleMove, handleClick, interactive]);

  return null;
};

/* =========================
   Main Component: UltraTechGlobeOptimized
   ========================= */

const UltraTechGlobeOptimized: FC<UltraTechGlobeProps> = (propsIn) => {
  const props: Required<UltraTechGlobeProps> = { ...DEFAULTS, ...propsIn } as Required<UltraTechGlobeProps>;

  // Theme CSS variables for ease of override
  const cssVars = {
    "--utg-primary": props.theme.primary,
    "--utg-accent": props.theme.accent,
    "--utg-bg": props.theme.background ?? DEFAULTS.theme.background,
  } as React.CSSProperties;

  // SSR-safe isClient flag
  const [isClient, setIsClient] = useState<boolean>(false);
  useEffect(() => {
    setIsClient(true);
  }, []);

  // determine effective LOD using computeLOD and prop
  const deviceLOD = computeLOD({ cores: isBrowser ? navigator.hardwareConcurrency : undefined });
  const effectiveDetail = props.detail === "high" ? (deviceLOD === "low" ? "medium" : props.detail) : props.detail;

  // reduced motion
  const prefersReduced = usePrefersReducedMotion(props.reducedMotion);
  const reducedMotion = prefersReduced || props.reducedMotion;

  // dynamic imports of drei and optional postprocessing only when client & detail !== low
  const [drei, setDrei] = useState<any>(null);
  useEffect(() => {
    if (!isClient) return;
    let mounted = true;
    // Only import common drei helpers lazily
    import("@react-three/drei")
      .then((m) => {
        if (mounted) setDrei(m);
      })
      .catch(() => {
        // ignore; fallback to Canvas primitives
      });
    return () => {
      mounted = false;
    };
  }, [isClient]);

  // If high detail and available, lazily import simple postprocessing (optional)
  const [postProcessingLoaded, setPostProcessingLoaded] = useState(false);
  useEffect(() => {
    let mounted = true;
    if (!isClient) return;
    if (effectiveDetail === "high") {
      // We keep this optional and lightweight: only import if demanded
      // NOTE: We do not pull heavy packages by default; integrators may choose to add postprocessing
      // For now we flag as loaded (no actual effect) to note where to integrate.
      // TODO: Replace with import('postprocessing') or 'three/examples/jsm/postprocessing' as needed.
      if (mounted) setPostProcessingLoaded(true);
    }
    return () => {
      mounted = false;
    };
  }, [isClient, effectiveDetail]);

  // timeRef for animations
  const timeRef = useRef(0);

  // Canvas control states
  const [autoRotate, setAutoRotate] = useState<boolean>(props.autoRotate && !reducedMotion);
  useEffect(() => {
    // if reduced motion preference changes, disable auto rotate
    if (reducedMotion) setAutoRotate(false);
  }, [reducedMotion]);

  const [showLabels, setShowLabels] = useState<boolean>(true);
  const [isReady, setIsReady] = useState(false);

  // onReady fire once component is interactive/cliented
  useEffect(() => {
    if (isClient && !isReady) {
      const perf = initPerf();
      setIsReady(true);
      try {
        // onReady has no args per prop type; call it and also console.log perf
        props.onReady?.();
        // eslint-disable-next-line no-console
        console.log("[UltraTechGlobe] onReady perf:", perf);
      } catch (e) {
        // ignore
      }
    }
  }, [isClient, isReady, props]);

  // screenshot/export snapshot
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const onSnapshot = useCallback(() => {
    if (!canvasRef.current) {
      // try to find canvas in DOM
      const c = document.querySelector("canvas");
      if (c && c instanceof HTMLCanvasElement) canvasRef.current = c;
      else return;
    }
    try {
      const url = canvasRef.current.toDataURL("image/png");
      const a = document.createElement("a");
      a.href = url;
      a.download = "ultratech-globe.png";
      a.click();
    } catch (e) {
      // fallback: open new tab
      window.open(canvasRef.current.toDataURL(), "_blank");
    }
  }, []);

  // fullscreen toggle
  const onFullscreen = useCallback(() => {
    const el = document.getElementById("ultratech-globe-root");
    if (!el) return;
    if (!document.fullscreenElement) {
      el.requestFullscreen?.();
    } else {
      document.exitFullscreen?.();
    }
  }, []);

  // Reset view: simple reloading rotation state (integrator can expand)
  const onReset = useCallback(() => {
    // Resetting rotation is handled by re-rendering Canvas camera or orbit controls
    // For simplicity, reload the component's timeRef and minor state
    timeRef.current = 0;
    setAutoRotate(props.autoRotate && !reducedMotion);
    // Announce for screen readers
    const live = document.getElementById("utg-live");
    if (live) live.textContent = "Globe view reset";
  }, [props, reducedMotion]);

  // Keyboard orbit alternative: implement arrow keys when focused on wrapper
  const containerRef = useRef<HTMLDivElement | null>(null);
  useEffect(() => {
    if (!containerRef.current) return;
    const el = containerRef.current;
    const keyHandler = (e: KeyboardEvent) => {
      // only when focused inside the container
      if (!el.contains(document.activeElement)) return;
      if (!props.interactive) return;
      if (e.key === "ArrowLeft") {
        timeRef.current -= 0.2;
      } else if (e.key === "ArrowRight") {
        timeRef.current += 0.2;
      } else if (e.key === " ") {
        setAutoRotate((s) => !s);
      }
    };
    el.addEventListener("keydown", keyHandler);
    return () => el.removeEventListener("keydown", keyHandler);
  }, [props.interactive]);

  // WebGL availability check: try createContext on canvas
  const [webglAvailable, setWebglAvailable] = useState<boolean>(() => {
    if (!isBrowser) return false;
    try {
      const canvas = document.createElement("canvas");
      const ctx = canvas.getContext("webgl") || canvas.getContext("experimental-webgl");
      return !!ctx;
    } catch {
      return false;
    }
  });

  // On mount recheck availability (some browsers restrict until user gesture)
  useEffect(() => {
    if (!isBrowser) return;
    try {
      const canvas = document.createElement("canvas");
      const ctx = canvas.getContext("webgl") || canvas.getContext("experimental-webgl");
      setWebglAvailable(!!ctx);
    } catch {
      setWebglAvailable(false);
    }
  }, []);

  // Guard: if not client or webgl disabled, show fallback
  if (!isClient || !webglAvailable) {
    return (
      <div
        id="ultratech-globe-root"
        className="w-full max-w-full"
        style={cssVars}
        ref={containerRef}
      >
        <FallbackView theme={props.theme} size={props.size} />
      </div>
    );
  }

  /* =========================
     Canvas & Scene
     ========================= */

  // small Canvas wrapper with Suspense
  return (
    <div
      id="ultratech-globe-root"
      className="w-full flex items-center justify-center"
      style={cssVars}
      ref={containerRef}
    >
      <div
        className={`relative rounded-xl overflow-hidden ${props.size === "responsive" ? "w-full" : ""}`}
        style={{ width: props.size === "responsive" ? "100%" : props.size, height: props.size === "responsive" ? 480 : props.size }}
      >
        <Suspense fallback={<div className="flex items-center justify-center p-6">Loading globe…</div>}>
          <Canvas
            shadows
            camera={{ position: [0, 0, 3.2], fov: 45 }}
            onCreated={({ gl }) => {
              // small perf tweaks
              gl.setPixelRatio(Math.min(1.5, window.devicePixelRatio));
              // Capture canvas ref for snapshot
              // eslint-disable-next-line @typescript-eslint/no-explicit-any
              const c = (gl.domElement as any) as HTMLCanvasElement;
              canvasRef.current = c;
            }}
          >
            {/* Preload & helpers from drei if available */}
            <Suspense fallback={null}>
              {/* light setup */}
              <ambientLight intensity={0.6} />
              <directionalLight position={[5, 5, 5]} intensity={0.6} castShadow />

              {/* Optional environment / HDR placeholder */}
              {/* TODO: Integrator can replace with <Environment preset="city" /> from drei */}

              {/* Globe */}
              <group>
                <GlobeShell detail={effectiveDetail} theme={props.theme} timeRef={timeRef} reducedMotion={reducedMotion} interactive={props.interactive} />
                <Highlights detail={effectiveDetail} theme={props.theme} />
                {/* Interaction layer */}
                <InteractionLayer onHover={props.onHover} onClick={props.onClick} interactive={props.interactive} />
              </group>

              {/* OrbitControls from drei when available */}
              {drei?.OrbitControls ? (
                <drei.OrbitControls
                  enablePan={false}
                  enableZoom={true}
                  enableRotate={props.interactive}
                  autoRotate={autoRotate}
                  autoRotateSpeed={props.rotateSpeed}
                  // make keyboard control via wrap instead of controls to reduce draw calls
                />
              ) : null}

              {/* Preload common assets */}
              {drei?.Preload ? <drei.Preload all /> : null}
            </Suspense>
          </Canvas>
        </Suspense>

        {/* HUD overlay */}
        <AnimatePresence>
          {props.showHUD && props.interactive && (
            <HUD
              theme={props.theme}
              autoRotate={autoRotate}
              setAutoRotate={setAutoRotate}
              showLabels={showLabels}
              setShowLabels={setShowLabels}
              onSnapshot={onSnapshot}
              onReset={onReset}
              onFullscreen={onFullscreen}
              interactive={props.interactive}
            />
          )}
        </AnimatePresence>

        {/* Accessible live region for screen readers */}
        <div id="utg-live" className="sr-only" aria-live="polite" />

      </div>
    </div>
  );
};

export default UltraTechGlobeOptimized;
