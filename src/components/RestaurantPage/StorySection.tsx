"use client";
import React from "react";
import { motion } from "framer-motion";
import { Flame, Leaf, Sparkles, Heart } from "lucide-react";

const storyData = [
  {
    icon: <Flame className="w-10 h-10 text-pink-500" />,
    img: "https://res.cloudinary.com/dwirflzyg/image/upload/v1765298084/chef4_b9kymd.svg",
    title: "Where It All Began",
    text: `
      In a small kitchen filled with dreams, passion met creativity — crafting flavors that would one day ignite hearts and palates alike.
      Our founder believed that food was more than nourishment; it was a story, a piece of art on every plate.
      From late-night experiments to early-morning inspirations, this humble beginning sparked a culinary philosophy built on innovation and love.
    `,
  },
  {
    icon: <Sparkles className="w-10 h-10 text-amber-500" />,
    img: "https://res.cloudinary.com/dwirflzyg/image/upload/v1765298085/chef5_bmbahb.svg",
    title: "An Experience Beyond Taste",
    text: `
      Dining with us is not just about eating; it’s about feeling, seeing, and connecting.
      Every color, every note of aroma, every texture is carefully orchestrated to tell a story that transcends the palate.
      We believe true flavor touches the soul — and every guest becomes part of that story.
    `,
  },
  {
    icon: <Leaf className="w-10 h-10 text-emerald-500" />,
    img: "https://res.cloudinary.com/dwirflzyg/image/upload/v1765298083/chef3_bhpcup.svg",
    title: "Artistry on Every Plate",
    text: `
      We draw inspiration from around the world — from the bustling markets of Tokyo to the quiet vineyards of Tuscany.
      Our chefs merge global techniques with local ingredients, creating dishes that feel both familiar and astonishing.
      Each plate is a masterpiece, designed to engage all your senses with precision and heart.
    `,
  },
  {
    icon: <Heart className="w-10 h-10 text-rose-500" />,
    img: "https://res.cloudinary.com/dwirflzyg/image/upload/v1765298082/chef1_sx9evq.svg",
    title: "Made With Love",
    text: `
      Every dish is an act of care — a reflection of the warmth we pour into every detail.
      From sourcing the freshest produce to perfecting the final presentation, we cook with emotion, not just skill.
      Because food made with love has a power no technique can replicate.
    `,
  },
];

const fadeUp = {
  hidden: { opacity: 0, y: 40 },
  visible: { opacity: 1, y: 0 },
};

const StorySection = () => {
  return (
    <section className="relative bg-white py-28 px-6 flex flex-col items-center">
      {/* العنوان الرئيسي */}
      <motion.h2
        variants={fadeUp}
        initial="hidden"
        whileInView="visible"
        transition={{ duration: 0.6 }}
        className="text-5xl md:text-6xl font-extrabold text-center mb-20 
          bg-gradient-to-r from-pink-600 via-purple-700 to-fuchsia-700 bg-clip-text text-transparent"
      >
        Our Culinary Journey
      </motion.h2>

      {/* الفقرات */}
      <div className="flex flex-col gap-28 w-full max-w-7xl">
        {storyData.map((item, index) => (
          <motion.div
            key={index}
            className={`flex flex-col md:flex-row items-center gap-12 ${
              index % 2 !== 0 ? "md:flex-row-reverse" : ""
            }`}
            initial={{ opacity: 0, x: index % 2 !== 0 ? 60 : -60 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.7 }}
          >
            {/* الصورة */}
            <div className="flex-1 flex justify-center">
              <img
                src={item.img}
                alt={item.title}
                className="w-[300px] md:w-[380px] lg:w-[430px] transition-transform duration-500 hover:scale-105"
              />
            </div>

            {/* النصوص والأيقونة */}
            <div className="flex-1">
              <div className="flex items-center gap-3 mb-4">
                <motion.div
                  whileHover={{ scale: 1.15 }}
                  transition={{ duration: 0.3 }}
                >
                  {item.icon}
                </motion.div>
                <h3 className="text-3xl md:text-4xl font-semibold text-gray-900">
                  {item.title}
                </h3>
              </div>

              <motion.p
                variants={fadeUp}
                initial="hidden"
                whileInView="visible"
                transition={{ duration: 0.7 }}
                className="text-gray-600 text-lg leading-relaxed max-w-xl whitespace-pre-line hover:text-gray-800 transition-colors duration-300"
              >
                {item.text}
              </motion.p>
            </div>
          </motion.div>
        ))}
      </div>

      {/* خط زخرفي بسيط */}
      <motion.div
        initial={{ width: 0, opacity: 0 }}
        whileInView={{ width: "50%", opacity: 1 }}
        transition={{ duration: 0.7 }}
        className="mt-24 h-[2px] bg-gradient-to-r from-transparent via-gray-300 to-transparent"
      />
    </section>
  );
};

export default StorySection;
