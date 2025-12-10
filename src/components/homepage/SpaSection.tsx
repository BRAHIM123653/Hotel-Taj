import React, {useEffect, useState} from "react";
import { motion } from "framer-motion";
import { Sparkles, Flower2, Droplets } from "lucide-react";
import { useNavigate } from "react-router-dom";



const treatments = [
  {
    name: "Moroccan Hammam Ritual",
    desc: "A centuries-old cleansing ceremony with black soap, eucalyptus steam, and gentle exfoliation.",
    icon: <Droplets size={24} className="text-cyan-500" />,
    img: "https://res.cloudinary.com/dwirflzyg/image/upload/v1765201973/spa3_ly2v9y.webp",
  },
  {
    name: "Aromatherapy Massage",
    desc: "Relax your body and mind with essential oils designed to awaken your senses.",
    icon: <Flower2 size={24} className="text-pink-500" />,
    img: "https://res.cloudinary.com/dwirflzyg/image/upload/v1765201972/spa1_dwieb3.webp",
  },
  {
    name: "Luxury Gold Facial",
    desc: "Rejuvenate your skin with 24K gold essence — radiance and renewal in one touch.",
    icon: <Sparkles size={24} className="text-yellow-500" />,
    img: "https://res.cloudinary.com/dwirflzyg/image/upload/v1765201972/spa2_khaqtw.webp",
  },
  {
    name: "Moroccan Hammam Ritual",
    desc: "A centuries-old cleansing ceremony with black soap, eucalyptus steam, and gentle exfoliation.",
    icon: <Droplets size={24} className="text-cyan-500" />,
    img: "https://res.cloudinary.com/dwirflzyg/image/upload/v1765201978/spa6_xrywwx.webp",
  },
  {
    name: "Aromatherapy Massage",
    desc: "Relax your body and mind with essential oils designed to awaken your senses.",
    icon: <Flower2 size={24} className="text-pink-500" />,
    img: "https://res.cloudinary.com/dwirflzyg/image/upload/v1765201973/spa5_z6cnn3.webp",
  },
  {
    name: "Luxury Gold Facial",
    desc: "Rejuvenate your skin with 24K gold essence — radiance and renewal in one touch.",
    icon: <Sparkles size={24} className="text-yellow-500" />,
    img: "https://res.cloudinary.com/dwirflzyg/image/upload/v1765201973/spa4_rmzcg4.webp",
  },
];

export default function SpaSection() {
  const navigate = useNavigate();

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

  const displayedTreatments = isMobile && !showMore ? treatments.slice(0, 3) : treatments;

  return (
    <section
      id="spa"
      className="relative py-28 overflow-hidden transition-all duration-700
                 bg-gradient-to-b from-white/80 via-gray-100/60 to-white/80 text-gray-800
                 dark:from-black/95 dark:via-gray-900/90 dark:to-black/95 dark:text-yellow-100"
    >
      {/* 🌸 خلفية خفيفة على نمط Restaurant */}
      <div
        className="absolute inset-0 bg-[radial-gradient(circle_at_center,rgba(56,189,248,0.08),transparent)] blur-[150px]"
      />

      {/* ✨ المحتوى */}
      <div className="relative z-10 container mx-auto text-center px-8">
        {/* العنوان */}
        <motion.h2
          initial={{ opacity: 0, y: 60 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 1 }}
          className="text-5xl md:text-6xl font-extrabold mb-8 
                     bg-gradient-to-r from-blue-500 via-cyan-400 to-blue-600
                     dark:from-yellow-400 dark:via-yellow-300 dark:to-yellow-500
                     bg-clip-text text-transparent drop-shadow-[0_2px_8px_rgba(56,189,248,0.3)]"
        >
          Spa & Tranquil Escape
        </motion.h2>

        {/* الوصف */}
        <motion.p
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          transition={{ delay: 0.3, duration: 1 }}
          className="text-gray-600 dark:text-gray-300 max-w-2xl mx-auto mb-16 text-lg leading-relaxed"
        >
          Step into a serene retreat where calm and elegance combine — refresh your body and mind in a space designed for complete relaxation.
        </motion.p>

        {/* 🧖 بطاقات العلاجات */}
        <div className="grid md:grid-cols-3 gap-12">
  {displayedTreatments.map((t, i) => (
    <motion.div
      key={`${t.name}-${i}`}

      initial={{ opacity: 0, y: 40 }}
      whileInView={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.8, delay: i * 0.2 }}
      whileHover={{ scale: 1.04 }}
      className="relative overflow-hidden rounded-3xl 
                 shadow-[0_0_40px_rgba(56,189,248,0.25)] 
                 group bg-white/5 dark:bg-black/40 backdrop-blur-xl cursor-pointer"
    >
      {/* الصورة */}
      <motion.img
        loading="lazy"
        src={t.img}
        alt={t.name}
        decoding="async"
        className="w-full aspect-[4/3] object-cover transition-transform duration-700 group-hover:scale-110 group-hover:brightness-110 rounded-xl"
      />

      {/* تدرج مظلل */}
      <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/30 to-transparent" />

      {/* تفاصيل النص */}
      <div className="absolute bottom-0 left-0 right-0 p-6 text-left">
        <div className="flex items-center gap-3 mb-2">
          {t.icon}
          <h3
            className="text-2xl font-bold 
                       bg-gradient-to-r from-blue-400 via-cyan-400 to-blue-500 
                       bg-clip-text text-transparent"
          >
            {t.name}
          </h3>
        </div>
        <p className="text-gray-200 text-sm dark:text-gray-300 mb-4">
          {t.desc}
        </p>

        {/* زر More */}
        {/* زر More */}
{/* زر More بتدرج راقٍ وهادئ */}
<motion.button
  whileHover={{ scale: 1.08 }}
  whileTap={{ scale: 0.96 }}
  onClick={() => navigate("/SpaPage")}
  className="relative z-50 overflow-hidden inline-flex items-center justify-center
             text-sm font-semibold tracking-wide px-6 py-2.5 rounded-full
             text-white border border-white/20 backdrop-blur-md
             bg-white/10 shadow-[0_0_12px_rgba(236,72,153,0.2)]
             hover:shadow-[0_0_25px_rgba(236,72,153,0.4)]
             hover:border-pink-300/50
             transition-all duration-500 ease-out group"
>
  <span className="relative z-20">More</span>

  {/* 🎨 تدرج متحرك ناعم داخل الزر */}
  <motion.div
    animate={{
      backgroundPosition: ["0% 50%", "100% 50%", "0% 50%"],
    }}
    transition={{
      duration: 4,
      repeat: Infinity,
      ease: "linear",
    }}
    className="absolute inset-0 rounded-full 
               bg-gradient-to-r from-pink-400 via-rose-300 to-violet-400
               bg-[length:200%_200%] opacity-70 blur-[1.5px]"
  />

  {/* ✨ تأثير الوميض عند التحويم */}
  <motion.div
    initial={{ x: "-150%" }}
    whileHover={{ x: "150%" }}
    transition={{ duration: 0.8, ease: "easeOut" }}
    className="absolute top-0 left-0 w-1/3 h-full bg-white/30 
               skew-x-[25deg] blur-[3px]"
  />
</motion.button>


      </div>

      {/* تدرج عند المرور */}
      <div className="absolute inset-0 opacity-0 group-hover:opacity-10 transition bg-gradient-to-tr from-cyan-400 via-blue-400 to-transparent" />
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

        {/* 🌿 اقتباس ختامي */}
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.5, duration: 1 }}
          className="mt-20 italic text-lg text-blue-500/80 max-w-xl mx-auto"
        >
          “Peace is the new luxury — and serenity is the true glow.”
        </motion.div>

        {/* 🌊 زر الحجز */}
        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          transition={{ delay: 0.8 }}
          onClick={() => navigate("/rooms")}
          className="mt-12"
        >
          <a
            href="#booking"
            className="inline-block bg-gradient-to-r from-blue-500 to-cyan-400 text-white px-10 py-4 rounded-full font-semibold tracking-wide shadow-lg hover:shadow-[0_0_35px_rgba(56,189,248,0.8)] transition"
          >
            Book Your Serenity
          </a>
        </motion.div>

        {/* ✨ خط زخرفي */}
        <motion.div
          initial={{ width: 0 }}
          whileInView={{ width: "100%" }}
          transition={{ duration: 1.5 }}
          className="mt-20 h-[2px] bg-gradient-to-r from-transparent via-cyan-400 to-transparent 
                     shadow-[0_0_30px_rgba(56,189,248,0.8)]"
        />
        
      </div>
    </section>
  );
}
