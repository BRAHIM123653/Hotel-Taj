"use client";
import React, { useEffect, useState } from "react";
import { motion, Variants } from "framer-motion";
import { Users, Coffee, Star } from "lucide-react";

const stats = [
  { icon: Users, value: 1245, label: "Daily Guests" },
  { icon: Coffee, value: 3560, label: "Dishes Served" },
  { icon: Star, value: 4.8, label: "Avg Rating" },
];

const fadeUp: Variants = {
  hidden: { opacity: 0, y: 40 },
  show: (i: number = 0) => ({
    opacity: 1,
    y: 0,
    transition: { delay: i * 0.2, duration: 0.8, ease: [0.25, 0.1, 0.25, 1] },
  }),
};

const AnimatedNumber = ({ value }: { value: number }) => {
  const [count, setCount] = useState(0);

  useEffect(() => {
    let start = 0;
    const end = value;
    const duration = 1200;
    const increment = end / (duration / 16); // تقريبا 60fps

    const counter = setInterval(() => {
      start += increment;
      if (start >= end) {
        start = end;
        clearInterval(counter);
      }
      setCount(Math.round(start * 10) / 10); // دقة عشرية واحدة
    }, 16);

    return () => clearInterval(counter);
  }, [value]);

  return <span>{count}</span>;
};

const RestaurantStats = () => {
  return (
    <section className="relative py-28 px-6 bg-gradient-to-b from-purple-50 to-white overflow-hidden">
      {/* زخارف خلفية فنية */}
      <div className="absolute inset-0 -z-10">
        <div className="absolute top-0 left-1/3 w-96 h-96 bg-purple-300/20 rounded-full blur-[140px] animate-pulse-slow" />
        <div className="absolute bottom-10 right-1/4 w-80 h-80 bg-pink-300/20 rounded-full blur-[120px] animate-pulse-slow" />
        <div className="absolute top-20 right-1/3 w-40 h-40 bg-yellow-200/10 rounded-full blur-[100px]" />
      </div>

      <motion.div
        initial="hidden"
        whileInView="show"
        viewport={{ once: true }}
        variants={fadeUp}
        className="text-center mb-20"
      >
        <h2 className="text-5xl md:text-6xl font-extrabold text-gray-900 mb-4">
          Restaurant Insights
        </h2>
        <p className="text-gray-600 max-w-2xl mx-auto leading-relaxed text-lg">
          Elegant statistics showing our restaurant's performance and guest satisfaction.
        </p>
      </motion.div>

      <div className="grid grid-cols-1 sm:grid-cols-3 gap-10 max-w-6xl mx-auto">
        {stats.map((stat, i) => {
          const Icon = stat.icon;
          return (
            <motion.div
              key={i}
              custom={i}
              variants={fadeUp}
              initial="hidden"
              whileInView="show"
              viewport={{ once: true }}
              className="bg-white rounded-3xl shadow-xl p-8 flex flex-col items-center justify-center gap-4 hover:scale-[1.03] transition-transform duration-500"
            >
              <div className="p-5 bg-gradient-to-tr from-purple-200 to-pink-200 rounded-full flex items-center justify-center">
                <Icon className="w-12 h-12 text-purple-700" />
              </div>
              <h3 className="text-4xl font-extrabold text-gray-900">
                <AnimatedNumber value={stat.value} />
              </h3>
              <p className="text-gray-600 text-center text-lg">{stat.label}</p>
              <div className="w-full h-2 bg-gray-200 rounded-full mt-4 overflow-hidden">
                <motion.div
                  initial={{ width: 0 }}
                  animate={{ width: `${(Number(stat.value) / 5000) * 100}%` }}
                  transition={{ duration: 1.2, ease: "easeOut" }}
                  className="h-2 bg-gradient-to-r from-purple-500 to-pink-500"
                />
              </div>
            </motion.div>
          );
        })}
      </div>
    </section>
  );
};

export default RestaurantStats;
