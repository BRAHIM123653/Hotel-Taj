import React, { useEffect, useRef, useState } from "react";
import { motion } from "framer-motion";

// ServicesGallery.tsx
// Ultra-luxurious interactive Services Gallery for Explore More page.
// - Tailwind CSS utilities assumed
// - Framer Motion for entrance/hover animations
// - Lightweight mouse parallax for depth
// - Replace online image/video URLs with production CDN assets

type ServiceKey =
  | "spa"
  | "dining"
  | "pool"
  | "fitness"
  | "lounge"
  | "concierge";

const SERVICES: { key: ServiceKey; title: string; desc: string; img?: string }[] = [
  {
    key: "spa",
    title: "Spa & Rituals",
    desc: "Steam, salt, and slow breaths — a choreography of rest that re-centers the body and the mind.",
    img: "https://res.cloudinary.com/dwirflzyg/image/upload/v1765211560/spa1_ldv0s8.webp",
  },
  {
    key: "dining",
    title: "Culinary Atelier",
    desc: "Seasonal cuisine, crafted lightness, and tables set like small plays for the palate.",
    img: "https://res.cloudinary.com/dwirflzyg/image/upload/v1765211672/2_stzgeq.webp",
  },
  {
    key: "pool",
    title: "Infinity & Horizon",
    desc: "Water that absorbs the sky — long swims, sunlit edges, and private terraces tuned to calm.",
    img: "https://res.cloudinary.com/dwirflzyg/image/upload/v1765211561/spa3_hzpek3.webp",
  },
  {
    key: "fitness",
    title: "Movement & Balance",
    desc: "A small studio with high ceilings — honest equipment, private training, and sunrise sessions.",
    img: "https://res.cloudinary.com/dwirflzyg/image/upload/v1765211740/fitness3_rb3mhq.webp",
  },
  {
    key: "lounge",
    title: "Lounge & Libraries",
    desc: "Soft light, curated books, and corners that invite a long, unhurried afternoon.",
    img: "https://res.cloudinary.com/dwirflzyg/image/upload/v1765211725/lounge10_hxmyut.webp",
  },
  
  {
    key: "concierge",
    title: "Concierge & Bespoke",
    desc: "Local knowledge, quiet logistics, and tailored moments appearing exactly when you need them.",
    img: "https://res.cloudinary.com/dwirflzyg/image/upload/v1765211799/concierge_uikvqc.webp",
  },
];

// Animated SVG icons (looping subtle motion)
const ICONS: Record<ServiceKey, React.ReactElement> = {
  spa: (
    <svg viewBox="0 0 48 48" width="48" height="48" fill="none" aria-hidden>
      <g stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round">
        <path className="icon-steam" d="M12 22c2-4 6-4 6-1s-2 4-2 6" />
        <path className="icon-steam" d="M20 20c1.6-3 4.8-3 4.8-0.6 0 2.4-1.8 3.4-1.8 5" />
        <rect x="6" y="30" width="36" height="8" rx="2" opacity="0.9" />
      </g>
    </svg>
  ),
  dining: (
    <svg viewBox="0 0 48 48" width="48" height="48" fill="none" aria-hidden>
      <g stroke="currentColor" strokeWidth="1.4" strokeLinecap="round" strokeLinejoin="round">
        <path className="icon-fork" d="M15 6v20" />
        <path className="icon-fork" d="M19 6v20" />
        <path d="M8 30h32" />
      </g>
    </svg>
  ),
  pool: (
    <svg viewBox="0 0 48 48" width="48" height="48" fill="none" aria-hidden>
      <g stroke="currentColor" strokeWidth="1.4" strokeLinecap="round" strokeLinejoin="round">
        <path className="icon-wave" d="M6 28c4-3 8-3 12 0s8 3 12 0 8-3 12 0" />
      </g>
    </svg>
  ),
  fitness: (
    <svg viewBox="0 0 48 48" width="48" height="48" fill="none" aria-hidden>
      <g stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round">
        <path d="M10 34l4-18 4 0" />
        <path d="M38 34l-4-18-4 0" />
        <path d="M6 36h36" />
      </g>
    </svg>
  ),
  lounge: (
    <svg viewBox="0 0 48 48" width="48" height="48" fill="none" aria-hidden>
      <g stroke="currentColor" strokeWidth="1.4" strokeLinecap="round" strokeLinejoin="round">
        <rect x="8" y="18" width="32" height="12" rx="3" />
        <path d="M14 18v-4a6 6 0 0112 0v4" />
      </g>
    </svg>
  ),
  concierge: (
    <svg viewBox="0 0 48 48" width="48" height="48" fill="none" aria-hidden>
      <g stroke="currentColor" strokeWidth="1.4" strokeLinecap="round" strokeLinejoin="round">
        <path d="M24 10v6" />
        <circle cx="24" cy="30" r="6" />
      </g>
    </svg>
  ),
};

export default function ServicesGallery() {
  const containerRef = useRef<HTMLDivElement | null>(null);
  const [mouse, setMouse] = useState({ x: 0, y: 0 });

  useEffect(() => {
    const el = containerRef.current;
    if (!el) return;

    function onMove(e: PointerEvent) {
      if (!el) return;
      const r = el.getBoundingClientRect();

      // Guard
      if (!r.width || !r.height) return;
      const x = (e.clientX - r.left) / r.width - 0.5; // -0.5..0.5
      const y = (e.clientY - r.top) / r.height - 0.5;
      setMouse({ x, y });
    }

    el.addEventListener("pointermove", onMove);
    return () => el.removeEventListener("pointermove", onMove);
  }, []);

  const bgParallax = {
    transform: `translate3d(${mouse.x * 18}px, ${mouse.y * 10}px, 0)`,
  } as React.CSSProperties;

  const cardVariants = {
  hidden: { opacity: 0, y: 30 },
  visible: { opacity: 1, y: 0 },
};


  return (
    <section
      ref={containerRef}
      aria-labelledby="services-title"
      className="relative w-full overflow-hidden bg-gradient-to-b from-[#fbfbfd] via-[#f4fbff] to-[#f8fbff] py-20 lg:py-28"
    >
      {/* Parallax animated background layer (replace src with a subtle video or texture CDN) */}
      <div className="absolute inset-0 -z-20 overflow-hidden">
        <img
          src="https://images.unsplash.com/photo-1506784983877-45594efa4cbe?q=80&w=1600&auto=format&fit=crop&ixlib=rb-4.0.3&s=placeholder"
          alt="soft water texture"
          className="w-full h-full object-cover opacity-30 blur-sm"
          style={bgParallax}
        />
        <div className="absolute inset-0 -z-10 pointer-events-none">
          <div className="absolute left-0 top-0 w-[40vw] h-full blur-3xl opacity-30 bg-gradient-to-br from-[#fff6ea] to-[#cbeaff] mix-blend-screen animate-bg-slow" />
          <div className="absolute right-0 bottom-0 w-[32vw] h-[70vh] blur-2xl opacity-28 bg-gradient-to-br from-[#e8f8ff] to-transparent mix-blend-screen animate-bg-slow delay-2500" />
        </div>
      </div>

      <div className="relative z-10 max-w-7xl mx-auto px-6 lg:px-12">
        <div className="text-center max-w-3xl mx-auto">
          <motion.h3
            id="services-title"
            initial={{ opacity: 0, y: 12 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.4 }}
            transition={{ duration: 0.9, ease: "easeOut" }}
            className="text-3xl sm:text-4xl lg:text-5xl font-serif leading-tight"
            style={{ fontFamily: '"Playfair Display", Georgia, serif', color: "#06283b" }}
          >
            Services that Breathe — Living Experiences
          </motion.h3>

          <motion.p
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true, amount: 0.35 }}
            transition={{ delay: 0.12, duration: 0.9 }}
            className="mt-6 text-base sm:text-lg text-[#274a59] font-sans max-w-2xl mx-auto"
          >
            Each service is crafted as an encounter: tactile materials, considered light, and the soft motion of
            things that soothe. Hover to feel the reflection; scroll to let them arrive like notes in a quiet song.
          </motion.p>

          <motion.div
            initial={{ scaleX: 0 }}
            whileInView={{ scaleX: 1 }}
            viewport={{ once: true, amount: 0.4 }}
            transition={{ duration: 1.0, ease: "easeOut" }}
            className="mt-8 origin-left"
          >
            <div className="h-[2px] w-44 mx-auto rounded-full bg-gradient-to-r from-transparent via-[#f6e6c0] to-transparent opacity-90 blur-sm" />
          </motion.div>
        </div>

        {/* Services grid */}
        <div className="mt-12 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 lg:gap-8">
          {SERVICES.map((s, i) => (
            <motion.article
              key={s.key}
              custom={i}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true, amount: 0.35 }}
              variants={cardVariants}
              className="relative bg-white/6 border border-white/8 backdrop-blur-md rounded-2xl overflow-hidden shadow-xl"
              style={{ WebkitBackdropFilter: "blur(6px)", backdropFilter: "blur(6px)" }}
            >
              <div className="relative h-52 sm:h-56 overflow-hidden">
                {/* image with gentle parallax and hover tilt */}
                <ServiceImage src={s.img || ""} title={s.title} />

                {/* subtle floating glow behind the icon */}
                <div className="absolute top-4 left-4 w-14 h-14 rounded-full bg-gradient-to-br from-[#fff6ea] to-[#cbeaff] mix-blend-screen opacity-80 blur-xl pointer-events-none" />

                {/* icon */}
                <div className="absolute top-4 left-4 w-14 h-14 flex items-center justify-center text-[#083a4a]">
                  {ICONS[s.key]}
                </div>
              </div>

              <div className="p-5 sm:p-6">
                <h4 className="font-serif text-lg sm:text-xl" style={{ fontFamily: '"Playfair Display", Georgia, serif' }}>
                  {s.title}
                </h4>
                <p className="mt-2 text-sm text-[#274a59] font-sans leading-relaxed">
                  {s.desc}
                </p>

                <div className="mt-4 flex items-center justify-between">
                  <button
                    className="px-3 py-2 rounded-xl bg-white/12 border border-white/10 backdrop-blur-md text-sm font-medium shadow-sm"
                    onClick={() => alert(`Learn more about ${s.title}`)}
                  >
                    Learn More
                  </button>

                  <button
                    className="px-3 py-2 rounded-xl text-sm font-semibold bg-gradient-to-r from-[#fff6ea] via-[#fff2d6] to-[#e8f8ff] shadow-md border border-white/20"
                    onClick={() => alert(`Book ${s.title} experience`)}
                  >
                    Book Experience
                  </button>
                </div>
              </div>

              {/* subtle floating particles */}
              <div className="pointer-events-none absolute inset-0 -z-10">
                <div className="absolute -left-6 -top-6 w-28 h-28 rounded-full opacity-20 blur-3xl bg-gradient-to-br from-[#fff6ea] to-[#bfe9ff] mix-blend-screen animate-card-float" />
              </div>
            </motion.article>
          ))}
        </div>

        {/* Optional ambient audio hint (commented) */}
        {/*
        <audio src="/sounds/ambient-ocean-loop.mp3" loop autoPlay muted playsInline />
        */}
      </div>

      <style>{`
        /* small animations */
        .icon-steam{ transform-origin: center; animation: steam 3.4s ease-in-out infinite; }
        .icon-wave{ transform-origin: center; animation: wave 6s ease-in-out infinite; }
        .icon-fork{ transform-origin: center; animation: fork 4.2s ease-in-out infinite; }

        @keyframes steam{
          0%{ transform: translateY(0) scale(1); opacity: .9 }
          50%{ transform: translateY(-6px) scale(1.03); opacity: 1 }
          100%{ transform: translateY(0) scale(1); opacity: .9 }
        }
        @keyframes wave{
          0%{ transform: translateX(0) }
          50%{ transform: translateX(6px) }
          100%{ transform: translateX(0) }
        }
        @keyframes fork{
          0%{ transform: translateY(0) }
          50%{ transform: translateY(-3px) }
          100%{ transform: translateY(0) }
        }

        .animate-bg-slow{ animation: bgSlow 18s linear infinite; }
        @keyframes bgSlow{ 0%{ transform: translateX(0) } 50%{ transform: translateX(6%) } 100%{ transform: translateX(0) } }

        .animate-card-float{ animation: cardFloat 8s ease-in-out infinite; }
        @keyframes cardFloat{ 0%{ transform: translateY(0) } 50%{ transform: translateY(-8px) } 100%{ transform: translateY(0) } }

        .parallax-img{ transition: transform 480ms cubic-bezier(.22,.9,.32,1), box-shadow 380ms; will-change: transform; }
        .parallax-img:hover{ box-shadow: 0 30px 60px rgba(2,20,30,0.14); }

        @media (max-width: 640px){ .parallax-img{ transition-duration: 260ms } }
      `}</style>
    </section>
  );
}

// ------------------ ServiceImage component ------------------
function ServiceImage({ src, title }: { src: string; title: string }) {
  const ref = useRef<HTMLDivElement | null>(null);
  const [tilt, setTilt] = useState({ dx: 0, dy: 0 });

  useEffect(() => {
    const el = ref.current;
    if (!el) return;

    function onMove(e: PointerEvent) {
      if (!el) return;
      const r = el.getBoundingClientRect();
      if (!r.width || !r.height) return;
      const dx = (e.clientX - r.left) / r.width - 0.5;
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
  const scale = 1 + (Math.abs(tilt.dx) + Math.abs(tilt.dy)) * 0.02;

  return (
    <div
      ref={ref}
      className="w-full h-full parallax-img relative bg-gray-50"
      style={{ transform: `perspective(900px) rotateX(${rx}deg) rotateY(${ry}deg) scale(${scale})` }}
      aria-hidden={false}
      role="img"
      aria-label={title}
    >
      <img src={src} alt={title} className="absolute inset-0 w-full h-full object-cover" />
      <div className="absolute inset-0 bg-gradient-to-b from-transparent to-black/6 opacity-30 mix-blend-multiply" />
    </div>
  );
}
