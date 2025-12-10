import React, { useRef, useEffect, useState } from "react";
import { motion } from "framer-motion";
import { Gift } from "lucide-react";
import { useNavigate } from "react-router-dom";


const offers = [
  {
    title: "Royal Weekend Escape",
    desc: "Experience 2 nights in our Royal Suite with complimentary spa treatment and gourmet dinner for two.",
    img: "https://images.unsplash.com/photo-1590490360182-c33d57733427?auto=format&fit=crop&w=1200&q=80",
    badge: "Limited Offer",
    price: "$899 / 2 Nights",
  },
  {
    title: "Blue Diamond Experience",
    desc: "Includes luxury stay, Moroccan Hammam ritual, private limousine transfer, and sunset dinner at the rooftop.",
    img: "https://images.unsplash.com/photo-1628771065518-0d82f1938462?auto=format&fit=crop&w=1200&q=80",
    badge: "Exclusive",
    price: "$1299 / Night",
  },
  {
    title: "Golden Serenity Retreat",
    desc: "Immerse in tranquility — 3 nights spa & wellness package with aromatherapy and 24K gold facial.",
    img: "https://images.unsplash.com/photo-1551892374-ecf8754cf8a7?auto=format&fit=crop&w=1200&q=80",
    badge: "New",
    price: "$1599 / 3 Nights",
  },
];

export default function OffersSection() {
  const videoRef = useRef<HTMLVideoElement | null>(null);
  const [isVisible, setIsVisible] = useState(false);
  const navigate = useNavigate();

  // 🎥 Lazy load للفيديو مثل RestaurantSection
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
      id="offers"
      className="relative py-28 overflow-hidden transition-all duration-700
                 bg-gradient-to-b from-white/80 via-gray-100/60 to-white/80 text-gray-800
                 dark:from-black/95 dark:via-gray-900/90 dark:to-black/95 dark:text-yellow-100"
    >
      {/* 🎥 خلفية فخمة (Lazy Load) */}
      <div className="absolute inset-0">
        {isVisible && (
          <video
            ref={videoRef}
            className="absolute inset-0 w-full h-full object-cover opacity-25"
            src="https://cdn.coverr.co/videos/coverr-luxury-hotel-hallway-2395/1080p.mp4"
            autoPlay
            loop
            muted
            playsInline
          />
        )}
      </div>

      {/* ✨ تدرجات لونية ناعمة */}
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,rgba(56,189,248,0.08),transparent)] blur-[150px]" />

      {/* ✨ المحتوى */}
      <div className="relative z-10 container mx-auto px-8 text-center">
        {/* العنوان */}
        <motion.h2
          initial={{ opacity: 0, y: 60 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 1 }}
          className="text-6xl font-extrabold mb-6 
                     bg-gradient-to-r from-blue-600 via-cyan-500 to-blue-700
                     dark:from-yellow-400 dark:via-yellow-300 dark:to-yellow-500
                     bg-clip-text text-transparent drop-shadow-[0_2px_8px_rgba(59,130,246,0.3)]"
        >
          Special Escapes
        </motion.h2>

        <motion.p
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          transition={{ delay: 0.3, duration: 1 }}
          className="text-gray-600 dark:text-gray-300 max-w-2xl mx-auto mb-20 text-lg leading-relaxed"
        >
          Discover unique experiences — thoughtfully curated packages that enhance your stay and create memorable moments of comfort and delight.
        </motion.p>

        {/* 💫 عروض */}
        <div className="grid md:grid-cols-3 gap-12">
          {offers.map((offer, i) => (
            <motion.div
              key={`${offer.title}-${i}`}
              initial={{ opacity: 0, y: 80 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 1, delay: i * 0.2 }}
              whileHover={{ scale: 1.05 }}
              className="relative overflow-hidden rounded-3xl 
                         shadow-[0_0_40px_rgba(56,189,248,0.25)] 
                         group bg-white/5 dark:bg-black/40 backdrop-blur-xl cursor-pointer"
            >
              {/* الصورة */}
              <motion.img
                src={offer.img}
                alt={offer.title}
                loading="lazy"
                decoding="async"
                className="w-full h-96 object-cover transition-transform duration-700 group-hover:scale-110 group-hover:brightness-110"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/30 to-transparent" />

              {/* التفاصيل */}
              <div className="absolute bottom-0 left-0 right-0 p-6 text-left">
                <div className="flex items-center gap-3 mb-3">
                  <Gift className="text-blue-400" size={22} />
                  <h3
                    className="text-2xl font-bold 
                               bg-gradient-to-r from-blue-400 via-cyan-400 to-blue-500 
                               bg-clip-text text-transparent"
                  >
                    {offer.title}
                  </h3>
                </div>
                <p className="text-gray-200 text-sm dark:text-gray-300 mb-5">
                  {offer.desc}
                </p>
                <div className="flex items-center justify-between">
                  <span className="px-4 py-2 bg-gradient-to-r from-blue-400 to-cyan-400 text-white rounded-full text-sm font-semibold shadow-lg">
                    {offer.price}
                  </span>
                  <motion.button
                    onClick={() => navigate("/rooms")}
                    whileHover={{
                      scale: 1.1,
                      
                      boxShadow: "0 0 25px rgba(56,189,248,0.6)",
                    }}
                    className="bg-blue-500/30 hover:bg-blue-500/50 text-white px-4 py-2 rounded-full text-sm backdrop-blur-md font-medium transition"
                  >
                    Book Now
                  </motion.button>
                </div>
              </div>

              {/* شارة العرض */}
              <div className="absolute top-5 left-5 bg-gradient-to-r from-blue-500 to-cyan-400 text-white text-xs font-bold px-3 py-1 rounded-full shadow-md">
                {offer.badge}
              </div>
            </motion.div>
          ))}
        </div>

        {/* ✨ اقتباس ختامي */}
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.6, duration: 1 }}
          className="mt-24 italic text-lg text-blue-500/80 max-w-xl mx-auto"
        >
          “Luxury is not just comfort — it’s the feeling of being truly valued.”
        </motion.div>

        {/* 👑 زر استكشاف العروض */}
        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          transition={{ delay: 0.9 }}
          className="mt-12"
        >
          <motion.a
            href="#booking"
            whileHover={{
              scale: 1.1,
              boxShadow: "0 0 50px rgba(56,189,248,0.8)",
            }}
            className="inline-block bg-gradient-to-r from-blue-500 to-cyan-400 text-white px-10 py-4 rounded-full font-semibold tracking-wide shadow-lg transition-all"
          >
            Discover All Packages
          </motion.a>
        </motion.div>

        {/* ✨ خط زخرفي */}
        <motion.div
          initial={{ width: 0 }}
          whileInView={{ width: "100%" }}
          transition={{ duration: 1.5 }}
          className="mt-20 h-[2px] bg-gradient-to-r from-transparent via-blue-400 to-transparent 
                     shadow-[0_0_30px_rgba(56,189,248,0.8)]"
        />
      </div>
    </section>
  );
}
