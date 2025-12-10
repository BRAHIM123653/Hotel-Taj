import React, { useEffect, useRef, useState } from "react";
import { motion } from "framer-motion";

// HotelOverview.tsx
// Ultra-luxurious cinematic section for the Explore More page.
// - Uses Tailwind utility classes for layout
// - Uses framer-motion for scroll/hover animations
// - Lightweight parallax and ambient motion (no heavy 3D libs required)
// - Replace example image/texture URLs with production assets or CDN links

type IconKey = "bed" | "spa" | "pool" | "arch" | "dining";

const ICONS: Record<IconKey, React.ReactElement> = {

  bed: (
    <svg viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden>
      <rect x="2" y="8" width="20" height="8" rx="1.5" stroke="currentColor" strokeWidth="1.2" />
      <path d="M6 8V6a2 2 0 012-2h0" stroke="currentColor" strokeWidth="1.2" strokeLinecap="round" />
    </svg>
  ),
  spa: (
    <svg viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden>
      <path d="M6 12c0-3.5 6-6 6-6s6 2.5 6 6c0 1.5-.5 2.4-1 3" stroke="currentColor" strokeWidth="1.2" strokeLinecap="round" strokeLinejoin="round" />
      <path d="M4 18c2 0 4-3 8-3s6 3 8 3" stroke="currentColor" strokeWidth="1.2" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  ),
  pool: (
    <svg viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden>
      <path d="M2 12c3-2 5-2 7 0 2 2 4 2 6 0 2-2 4-2 7 0" stroke="currentColor" strokeWidth="1.2" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  ),
  arch: (
    <svg viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden>
      <path d="M2 18V12a10 10 0 0120 0v6" stroke="currentColor" strokeWidth="1.2" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  ),
  dining: (
    <svg viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden>
      <path d="M8 3v9" stroke="currentColor" strokeWidth="1.2" strokeLinecap="round" />
      <path d="M12 3v9" stroke="currentColor" strokeWidth="1.2" strokeLinecap="round" />
      <path d="M3 18h18" stroke="currentColor" strokeWidth="1.2" strokeLinecap="round" />
    </svg>
  ),
};

export default function HotelOverview() {
  const containerRef = useRef<HTMLDivElement | null>(null);
  const parallaxRef = useRef<HTMLDivElement | null>(null);
  const [mouse, setMouse] = useState({ x: 0, y: 0 });

  useEffect(() => {
    const el = containerRef.current;
    if (!el) return;

    function onMove(e: PointerEvent) {
      if (!el) return;
      const r = el.getBoundingClientRect();
      const px = (e.clientX - r.left) / r.width - 0.5; // -0.5 .. 0.5
      const py = (e.clientY - r.top) / r.height - 0.5;
      setMouse({ x: px, y: py });
    }

    el.addEventListener("pointermove", onMove);
    return () => el.removeEventListener("pointermove", onMove);
  }, []);

  // parallax transforms for background layers
  const bgTransform = {
    transform: `translate3d(${mouse.x * 10}px, ${mouse.y * 10}px, 0)`,
  } as React.CSSProperties;

  // image hover tilt handler
  function getTiltStyle(dx: number, dy: number) {
    const rx = dy * 6; // tilt x
    const ry = dx * -6; // tilt y
    return { transform: `perspective(900px) rotateX(${rx}deg) rotateY(${ry}deg) translateZ(0)` } as React.CSSProperties;
  }

  return (
    <section
      ref={containerRef}
      aria-labelledby="hotel-overview-title"
      className="relative w-full bg-gradient-to-b from-[#fbfcfe] via-[#f4fbff] to-[#fbfbfd] overflow-hidden py-20 lg:py-32"
    >
      {/* ambient textured background layer (replace URL with your production texture/video) */}
      <div className="absolute inset-0 -z-20 overflow-hidden">
        <img
          src= "/images/rooms/rooms2.webp"
          alt="soft stone texture"
          className="w-full h-full object-cover opacity-30 blur-sm"
          style={bgTransform}
        />
        {/* drifting light / mist overlay */}
        <div className="absolute inset-0 -z-10 pointer-events-none">
          <div className="absolute left-[-10%] top-0 w-[40vw] h-full blur-3xl opacity-40 bg-gradient-to-br from-[#e8f8ff] via-[#ffffff] to-[#fff6ea] mix-blend-screen animate-ambient-motion" />
          <div className="absolute right-[-8%] top-8 w-[30vw] h-[70vh] blur-2xl opacity-30 bg-gradient-to-br from-[#fff2d6] via-transparent to-transparent mix-blend-screen animate-ambient-motion delay-2000" />
        </div>
      </div>

      <div className="relative z-10 max-w-7xl mx-auto px-6 lg:px-12">
        <div className="grid grid-cols-12 gap-8 items-center">
          {/* Left: Narrative + icons */}
          <motion.div
            initial={{ opacity: 0, y: 22 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.4 }}
            transition={{ duration: 0.9, ease: "easeOut" }}
            className="col-span-12 lg:col-span-6"
          >
            <h2
              id="hotel-overview-title"
              className="text-3xl sm:text-4xl lg:text-5xl font-serif leading-tight tracking-tight"
              style={{ fontFamily: '"Playfair Display", Georgia, serif', color: "#07263a" }}
            >
              A Haven of Elegance and Light.
            </h2>

            <motion.p
              initial={{ opacity: 0 }}
              whileInView={{ opacity: 1 }}
              viewport={{ once: true, amount: 0.35 }}
              transition={{ delay: 0.12, duration: 0.9 }}
              className="mt-6 text-base sm:text-lg text-[#274a59] max-w-xl font-sans"
              style={{ lineHeight: 1.9 }}
            >
              Crafted from warm stone, soft linens, and sculpted light, our hotel celebrates the quiet geometry of
              architecture and the slow poetry of place. Each space is hand-curated — materials chosen for their
              texture, daylight choreographed to linger, and views framed like canvases of sea and sky. Here, you’ll
              discover rooms that feel like a pause: thoughtful, tactile, and utterly serene.
            </motion.p>

            {/* shimmering divider */}
            <motion.div
              initial={{ scaleX: 0 }}
              whileInView={{ scaleX: 1 }}
              viewport={{ once: true, amount: 0.4 }}
              transition={{ duration: 1.1, ease: "easeOut" }}
              className="mt-8 origin-left"
            >
              <div className="h-[2px] w-36 bg-gradient-to-r from-transparent via-[#f6e6c0] to-transparent opacity-90 rounded-full blur-sm" />
            </motion.div>

            {/* feature icons */}
            <div className="mt-8 flex flex-wrap gap-4 items-center">
              {(["bed", "spa", "pool", "arch", "dining"] as IconKey[]).map((k, i) => (
                <motion.div
                  key={k}
                  initial={{ opacity: 0, y: 8 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 0.35 }}
                  transition={{ delay: 0.15 + i * 0.08, duration: 0.7 }}
                  className="flex items-center gap-3 bg-white/6 border border-white/8 backdrop-blur-md rounded-xl px-3 py-2 shadow-sm"
                  style={{ color: "#063a4a" }}
                >
                  <div className="w-9 h-9 flex items-center justify-center rounded-md text-lg">
                    {ICONS[k]}
                  </div>
                  <span className="text-sm font-medium text-[#063a4a]">
                    {k === "bed" && "Suites"}
                    {k === "spa" && "Spa & Wellness"}
                    {k === "pool" && "Infinity Pool"}
                    {k === "arch" && "Architecture"}
                    {k === "dining" && "Fine Dining"}
                  </span>
                </motion.div>
              ))}
            </div>

            {/* CTA buttons */}
            <div className="mt-8 flex items-center gap-5">
              <motion.button
                whileHover={{ scale: 1.02 }}
                className="px-6 py-3 rounded-2xl bg-gradient-to-r from-[#fff6ea] via-[#fff2d6] to-[#e8f8ff] shadow-lg border border-white/20 backdrop-blur-md font-semibold"
                onClick={() => {
                  const el = document.getElementById("rooms");
                  if (el) el.scrollIntoView({ behavior: "smooth" });
                }}
              >
                View Rooms
              </motion.button>

              <a
                href="#book"
                className="text-sm underline decoration-dashed decoration-1 text-[#063a4a]/80 hover:text-[#0a5063]"
              >
                Check Availability
              </a>
            </div>
          </motion.div>

          {/* Right: Image panels */}
          <div className="col-span-12 lg:col-span-6 relative">
            <div className="grid grid-cols-2 gap-6 lg:gap-8">
              {/* Panel 1 */}
              <motion.div
                initial={{ opacity: 0, y: 18, scale: 0.98 }}
                whileInView={{ opacity: 1, y: 0, scale: 1 }}
                viewport={{ once: true, amount: 0.45 }}
                transition={{ duration: 0.9, ease: "easeOut" }}
                className="relative rounded-2xl overflow-hidden shadow-2xl bg-white/6 border border-white/6"
              >
                <ParallaxImage
                  src= "https://res.cloudinary.com/dwirflzyg/image/upload/v1765211615/rooms2_ehzyjj.webp"
                  alt="Luxe suite interior"
                />
              </motion.div>

              {/* Panel 2 */}
              <motion.div
                initial={{ opacity: 0, y: 18, scale: 0.98 }}
                whileInView={{ opacity: 1, y: 0, scale: 1 }}
                viewport={{ once: true, amount: 0.45 }}
                transition={{ delay: 0.12, duration: 0.95, ease: "easeOut" }}
                className="relative rounded-2xl overflow-hidden shadow-2xl bg-white/6 border border-white/6"
              >
                <ParallaxImage
                  src= "https://res.cloudinary.com/dwirflzyg/image/upload/v1765211627/rooms_bzwtci.webp"
                  alt="Ocean view from terrace"
                />
              </motion.div>

              {/* Wide panel spanning two columns on smaller screens (optional) */}
              <motion.div
                initial={{ opacity: 0, y: 22 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.4 }}
                transition={{ delay: 0.18, duration: 1 }}
                className="col-span-2 mt-2 rounded-3xl overflow-hidden shadow-2xl bg-white/6 border border-white/6"
              >
                <ParallaxImage
                  src= "https://res.cloudinary.com/dwirflzyg/image/upload/v1765211617/user1_tjn7xg.webp"
                  alt="Hotel exterior architecture"
                  tall
                />
              </motion.div>
            </div>

            {/* ambient orbiting sparkles (pure CSS) */}
            <div className="pointer-events-none absolute inset-0 -z-10">
              <div className="absolute left-1/4 top-10 w-36 h-36 rounded-full opacity-40 blur-2xl bg-gradient-to-br from-[#fff6ea] to-[#cbeaff] mix-blend-screen animate-ambient-sway" />
              <div className="absolute right-10 bottom-20 w-24 h-24 rounded-full opacity-30 blur-2xl bg-gradient-to-br from-[#fff2d6] to-[#bfe9ff] mix-blend-screen animate-ambient-sway delay-600" />
            </div>
          </div>
        </div>
      </div>

      <style>{`
        /* Fonts assumed loaded globally: Playfair Display (serif) & Inter/Roboto (sans) */

        .animate-ambient-motion{
          animation: ambientMove 18s linear infinite;
          transform-origin: center;
        }
        @keyframes ambientMove{
          0%{ transform: translateY(0) translateX(0) }
          50%{ transform: translateY(-6%) translateX(4%) }
          100%{ transform: translateY(0) translateX(0) }
        }

        .animate-ambient-sway{ animation: ambientSway 10s ease-in-out infinite; }
        @keyframes ambientSway{ 0%{ transform: translateY(0) } 50%{ transform: translateY(-8px) } 100%{ transform: translateY(0) } }

        /* image hover tilt + glow */
        .parallax-img{ transition: transform 600ms cubic-bezier(.22,.9,.32,1), box-shadow 400ms; will-change: transform; }
        .parallax-img:hover{ box-shadow: 0 30px 80px rgba(2,20,30,0.16); }

        /* subtle gold divider shimmer */
        .divider-shimmer{ background: linear-gradient(90deg, transparent, rgba(246,230,192,0.9), transparent); }

        @media (max-width: 1024px){ .parallax-img{ transition-duration: 420ms } }
      `}</style>
    </section>
  );
}

// ------------------ ParallaxImage component ------------------
function ParallaxImage({ src, alt, tall = false }: { src: string; alt: string; tall?: boolean }) {
  const ref = useRef<HTMLDivElement | null>(null);
  const [tilt, setTilt] = useState({ dx: 0, dy: 0 });

  useEffect(() => {
    const el = ref.current;
    if (!el) return;

    function onMove(e: PointerEvent) {
      if (!el) return;
      const r = el.getBoundingClientRect();
      const dx = (e.clientX - r.left) / r.width - 0.5; // -0.5..0.5
      const dy = (e.clientY - r.top) / r.height - 0.5;
      setTilt({ dx, dy });
    }

    function onLeave() {
      setTilt({ dx: 0, dy: 0 });
    }

    el.addEventListener("pointermove", onMove);
    el.addEventListener("pointerleave", onLeave);
    return () => {
      el.removeEventListener("pointermove", onMove);
      el.removeEventListener("pointerleave", onLeave);
    };
  }, []);

  const rx = tilt.dy * 6;
  const ry = tilt.dx * -6;
  const scale = 1 + Math.abs(tilt.dx) * 0.02 + Math.abs(tilt.dy) * 0.02;

  return (
    <div
      ref={ref}
      className={`w-full h-56 sm:h-64 ${tall ? "h-80 sm:h-96" : ""} parallax-img relative bg-gray-50`}
      style={{ transform: `perspective(900px) rotateX(${rx}deg) rotateY(${ry}deg) scale(${scale})` }}
    >
      <img src={src} alt={alt} className="absolute inset-0 w-full h-full object-cover" />
      <div className="absolute inset-0 bg-gradient-to-b from-transparent to-black/6 opacity-30 mix-blend-multiply" />
    </div>
  );
}
