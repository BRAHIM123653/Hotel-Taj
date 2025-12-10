"use client";
import React, { useEffect, useState } from "react";
import { motion, useAnimation, useInView } from "framer-motion";
import { Sparkles, Users, Heart, Droplets } from "lucide-react";

const stats = [
  {
    label: "Happy Clients",
    value: 3200,
    icon: <Users className="w-8 h-8 text-rose-400" />,
    suffix: "+",
  },
  {
    label: "Years of Experience",
    value: 12,
    icon: <Sparkles className="w-8 h-8 text-yellow-400" />,
    suffix: "y",
  },
  {
    label: "Signature Treatments",
    value: 45,
    icon: <Droplets className="w-8 h-8 text-cyan-400" />,
    suffix: "",
  },
  {
    label: "Satisfaction Rate",
    value: 98,
    icon: <Heart className="w-8 h-8 text-pink-500" />,
    suffix: "%",
  },
];

export default function SpaStats() {
  const controls = useAnimation();
  const [hasAnimated, setHasAnimated] = useState(false);
  const ref = React.useRef(null);
  const inView = useInView(ref, { once: true });

  useEffect(() => {
    if (inView && !hasAnimated) {
      controls.start("visible");
      setHasAnimated(true);
    }
  }, [inView, hasAnimated, controls]);

  const fadeUp = {
    hidden: { opacity: 0, y: 40 },
    visible: (i: number) => ({
      opacity: 1,
      y: 0,
      transition: { delay: i * 0.2, duration: 0.8 },
    }),
  };

  // Counter animation
  const AnimatedNumber = ({ value }: { value: number }) => {
    const [count, setCount] = useState(0);
    useEffect(() => {
      let start = 0;
      const end = value;
      const duration = 1500;
      const stepTime = 15;
      const increment = (end - start) / (duration / stepTime);
      const timer = setInterval(() => {
        start += increment;
        if (start >= end) {
          start = end;
          clearInterval(timer);
        }
        setCount(Math.floor(start));
      }, stepTime);
      return () => clearInterval(timer);
    }, [value]);
    return <>{count}</>;
  };

  return (
    <section
      ref={ref}
      className="relative py-24 px-6 overflow-hidden bg-gradient-to-b from-rose-50 via-white to-sky-50"
    >
      {/* خلفية فاخرة */}
      <div className="absolute inset-0 -z-10">
        <div className="absolute top-10 left-0 w-[25rem] h-[25rem] bg-pink-100/40 rounded-full blur-3xl" />
        <div className="absolute bottom-0 right-10 w-[30rem] h-[30rem] bg-cyan-100/40 rounded-full blur-3xl" />
      </div>

      <motion.div
        initial="hidden"
        animate={controls}
        variants={fadeUp}
        custom={0}
        className="text-center mb-16"
      >
        <h2 className="text-5xl md:text-6xl font-extrabold bg-gradient-to-r from-pink-400 to-cyan-400 bg-clip-text text-transparent mb-4">
          Our Achievements
        </h2>
        <p className="text-gray-600 text-lg max-w-2xl mx-auto">
          Reflecting years of dedication, passion, and serene perfection in every touch.
        </p>
      </motion.div>

      {/* شبكة الإحصائيات */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-10 max-w-6xl mx-auto">
        {stats.map((stat, i) => (
          <motion.div
            key={i}
            custom={i + 1}
            initial="hidden"
            animate={controls}
            variants={fadeUp}
            className="relative bg-white/80 backdrop-blur-lg rounded-3xl shadow-lg p-10 flex flex-col items-center text-center hover:shadow-2xl transition-all duration-500 group"
          >
            <div className="mb-6 transform group-hover:scale-110 transition-transform duration-500">
              {stat.icon}
            </div>
            <motion.div
              className="text-5xl font-extrabold bg-gradient-to-r from-pink-400 to-cyan-400 bg-clip-text text-transparent mb-3"
            >
              <AnimatedNumber value={stat.value} />
              {stat.suffix}
            </motion.div>
            <p className="text-gray-600 font-medium">{stat.label}</p>

            {/* تأثير لمعة عند التحويم */}
            <div className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-700 pointer-events-none">
              <div className="absolute inset-0 bg-gradient-to-tr from-pink-100/20 to-cyan-100/30 rounded-3xl blur-xl" />
            </div>
          </motion.div>
        ))}
      </div>
    </section>
  );
}
