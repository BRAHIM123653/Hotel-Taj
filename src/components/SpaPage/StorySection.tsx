"use client";

import React from "react";
import { motion } from "framer-motion";
import type { ElementType } from "react";
import type { IconType } from "react-icons";
import { GiLotusFlower, GiMeditation, GiBeard, GiShower } from "react-icons/gi";
import { FaSpa, FaHands, FaSmileBeam } from "react-icons/fa";
import { MdSelfImprovement } from "react-icons/md";
import { TbMassage } from "react-icons/tb";

// تعريف نوع العنصر في المصفوفة
interface StoryItem {
  title: string;
  desc: string;
  extra: string;
  tags: string[];
  img: string;
  icon: IconType;
  color: string;
}


const stories: StoryItem[] = [
  {
    title: "Essence of the Spa",
    desc: "A curated blend of essential oils, flowers, and natural ingredients to awaken your senses and prepare your body for relaxation.",
    extra: "Our philosophy emphasizes the harmony of body, mind, and soul, ensuring every guest experiences rejuvenation. Soft music and calming aromas enhance the ambiance.",
    tags: ["Aromatherapy", "Natural Oils", "Calm"],
    img: "/icons/spa7.jpg",
    icon: GiLotusFlower,
    color: "from-purple-400 to-pink-400",
  },
  {
    title: "Facial Treatments",
    desc: "Expert facial care for women using premium products, designed to rejuvenate, brighten, and revitalize the skin.",
    extra: "Includes deep cleansing, hydration, and relaxing facial massage to leave your skin glowing and youthful. Advanced techniques tailored to your skin type.",
    tags: ["Hydration", "Brightening", "Relaxing"],
    img: "/icons/spa1.jpg",
    icon: FaSmileBeam,
    color: "from-pink-400 to-purple-400",
  },
  {
    title: "Advanced Skincare",
    desc: "Specialized facials for women, combining modern techniques with luxurious ingredients for flawless skin.",
    extra: "Treatments are customized using cutting-edge technology and natural extracts. Ideal for rejuvenation and long-lasting radiance.",
    tags: ["Luxury", "Technology", "Flawless Skin"],
    img: "/icons/spa10.svg",
    icon: GiMeditation,
    color: "from-purple-300 to-indigo-400",
  },
  {
    title: "Yoga & Mindfulness",
    desc: "Holistic sessions with guided yoga to enhance flexibility, reduce stress, and bring balance to body and mind.",
    extra: "Experience meditation, breathing exercises, and posture guidance to restore inner peace and vitality. Suitable for all levels.",
    tags: ["Balance", "Flexibility", "Meditation"],
    img: "/icons/spa12.svg",
    icon: MdSelfImprovement,
    color: "from-yellow-300 to-pink-400",
  },
  {
    title: "Massage Therapy",
    desc: "Professional massage treatments that relieve tension, promote circulation, and provide deep relaxation.",
    extra: "Using signature techniques and natural oils, we target stress points and muscle tension for full-body rejuvenation.",
    tags: ["Relaxing", "Circulation", "Deep Tissue"],
    img: "/icons/spa14.svg",
    icon: TbMassage,
    color: "from-pink-300 to-purple-400",
  },
  {
    title: "Men's Grooming",
    desc: "Tailored facial and grooming treatments for men using high-quality products for a refreshed and energized look.",
    extra: "Includes beard care, cleansing facials, and relaxing treatments designed specifically for men. Feel confident and rejuvenated.",
    tags: ["Beard Care", "Facial", "Energy Boost"],
    img: "/icons/spa8.svg",
    icon: GiBeard,
    color: "from-indigo-400 to-purple-400",
  },
  {
    title: "Post-Bath Relaxation",
    desc: "Gentle care routines after bathing, hydrating the skin and preparing the body for ultimate comfort.",
    extra: "Enjoy hydrating rituals, soothing body oils, and calming aromatherapy to enhance relaxation.",
    tags: ["Hydration", "Calm", "Aromatherapy"],
    img: "/icons/spa9.svg",
    icon: GiShower,
    color: "from-purple-200 to-pink-300",
  },
  {
    title: "Yoga for Men",
    desc: "Personalized yoga sessions for men to improve strength, flexibility, and overall wellness.",
    extra: "Guided exercises and breathing techniques help men achieve peak performance and mental clarity. Focus on endurance and posture.",
    tags: ["Strength", "Flexibility", "Wellness"],
    img: "/icons/spa13.svg",
    icon: FaSpa,
    color: "from-purple-300 to-indigo-400",
  },
];

export default function StorySection() {
  return (
    <section className="relative py-28 px-8 lg:px-24 bg-gradient-to-b from-[#faf5ff] via-[#f8f0ff] to-[#f3e9ff] text-gray-900">
      {/* العنوان */}
      <motion.h2
        className="text-4xl md:text-5xl font-extrabold text-center mb-16
                   bg-gradient-to-r from-purple-600 via-pink-500 to-purple-400
                   bg-clip-text text-transparent"
        initial={{ opacity: 0, y: 40 }}
        whileInView={{ opacity: 1, y: 0 }}
        transition={{ duration: 1 }}
      >
        Our Story
      </motion.h2>

      <div className="flex flex-col gap-28">
        {stories.map((story, idx) => {
          const isEven = idx % 2 === 0;
          const Icon = story.icon as React.ComponentType<{ className?: string }>;


          return (
            <motion.div
              key={idx}
              className={`flex flex-col lg:flex-row items-center gap-12 ${
                isEven ? "lg:flex-row" : "lg:flex-row-reverse"
              }`}
              initial={{ opacity: 0, y: 50 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 1, delay: idx * 0.3 }}
            >
              {/* الصورة مع تأثير Hover */}
              <motion.div
                className="flex-1 relative rounded-3xl overflow-hidden shadow-2xl border border-white/40"
                whileHover={{ scale: 1.04 }}
              >
                <img
                  src={story.img}
                  alt={story.title}
                  className="w-full object-cover rounded-3xl transition-transform duration-500"
                />
                <div className="absolute inset-0 rounded-3xl bg-gradient-to-t from-purple-300/10 to-transparent" />
              </motion.div>

              {/* النصوص */}
              <div className="flex-1 space-y-6 max-w-xl">
                {/* أيقونة وعنوان */}
                <motion.div className="flex items-center gap-4">
                  <div
                    className={`p-3 rounded-full bg-gradient-to-r ${story.color} text-white transition-transform duration-300 hover:scale-110`}
                  >
                    <Icon className="w-7 h-7" />
                  </div>
                  <motion.h3
                    className="text-3xl md:text-4xl font-extrabold text-gray-900"
                    initial={{ opacity: 0, x: -20 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    transition={{ duration: 0.8, delay: 0.2 }}
                  >
                    {story.title}
                  </motion.h3>
                </motion.div>

                {/* الوصف الأساسي */}
                <motion.p
                  className="text-lg md:text-xl text-gray-700 leading-relaxed"
                  initial={{ opacity: 0, x: -20 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  transition={{ duration: 0.8, delay: 0.4 }}
                >
                  {story.desc}
                </motion.p>

                {/* الوصف الإضافي */}
                <motion.p
                  className="text-md md:text-lg text-gray-500 leading-relaxed italic"
                  initial={{ opacity: 0, x: -20 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  transition={{ duration: 0.8, delay: 0.6 }}
                >
                  {story.extra}
                </motion.p>

                {/* العلامات */}
                <div className="flex flex-wrap gap-3 mt-2">
                  {story.tags.map((tag, i) => (
                    <motion.span
                      key={i}
                      className="px-3 py-1 bg-gradient-to-r from-purple-300 via-pink-300 to-purple-400 text-white rounded-full text-sm font-medium shadow-sm"
                      whileHover={{ scale: 1.05 }}
                    >
                      {tag}
                    </motion.span>
                  ))}
                </div>
              </div>
            </motion.div>
          );
        })}
      </div>
    </section>
  );
}
