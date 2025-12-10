import React from "react";
import { motion } from "framer-motion";
import { ArrowRight } from "lucide-react";

const Hero = () => {
  const heroImageUrl =
    "/images/backgrpund/OIG6.webp";

  return (
    <section className="relative w-full h-[95vh] overflow-hidden bg-black flex items-center px-8 md:px-20">

      {/* ===== BACKGROUND GLOW AURA ===== */}
      <div className="absolute inset-0">
        <div className="absolute w-[800px] h-[800px] bg-purple-600/20 blur-[160px] rounded-full top-[-200px] left-[10%]" />
        <div className="absolute w-[900px] h-[900px] bg-blue-600/20 blur-[180px] rounded-full bottom-[-300px] right-[0%]" />
      </div>

      {/* ===== LEFT CONTENT ===== */}
      <motion.div
        initial={{ opacity: 0, x: -60 }}
        animate={{ opacity: 1, x: 0 }}
        transition={{ duration: 1 }}
        className="z-20 w-full md:w-1/2"
      >
        <motion.h1
          initial={{ y: 20, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{ duration: 1.2 }}
          className="text-white text-5xl md:text-7xl font-black leading-tight tracking-tight"
        >
          Create Beyond  
          <span className="block bg-gradient-to-r from-purple-400 to-blue-400 text-transparent bg-clip-text">
            Imagination
          </span>
        </motion.h1>

        <motion.p
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.4, duration: 1 }}
          className="text-gray-300 text-lg md:text-xl max-w-xl mt-6 leading-relaxed"
        >
          Step into the future of visual creativity. Generate stunning imagery,
          concepts, and full worlds in seconds—powered by next-level AI.
        </motion.p>

        {/* BUTTONS */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.7, duration: 1 }}
          className="mt-10 flex gap-4"
        >
          <button className="group flex items-center gap-3 bg-white text-black font-semibold px-8 py-4 rounded-2xl text-lg shadow-xl hover:shadow-2xl transition-all">
            Start Creating
            <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-all" />
          </button>

          <button className="px-8 py-4 rounded-2xl border border-white/30 text-white backdrop-blur-xl bg-white/10 hover:bg-white/20 transition shadow-lg">
            Explore Gallery
          </button>
        </motion.div>
      </motion.div>

      {/* ===== RIGHT IMAGE (Glass Morphism) ===== */}
      <motion.div
        initial={{ opacity: 0, x: 60 }}
        animate={{ opacity: 1, x: 0 }}
        transition={{ duration: 1 }}
        className="hidden md:flex w-1/2 h-[75%] relative"
      >
        <motion.div
          whileHover={{ scale: 1.03 }}
          transition={{ type: "spring", stiffness: 150, damping: 15 }}
          className="w-full h-full rounded-[40px] overflow-hidden shadow-2xl border border-white/10 backdrop-blur-xl bg-white/5"
        >
          <div
            className="w-full h-full bg-cover bg-center"
            style={{ backgroundImage: `url(${heroImageUrl})` }}
          />
        </motion.div>

        {/* Floating Neon Line */}
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          animate={{ opacity: 0.8, y: 0 }}
          transition={{ delay: 1.2, duration: 1 }}
          className="absolute bottom-[-20px] left-1/2 -translate-x-1/2 w-[60%] h-[4px] bg-gradient-to-r from-purple-500 to-blue-500 blur-md"
        />
      </motion.div>
    </section>
  );
};

export default Hero;
