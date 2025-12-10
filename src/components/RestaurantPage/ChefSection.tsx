"use client";
import React from "react";
import { motion } from "framer-motion";
import { Star, Heart, Crown, Award, Clock, Zap } from "lucide-react";

const chefs = [
  {
    name: "Gordon Ramsay",
    role: "Head Chef",
    experience: "15 years",
    img: "https://res.cloudinary.com/dwirflzyg/image/upload/v1765211761/chef_k8jvlu.webp",
    specialties: ["Fine Dining", "Seafood", "Grill"],
  },
  {
    name: "Christina Wilson",
    role: "Sous Chef",
    experience: "10 years",
    img: "https://res.cloudinary.com/dwirflzyg/image/upload/v1765211762/chef1_unbvwr.webp",
    specialties: ["Pastry", "Desserts", "Fusion Cuisine"],
  },
  {
    name: "Massimo Bottura",
    role: "Executive Chef",
    experience: "20 years",
    img: "https://res.cloudinary.com/dwirflzyg/image/upload/v1765211763/chef2_ckgeia.webp",
    specialties: ["Italian", "Modern Art Cuisine", "Gourmet"],
  },
  {
    name: "Ana Roš",
    role: "Chef de Cuisine",
    experience: "12 years",
    img: "https://res.cloudinary.com/dwirflzyg/image/upload/v1765211764/chef3_a06uab.webp",
    specialties: ["Local Ingredients", "Innovative Cuisine", "Sustainability"],
  },
];

export default function ChefSection() {
  return (
    <section className="relative w-full py-16 sm:py-20 bg-gradient-to-b from-white via-gray-50 to-gray-100 flex flex-col items-center px-4 sm:px-6 lg:px-12">
      
      {/* عنوان القسم */}
      <motion.h2
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8 }}
        className="text-3xl sm:text-4xl md:text-5xl font-extrabold text-center mb-12 sm:mb-16 bg-gradient-to-r from-purple-700 via-pink-600 to-amber-400 bg-clip-text text-transparent drop-shadow-md"
      >
        Meet Our Chefs
      </motion.h2>

      {/* شبكة البطاقات: بطاقتين لكل صف على جميع الشاشات الصغيرة، 3 على lg */}
      <div className="grid grid-cols-2 sm:grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-6 lg:gap-8 w-full max-w-6xl">
        {chefs.map((chef, i) => (
          <motion.div
            key={i}
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            whileHover={{ scale: 1.03 }}
            transition={{ duration: 0.5, delay: i * 0.1 }}
            className="relative group rounded-2xl overflow-hidden shadow-md bg-white border border-gray-200 cursor-pointer"
          >
            {/* صورة الطاهي */}
            <div className="relative w-full h-56 sm:h-64 overflow-hidden">
              <img
                src={chef.img}
                alt={chef.name}
                className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
              />
            </div>

            {/* معلومات الطاهي */}
            <div className="p-3 sm:p-4 flex flex-col gap-2">
              <h3 className="text-base sm:text-lg font-bold text-gray-900">{chef.name}</h3>
              <p className="text-gray-500 text-xs sm:text-sm italic">{chef.role}</p>
              <div className="flex items-center gap-2 text-gray-600 text-xs sm:text-sm mt-1">
                <Clock className="w-3 h-3 sm:w-4 sm:h-4" />
                {chef.experience}
              </div>

              {/* تخصصات */}
              <div className="flex flex-wrap gap-1 sm:gap-2 mt-2">
                {chef.specialties.map((spec, idx) => (
                  <span
                    key={idx}
                    className="flex items-center gap-1 text-[9px] sm:text-xs px-2 py-1 bg-purple-100 text-purple-700 rounded-full font-medium"
                  >
                    <Zap className="w-2 h-2 sm:w-3 sm:h-3" /> {spec}
                  </span>
                ))}
              </div>

              {/* أيقونات تقييم واحتراف */}
              <div className="flex flex-wrap items-center gap-2 sm:gap-3 mt-2 text-xs sm:text-sm">
                <div className="flex items-center gap-1 text-yellow-400">
                  <Star className="w-3 h-3 sm:w-4 sm:h-4" />
                  4.{Math.floor(Math.random() * 10)}
                </div>
                <div className="flex items-center gap-1 text-red-500">
                  <Heart className="w-3 h-3 sm:w-4 sm:h-4" />
                  {Math.floor(Math.random() * 500)} Likes
                </div>
                <Crown className="w-4 h-4 sm:w-5 sm:h-5 text-purple-700" />
                <Award className="w-4 h-4 sm:w-5 sm:h-5 text-yellow-500" />
              </div>
            </div>
          </motion.div>
        ))}
      </div>
    </section>
  );
}
