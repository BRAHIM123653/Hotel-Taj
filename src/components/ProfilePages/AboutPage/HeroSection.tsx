import React, { useEffect, useRef, useState } from "react";
import { motion, useMotionValue, useTransform, useInView } from "framer-motion";

/* --------------------------------------
   🔘 Button Component
----------------------------------------- */
const Button: React.FC<
  React.ButtonHTMLAttributes<HTMLButtonElement> & { variant?: "solid" | "ghost" }
> = ({ children, variant = "solid", className = "", ...rest }) => {
  const base =
    "inline-flex items-center justify-center gap-2 rounded-xl px-5 py-2.5 text-sm font-medium transition-all focus:outline-none focus:ring-2 focus:ring-offset-2";
  const solid =
    "bg-emerald-600 text-white shadow-md hover:bg-emerald-700 focus:ring-emerald-300";
  const ghost =
    "border border-slate-200 dark:border-slate-700 text-slate-800 dark:text-slate-100 hover:bg-slate-50 dark:hover:bg-slate-800";
  return (
    <button
      className={`${base} ${variant === "solid" ? solid : ghost} ${className}`}
      {...rest}
    >
      {children}
    </button>
  );
};

/* --------------------------------------
   🎥 Hero Video Sequence (Optimized)
----------------------------------------- */
const HeroVideoSequence: React.FC<{ sources: string[] }> = ({ sources }) => {
  const mainRef = useRef<HTMLVideoElement | null>(null);
  const nextRef = useRef<HTMLVideoElement | null>(null);
  const container = useRef<HTMLDivElement | null>(null);
  const isInView = useInView(container, { once: true, margin: "-15%" });

  const [current, setCurrent] = useState(0);
  const [next, setNext] = useState(1);
  const [fade, setFade] = useState(false);
  const [muted, setMuted] = useState(true);

  // عند انتهاء الفيديو الحالي
  const handleEnded = () => {
    setFade(true); // بدء الانتقال
    setTimeout(() => {
      setCurrent(next);
      setNext((next + 1) % sources.length);
      setFade(false);
    }, 300); // زمن الانتقال السلس
  };

  // تشغيل الفيديو الحالي
  useEffect(() => {
    if (isInView && mainRef.current) {
      mainRef.current.play().catch(() => {});
    }
  }, [isInView, current]);

  // تحميل مسبق للفيديو التالي
  useEffect(() => {
    if (nextRef.current) {
      nextRef.current.load();
    }
  }, [next]);

  return (
    <div ref={container} className="relative w-full h-full group bg-black overflow-hidden">
      {/* الفيديو الحالي */}
      <video
        ref={mainRef}
        src={sources[current]}
        autoPlay
        muted={muted}
        playsInline
        preload="auto"
        onEnded={handleEnded}
        className={`absolute inset-0 w-full h-full object-cover transition-opacity duration-500 ${
          fade ? "opacity-0" : "opacity-100"
        }`}
      />

      {/* الفيديو التالي (محمل مسبقًا ولكن غير ظاهر) */}
      <video
        ref={nextRef}
        src={sources[next]}
        muted
        playsInline
        preload="auto"
        className="hidden"
      />

      <div className="absolute inset-0 bg-gradient-to-t from-black/30 via-black/10 to-transparent pointer-events-none" />

      {/* زر كتم الصوت */}
      <button
        aria-label={muted ? "Unmute video" : "Mute video"}
        onClick={() => setMuted((m) => !m)}
        className="absolute bottom-3 right-3 z-20 bg-black/50 text-white rounded-full p-2 hover:bg-black/70 transition"
      >
        {muted ? "🔇" : "🔊"}
      </button>

      {/* مؤشر الفيديوهات */}
      <div className="absolute bottom-3 left-3 flex gap-1.5">
        {sources.map((_, i) => (
          <div
            key={i}
            className={`h-1.5 w-5 rounded-full transition-all ${
              i === current
                ? "bg-emerald-500 w-6"
                : "bg-white/50 dark:bg-slate-600"
            }`}
          />
        ))}
      </div>
    </div>
  );
};

/* --------------------------------------
   🏨 Hero Section (Main)
----------------------------------------- */
const HeroSection: React.FC = () => {
  const heroRef = useRef<HTMLElement | null>(null);
  const inView = useInView(heroRef, { once: true, margin: "-15%" });

  const scrollY = useMotionValue(0);
  useEffect(() => {
    const onScroll = () => scrollY.set(window.scrollY || 0);
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, [scrollY]);
  const translateY = useTransform(scrollY, [0, 800], [0, -60]);

  const videos = [
    "https://res.cloudinary.com/dwirflzyg/video/upload/v1765201608/about1_x8hhvj.webm",
    "https://res.cloudinary.com/dwirflzyg/video/upload/v1765201614/about2_twxc2i.webm",
    "https://res.cloudinary.com/dwirflzyg/video/upload/v1765201612/about3_lvcbet.webm",
    "https://res.cloudinary.com/dwirflzyg/video/upload/v1765201627/about8_w79chd.webm",
    "https://res.cloudinary.com/dwirflzyg/video/upload/v1765201608/about1_x8hhvj.webm",
    "https://res.cloudinary.com/dwirflzyg/video/upload/v1765201614/about2_twxc2i.webm",
    "https://res.cloudinary.com/dwirflzyg/video/upload/v1765201612/about3_lvcbet.webm",
    "https://res.cloudinary.com/dwirflzyg/video/upload/v1765201627/about8_w79chd.webm",

  ];

  return (
    <section ref={heroRef} className="relative overflow-hidden">
      <motion.div
        style={{ translateY }}
        className="absolute inset-0 -z-10 bg-gradient-to-b from-emerald-50 via-white to-sky-50 dark:from-slate-900 dark:via-slate-800 dark:to-slate-900"
      />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-14 sm:py-20 lg:py-28 relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-center">
          {/* النص */}
          <div className="col-span-12 lg:col-span-7">
            <motion.h1
              initial={{ opacity: 0, y: 30 }}
              animate={inView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.8, ease: "easeOut" }}
              className="text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-extrabold leading-tight tracking-tight"
            >
              Welcome to{" "}
              <span className="text-emerald-700 dark:text-emerald-300">
                Hotel Taj
              </span>
            </motion.h1>

            <motion.p
              initial={{ opacity: 0, y: 20 }}
              animate={inView ? { opacity: 1, y: 0 } : {}}
              transition={{ delay: 0.2, duration: 0.8 }}
              className="mt-5 text-base sm:text-lg text-slate-600 dark:text-slate-300 max-w-xl"
            >
              A serene oasis where Moroccan elegance meets modern luxury.
              Savor timeless hospitality, world-class gastronomy, and a
              retreat designed for your senses.
            </motion.p>

            <motion.div
              initial={{ opacity: 0 }}
              animate={inView ? { opacity: 1 } : {}}
              transition={{ delay: 0.4 }}
              className="mt-8 flex flex-wrap gap-4"
            >
              <Button
                variant="solid"
                onClick={() => (window.location.href = "/reservations")}
              >
                Reserve a Stay
              </Button>
              <Button
                variant="ghost"
                onClick={() => (window.location.href = "#mission")}
              >
                Explore Our Story
              </Button>
            </motion.div>

            <motion.a
              initial={{ opacity: 0 }}
              animate={inView ? { opacity: 1 } : {}}
              transition={{ delay: 0.9 }}
              href="#mission"
              className="mt-12 inline-flex items-center gap-2 text-slate-600 dark:text-slate-300 text-sm"
            >
              <motion.span
                animate={{ y: [0, 6, 0] }}
                transition={{ repeat: Infinity, duration: 1.6 }}
              >
                ⬇
              </motion.span>
              Discover more about our legacy
            </motion.a>
          </div>

          {/* الفيديوهات */}
          <motion.div
            initial={{ opacity: 0, x: 40 }}
            animate={inView ? { opacity: 1, x: 0 } : {}}
            transition={{ delay: 0.3, duration: 0.8 }}
            className="col-span-12 lg:col-span-5 flex justify-center lg:justify-end"
          >
            <div className="
          relative 
          w-full      
          max-w-[360px] 
          aspect-[9/16]
          sm:max-w-[420px] 
          md:max-w-[440px] 
          h-[300px] 
          sm:h-[350px] 
          md:h-[480px] 
          lg:h-[520px]
          mx-auto 
          rounded-3xl 
          overflow-hidden 
          shadow-2xl 
          bg-gradient-to-br 
          from-white/30 
          to-transparent 
          backdrop-blur-lg 
          border 
          border-white/40 
          dark:border-slate-700/60
        ">

              <HeroVideoSequence sources={videos} />
              <div className="absolute left-2 right-2 bottom-3 sm:left-4 sm:right-auto sm:w-[70%] bg-white/70 dark:bg-slate-900/40 backdrop-blur-md rounded-2xl p-3 border border-slate-100 dark:border-slate-700">
                <p className="text-sm font-semibold">Hotel Experience Series</p>
                <p className="text-xs text-slate-600 dark:text-slate-300">
                  The global network is seamless.
                </p>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default HeroSection;
