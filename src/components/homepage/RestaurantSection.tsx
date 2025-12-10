import React, { useRef, useEffect, useState, memo } from "react";
import { motion } from "framer-motion";
import { UtensilsCrossed, Wine, Flame, Star } from "lucide-react";
import { useNavigate } from "react-router-dom"; 

const dishes = [
  {
    name: "Couscous",
    desc: "Traditional flavors infused with saffron and tender lamb — a royal touch of Morocco.",
    img: "https://res.cloudinary.com/dwirflzyg/image/upload/v1765201838/11_vbvysm.webp",
    icon: <Flame size={20} className="text-orange-400" />,
  },
  {
    name: "Vigetable Tagine",
    desc: "Freshly caught delicacies, elegantly served with citrus glaze and sea salt crystals.",
    img: "https://res.cloudinary.com/dwirflzyg/image/upload/v1765201757/2_om2t9p.webp",
    icon: <Star size={20} className="text-yellow-400" />,
  },
  {
    name: "Meat Tagine",
    desc: "Exclusive aged selection served only for our premium guests — crafted perfection.",
    img: "https://res.cloudinary.com/dwirflzyg/image/upload/v1765201795/18_xbbqdg.webp",
    icon: <Wine size={20} className="text-purple-400" />,
  },
  {
    name: "Tea",
    desc: "Traditional flavors infused with saffron and tender lamb — a royal touch of Morocco.",
    img: "https://res.cloudinary.com/dwirflzyg/image/upload/v1765201774/7_go3t36.webp",
    icon: <Flame size={20} className="text-orange-400" />,
  },
  {
    name: "Msemen",
    desc: "Freshly caught delicacies, elegantly served with citrus glaze and sea salt crystals.",
    img: "https://res.cloudinary.com/dwirflzyg/image/upload/v1765201783/12_yyn40z.webp",
    icon: <Star size={20} className="text-yellow-400" />,
  },
  {
    name: "Moroccan Soup",
    desc: "Exclusive aged selection served only for our premium guests — crafted perfection.",
    img: "https://res.cloudinary.com/dwirflzyg/image/upload/v1765201757/1_nqqwd0.webp",
    icon: <Wine size={20} className="text-purple-400" />,
  },
];

function RestaurantSection() {
  const videoRef = useRef<HTMLVideoElement | null>(null);
  const [isVisible, setIsVisible] = useState(false);
  const navigate = useNavigate();


    // === 👇 منطق إظهار 3 أطباق فقط في الهاتف 👇 ===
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

  const displayedDishes = isMobile && !showMore ? dishes.slice(0, 3) : dishes;


  // 🎥 Lazy load للفيديو
  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            setIsVisible(true);
            observer.disconnect();
          }
        });
      },
      { threshold: 0.2 }
    );
    if (videoRef.current) observer.observe(videoRef.current);
    return () => observer.disconnect();
  }, []);

  return (
    <section
      id="restaurant"
      className="relative py-28 overflow-hidden transition-all duration-700
                 bg-gradient-to-b from-white/80 via-gray-100/60 to-white/80 text-gray-800
                 dark:from-black/95 dark:via-gray-900/90 dark:to-black/95 dark:text-yellow-100"
    >
      {/* 🎥 فيديو الخلفية (Lazy) */}
      <div className="absolute inset-0">
        {isVisible && (
          <video
            ref={videoRef}
            className="absolute inset-0 w-full h-full object-cover opacity-30"
            src="/videos/restaurant-bg.mp4"
            autoPlay
            loop
            muted
            playsInline
          />
        )}
      </div>

      {/* 💫 تدرجات وإضاءة */}
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,rgba(59,130,246,0.08),transparent)] blur-[150px]" />

      {/* المحتوى */}
      <div className="container relative z-10 mx-auto text-center px-8">
        {/* 🍽️ العنوان */}
        <motion.h2
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 1 }}
          className="text-5xl md:text-6xl font-extrabold mb-6 
                     bg-gradient-to-r from-blue-600 via-indigo-500 to-cyan-500
                     dark:from-yellow-400 dark:via-yellow-300 dark:to-yellow-500
                     bg-clip-text text-transparent drop-shadow-[0_2px_8px_rgba(59,130,246,0.3)]"
        >
          Taj Culinary Lounge
        </motion.h2>

        <motion.p
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          transition={{ delay: 0.3, duration: 1 }}
          className="text-base md:text-lg max-w-2xl mx-auto mb-16 
                     text-gray-600 dark:text-gray-300 leading-relaxed"
        >
          A seamless blend of Moroccan charm and international cuisine — where each dish is thoughtfully prepared to delight your senses with flavor, aroma, and presentation.

        </motion.p>

        {/* 🍴 الأطباق */}
        <div className="grid md:grid-cols-3 gap-12">
          {displayedDishes.map((dish, i) => (
            <motion.div
              key={`${dish.name}-${i}`}
              initial={{ opacity: 0, y: 60 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 1, delay: i * 0.25 }}
              whileHover={{ scale: 1.04 }}
              className="relative overflow-hidden rounded-3xl 
                         shadow-[0_0_40px_rgba(59,130,246,0.25)] 
                         group bg-white/5 dark:bg-black/40 backdrop-blur-xl cursor-pointer"
            >
              {/* صورة الطبق */}
              <motion.img
                src={dish.img}
                alt={dish.name}
                loading="lazy"
                decoding="async"
                className={`w-full aspect-[4/3] object-cover transition-transform duration-700 rounded-xl ${
                  !isMobile ? "group-hover:scale-110 group-hover:brightness-110" : ""
                }`}
              />    

              {/* تدرج التعتيم */}
              <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/30 to-transparent" />

              {/* التفاصيل */}
              {/* التفاصيل */}
<div className="absolute bottom-0 left-0 right-0 p-6 text-left flex flex-col justify-end bg-gradient-to-t from-black/70 via-black/40 to-transparent">
  <div className="flex items-center gap-3 mb-3">
    {dish.icon}
    <h3
      className="text-2xl font-bold 
                 bg-gradient-to-r from-yellow-300 via-yellow-400 to-yellow-500 
                 bg-clip-text text-transparent 
                 drop-shadow-[0_2px_8px_rgba(255,215,0,0.4)]"
    >
      {dish.name}
    </h3>
  </div>

  <p className="text-gray-200 text-sm dark:text-gray-300 mb-5 leading-relaxed">
    {dish.desc}
  </p>

  {/* 🌟 زر More أنيق */}
  <div className="flex justify-end">
    <motion.button
      whileHover={{ scale: 1.07, y: -2 }}
      whileTap={{ scale: 0.96 }}
      className="px-5 py-2.5 rounded-full text-sm font-semibold 
                 backdrop-blur-md bg-white/15 border border-yellow-400/30 
                 text-yellow-300 shadow-[0_0_20px_rgba(255,215,0,0.25)]
                 hover:bg-yellow-400 hover:text-black hover:shadow-[0_0_25px_rgba(255,215,0,0.6)]
                 transition-all duration-300"
      onClick={() => navigate("/restaurant")}
    >
      More →
    </motion.button>
  </div>
</div>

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

export default memo(RestaurantSection);
