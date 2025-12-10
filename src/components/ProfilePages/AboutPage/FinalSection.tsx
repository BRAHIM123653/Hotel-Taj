import React from "react";
import { motion } from "framer-motion";
import { fadeUp, staggerParent } from "./motionVariants";
import { ArrowRight, Star } from "lucide-react";

export const FinalSection: React.FC = () => {
  return (
    <section className="relative overflow-hidden py-32 bg-gradient-to-b from-white via-sky-50 to-sky-100 dark:from-slate-900 dark:via-slate-850 dark:to-slate-800 text-center">
      {/* خلفية متحركة خفيفة */}
      <div className="absolute inset-0 opacity-30 pointer-events-none">
        <motion.div
          className="absolute top-[-150px] left-[-150px] w-[600px] h-[600px] bg-sky-300/30 rounded-full blur-[150px]"
          animate={{ x: [0, 80, -60, 0], y: [0, 50, -50, 0] }}
          transition={{ duration: 18, repeat: Infinity, ease: "easeInOut" }}
        />
        <motion.div
          className="absolute bottom-[-200px] right-[-100px] w-[700px] h-[700px] bg-cyan-300/25 rounded-full blur-[180px]"
          animate={{ x: [0, -100, 100, 0], y: [0, -60, 60, 0] }}
          transition={{ duration: 22, repeat: Infinity, ease: "easeInOut" }}
        />
      </div>

      {/* المحتوى */}
      <div className="relative z-10 max-w-5xl mx-auto px-6">
        <motion.div
          variants={staggerParent}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
        >
          {/* الشارة */}
          <motion.div variants={fadeUp} className="flex justify-center mb-6">
            <div className="flex items-center gap-2 bg-sky-100/50 dark:bg-slate-700/40 px-5 py-2 rounded-full text-sm backdrop-blur-md border border-slate-200/40 dark:border-slate-600/30">
              <Star className="w-4 h-4 text-amber-400" />
              <span className="font-medium text-slate-700 dark:text-slate-200">
                Since 2017 — Crafted for Timeless Luxury
              </span>
            </div>
          </motion.div>

          {/* العنوان */}
          <motion.h2
            variants={fadeUp}
            className="text-5xl md:text-6xl font-extrabold mb-6 leading-tight tracking-tight text-slate-900 dark:text-white"
          >
            The Future of{" "}
            <span className="bg-gradient-to-r from-sky-500 to-cyan-500 bg-clip-text text-transparent">
              Hospitality
            </span>{" "}
            Begins Here
          </motion.h2>

          {/* الفقرة */}
          <motion.p
            variants={fadeUp}
            className="max-w-2xl mx-auto mb-12 text-lg leading-relaxed text-slate-600 dark:text-slate-300"
          >
            We are redefining the art of luxury living — blending innovation, sustainability,
            and genuine care to create unforgettable moments that transcend time.
          </motion.p>

          {/* الزر */}
          <motion.div variants={fadeUp} className="flex justify-center">
            <motion.button
              whileHover={{ scale: 1.08 }}
              whileTap={{ scale: 0.97 }}
              className="group relative inline-flex items-center gap-2 px-8 py-3 
                         bg-gradient-to-r from-sky-500 via-cyan-500 to-sky-600 
                         text-white font-semibold rounded-full shadow-lg hover:shadow-sky-400/40 
                         transition duration-300 overflow-hidden"
            >
              <span className="relative z-10">Discover More</span>
              <ArrowRight className="w-5 h-5 relative z-10 group-hover:translate-x-1 transition-transform" />
              <span className="absolute inset-0 bg-white/20 opacity-0 group-hover:opacity-100 transition duration-300"></span>
            </motion.button>
          </motion.div>
        </motion.div>
      </div>

      {/* موجة أسفلية ناعمة */}
      <svg
        className="absolute bottom-0 left-0 w-full text-sky-200 dark:text-slate-700"
        viewBox="0 0 1440 320"
        fill="currentColor"
        xmlns="http://www.w3.org/2000/svg"
      >
        <path
          fillOpacity="0.3"
          d="M0,256L60,245.3C120,235,240,213,360,208C480,203,600,213,720,202.7C840,192,960,160,1080,165.3C1200,171,1320,213,1380,234.7L1440,256L1440,320L0,320Z"
        ></path>
      </svg>
    </section>
  );
};
