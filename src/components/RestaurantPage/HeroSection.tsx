import React from "react";
import { motion } from "framer-motion";
import {
  UtensilsCrossed,
  Wine,
  ChefHat,
  Sparkles,
  Heart,
} from "lucide-react";

const icons = [
  { icon: UtensilsCrossed, label: "Fine Dining" },
  { icon: Wine, label: "Luxury Wines" },
  { icon: ChefHat, label: "Master Chefs" },
  { icon: Sparkles, label: "Aesthetic Ambience" },
  { icon: Heart, label: "Crafted with Love" },
];

const HeroSection = () => {
  return (
    <section
      className="
        relative min-h-screen
        bg-gradient-to-br from-violet-50 via-white to-fuchsia-50
        flex items-center justify-center overflow-hidden 
        px-6 py-20 md:px-8 md:py-24
      "
    >
      <div
        className="
          container mx-auto 
          flex flex-col md:flex-row 
          items-center justify-between 
          gap-14 md:gap-20 
          max-w-7xl
        "
      >
        {/* 👨‍🍳 صورة الشيف */}
        <motion.div
          initial={{ opacity: 0, x: -100 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 1 }}
          className="flex-1 flex justify-center order-1 md:order-none"
        >
          <motion.img
            src="https://res.cloudinary.com/dwirflzyg/image/upload/v1765298083/chef2_neuuwy.svg"
            alt="Chef Illustration"
            className="
              w-[260px] sm:w-[300px] md:w-[480px] lg:w-[520px] 
              drop-shadow-[0_10px_40px_rgba(150,90,255,0.25)]
            "
            animate={{ y: [0, -10, 0] }}
            transition={{ duration: 6, repeat: Infinity, ease: 'easeInOut' }}
          />
        </motion.div>

        {/* 🌟 المحتوى */}
        <motion.div
          initial={{ opacity: 0, x: 100 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 1 }}
          className="flex-1 text-center md:text-left"
        >
          <motion.h1
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            className="
              text-4xl sm:text-5xl md:text-6xl 
              font-extrabold leading-tight 
              bg-gradient-to-r from-violet-600 via-fuchsia-600 to-purple-600 
              bg-clip-text text-transparent 
              tracking-tight
            "
          >
            Experience Modern Elegance in Every Bite
          </motion.h1>

          <motion.p
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.3, duration: 0.8 }}
            className="
              text-base sm:text-lg md:text-xl 
              text-gray-600 
              max-w-md mx-auto md:mx-0 
              mt-5 md:mt-6 
              leading-relaxed
            "
          >
            Immerse yourself in a symphony of flavors and artistry — where
            sophistication, innovation, and passion meet to create a timeless
            culinary journey.
          </motion.p>

          {/* 🔘 الأزرار */}
          <motion.div
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.5, duration: 0.8 }}
            className="
              flex gap-4 md:gap-6 
              mt-8 md:mt-10 
              flex-wrap justify-center md:justify-start
            "
          >
            <button
              className="
                w-full sm:w-auto
                px-8 py-3 rounded-full text-white font-semibold 
                bg-gradient-to-r from-violet-500 to-fuchsia-600 
                shadow-[0_4px_25px_rgba(180,100,255,0.3)] 
                hover:shadow-[0_0_35px_rgba(190,90,255,0.5)] 
                hover:scale-105 
                transition-all duration-300
              "
            >
              Reserve Now
            </button>

            <button
              className="
                w-full sm:w-auto
                px-8 py-3 rounded-full 
                font-semibold border border-fuchsia-400 
                text-fuchsia-700 bg-white/60 
                hover:bg-fuchsia-50 
                backdrop-blur-md 
                transition-all duration-300
              "
            >
              View Menu
            </button>
          </motion.div>

          {/* 🌸 الأيقونات – مخصصة للجوال أيضاً */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.8, duration: 1 }}
            className="
              mt-12 md:mt-14 
              flex flex-wrap justify-center md:justify-start 
              items-center gap-6 md:gap-10
            "
          >
            {icons.map(({ icon: Icon, label }, i) => (
              <motion.div
                key={label}
                whileHover={{ y: -3, scale: 1.05 }}
                transition={{ duration: 0.3 }}
                className="flex items-center gap-3"
              >
                <Icon className="w-6 h-6 md:w-7 md:h-7 text-violet-600" />
                <span className="text-gray-700 text-sm md:text-base font-medium">
                  {label}
                </span>
                {i < icons.length - 1 && (
                  <div className="hidden md:block w-10 h-[1px] bg-gradient-to-r from-violet-400 to-fuchsia-400 opacity-50" />
                )}
              </motion.div>
            ))}
          </motion.div>
        </motion.div>
      </div>

      {/* ✨ خلفيات ناعمة — مخصصة للجوال */}
      <motion.div
        animate={{ scale: [1, 1.1, 1], opacity: [0.3, 0.5, 0.3] }}
        transition={{ duration: 8, repeat: Infinity }}
        className="
          absolute top-10 left-0 
          w-40 h-40 sm:w-56 sm:h-56 md:w-72 md:h-72 
          bg-violet-200/40 rounded-full blur-3xl
        "
      />
      <motion.div
        animate={{ scale: [1, 1.05, 1], opacity: [0.2, 0.4, 0.2] }}
        transition={{ duration: 10, repeat: Infinity }}
        className="
          absolute bottom-0 right-5 
          w-44 h-44 sm:w-56 sm:h-56 md:w-80 md:h-80 
          bg-fuchsia-200/40 rounded-full blur-3xl
        "
      />
    </section>
  );
};

export default HeroSection;
