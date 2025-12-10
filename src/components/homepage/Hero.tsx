import React from "react";
import { motion } from "framer-motion";
import { ArrowRight, Sparkles } from "lucide-react";
import { useNavigate } from "react-router-dom";

export default function Hero() {
  const navigate = useNavigate();
  return (
    <section
      className="
        relative w-full min-h-[100dvh] overflow-hidden flex items-center justify-center
        bg-gray-50 text-gray-900 dark:bg-black dark:text-white
        transition-all duration-700
        px-safe py-safe
      "
    >
      {/* 🎥 خلفية الفيديو – محسّن للهواتف */}
      <video
        className="absolute inset-0 w-full h-full object-cover
                  sm:opacity-70 opacity-50"
        src="https://res.cloudinary.com/dwirflzyg/video/upload/v1765201617/hero_ugqvac.mp4"
        autoPlay
        loop
        muted
        playsInline
        preload="none"
      />


      {/* 🌈 طبقة التدرج */}
      <div className="absolute inset-0 
        bg-gradient-to-b 
        from-white/30 via-white/10 to-white/40
        dark:from-black/85 dark:via-black/70 dark:to-black/95
        transition-all duration-700
      " />

      {/* 💠 Blur خاص للهواتف */}
      <div className="
        absolute inset-0 
        bg-[radial-gradient(circle_at_center,rgba(59,130,246,0.2),transparent)]
        blur-[120px]
        sm:blur-[160px]
      " />

      {/* ✨ المحتوى */}
      <motion.div
        initial={{ opacity: 0, y: 60 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 1.4, ease: "easeOut" }}
        className="relative z-10 text-center px-4 max-w-3xl"
      >
        {/* عنوان متجاوب */}
        <motion.h1
          initial={{ textShadow: "0px 0px 0px rgba(59,130,246,0.7)" }}
          animate={{ textShadow: "0px 0px 30px rgba(59,130,246,1)" }}
          transition={{ duration: 3, repeat: Infinity, repeatType: 'mirror' }}
          className="
            text-4xl sm:text-6xl md:text-7xl font-black
            leading-tight tracking-tight
          "
        >
          Hotel Taj
        </motion.h1>

        {/* نص ثانوي */}
        <p className="
          text-base sm:text-lg md:text-xl text-gray-700 dark:text-gray-300
          mt-4 sm:mt-6 mb-8 sm:mb-12 mx-auto max-w-md sm:max-w-xl
        ">
          Awaken Your Senses, Embrace the Journey.
        </p>

        {/* أزرار متجاوبة */}
        <div className="flex flex-col sm:flex-row justify-center gap-4 sm:gap-6">
          {/* زر 1 */}
          <motion.button
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            className="
              w-full sm:w-auto px-8 py-4 rounded-full
              bg-gradient-to-r from-blue-700 to-blue-500
              shadow-[0_0_25px_rgba(59,130,246,0.7)]
              flex items-center justify-center gap-2
              text-white text-lg sm:text-base
              touch-manipulation
            "
            onClick={() => navigate("/rooms")}
          >
            <Sparkles size={20} />
            Book Stay
          </motion.button>

          {/* زر 2 */}
          <motion.button
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            className="
              w-full sm:w-auto px-8 py-4 rounded-full
              border border-blue-500/70 backdrop-blur-md
              hover:bg-blue-600/20 
              shadow-lg flex items-center justify-center gap-2
              text-gray-900 dark:text-white text-lg sm:text-base
              touch-manipulation
            "
            onClick={() => navigate("/explore")}
          >
            Explore More
            <ArrowRight size={20} />
          </motion.button>
        </div>
      </motion.div>
    </section>
  );
}
