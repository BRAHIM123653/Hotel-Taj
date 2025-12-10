"use client";
import React from "react";
import { motion } from "framer-motion";
import { Flower2, Droplets, Sparkles, Sun } from "lucide-react";

export default function SpaHero() {
  return (
    <section
      className="relative flex flex-col-reverse lg:flex-row items-center justify-between w-full min-h-screen
                 bg-gradient-to-br from-[#faf5ff] via-[#f8f0ff] to-[#f3e9ff] text-gray-900
                 overflow-hidden px-8 lg:px-24 py-20"
    >
      {/* خلفية زخرفية ناعمة */}
      <div className="absolute inset-0 -z-10">
        <div className="absolute -top-20 -left-20 w-[35rem] h-[35rem] bg-purple-300/20 rounded-full blur-[100px]" />
        <div className="absolute -bottom-10 -right-10 w-[28rem] h-[28rem] bg-pink-200/20 rounded-full blur-[80px]" />
      </div>

      {/* النصوص المنظمة */}
      <motion.div
        initial={{ opacity: 0, x: -60 }}
        animate={{ opacity: 1, x: 0 }}
        transition={{ duration: 1 }}
        className="flex-1 max-w-xl space-y-6 relative z-10"
      >
        <motion.h1
          className="text-5xl md:text-6xl font-extrabold leading-tight
                     bg-gradient-to-r from-purple-600 via-pink-500 to-purple-400
                     bg-clip-text text-transparent drop-shadow-[0_4px_12px_rgba(139,92,246,0.25)]"
        >
          Serenity Spa Experience
        </motion.h1>

        <motion.p
          className="text-lg md:text-xl text-gray-700 leading-relaxed"
        >
          Discover a sanctuary of calm and renewal. Immerse yourself in luxurious aromas, soothing sounds, 
          and personalized treatments that rejuvenate body and soul.
        </motion.p>

        <motion.p
          className="text-lg md:text-xl text-gray-700 leading-relaxed"
        >
          Enjoy soft lavender lighting, gentle music, and carefully crafted rituals designed to awaken your 
          inner glow.
        </motion.p>

        {/* أيقونات مسطحة */}
        <motion.div className="flex gap-6 mt-4">
          <Flower2 className="w-7 h-7 text-purple-500" />
          <Droplets className="w-7 h-7 text-purple-400" />
          <Sparkles className="w-7 h-7 text-pink-500" />
          <Sun className="w-7 h-7 text-yellow-400" />
        </motion.div>

        {/* زر رئيسي */}
        <motion.button
          whileHover={{ scale: 1.05, boxShadow: "0 0 20px #c79eff" }}
          className="mt-8 px-10 py-4 rounded-full bg-gradient-to-r from-purple-500 via-pink-500 to-purple-600
                     text-white text-lg font-semibold shadow-lg hover:shadow-purple-300/50 transition-all duration-300"
        >
          Book Your Escape
        </motion.button>
      </motion.div>

      {/* الصورة على اليمين */}
      <motion.div
        initial={{ opacity: 0, x: 80 }}
        animate={{ opacity: 1, x: 0 }}
        transition={{ duration: 1 }}
        className="flex-1 flex justify-end relative mb-10 lg:mb-0"
      >
        <img
          src="/icons/spa5.jpg"
          alt="Spa Experience"
          className="rounded-3xl shadow-2xl w-[90%] max-w-[520px] object-cover border border-white/50"
        />
      </motion.div>
    </section>
  );
}
