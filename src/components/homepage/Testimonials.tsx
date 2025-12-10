import React, { useEffect, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Star } from "lucide-react";

const testimonials = [
  {
    name: "Sarah Johnson",
    country: "United Kingdom",
    image:
      "https://images.unsplash.com/photo-1502685104226-ee32379fefbe?auto=format&fit=crop&w=500&q=80",
    text: "A peaceful and comfortable stay. The view and calm atmosphere made it easy to unwind.",
    rating: 5,
  },
  {
    name: "Ali Ben Youssef",
    country: "Morocco",
    image:
      "https://images.unsplash.com/photo-1603415526960-f7e0328c63b1?auto=format&fit=crop&w=500&q=80",
    text: "Great hospitality and well-kept spaces. Everything was smooth and pleasant throughout my stay at Taj Hotel.",
    rating: 5,
  },
  {
    name: "Emily Carter",
    country: "United States",
    image:
      "https://images.unsplash.com/photo-1529626455594-4ff0802cfb7e?auto=format&fit=crop&w=500&q=80",
    text: "The restaurant and spa were relaxing and nicely managed. A comfortable experience overall.",
    rating: 4,
  },
  {
    name: "Mohamed El Idrissi",
    country: "UAE",
    image:
      "https://images.unsplash.com/photo-1607746882042-944635dfe10e?auto=format&fit=crop&w=500&q=80",
    text: "A stylish place with friendly staff and a welcoming atmosphere. I would definitely come back to Taj Hotel.",
    rating: 5,
  },
];


export default function Testimonials() {
  const [index, setIndex] = useState(0);
  const [isMobile, setIsMobile] = useState(false);

  useEffect(() => {
    const checkScreen = () => setIsMobile(window.innerWidth < 768);
    checkScreen();
    window.addEventListener("resize", checkScreen);
    return () => window.removeEventListener("resize", checkScreen);
  }, []);

  return (
    <section
      id="testimonials"
      className="relative py-28 px-8 overflow-hidden 
                 bg-gradient-to-b from-white/90 via-gray-100/70 to-white/90 
                 text-gray-800 dark:from-black/95 dark:via-gray-900 dark:to-black/95 dark:text-yellow-100
                 border-t border-gray-300/20 dark:border-blue-900/30"
    >
      {/* ✨ خلفيات مضيئة ناعمة */}
      {!isMobile && (
        <>
          <div className="absolute inset-0 bg-[radial-gradient(circle_at_top_left,rgba(59,130,246,0.08),transparent_70%)] blur-[100px]" />
          <div className="absolute inset-0 bg-[radial-gradient(circle_at_bottom_right,rgba(56,189,248,0.12),transparent_70%)] blur-[120px]" />
        </>
      )}

      <div className="relative z-10 max-w-6xl mx-auto text-center">
        {/* 🏨 العنوان */}
        <motion.h2
          initial={{ opacity: 0, y: -30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          className="text-5xl md:text-6xl font-extrabold 
                     bg-gradient-to-r from-blue-600 via-cyan-500 to-blue-700
                     dark:from-yellow-400 dark:via-yellow-300 dark:to-yellow-500
                     bg-clip-text text-transparent drop-shadow-[0_0_10px_rgba(59,130,246,0.3)] mb-8"
        >
          Guests’ Impressions
        </motion.h2>

        <p className="text-gray-600 dark:text-gray-300 max-w-2xl mx-auto mb-16 text-lg leading-relaxed">
          Discover how our cherished guests describe their unforgettable
          experiences — from luxurious stays to moments of pure tranquility.
        </p>

        {/* 💎 السلايدر */}
        <div className="relative h-[460px] flex items-center justify-center">
          <AnimatePresence mode="wait">
            <motion.div
              key={index}
              initial={isMobile ? {} : { opacity: 0, y: 40, scale: 0.95 }}
              animate={isMobile ? {} : { opacity: 1, y: 0, scale: 1 }}
              exit={isMobile ? {} : { opacity: 0, y: -40, scale: 0.95 }}
              transition={isMobile ? {} : { duration: 0.7, ease: "easeInOut" }}
              className="relative bg-white/60 dark:bg-white/5 backdrop-blur-2xl 
                         rounded-3xl border border-blue-400/20 
                         shadow-[0_0_40px_rgba(59,130,246,0.15)] 
                         px-10 py-12 max-w-3xl w-full mx-auto"
            >
              {/* 🖼 صورة الضيف */}
              <img
                src={testimonials[index].image}
                alt={testimonials[index].name}
                className="w-28 h-28 rounded-full mx-auto border-4 border-blue-400 shadow-xl object-cover mb-6"
              />

              {/* 💬 النص */}
              <p className="text-gray-700 dark:text-gray-300 text-lg italic leading-relaxed mb-8 max-w-2xl mx-auto">
                “{testimonials[index].text}”
              </p>

              {/* ⭐ التقييم */}
              <div className="flex justify-center mb-4">
                {Array.from({ length: testimonials[index].rating }).map(
                  (_, i) => (
                    <Star
                      key={i}
                      className="w-5 h-5 text-yellow-400 fill-yellow-400 drop-shadow-[0_0_5px_rgba(255,215,0,0.6)]"
                    />
                  )
                )}
              </div>

              {/* 👤 الاسم */}
              <h3 className="text-xl font-bold bg-gradient-to-r from-blue-500 to-cyan-400 bg-clip-text text-transparent">
                {testimonials[index].name}
              </h3>
              <p className="text-sm text-gray-500 dark:text-gray-400">
                {testimonials[index].country}
              </p>
            </motion.div>
          </AnimatePresence>

          {/* مؤشرات السلايدر */}
          <div className="absolute -bottom-10 left-1/2 -translate-x-1/2 flex gap-3">
            {testimonials.map((_, i) => (
              <motion.button
                key={i}
                onClick={() => setIndex(i)}
                animate={{
                  scale: i === index ? 1.3 : 1,
                  backgroundColor:
                    i === index
                      ? "rgb(59,130,246)"
                      : "rgba(0,0,0,0.2)",
                }}
                className="w-3.5 h-3.5 rounded-full transition-all duration-300"
              />
            ))}
          </div>
        </div>
      </div>

      {/* 💫 إضاءة زخرفية ناعمة */}
      <motion.div
        animate={{
          opacity: [0.2, 0.5, 0.2],
          scale: [1, 1.15, 1],
        }}
        transition={{
          repeat: Infinity,
          duration: 9,
          ease: "easeInOut",
        }}
        className="absolute bottom-0 left-1/2 -translate-x-1/2 
                   w-[500px] h-[500px] bg-blue-400/15 rounded-full blur-3xl"
      />

      {/* ⚜️ خط زخرفي */}
      <motion.div
        initial={{ width: 0 }}
        whileInView={{ width: "100%" }}
        transition={{ duration: 1.5 }}
        className="mt-28 h-[2px] bg-gradient-to-r from-transparent via-blue-400 to-transparent 
                   shadow-[0_0_25px_rgba(56,189,248,0.8)]"
      />
    </section>
  );
}
