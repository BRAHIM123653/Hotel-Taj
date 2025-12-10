"use client";
import React, { useState } from "react";
import { motion, Variants, AnimatePresence } from "framer-motion";
import { X, Clock, Zap, Star } from "lucide-react";

const dishes = [
  {
    name: "Truffle Symphony",
    desc: "A luxurious blend of black truffle, golden butter, and wild herbs.",
    img: "https://res.cloudinary.com/dwirflzyg/image/upload/v1765211672/2_stzgeq.webp",
    calories: 420,
    prepTime: "25 min",
    difficulty: "Medium",
    rating: 4.8,
  },
  {
    name: "Velvet Ocean",
    desc: "Scallops glazed with saffron pearls and sea essence — smooth and elegant.",
    img: "https://res.cloudinary.com/dwirflzyg/image/upload/v1765211682/15_zzku23.webp",
    calories: 380,
    prepTime: "30 min",
    difficulty: "Hard",
    rating: 4.7,
  },
  {
    name: "Crimson Mirage",
    desc: "Roasted beet & citrus crowned with edible rose petals.",
    img: "https://res.cloudinary.com/dwirflzyg/image/upload/v1765211674/7_iv5xjd.webp",
    calories: 300,
    prepTime: "20 min",
    difficulty: "Easy",
    rating: 4.9,
  },
  {
    name: "Celestial Garden",
    desc: "Avocado silk, lavender foam, and violet dust — serenity on a plate.",
    img: "https://res.cloudinary.com/dwirflzyg/image/upload/v1765211674/5_mjgmzl.webp",
    calories: 350,
    prepTime: "22 min",
    difficulty: "Medium",
    rating: 4.6,
  },
];

const fadeUp: Variants = {
  hidden: { opacity: 0, y: 40 },
  show: (i: number = 0) => ({
    opacity: 1,
    y: 0,
    transition: { delay: i * 0.15, duration: 0.8, ease: [0.25, 0.1, 0.25, 1] },
  }),
};

const modalMotion = {
  hidden: { opacity: 0, scale: 0.9 },
  show: { opacity: 1, scale: 1, transition: { duration: 0.4 } },
  exit: { opacity: 0, scale: 0.95, transition: { duration: 0.3 } },
};

const MenuGallery = () => {
  const [selectedDish, setSelectedDish] = useState<typeof dishes[0] | null>(null);

  return (
    <section className="relative overflow-hidden py-20 px-4 sm:px-6 lg:px-12 bg-white">
      {/* خلفية ناعمة */}
      <div className="absolute inset-0 -z-10">
        <div className="absolute top-1/3 left-10 w-72 h-72 sm:w-96 sm:h-96 bg-pink-100/50 rounded-full blur-3xl" />
        <div className="absolute bottom-10 right-0 w-72 h-72 sm:w-[32rem] sm:h-[32rem] bg-purple-100/50 rounded-full blur-3xl" />
      </div>

      {/* عنوان */}
      <motion.div
        initial="hidden"
        whileInView="show"
        viewport={{ once: true }}
        variants={fadeUp}
        className="text-center mb-16"
      >
        <h2 className="text-4xl sm:text-5xl md:text-6xl font-extrabold tracking-tight text-gray-900 mb-4">
          Signature Creations
        </h2>
        <p className="text-gray-600 text-base sm:text-lg max-w-2xl mx-auto leading-relaxed">
          Discover culinary masterpieces crafted to awaken every sense — 
          where flavor, form, and finesse meet in perfect harmony.
        </p>
      </motion.div>

      {/* شبكة الأطباق: بطاقتين لكل صف على الهاتف، 4 على lg */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-6 lg:gap-8 max-w-7xl mx-auto">
        {dishes.map((dish, i) => (
          <motion.div
            key={i}
            custom={i}
            variants={fadeUp}
            initial="hidden"
            whileInView="show"
            viewport={{ once: true }}
            onClick={() => setSelectedDish(dish)}
            className="relative group overflow-hidden rounded-3xl bg-white shadow-lg hover:shadow-2xl transition-shadow duration-500 cursor-pointer"
          >
            <img
              src={dish.img}
              alt={dish.name}
              className="w-full h-64 sm:h-72 md:h-80 object-cover rounded-3xl transition-transform duration-700 group-hover:scale-105"
            />

            {/* معلومات البطاقة عند التحويم */}
            <div className="absolute inset-0 flex flex-col justify-end p-4 sm:p-6
                            bg-gradient-to-t from-black/60 via-black/20 to-transparent
                            opacity-0 group-hover:opacity-100 transition-opacity duration-500">
              <h3 className="text-xl sm:text-2xl font-semibold text-white mb-1">{dish.name}</h3>
              <p className="text-gray-200 text-sm sm:text-base leading-relaxed mb-2">{dish.desc}</p>
              <div className="flex flex-wrap justify-between text-white text-xs sm:text-sm mt-2 gap-2">
                <div className="flex items-center gap-1">
                  <Zap className="w-3 h-3 sm:w-4 sm:h-4 text-red-400" /> {dish.calories} kcal
                </div>
                <div className="flex items-center gap-1">
                  <Clock className="w-3 h-3 sm:w-4 sm:h-4 text-blue-400" /> {dish.prepTime}
                </div>
                <div className="flex items-center gap-1">
                  <span className="font-medium">{dish.difficulty}</span>
                </div>
                <div className="flex items-center gap-1">
                  <Star className="w-3 h-3 sm:w-4 sm:h-4 text-yellow-400" /> {dish.rating}
                </div>
              </div>
            </div>
          </motion.div>
        ))}
      </div>

      {/* نافذة Modal فخمة */}
      <AnimatePresence>
        {selectedDish && (
          <motion.div
            key="modal"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 bg-black/40 backdrop-blur-sm z-50 flex items-center justify-center p-4"
            onClick={() => setSelectedDish(null)}
          >
            <motion.div
              variants={modalMotion}
              initial="hidden"
              animate="show"
              exit="exit"
              className="relative max-w-3xl w-full rounded-3xl overflow-hidden shadow-2xl bg-white"
              onClick={(e) => e.stopPropagation()}
            >
              <button
                onClick={() => setSelectedDish(null)}
                className="absolute top-4 right-4 z-10 bg-black/60 text-white p-2 rounded-full hover:bg-black transition"
              >
                <X className="w-5 h-5" />
              </button>
              <img
                src={selectedDish.img}
                alt={selectedDish.name}
                className="w-full h-64 sm:h-80 md:h-[500px] object-cover rounded-3xl"
              />
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5 }}
                className="p-6 flex flex-wrap justify-between items-center text-gray-800 text-sm bg-white gap-2"
              >
                <div className="flex items-center gap-2">
                  <Zap className="w-5 h-5 text-red-500" /> {selectedDish.calories} kcal
                </div>
                <div className="flex items-center gap-2">
                  <Clock className="w-5 h-5 text-blue-500" /> {selectedDish.prepTime}
                </div>
                <div className="flex items-center gap-2">
                  <span className="font-medium">{selectedDish.difficulty}</span>
                </div>
                <div className="flex items-center gap-2">
                  <Star className="w-5 h-5 text-yellow-400" /> {selectedDish.rating}
                </div>
              </motion.div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
};

export default MenuGallery;
