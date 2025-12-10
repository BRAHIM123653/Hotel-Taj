// src/components/Navbar.tsx
import React, { useEffect, useRef, useState } from "react";
import {
  Menu,
  X,
  Phone,
  Globe,
  Sun,
  Moon,
  Star,
  Sparkles,
  Crown,
  Home,
  BedDouble,
  Coffee,
  Bath,
  Gift,
  MessageCircle,
  Droplets,
} from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";
import { easeOut } from "framer-motion";

/**
 * Ultra-Lux Light Opal Navbar + Hover Panels
 * - Glass reflection follows mouse inside panel
 * - Parallax image layers, subtle light streaks, gold stars
 * - Light / opal glass color palette (default)
 *
 * Dependencies: tailwindcss, framer-motion, lucide-react
 */

/* ---------- Links ---------- */
const LINKS = [
  { name: "Home", icon: <Home className="w-4 h-4" /> },
  { name: "Rooms", icon: <BedDouble className="w-4 h-4" /> },
  { name: "Dining", icon: <Coffee className="w-4 h-4" /> },
  { name: "Spa", icon: <Bath className="w-4 h-4" /> },
  { name: "Offers", icon: <Gift className="w-4 h-4" /> },
  { name: "Contact", icon: <MessageCircle className="w-4 h-4" /> },
] as const;

/* ---------- Hover content data ---------- */
const hoverPanelsData = {
  Rooms: [
    {
      name: "Royal Suite",
      price: "$980 / night",
      img: "/images/rooms/rooms.webp",
      stars: 5,
      desc: "أجنحة فسيحة بتشطيبات راقية وإطلالات ساحرة.",
    },
    {
      name: "Ocean View",
      price: "$780 / night",
      img: "/images/rooms/rooms2.webp",
      stars: 4,
      desc: "إطلالة مباشرة على البحر وتجربة فندقية لا تُضاهى.",
    },
    {
      name: "Garden Villa",
      price: "$690 / night",
      img: "/images/rooms/rooms3.webp",
      stars: 4,
      desc: "فيلا خاصة محاطة بحدائق غنّاء وخصوصية تامة.",
    },
  ],
  Dining: [
    {
      name: "La Fortune Restaurant",
      img: "/images/restaurant/18.webp",
      desc: "مذاق عالمي مع لمسات محلية وديكور أنيق.",
    },
    {
      name: "Sky Lounge",
      img: "/images/restaurant/7.webp",
      desc: "كوكتيلات وإطلالات ليلية فوق سقف المدينة.",
    },
  ],
  Spa: [
    {
      name: "Moroccan Hammam",
      img: "/images/spa/spa2.webp",
      desc: "تقليد حمّام مغربي مع علاجات طبيعية.",
    },
    {
      name: "Aroma Therapy",
      img: "/images/spa/spa3.webp",
      desc: "جلسات عطرية تمنحك هدوءًا متجدداً.",
    },
  ],
} as const;

/* ---------- Motion variants ---------- */
const panelVariants = {
  hidden: { opacity: 0, y: 12, scale: 0.97 },
  visible: { opacity: 1, y: 0, scale: 1, transition: { duration: 0.45, ease: easeOut } },
  exit: { opacity: 0, y: 12, scale: 0.97, transition: { duration: 0.25 } },
};

/* ---------- HoverPanel component (with mouse tracking) ---------- */
function HoverPanel({ linkName }: { linkName: keyof typeof hoverPanelsData }) {
  // refs & state for mouse tracking
  const panelRef = useRef<HTMLDivElement | null>(null);
  const lightRef = useRef<HTMLDivElement | null>(null);
  const [mouse, setMouse] = useState({ x: 0, y: 0 });
  const data = hoverPanelsData[linkName];
  

  // panel width by section
  const panelWidth =
    linkName === "Rooms" ? "w-[34rem]" : linkName === "Dining" ? "w-96" : "w-80";

  useEffect(() => {
    const el = panelRef.current;
    if (!el) return;

    function handleMove(e: MouseEvent) {
      const rect = el?.getBoundingClientRect();
      if (!rect) return;
      const x = e.clientX - rect.left;
      const y = e.clientY - rect.top;
      // normalized (-0.5 .. 0.5)
      const nx = (x / rect.width) - 0.5;
      const ny = (y / rect.height) - 0.5;
      setMouse({ x: nx, y: ny });

      // update CSS vars used for reflection
      if (lightRef.current) {
        // reflection position (percent)
        lightRef.current.style.left = `${(x / rect.width) * 100}%`;
        lightRef.current.style.top = `${(y / rect.height) * 100}%`;
        // subtle blur/opacity based on distance from center
        const dist = Math.hypot(nx, ny);
        lightRef.current.style.opacity = `${Math.max(0.12, 0.6 - dist * 1.2)}`;
        lightRef.current.style.transform = `translate(-50%, -50%) scale(${1 + Math.min(0.35, dist * 1.8)})`;
      }
    }

    function handleLeave() {
      // reset
      setMouse({ x: 0, y: 0 });
      if (lightRef.current) {
        lightRef.current.style.opacity = "0";
      }
    }

    el.addEventListener("mousemove", handleMove);
    el.addEventListener("mouseleave", handleLeave);
    el.addEventListener("touchmove", (ev: any) => {
      // basic support for touch
      const touch = ev.touches?.[0];
      if (touch) handleMove(touch);
    });
    el.addEventListener("touchend", handleLeave);

    return () => {
      el.removeEventListener("mousemove", handleMove);
      el.removeEventListener("mouseleave", handleLeave);
      el.removeEventListener("touchmove", (ev: any) => {});
      el.removeEventListener("touchend", handleLeave);
    };
  }, []);

  return (
    <motion.div
      ref={panelRef}
      variants={panelVariants}
      initial="hidden"
      animate="visible"
      exit="exit"
      className={`absolute top-12 left-1/2 -translate-x-1/2 z-50 ${panelWidth} rounded-3xl p-[6px]
        bg-gradient-to-br from-white/80 to-white/60 border border-white/40 backdrop-blur-3xl
        shadow-[0_10px_40px_rgba(15,23,42,0.12)] overflow-hidden`}
      style={{
        perspective: 1200,
        transformStyle: "preserve-3d",
      }}
    >
      {/* outer glow rim */}
      <div
        aria-hidden
        className="pointer-events-none absolute -inset-1 rounded-3xl"
        style={{
          background:
            "linear-gradient(120deg, rgba(255,240,230,0.45), rgba(235,245,255,0.12))",
          filter: "blur(14px)",
        }}
      />

      {/* inner glass surface */}
      <div className="relative rounded-3xl bg-white/40 dark:bg-white/10 overflow-hidden">
        {/* dynamic surface reflection (follows mouse) */}
        <div
          ref={lightRef}
          aria-hidden
          className="absolute pointer-events-none w-52 h-52 rounded-full mix-blend-screen"
          style={{
            left: "50%",
            top: "30%",
            transform: "translate(-50%, -50%) scale(0.9)",
            background:
              "radial-gradient(circle at center, rgba(255,255,255,0.95), rgba(255,255,255,0.45) 25%, rgba(255,255,255,0.08) 45%, transparent 70%)",
            opacity: 0,
            transition: "left 0.08s linear, top 0.08s linear, opacity 0.18s ease-out, transform 0.08s linear",
            boxShadow: "0 30px 80px rgba(255,245,230,0.12)",
          }}
        />

        {/* moving light streaks - subtle */}
        <div
          aria-hidden
          className="absolute inset-0 pointer-events-none"
          style={{
            background:
              "linear-gradient(90deg, rgba(255,255,255,0.02), rgba(255,240,220,0.06) 30%, rgba(255,255,255,0.02))",
            mixBlendMode: "overlay",
            transform: `translate3d(${mouse.x * 12}px, ${mouse.y * 12}px, 0)`,
            transition: "transform 0.12s linear",
          }}
        />

        {/* content */}
        <div className="relative z-10 p-4">
          {/* header mini */}
          <div className="flex items-center justify-between mb-3">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-xl bg-white/60 border border-white/30 flex items-center justify-center shadow-sm">
                <Sparkles className="text-yellow-400" />
              </div>
              <div>
                <p className="text-sm font-semibold text-gray-800">Preview</p>
                <p className="text-xs text-gray-500">Quick look at {linkName}</p>
              </div>
            </div>
            <div className="text-xs text-gray-500">Luxury</div>
          </div>

          {/* body - different layouts per section */}
          <div className="flex gap-4">
            {/* left: list */}
            <div className="flex-1 flex flex-col gap-3">
              {linkName === "Rooms" &&
                hoverPanelsData.Rooms.map((room, i) => (
                  <motion.div
                    key={room.name}
                    initial={{ opacity: 0, y: 8 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: i * 0.06 }}
                    whileHover={{ scale: 1.02, translateY: -4 }}
                    className="relative flex items-center gap-3 p-3 rounded-xl bg-white/60 backdrop-blur-sm border border-white/30 cursor-pointer overflow-hidden"
                    style={{ boxShadow: "0 6px 18px rgba(15,23,42,0.06)" }}
                  >
                    <div className="w-28 h-18 rounded-lg overflow-hidden flex-shrink-0">
                      <img
                        src={room.img}
                        alt={room.name}
                        className="w-full h-full object-cover"
                        loading="lazy"
                      />
                    </div>
                    <div className="flex-1">
                      <p className="font-semibold text-gray-800">{room.name}</p>
                      <p className="text-xs text-gray-500">{room.desc}</p>
                      <div className="flex items-center gap-2 mt-2">
                        <div className="text-sm text-gray-700 font-bold">{room.price}</div>
                        <div className="flex gap-1">
                          {Array.from({ length: room.stars }).map((_, s) => (
                            <Star key={s} className="text-yellow-400" size={12} />
                          ))}
                        </div>
                      </div>
                    </div>

                    <motion.button
                      whileHover={{ scale: 1.08 }}
                      className="ml-auto px-3 py-1 rounded-full bg-gradient-to-r from-blue-600 to-indigo-500 text-white text-xs shadow"
                    >
                      View
                    </motion.button>
                  </motion.div>
                ))}

              {linkName === "Dining" &&
                hoverPanelsData.Dining.map((d, i) => (
                  <motion.div
                    key={d.name}
                    initial={{ opacity: 0, y: 8 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: i * 0.06 }}
                    whileHover={{ scale: 1.02 }}
                    className="relative flex items-center gap-3 p-3 rounded-xl bg-white/60 backdrop-blur-sm border border-white/30 cursor-pointer overflow-hidden"
                  >
                    <div className="w-20 h-14 rounded-lg overflow-hidden flex-shrink-0">
                      <img src={d.img} alt={d.name} className="w-full h-full object-cover" loading="lazy" />
                    </div>
                    <div className="flex-1">
                      <p className="font-semibold text-gray-800">{d.name}</p>
                      <p className="text-xs text-gray-500">{d.desc}</p>
                    </div>
                    <div className="text-sm text-gray-600">{/* icon slot if needed */}</div>
                  </motion.div>
                ))}

              {linkName === "Spa" &&
                hoverPanelsData.Spa.map((s, i) => (
                  <motion.div
                    key={s.name}
                    initial={{ opacity: 0, y: 8 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: i * 0.06 }}
                    whileHover={{ scale: 1.03, translateY: -3 }}
                    className="relative flex items-center gap-3 p-3 rounded-xl bg-white/60 backdrop-blur-sm border border-white/30 cursor-pointer overflow-hidden"
                  >
                    <div className="w-10 h-10 rounded-lg bg-white/70 flex items-center justify-center">
                      <Droplets className="text-blue-500" />
                    </div>
                    <div className="flex-1">
                      <p className="font-semibold text-gray-800">{s.name}</p>
                      <p className="text-xs text-gray-500">{s.desc ?? "Relaxing treatments"}</p>
                    </div>
                    <motion.div className="text-xs text-gray-500">Details</motion.div>
                  </motion.div>
                ))}
            </div>

            {/* right: hero / art panel */}
            <div className="w-44 flex-shrink-0 rounded-2xl overflow-hidden relative">
              {/* parallax image(s) */}
              {linkName === "Rooms" && (
                <motion.div
                  className="w-full h-full"
                  style={{ perspective: 800 }}
                  animate={{
                    // استدعاء الدالة الصحيحة:
                    x: mouseToParallax(mouseFromClient(mouse.x, mouse.y, panelRef.current?.getBoundingClientRect()), 12).x,
                    y: mouseToParallax(mouseFromClient(mouse.x, mouse.y, panelRef.current?.getBoundingClientRect()), 12).y,
                  }}
                />
              )}

              {/* We'll render a nice hero image and overlay gold star */}
              <div className="w-44 h-36 bg-gradient-to-br from-gray-100 to-white rounded-2xl overflow-hidden border border-white/30 shadow-sm">
                <img
                  src={
                    linkName === "Rooms"
                      ? hoverPanelsData.Rooms[0].img
                      : linkName === "Dining"
                      ? hoverPanelsData.Dining[0].img
                      : hoverPanelsData.Spa[0].img
                  }
                  alt="hero"
                  className="w-full h-full object-cover"
                  loading="lazy"
                />
                <div className="absolute top-3 right-3 bg-white/60 px-2 py-1 rounded-full text-xs font-semibold text-gray-700 backdrop-blur-sm">
                  {linkName}
                </div>
                <div className="absolute bottom-2 left-2 flex items-center gap-2">
                  <Star className="text-yellow-400 drop-shadow-[0_0_6px_rgba(255,215,0,0.8)]" />
                  <div className="text-xs text-white drop-shadow-md font-medium">Luxury</div>
                </div>
              </div>
            </div>
          </div>

          {/* footer / CTA */}
          <div className="mt-4 flex items-center justify-between">
            <div className="text-xs text-gray-600">Experience curated for you</div>
            <div className="flex items-center gap-2">
              <motion.a
                whileHover={{ scale: 1.03 }}
                href={`#${linkName.toLowerCase()}`}
                className="px-3 py-1 rounded-full text-xs bg-gradient-to-r from-blue-600 to-indigo-600 text-white shadow"
              >
                Explore {linkName}
              </motion.a>
            </div>
          </div>
        </div>

        {/* decorative gold stars floating (background) */}
        {[...Array(6)].map((_, i) => (
          <motion.div
            key={i}
            className="absolute text-yellow-300 pointer-events-none"
            style={{
              top: `${10 + (i * 12) % 80}%`,
              left: `${10 + (i * 23) % 80}%`,
              opacity: 0.6,
            }}
            initial={{ scale: 0 }}
            animate={{ scale: [0.6, 1.1, 0.6], rotate: 360 }}
            transition={{ duration: 6 + i * 0.7, repeat: Infinity, ease: "easeInOut", delay: i * 0.4 }}
          >
            <Star size={10 + (i % 3) * 3} />
          </motion.div>
        ))}
      </div>
    </motion.div>
  );
}

/* ---------- Helper small utilities ---------- */
/**
 * Because we need to reference mouse for parallax in right column,
 * we provide a tiny safe ref fallback that returns a stable center mouse.
 * (This keeps TypeScript happy and avoids heavy extra state.)
 */
function panelRefRefFallback() {
  // center fallback
  return { x: 0, y: 0 };
}
function mouseFromClient(clientX = 0, clientY = 0, rect?: DOMRect) {
  if (!rect) return { x: 0, y: 0 };
  const x = (clientX - rect.left) / rect.width - 0.5;
  const y = (clientY - rect.top) / rect.height - 0.5;
  return { x, y };
}
function mouseToParallax(mouse: { x: number; y: number }, strength = 8) {
  return { x: -mouse.x * strength, y: -mouse.y * strength };
}

/* ---------- Navbar Component ---------- */
export default function Navbar({
  darkMode,
  setDarkMode,
}: {
  darkMode: boolean;
  setDarkMode: React.Dispatch<React.SetStateAction<boolean>>;
}) {
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [langOpen, setLangOpen] = useState(false);
  const [hovered, setHovered] = useState<string | null>(null);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 10);
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const languages = [
    { code: "ar", label: "العربية", flag: "🇲🇦" },
    { code: "en", label: "English", flag: "🇬🇧" },
    { code: "fr", label: "Français", flag: "🇫🇷" },
  ];

  return (
    <motion.header
      initial={{ y: -80, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 1, ease: "easeOut" }}
      className={`fixed w-full z-50 backdrop-blur-3xl transition-all duration-700 ${
        scrolled
          ? "bg-white/10 dark:bg-black/50 border-b border-blue-500/30 shadow-[0_0_35px_rgba(0,150,255,0.2)]"
          : "bg-transparent"
      }`}
    >
      <div
  className={`max-w-[1500px] mx-auto px-6 py-4 flex items-center ${
    darkMode ? "text-white" : "text-gray-900"
  }`}
>
        {/* 👑 Logo */}
        <motion.a
          href="/"
          whileHover={{ scale: 1.1, rotate: 2 }}
          transition={{ type: "spring", stiffness: 120 }}
          className="flex items-center gap-3"
        >
          <div className="relative">
            <Sparkles className="absolute text-blue-400 -top-2 -left-2 animate-pulse" size={14} />
            <img
              src="/icons/logo.png"
              alt="logo"
              className="w-12 h-12 rounded-xl border border-blue-400/40 shadow-[0_0_25px_rgba(59,130,246,0.5)]"
            />
          </div>
          <span
            className={`text-2xl font-extrabold tracking-wide ${
              darkMode
                ? "text-transparent bg-clip-text bg-gradient-to-r from-blue-400 via-purple-400 to-pink-400"
                : "text-transparent bg-clip-text bg-gradient-to-r from-indigo-600 via-purple-600 to-blue-600"
            }`}
          >
            Lalla Fortune
          </span>
          <Crown
            size={20}
            className="text-yellow-400 ml-1 drop-shadow-[0_0_6px_rgba(255,215,0,0.6)] animate-bounce"
          />
        </motion.a>

        {/* 💎 Desktop Menu */}
<nav
    className="hidden md:flex flex-1 justify-center items-center gap-10 relative"
    onMouseLeave={() => setHovered(null)}
  >
    {LINKS.map((link) => (
      <motion.div
        key={link.name}
        onMouseEnter={() =>
          ["Rooms", "Dining", "Spa"].includes(link.name) ? setHovered(link.name) : setHovered(null)
        }
        className="relative"
      >
        <motion.a
          href={`#${link.name.toLowerCase()}`}
          whileHover={{ scale: 1.12 }}
          transition={{ type: "spring", stiffness: 300 }}
          className={`flex items-center gap-2 text-sm font-semibold relative group ${
            darkMode ? "hover:text-blue-400" : "text-gray-700 hover:text-indigo-600"
          }`}
        >
          <span className="transition-transform group-hover:rotate-6">{link.icon}</span>
          {link.name}
          <motion.span
            layoutId="underline"
            className="absolute left-0 -bottom-1 w-0 group-hover:w-full h-[2px] bg-gradient-to-r from-blue-500 via-purple-500 to-pink-500 rounded-full transition-all duration-500"
          />
        </motion.a>

        <AnimatePresence>
          {hovered === link.name && <HoverPanel linkName={link.name as any} />}
        </AnimatePresence>
      </motion.div>
    ))}
  </nav>

        {/* 📱 Mobile Button */}
        <motion.button
          className="md:hidden text-blue-400"
          whileTap={{ scale: 0.9 }}
          onClick={() => setOpen(!open)}
        >
          {open ? <X size={26} /> : <Menu size={26} />}
        </motion.button>
      </div>

      {/* 📱 Mobile Menu */}
      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ y: -20, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            exit={{ y: -20, opacity: 0 }}
            className={`md:hidden absolute top-full w-full backdrop-blur-2xl border-t border-blue-500/30 ${
              darkMode ? "bg-black/80" : "bg-white/90"
            }`}
          >
            <ul className="flex flex-col items-center py-6 gap-4">
              {LINKS.map((link) => (
                <motion.a
                  key={link.name}
                  href={`#${link.name.toLowerCase()}`}
                  whileHover={{ scale: 1.1 }}
                  className={`flex items-center gap-2 font-semibold ${
                    darkMode ? "text-white hover:text-blue-400" : "text-gray-800 hover:text-blue-600"
                  }`}
                >
                  {link.icon}
                  {link.name}
                </motion.a>
              ))}
              <a
                href="#contact"
                className="mt-4 px-5 py-2 bg-gradient-to-r from-blue-600 to-purple-600 text-white rounded-full shadow-lg"
              >
                Book Now
              </a>
            </ul>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.header>
  );
}
