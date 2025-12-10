import React from "react";
import { motion, useScroll, useTransform } from "framer-motion";
import { fadeUp } from "./motionVariants";
import { Sparkles } from "lucide-react";

export const TimelineSection: React.FC = () => {
  const timeline = [
    {
      year: "2017",
      title: "The Beginning",
      desc:
        "The idea of Hotel Taj was born — a warm, welcoming space built on genuine hospitality, comfort, and timeless character. A foundation shaped with dedication and simplicity.",
      image:
        "https://res.cloudinary.com/dwirflzyg/image/upload/v1765289243/2-2017_uxhniu.webp",
    },
    {
      year: "2019",
      title: "Growing Beyond Borders",
      desc:
        "Our journey continued with expansion into new regions, connecting travelers through reliable service, cultural appreciation, and authentic experiences.",
      image:
        "https://res.cloudinary.com/dwirflzyg/image/upload/v1765289244/2019_qzcrrv.webp",
    },
    {
      year: "2021",
      title: "Celebrating Moroccan Heritage",
      desc:
        "We embraced the rich beauty of Moroccan culture — blending traditional craftsmanship, intricate patterns, warm colors, and authentic architectural elements to create a timeless experience inspired by the spirit of Morocco.",
      image:
        "https://res.cloudinary.com/dwirflzyg/image/upload/v1765289248/2021_fkqdzr.webp",
    },

    {
      year: "2024",
      title: "Industry Recognition",
      desc:
        "Hotel Taj earned recognition for consistent quality, thoughtful service, and dedication to guest satisfaction — a meaningful milestone in our evolution.",
      image:
        "https://res.cloudinary.com/dwirflzyg/image/upload/v1765289241/2024_okovoi.webp",
    },
    {
      year: "2025",
      title: "Grand Opening",
      desc:
        "We opened our new hotel location, welcoming guests with a fresh, comfortable atmosphere and thoughtful services designed to improve every stay. A new step forward in our growing journey.",
      image:
        "https://res.cloudinary.com/dwirflzyg/image/upload/v1765289242/2025_qqmimg.webp",
    },

  ];

  

  const { scrollYProgress } = useScroll();
  const y1 = useTransform(scrollYProgress, [0, 1], ["0%", "10%"]);

  return (
    <section className="relative overflow-hidden py-32 bg-gradient-to-b from-sky-50 to-white dark:from-slate-950 dark:to-slate-900">
      {/* Decorative Background */}
      <motion.div
        style={{ y: y1 }}
        className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,rgba(56,189,248,0.08),transparent_70%)] pointer-events-none"
      />
      <div className="absolute inset-0 bg-[url('https://www.transparenttextures.com/patterns/cubes.png')] opacity-10 dark:opacity-5 pointer-events-none" />

      <div className="relative z-10 max-w-6xl mx-auto px-6">
        {/* Section Header */}
        <motion.div
          variants={fadeUp}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          className="text-center mb-20"
        >
          <div className="flex justify-center items-center gap-3 mb-4">
            <Sparkles className="text-sky-500 w-6 h-6 animate-pulse" />
            <span className="uppercase tracking-[0.3em] text-sky-600 font-semibold text-sm">
              Our Legacy
            </span>
            <Sparkles className="text-sky-500 w-6 h-6 animate-pulse" />
          </div>

          <h2 className="text-3xl sm:text-4xl md:text-5xl font-extrabold bg-clip-text text-transparent bg-gradient-to-r from-sky-600 via-blue-500 to-cyan-400 dark:from-sky-400 dark:via-blue-300 dark:to-cyan-200">
            The Journey of Excellence
          </h2>
          <p className="mt-4 text-slate-600 dark:text-slate-300 max-w-2xl mx-auto leading-relaxed">
            A timeless evolution of design, passion, and innovation that defines
            the art of luxury hospitality.
          </p>
        </motion.div>

        {/* Timeline Content */}
        <div className="relative">
          {/* Central vertical glowing line */}
          <div className="absolute left-1/2 top-0 bottom-0
            w-[2px] sm:w-[3px]
            bg-gradient-to-b from-sky-400 via-blue-300 to-transparent
            rounded-full transform -translate-x-1/2 opacity-70"
          />


          {timeline.map((item, i) => (
            <motion.div
              key={i}
              variants={fadeUp}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true }}
              className={`relative flex flex-col md:flex-row items-center mb-16 sm:mb-20 md:mb-24
                scale-[0.85] sm:scale-[0.9] md:scale-100
                origin-center
                ${                
                  i % 2 === 0 ? "md:flex-row-reverse" : ""
              }`}
            >
              {/* Image Card */}
              <motion.div
                className="md:w-1/2 rounded-3xl overflow-hidden shadow-2xl bg-white/10 backdrop-blur-lg border border-sky-100/30 dark:border-slate-800/30"
              >
                <img
                  src={item.image}
                  alt={item.title}
                  className="object-cover w-full h-36 sm:h-48 md:h-80"
                />
              </motion.div>

              {/* Text Content */}
              <div
                className={`md:w-1/2 px-4 sm:px-6 md:px-12 mt-6 md:mt-0 ${
                  i % 2 === 0 ? "text-left md:text-right" : "text-left md:text-left"
                }`}
              >
                <motion.h3 className="text-xl sm:text-2xl font-bold text-sky-700 dark:text-sky-400">
                  {item.year}
                </motion.h3>
                <motion.h4 className="text-lg sm:text-xl font-semibold mt-2 text-slate-800 dark:text-white">
                  {item.title}
                </motion.h4>
                <p className="mt-3 text-sm sm:text-base text-slate-600 dark:text-slate-300 leading-relaxed">
                  {item.desc}
                </p>
              </div>

              {/* Connection Dot */}
              <div className="absolute left-1/2 -translate-x-1/2
                w-3 h-3 sm:w-4 sm:h-4 md:w-5 md:h-5
                rounded-full bg-sky-500 
                shadow-[0_0_15px_rgba(56,189,248,0.6)]
                border-2 sm:border-3 md:border-4 
                border-white dark:border-slate-950"
              />

            </motion.div>
          ))}
        </div>
      </div>

      {/* Subtle Parallax Gradient Overlay */}
      <motion.div
        style={{ y: y1 }}
        className="absolute inset-x-0 bottom-0 h-64 bg-gradient-to-t from-white dark:from-slate-950 to-transparent pointer-events-none"
      />
    </section>
  );
};
