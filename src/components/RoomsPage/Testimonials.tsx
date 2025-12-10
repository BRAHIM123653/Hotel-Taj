// src/components/Testimonials/Testimonials.tsx
import React from "react";
import { motion } from "framer-motion";
import { Star } from "lucide-react";

export default function Testimonials() {
  const testimonials = [
    {
      name: "Amira",
      text: "An utterly restful stay — design, staff, and scents felt thoughtfully curated.",
      avatar: "https://i.pravatar.cc/150?img=12",
      country: "Morocco",
      rating: 5,
    },
    {
      name: "James",
      text: "Subtlety and comfort — the bed was perfect, and the ocean breeze unforgettable.",
      avatar: "https://i.pravatar.cc/150?img=32",
      country: "UK",
      rating: 5,
    },
  ];

  return (
    <section className="mt-20 bg-gradient-to-b from-[#faf7f2] to-[#fffdfa]">
      <div className="max-w-5xl mx-auto text-center px-6">
        <motion.h3 initial={{ opacity: 0, y: 12 }} whileInView={{ opacity: 1, y: 0 }} transition={{ duration: 0.6 }} className="text-3xl font-serif">
          Guest Experiences
        </motion.h3>

        <div className="mt-10 grid grid-cols-1 sm:grid-cols-2 gap-8">
          {testimonials.map((t, i) => (
            <motion.div
              key={t.name}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: i * 0.1 }}
              className="p-6 rounded-3xl bg-white/70 backdrop-blur-md shadow border border-[#f4efe6]"
            >
              <img src={t.avatar} alt={t.name} className="w-16 h-16 rounded-full mx-auto -mt-12 border-4 border-white shadow" />
              <div className="text-lg font-medium mt-3">{t.name}</div>
              <div className="text-xs text-[#999]">{t.country}</div>
              <p className="text-sm text-[#555] mt-3 italic">“{t.text}”</p>
              <div className="mt-4 flex justify-center gap-1 text-[#bfae7a]">
                {Array.from({ length: 5 }).map((_, idx) => (
                  <Star key={idx} className={`w-4 h-4 ${idx < Math.round(t.rating) ? "fill-[#bfae7a]" : "opacity-30"}`} />
                ))}
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
