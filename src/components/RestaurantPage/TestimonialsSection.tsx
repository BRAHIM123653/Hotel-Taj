"use client";
import React from "react";
import { motion, Variants } from "framer-motion";
import { Star } from "lucide-react";

const testimonials = [
  {
    name: "Sophia L.",
    role: "Food Enthusiast",
    img: "/images/employees/user3.webp",
    feedback:
      "Absolutely divine! Every dish was a masterpiece of flavor and presentation.",
    rating: 5,
  },
  {
    name: "James K.",
    role: "Gourmet Critic",
    img: "/images/employees/user5.webp",
    feedback:
      "A luxurious culinary experience — the flavors, textures, and ambiance were perfect.",
    rating: 4.8,
  },
  {
    name: "Laila M.",
    role: "Traveler & Blogger",
    img: "/images/employees/user6.webp",
    feedback:
      "I’ve never tasted anything like this. The attention to detail is impeccable.",
    rating: 4.9,
  },
];

// حركة لطيفة للبطاقات
const fadeUp: Variants = {
  hidden: { opacity: 0, y: 30 },
  show: (i: number = 0) => ({
    opacity: 1,
    y: 0,
    transition: { delay: i * 0.2, duration: 0.7, ease: [0.25, 0.1, 0.25, 1] },
  }),
};

const TestimonialsSection = () => {
  return (
    <section className="relative py-28 px-6 bg-gradient-to-b from-white to-gray-50 overflow-hidden">
      {/* زخرفة خلفية بسيطة */}
      <div className="absolute inset-0 -z-10">
        <div className="absolute top-20 left-10 w-72 h-72 bg-pink-100/20 rounded-full blur-3xl" />
        <div className="absolute bottom-10 right-0 w-80 h-80 bg-purple-100/20 rounded-full blur-3xl" />
      </div>

      {/* عنوان القسم */}
      <motion.div
        initial="hidden"
        whileInView="show"
        viewport={{ once: true }}
        variants={fadeUp}
        className="text-center mb-20"
      >
        <h2 className="text-5xl md:text-6xl font-extrabold text-gray-900 mb-4">
          Guest Experiences
        </h2>
        <p className="text-gray-600 max-w-2xl mx-auto leading-relaxed text-lg">
          Delightful moments captured in words — discover why our guests love us.
        </p>
      </motion.div>

      {/* بطاقات الشهادات */}
      <div className="grid grid-cols-2 sm:grid-cols-2 md:grid-cols-3 gap-4 sm:gap-6 max-w-6xl mx-auto">
  {testimonials.map((testimonial, i) => (
    <motion.div
      key={i}
      custom={i}
      variants={fadeUp}
      initial="hidden"
      whileInView="show"
      viewport={{ once: true }}
      className="bg-white rounded-3xl shadow-xl p-4 sm:p-6 flex flex-col gap-4 hover:scale-105 hover:shadow-2xl transition-transform duration-500"
    >
      <div className="flex items-center gap-4">
        <img
          src={testimonial.img}
          alt={testimonial.name}
          className="w-14 h-14 sm:w-16 sm:h-16 rounded-full object-cover border-2 border-gradient-to-r from-pink-300 via-purple-300 to-indigo-300 p-0.5"
        />
        <div>
          <h4 className="font-semibold text-gray-900 text-base sm:text-lg">
            {testimonial.name}
          </h4>
          <span className="text-xs sm:text-sm text-gray-500">
            {testimonial.role}
          </span>
        </div>
      </div>

      <p className="text-gray-700 leading-relaxed flex-1 text-xs sm:text-sm">
        {testimonial.feedback}
      </p>

      <div className="flex items-center gap-1 mt-2">
        {Array.from({ length: Math.round(testimonial.rating) }).map(
          (_, idx) => (
            <Star key={idx} className="w-4 h-4 text-yellow-400" />
          )
        )}
      </div>
    </motion.div>
  ))}
</div>

    </section>
  );
};

export default TestimonialsSection;
