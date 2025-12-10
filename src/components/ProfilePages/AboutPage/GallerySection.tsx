// src/components/ProfilePages/GallerySection.tsx
import React from "react";
import { motion } from "framer-motion";

const GallerySection: React.FC = () => {
  const images = [
    { src: "https://res.cloudinary.com/dwirflzyg/image/upload/v1765211718/lounge3_gdyd5v.webp", label: "Grand Entrance" },
    { src: "https://res.cloudinary.com/dwirflzyg/image/upload/v1765211719/lounge5_gypf5w.webp", label: "Lobby & Art Hall" },
    { src: "https://res.cloudinary.com/dwirflzyg/image/upload/v1765211725/lounge10_hxmyut.webp", label: "Infinity Pool" },
    { src: "https://res.cloudinary.com/dwirflzyg/image/upload/v1765211721/lounge6_vyfi3x.webp", label: "Luxury Spa" },
    { src: "https://res.cloudinary.com/dwirflzyg/image/upload/v1765211739/fitness_exlqry.webp", label: "Gourmet Dining" },
    { src: "https://res.cloudinary.com/dwirflzyg/image/upload/v1765211672/2_stzgeq.webp", label: "Moroccan Tea Ceremony" },
    { src: "https://res.cloudinary.com/dwirflzyg/image/upload/v1765211624/hot1_wblrgw.webp", label: "Secret Garden" },
    { src: "https://res.cloudinary.com/dwirflzyg/image/upload/v1765211561/spa3_hzpek3.webp", label: "Architectural Details" },
    { src: "https://res.cloudinary.com/dwirflzyg/image/upload/v1765211766/user1_jj3z1r.webp", label: "Deluxe Room" },
  ];

  return (
    <section className="relative max-w-7xl mx-auto px-6 lg:px-8 py-20">
      {/* 🌟 العنوان */}
      <motion.h2
        initial={{ opacity: 0, y: 30 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.8, ease: "easeOut" }}
        className="text-3xl sm:text-4xl md:text-5xl font-bold text-center mb-14"
      >
        <span className="bg-gradient-to-r from-emerald-600 via-cyan-500 to-sky-400 bg-clip-text text-transparent">
          Moments of Lalla Fortune
        </span>
      </motion.h2>

      {/* 🖼️ شبكة الصور بشكل متناسق */}
      <div
        className="
          grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3
          gap-6 auto-rows-[200px] sm:auto-rows-[240px] md:auto-rows-[280px]
        "
      >
        {images.map((image, i) => {
          // كل ثالث صورة تكون كبيرة (تأخذ صفين)
          const isLarge = i % 3 === 0;

          return (
            <motion.figure
              key={i}
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{
                delay: i * 0.05,
                duration: 0.6,
                ease: "easeOut",
              }}
              whileHover={{ scale: 1.02 }}
              className={`relative overflow-hidden rounded-3xl group shadow-xl ${
                isLarge ? "lg:row-span-2" : "row-span-1"
              }`}
            >
              {/* الصورة */}
              <motion.img
                src={image.src}
                alt={image.label}
                loading="lazy"
                className="w-full h-full object-cover rounded-3xl transition-transform duration-700 ease-out group-hover:scale-105"
              />

              {/* التدرج اللوني */}
              <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-black/20 to-transparent opacity-70 group-hover:opacity-80 transition-opacity duration-500" />

              {/* التوهج حول الصورة */}
              <motion.div
                className="absolute inset-0 rounded-3xl border border-emerald-400/30 group-hover:border-cyan-300/70 blur-[1.5px] group-hover:blur-[4px] transition-all duration-700"
                animate={{
                  boxShadow: [
                    "0 0 0px rgba(0,255,200,0.0)",
                    "0 0 20px rgba(0,255,200,0.3)",
                    "0 0 0px rgba(0,255,200,0.0)",
                  ],
                }}
                transition={{
                  duration: 3,
                  repeat: Infinity,
                  ease: "easeInOut",
                }}
              />

              {/* العنوان على الصورة */}
              {image.label && (
                <motion.figcaption
                  initial={{ opacity: 0, y: 20 }}
                  whileHover={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.4 }}
                  className="absolute bottom-4 left-4"
                >
                  <span className="px-4 py-1.5 text-sm font-medium rounded-full text-white bg-white/15 backdrop-blur-md shadow-lg">
                    {image.label}
                  </span>
                </motion.figcaption>
              )}
            </motion.figure>
          );
        })}
      </div>
    </section>
  );
};

export default GallerySection;
