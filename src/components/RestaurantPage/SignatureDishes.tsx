"use client";
import React, { useState } from "react";
import { motion } from "framer-motion";
import { Flame, Sparkles, Crown, UtensilsCrossed, Clock, Star } from "lucide-react";

const dishes = [
  {
    name: "Truffle Symphony",
    desc: "A luxurious blend of black truffle, golden butter, and wild herbs — a masterpiece of flavor and aroma.",
    img: "https://res.cloudinary.com/dwirflzyg/image/upload/v1765211672/2_stzgeq.webp",
    rating: 4.8,
    reviews: 125,
    calories: 450,
    prepTime: "45 min",
    difficulty: "Medium",
  },
  {
    name: "Velvet Ocean",
    desc: "Scallops glazed with saffron pearls and sea essence — smooth, elegant, unforgettable.",
    img: "https://res.cloudinary.com/dwirflzyg/image/upload/v1765211682/15_zzku23.webp",
    rating: 4.7,
    reviews: 98,
    calories: 380,
    prepTime: "30 min",
    difficulty: "Easy",
  },
  {
    name: "Crimson Mirage",
    desc: "Roasted beet & citrus crowned with edible rose petals — a symphony of passion and art.",
    img: "https://res.cloudinary.com/dwirflzyg/image/upload/v1765211674/7_iv5xjd.webp",
    rating: 4.9,
    reviews: 142,
    calories: 420,
    prepTime: "50 min",
    difficulty: "Medium",
  },
  {
    name: "Celestial Garden",
    desc: "Avocado silk, lavender foam, and violet dust — serenity and luxury on a plate.",
    img: "https://res.cloudinary.com/dwirflzyg/image/upload/v1765211674/5_mjgmzl.webp",
    rating: 4.6,
    reviews: 110,
    calories: 300,
    prepTime: "25 min",
    difficulty: "Easy",
  },
];

export default function SignatureDishes() {
  const [modalImg, setModalImg] = useState<string | null>(null);

  return (
    <section className="relative w-full py-24 bg-gradient-to-b from-white via-gray-50 to-gray-100 flex flex-col items-center overflow-hidden">
      
      {/* عنوان */}
      <motion.h2
        initial={{ opacity: 0, y: 30 }}
        whileInView={{ opacity: 1, y: 0 }}
        transition={{ duration: 1 }}
        className="text-5xl md:text-6xl font-extrabold text-center mb-20 bg-gradient-to-r from-purple-700 via-pink-600 to-amber-400 bg-clip-text text-transparent drop-shadow-xl"
      >
        Signature Dishes
      </motion.h2>

      {/* شبكة ثلاث بطاقات في كل صف */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-8 w-full max-w-7xl px-6">
        {dishes.map((dish, i) => (
          <motion.div
            key={i}
            initial={{ opacity: 0, y: 50 }}
            whileInView={{ opacity: 1, y: 0 }}
            whileHover={{ scale: 1.03 }}
            transition={{ duration: 0.6, delay: i * 0.1 }}
            className="relative group rounded-2xl overflow-hidden shadow-lg bg-white border border-gray-200"
          >
            {/* صورة الطبق */}
            <div className="relative w-full h-[300px] cursor-pointer" onClick={() => setModalImg(dish.img)}>
              <motion.img
                src={dish.img}
                alt={dish.name}
                className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/20 via-transparent to-transparent opacity-30 group-hover:opacity-20 transition-all" />
            </div>

            {/* نصوص */}
            <div className="p-5 flex flex-col gap-3">
              <h3 className="text-xl font-bold text-gray-900">{dish.name}</h3>
              <p className="text-gray-600 text-sm">{dish.desc}</p>

              {/* تقييم وعدد الأشخاص */}
              <div className="flex items-center gap-3">
                <div className="flex items-center gap-1 text-yellow-500 font-semibold">
                  {Array.from({ length: 5 }, (_, idx) => (
                    <span key={idx}>{idx < Math.round(dish.rating) ? "★" : "☆"}</span>
                  ))}
                </div>
                <span className="text-gray-500 text-xs">{dish.reviews} reviews</span>
              </div>

              {/* أيقونات متقدمة لكل بطاقة */}
              <div className="flex items-center justify-between mt-3 text-gray-600">
                <div className="flex items-center gap-1 text-sm">
                  <Flame className="w-4 h-4 text-red-500" /> {dish.calories} kcal
                </div>
                <div className="flex items-center gap-1 text-sm">
                  <Clock className="w-4 h-4 text-blue-500" /> {dish.prepTime}
                </div>
                <div className="flex items-center gap-1 text-sm">
                  <Star className="w-4 h-4 text-yellow-400" /> {dish.difficulty}
                </div>
              </div>
            </div>
          </motion.div>
        ))}
      </div>

      {/* Modal لعرض الصورة كاملة */}
      {modalImg && (
        <div className="fixed inset-0 bg-black/70 flex items-center justify-center z-50 p-4" onClick={() => setModalImg(null)}>
          <img src={modalImg} className="max-h-full max-w-full rounded-2xl shadow-2xl" />
        </div>
      )}

      {/* أيقونات فاخرة أسفل الشبكة */}
      <motion.div className="flex justify-center items-center gap-12 mt-20 flex-wrap">
        {[Sparkles, UtensilsCrossed, Flame, Crown].map((Icon, i) => (
          <motion.div
            key={i}
            whileHover={{ scale: 1.3, rotate: [0, 10, -10, 0] }}
            transition={{ duration: 0.6 }}
            className="relative group cursor-pointer"
          >
            <div className="absolute -inset-6 rounded-full blur-3xl opacity-20 bg-gradient-to-r from-purple-400 via-pink-300 to-amber-200 group-hover:opacity-60 transition-all" />
            <Icon className="relative w-12 h-12 text-purple-700 group-hover:text-amber-400 transition-all duration-300" />
          </motion.div>
        ))}
      </motion.div>
    </section>
  );
}
