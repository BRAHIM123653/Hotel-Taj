import React, { useMemo, useState } from "react";
import { motion, useReducedMotion } from "framer-motion";
import { Menu, Star, Clock, MapPin, ShoppingCart, Heart } from "lucide-react";

type HeroProps = {
  onOpenMenu: () => void;
  title?: string;
  subtitle?: string;
  imageSrc?: string;
  imageAlt?: string;
};

const DEFAULT_IMAGE =
  "https://images.unsplash.com/photo-1504674900247-0877df9cc836?auto=format&fit=crop&w=1400&q=80";

export default function Hero({
  onOpenMenu,
  title = "Hotel Taj Restaurant",
  subtitle = "Experience luxury dining with world-class cuisine crafted by top chefs exclusively for our guests.",
  imageSrc = DEFAULT_IMAGE,
  imageAlt = "Delicious plated meal",
}: HeroProps) {
  const [imgSrc, setImgSrc] = useState(imageSrc);
  const shouldReduceMotion = useReducedMotion();

  const badges = useMemo(
    () => [
      {
        icon: Star,
        text: "5.0 • 1.2k reviews",
        accent: "text-amber-500",
        border: "border-amber-100",
      },
      {
        icon: Clock,
        text: "Open • 7 AM - 11 PM",
        accent: "text-cyan-500",
        border: "border-cyan-100",
      },
      {
        icon: MapPin,
        text: "Nearby • 200m",
        accent: "text-indigo-500",
        border: "border-indigo-100",
      },
    ],
    []
  );

  const highlights = useMemo(
    () => [
      {
        icon: Star,
        title: "Top-rated chefs",
        subtitle: "Michelin-inspired menus",
        accent: "text-amber-500",
      },
      {
        icon: Clock,
        title: "Open late",
        subtitle: "Serving until 11 PM daily",
        accent: "text-cyan-500",
      },
      {
        icon: Heart,
        title: "Signature pairings",
        subtitle: "Curated tasting journeys",
        accent: "text-rose-500",
      },
      {
        icon: ShoppingCart,
        title: "Contactless ordering",
        subtitle: "AI assisted recommendations",
        accent: "text-emerald-500",
      },
    ],
    []
  );

  const handleReserveClick = () => {
    const el = document.getElementById("reservation");
    if (el) {
      el.scrollIntoView({ behavior: "smooth" });
      return;
    }
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  const baseMotion = shouldReduceMotion
    ? {}
    : { initial: { opacity: 0, x: -30 }, animate: { opacity: 1, x: 0 } };

  const imageMotion = shouldReduceMotion
    ? {}
    : { initial: { opacity: 0, x: 30 }, animate: { opacity: 1, x: 0 } };

  return (
    <section
      aria-label="Hero section"
      className="relative w-full bg-white overflow-hidden"
      style={{ minHeight: "60vh" }}
    >
      {/* Decorative gradient blobs */}
      <div
        aria-hidden
        className="absolute -left-24 -top-24 w-96 h-96 rounded-full blur-3xl opacity-90 bg-gradient-to-br from-pink-400 via-orange-300 to-yellow-300 transform rotate-12 pointer-events-none"
      />
      <div
        aria-hidden
        className="absolute -right-28 bottom-0 w-[42rem] h-[42rem] rounded-full blur-2xl opacity-80 bg-gradient-to-tr from-cyan-300 via-blue-400 to-indigo-500 pointer-events-none"
        style={{ mixBlendMode: "overlay" }}
      />

      {/* Menu button now at the far left (top-left) */}
      <button
        onClick={onOpenMenu}
        aria-label="Open menu"
        className="absolute top-6 left-6 z-30 bg-white/90 backdrop-blur-sm text-slate-900 p-3 rounded-xl hover:scale-105 transform transition-shadow shadow-md"
        title="Open menu"
      >
        <Menu className="w-5 h-5" />
      </button>

      <div className="relative z-10 flex flex-col md:flex-row items-stretch w-full">
        {/* Left: content in English */}
        <motion.div
          {...baseMotion}
          transition={{ duration: 0.7, ease: "easeOut" }}
          className="w-full md:w-1/2 px-6 md:px-16 py-12 md:py-20 flex flex-col justify-center"
        >
          <h1 className="text-4xl md:text-5xl lg:text-6xl font-extrabold text-slate-900 leading-tight">
            {title}
            <motion.span
              aria-hidden
              className="ml-3 inline-block text-amber-500"
              initial={{ scale: 0.8, rotate: -8, opacity: 0 }}
              animate={{ scale: 1, rotate: 0, opacity: 1 }}
              transition={{ delay: 0.25 }}
            >
              ✨
            </motion.span>
          </h1>

          <p className="mt-5 text-slate-600 text-base md:text-lg max-w-xl">
            {subtitle}
          </p>

          <div className="mt-6 flex flex-wrap gap-3 items-center">
            {badges.map(({ icon: Icon, text, accent, border }) => (
              <motion.div
                key={text}
                whileHover={shouldReduceMotion ? undefined : { y: -2 }}
                className={`flex items-center gap-2 bg-white/80 backdrop-blur px-3 py-2 rounded-full shadow-sm border ${border}`}
              >
                <Icon className={`w-4 h-4 ${accent}`} />
                <span className="text-slate-700 text-sm font-medium">{text}</span>
              </motion.div>
            ))}
          </div>

          <div className="mt-6 flex gap-3 items-center">
            <motion.button
              whileTap={shouldReduceMotion ? undefined : { scale: 0.97 }}
              whileHover={
                shouldReduceMotion
                  ? undefined
                  : { scale: 1.02, boxShadow: "0 20px 45px rgba(244, 63, 94, 0.3)" }
              }
              onClick={handleReserveClick}
              className="inline-flex items-center gap-3 bg-gradient-to-r from-rose-500 via-orange-400 to-amber-400 text-white px-5 py-3 rounded-2xl font-semibold shadow-lg transition focus-visible:ring-2 focus-visible:ring-rose-400 focus-visible:outline-none"
              aria-label="Reserve a table"
            >
              <ShoppingCart className="w-4 h-4" />
              Reserve a table
            </motion.button>

            <button
              className="inline-flex items-center gap-2 px-4 py-2 rounded-2xl border border-slate-200 text-slate-800 bg-white hover:bg-slate-50 transition"
              aria-label="View menu"
            >
              <Heart className="w-4 h-4 text-rose-500" />
              View menu
            </button>
          </div>

          <motion.ul
            className="mt-6 grid grid-cols-1 sm:grid-cols-2 gap-3"
            initial={shouldReduceMotion ? undefined : { opacity: 0, y: 10 }}
            whileInView={shouldReduceMotion ? undefined : { opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.4 }}
            transition={{ duration: 0.5 }}
          >
            {highlights.map(({ icon: Icon, title: hTitle, subtitle, accent }) => (
              <li
                key={hTitle}
                className="flex items-start gap-3 rounded-2xl bg-white/80 border border-slate-100 p-3 shadow-sm"
              >
                <span className={`mt-1 ${accent}`}>
                  <Icon className="w-5 h-5" />
                </span>
                <div>
                  <p className="text-sm font-semibold text-slate-800">{hTitle}</p>
                  <p className="text-xs text-slate-500">{subtitle}</p>
                </div>
              </li>
            ))}
          </motion.ul>
        </motion.div>

        {/* Right: rounded image with top ribbon (no white gap) */}
        <motion.div
          {...imageMotion}
          transition={{ duration: 0.8, ease: "easeOut" }}
          className="w-full md:w-1/2 flex items-center justify-center p-6 md:p-8"
          style={{ minHeight: "40vh" }}
        >
          <div className="w-full h-[36vh] md:h-[80vh] relative">
            {/* Ribbon above image to cover any white space */}
            <div className="absolute -top-4 left-6 z-20">
              <div className="px-4 py-1 rounded-full bg-gradient-to-r from-rose-400 to-orange-300 text-white font-semibold shadow">
                Chef's Pick
              </div>
            </div>

            <motion.div
              whileHover={shouldReduceMotion ? undefined : { scale: 1.02 }}
              className="w-full h-full rounded-[2.5rem] overflow-hidden shadow-xl bg-gradient-to-b from-slate-50 to-slate-100 relative"
              style={{ perspective: 1200 }}
            >
              <div className="absolute inset-0 rounded-[2.5rem] bg-gradient-to-br from-rose-200 via-transparent to-indigo-200 opacity-70 blur-3xl" aria-hidden />
              <div className="relative h-full w-full rounded-[2.5rem] overflow-hidden bg-slate-900/5">
                <motion.img
                  src={imgSrc}
                  alt={imageAlt}
                  loading="lazy"
                  decoding="async"
                  onError={() => setImgSrc(DEFAULT_IMAGE)}
                  className="w-full h-full object-cover object-center"
                  initial={shouldReduceMotion ? undefined : { rotateY: 6 }}
                  whileHover={shouldReduceMotion ? undefined : { rotateY: 0 }}
                  transition={{ type: "spring", stiffness: 80, damping: 12 }}
                />
              </div>

              {/* small rating badge on the image */}
              <div className="absolute top-6 right-6 bg-white/95 text-slate-900 px-3 py-2 rounded-full flex items-center gap-2 shadow">
                <Star className="w-4 h-4 text-amber-500" />
                <span className="text-sm font-semibold">5.0</span>
                <span className="text-xs text-slate-500">• 1.2k</span>
              </div>

              <motion.div
                className="absolute bottom-8 left-1/2 -translate-x-1/2 w-[85%] bg-white/90 backdrop-blur p-4 rounded-2xl shadow-lg border border-slate-100"
                initial={shouldReduceMotion ? undefined : { opacity: 0, y: 20 }}
                whileInView={shouldReduceMotion ? undefined : { opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.3 }}
                transition={{ delay: 0.2, duration: 0.5 }}
              >
                <p className="text-xs uppercase tracking-[0.2em] text-slate-400">
                  Today&apos;s Experience
                </p>
                <div className="flex flex-wrap gap-4 mt-3 text-sm font-semibold text-slate-700">
                  <span className="flex items-center gap-2">
                    <span className="w-2 h-2 rounded-full bg-rose-400" />
                    Chef&apos;s Table
                  </span>
                  <span className="flex items-center gap-2">
                    <span className="w-2 h-2 rounded-full bg-amber-400" />
                    8-Course Journey
                  </span>
                  <span className="flex items-center gap-2">
                    <span className="w-2 h-2 rounded-full bg-emerald-400" />
                    Live Jazz Pairing
                  </span>
                </div>
              </motion.div>
            </motion.div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}