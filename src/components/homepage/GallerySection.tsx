import React, {useEffect, useState} from "react";
import { motion } from "framer-motion";
import { Sparkles } from "lucide-react";

const galleryImages = [
  "https://res.cloudinary.com/dwirflzyg/image/upload/v1765201973/spa5_z6cnn3.webp",
  "https://res.cloudinary.com/dwirflzyg/image/upload/v1765201442/rooms2_rujscq.webp",
  "https://res.cloudinary.com/dwirflzyg/image/upload/v1765202213/16_h30o1c.webp",
  "https://res.cloudinary.com/dwirflzyg/image/upload/v1765202228/lounge7_xtobpy.webp",
  "https://res.cloudinary.com/dwirflzyg/image/upload/v1765202254/OIG7_okbwj0.webp",
  "https://res.cloudinary.com/dwirflzyg/image/upload/v1765202268/fitness5_bny8sa.webp",
];

export default function GallerySection() {


    // === 👇 منطق عرض 3 بطاقات فقط في الهاتف 👇 ===
  const [showMore, setShowMore] = useState(false);
  const [isMobile, setIsMobile] = useState(false);

  useEffect(() => {
    const checkScreen = () => {
      setIsMobile(window.innerWidth < 768);
    };
    checkScreen();
    window.addEventListener("resize", checkScreen);
    return () => window.removeEventListener("resize", checkScreen);
  }, []);

  const displayedgalleryImages = isMobile && !showMore ? galleryImages.slice(0, 3) : galleryImages;

  return (
    <section
      id="gallery"
      className="relative py-28 overflow-hidden transition-all duration-700
                 bg-gradient-to-b from-white/80 via-gray-100/60 to-white/80 text-gray-800
                 dark:from-black/95 dark:via-gray-900/90 dark:to-black/95 dark:text-yellow-100"
    >
      {/* 🎥 خلفية فيديو ناعمة */}
      <video
        className="absolute inset-0 w-full h-full object-cover opacity-25"
        src="https://cdn.coverr.co/videos/coverr-hotel-pool-1803/1080p.mp4"
        autoPlay
        loop
        muted
      />

      {/* ✨ تأثيرات لونية مشابهة لـ RestaurantSection */}
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,rgba(56,189,248,0.08),transparent)] blur-[150px]" />

      {/* 🏛️ المحتوى */}
      <div className="relative z-10 container mx-auto px-8 text-center">
        {/* العنوان */}
        <motion.h2
          initial={{ opacity: 0, y: 80 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 1 }}
          className="text-6xl font-extrabold mb-6 
                     bg-gradient-to-r from-blue-600 via-cyan-500 to-blue-700
                     dark:from-yellow-400 dark:via-yellow-300 dark:to-yellow-500
                     bg-clip-text text-transparent drop-shadow-[0_2px_8px_rgba(59,130,246,0.3)]"
        >
          Hotel Taj Showcase
        </motion.h2>

        {/* الوصف */}
        <motion.p
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          transition={{ delay: 0.3, duration: 1 }}
          className="text-gray-600 dark:text-gray-300 max-w-2xl mx-auto mb-16 text-lg leading-relaxed"
        >
          Discover a collection of refined beauty — from exquisite interiors to breathtaking sunsets, each image captures a sense of calm and timeless sophistication.
        </motion.p>

        {/* 🖼️ شبكة الصور */}
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-12">
          {displayedgalleryImages.map((src, i) => (
            <motion.div
              key={i}
              initial={isMobile ? {} : { opacity: 0, y: 50 }}
              whileInView={isMobile ? {} : { opacity: 1, y: 0 }}
              transition={isMobile ? {} : { duration: 0.8, delay: i * 0.15 }}
              whileHover={isMobile ? {} : {
                scale: 1.05,
                boxShadow: "0 0 50px rgba(56,189,248,0.4)",
              }}
              className="relative overflow-hidden rounded-3xl 
                        shadow-[0_0_40px_rgba(56,189,248,0.25)] 
                        group cursor-pointer bg-white/5 dark:bg-black/40 backdrop-blur-xl"
            >
              <motion.img
                src={src}
                loading="lazy"
                decoding="async"
                alt={`Gallery image ${i + 1}`}
                className={`w-full h-80 object-cover transition-transform duration-700 ${
                  !isMobile ? "group-hover:scale-110 group-hover:brightness-110" : ""
                }`}
              />
              <div className={`absolute inset-0 bg-gradient-to-t from-black/70 via-black/20 to-transparent opacity-60 transition-all ${
                !isMobile ? "group-hover:opacity-30" : ""
              }`} />

              {/* ✨ أيقونة التألق */}
              {!isMobile && (
                <motion.div
                  initial={{ opacity: 0, y: 20 }}
                  whileHover={{ opacity: 1, y: 0 }}
                  className="absolute bottom-5 right-5 text-blue-400 drop-shadow-lg"
                >
                  <Sparkles size={28} />
                </motion.div>
              )}
            </motion.div>

          ))}
        </div>


        {/* زر عرض المزيد للهواتف فقط */}
        {isMobile && !showMore && (
          <button
            onClick={() => setShowMore(true)}
            className="mt-6 px-6 py-2 bg-blue-600 text-white rounded-full text-sm shadow-lg"
          >
            More
          </button>
        )}

        {/* زر عرض أقل */}
        {isMobile && showMore && (
          <button
            onClick={() => setShowMore(false)}
            className="mt-6 px-6 py-2 bg-gray-600 text-white rounded-full text-sm shadow-lg"
          >
           Less
          </button>
        )}


        {/* ⚜️ اقتباس ختامي */}
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.6, duration: 1 }}
          className="mt-20 italic text-lg text-blue-500/80 max-w-xl mx-auto"
        >
          “Luxury is not about what you see — it's about how it makes you feel.”
        </motion.div>

        {/* 🌟 زر التصفح الكامل */}
        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          transition={{ delay: 0.8 }}
          className="mt-12"
        >
          <motion.a
            href="#more-gallery"
            whileHover={{
              scale: 1.1,
              boxShadow: "0 0 50px rgba(56,189,248,0.8)",
            }}
            className="inline-block bg-gradient-to-r from-blue-500 to-cyan-400 text-white px-10 py-4 rounded-full font-semibold tracking-wide shadow-lg transition-all"
          >
            Explore Full Gallery
          </motion.a>
        </motion.div>

        {/* ✨ خط زخرفي */}
        <motion.div
          initial={{ width: 0 }}
          whileInView={{ width: "100%" }}
          transition={{ duration: 1.5 }}
          className="mt-20 h-[2px] bg-gradient-to-r from-transparent via-blue-400 to-transparent 
                     shadow-[0_0_30px_rgba(59,130,246,0.8)]"
        />
      </div>
    </section>
  );
}
