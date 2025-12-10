"use client";
import React, { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Quote, Star } from "lucide-react";

const testimonials = [
  {
    name: "Sofia Laurent",
    role: "Wellness Blogger",
    text: "From the moment I stepped in, I felt serenity flow through me. The aromatherapy massage was beyond divine — it’s not just a spa, it’s an experience of rebirth.",
    img: "https://images.unsplash.com/photo-1614289371518-722f6b9e1b09?auto=format&fit=crop&w=800&q=60",
    rating: 5,
  },
  {
    name: "Liam Carter",
    role: "Fitness Coach",
    text: "The Moroccan Hammam ritual was transformative. The scents, the warmth, and the attention to detail left me rejuvenated for days.",
    img: "https://images.unsplash.com/photo-1603791440384-56cd371ee9a7?auto=format&fit=crop&w=800&q=60",
    rating: 5,
  },
  {
    name: "Amira El-Tayeb",
    role: "Luxury Travel Writer",
    text: "This spa redefines indulgence — each treatment feels tailored for your soul. The ambiance alone is worth the visit.",
    img: "https://images.unsplash.com/photo-1607746882042-944635dfe10e?auto=format&fit=crop&w=800&q=60",
    rating: 4.9,
  },
];

export default function TestimonialsSection() {
  const [current, setCurrent] = useState(0);

  // انتقال تلقائي بين الشهادات
  useEffect(() => {
    const timer = setInterval(() => {
      setCurrent((prev) => (prev + 1) % testimonials.length);
    }, 7000);
    return () => clearInterval(timer);
  }, []);

  const next = () => setCurrent((prev) => (prev + 1) % testimonials.length);
  const prev = () =>
    setCurrent((prev) => (prev - 1 + testimonials.length) % testimonials.length);

  return (
    <section className="relative py-28 px-6 overflow-hidden bg-gradient-to-b from-white via-rose-50 to-sky-50">
      {/* خلفية ضبابية فاخرة */}
      <div className="absolute inset-0 -z-10">
        <div className="absolute top-0 left-10 w-[25rem] h-[25rem] bg-pink-100/50 rounded-full blur-3xl" />
        <div className="absolute bottom-0 right-0 w-[30rem] h-[30rem] bg-cyan-100/40 rounded-full blur-3xl" />
      </div>

      {/* العنوان */}
      <motion.div
        initial={{ opacity: 0, y: 40 }}
        whileInView={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8 }}
        className="text-center mb-16"
      >
        <h2 className="text-5xl md:text-6xl font-extrabold mb-4 bg-gradient-to-r from-pink-400 to-cyan-400 bg-clip-text text-transparent">
          Voices of Serenity
        </h2>
        <p className="text-gray-600 text-lg max-w-2xl mx-auto leading-relaxed">
          Hear from those who found peace, renewal, and magic within our sanctuary.
        </p>
      </motion.div>

      {/* عرض الشهادات */}
      <div className="relative flex justify-center items-center">
        <AnimatePresence mode="wait">
          <motion.div
            key={current}
            initial={{ opacity: 0, x: 100 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: -100 }}
            transition={{ duration: 0.8, ease: "easeInOut" }}
            className="max-w-3xl mx-auto bg-white/80 backdrop-blur-md rounded-3xl shadow-xl p-10 text-center relative overflow-hidden"
          >
            <Quote className="absolute top-6 left-8 text-pink-300/50 w-10 h-10" />

            {/* صورة العميل */}
            <motion.div
              initial={{ scale: 0.9, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              transition={{ delay: 0.3, duration: 0.5 }}
              className="flex justify-center mb-6"
            >
              <div className="relative">
                <img
                  src={testimonials[current].img}
                  alt={testimonials[current].name}
                  className="w-28 h-28 rounded-full object-cover border-4 border-white shadow-lg"
                />
                <div className="absolute inset-0 rounded-full bg-gradient-to-r from-pink-300 to-cyan-300 opacity-30 blur-md"></div>
              </div>
            </motion.div>

            {/* النص */}
            <p className="text-gray-700 text-lg italic leading-relaxed mb-6">
              “{testimonials[current].text}”
            </p>

            {/* الاسم والمسمى */}
            <motion.div
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.4 }}
            >
              <h3 className="text-xl font-semibold text-gray-900">
                {testimonials[current].name}
              </h3>
              <p className="text-gray-500 text-sm mb-3">
                {testimonials[current].role}
              </p>
            </motion.div>

            {/* التقييم */}
            <div className="flex justify-center gap-1 text-yellow-400 mb-2">
              {Array.from({ length: 5 }).map((_, i) => (
                <Star
                  key={i}
                  className={`w-5 h-5 ${
                    i < Math.round(testimonials[current].rating)
                      ? "opacity-100"
                      : "opacity-40"
                  }`}
                />
              ))}
            </div>
          </motion.div>
        </AnimatePresence>

        {/* أزرار التنقل */}
        <div className="absolute inset-x-0 flex justify-between items-center px-6">
          <motion.button
            whileTap={{ scale: 0.9 }}
            onClick={prev}
            className="p-3 rounded-full bg-white/60 hover:bg-white shadow-md backdrop-blur-md transition"
          >
            ‹
          </motion.button>
          <motion.button
            whileTap={{ scale: 0.9 }}
            onClick={next}
            className="p-3 rounded-full bg-white/60 hover:bg-white shadow-md backdrop-blur-md transition"
          >
            ›
          </motion.button>
        </div>
      </div>

      {/* نقاط المؤشر */}
      <div className="flex justify-center mt-10 gap-3">
        {testimonials.map((_, i) => (
          <button
            key={i}
            onClick={() => setCurrent(i)}
            className={`w-3 h-3 rounded-full transition-all duration-300 ${
              i === current
                ? "bg-gradient-to-r from-pink-400 to-cyan-400 w-6"
                : "bg-gray-300"
            }`}
          />
        ))}
      </div>
    </section>
  );
}
