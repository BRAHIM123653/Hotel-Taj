import React, { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
  Bath,
  BedDouble,
  Tv,
  Wifi,
  Coffee,
  Key,
  Star,
  PlayCircle,
  X,
} from "lucide-react";

type Room = {
  name: string;
  desc: string;
  img: string;
  video: string;
  price: string;
  amenities: { icon: React.ReactNode; text: string }[];
};

const rooms: Room[] = [
  {
    name: "Royal Suite",
    desc: "Experience ultimate luxury with breathtaking ocean views and personalized butler service.",
    img: "https://res.cloudinary.com/dwirflzyg/image/upload/v1765200999/rooms_n9njy9.webp",
    video: "/videos/Video_4K.mov",
    price: "$420 / night",
    amenities: [
      { icon: <BedDouble size={18} />, text: "King Bed" },
      { icon: <Bath size={18} />, text: "Private Jacuzzi" },
      { icon: <Wifi size={18} />, text: "High-Speed Wi-Fi" },
      { icon: <Coffee size={18} />, text: "Espresso Bar" },
    ],
  },
  {
    name: "Deluxe Room",
    desc: "Elegant and modern room with a private balcony and soothing sea breeze.",
    img: "https://res.cloudinary.com/dwirflzyg/image/upload/v1765201442/rooms2_rujscq.webp",
    video: "/videos/deluxe-room.mp4",
    price: "$240 / night",
    amenities: [
      { icon: <BedDouble size={18} />, text: "Queen Bed" },
      { icon: <Tv size={18} />, text: "Smart TV" },
      { icon: <Wifi size={18} />, text: "Free Wi-Fi" },
      { icon: <Coffee size={18} />, text: "Mini Bar" },
    ],
  },
  {
    name: "Standard Room",
    desc: "Comfortable and minimalistic, designed for complete relaxation.",
    img: "https://res.cloudinary.com/dwirflzyg/image/upload/v1765201439/rooms3_diblmb.webp",
    video: "/videos/standard-room.mp4",
    price: "$140 / night",
    amenities: [
      { icon: <BedDouble size={18} />, text: "Double Bed" },
      { icon: <Tv size={18} />, text: "Cable TV" },
      { icon: <Wifi size={18} />, text: "Wi-Fi Access" },
      { icon: <Key size={18} />, text: "Digital Lock" },
    ],
  },
  {
    name: "Executive Suite",
    desc: "Spacious suite with elegant furnishings, perfect for both work and leisure.",
    img: "https://res.cloudinary.com/dwirflzyg/image/upload/v1765201439/rooms4_om8h5o.webp",
    video: "/videos/executive-suite.mp4",
    price: "$380 / night",
    amenities: [
      { icon: <BedDouble size={18} />, text: "King Bed" },
      { icon: <Bath size={18} />, text: "Soaking Tub" },
      { icon: <Wifi size={18} />, text: "High-Speed Wi-Fi" },
      { icon: <Coffee size={18} />, text: "Coffee Station" },
    ],
  },
  {
    name: "Premium Room",
    desc: "Modern comfort with stylish interiors and scenic city or garden views.",
    img: "https://res.cloudinary.com/dwirflzyg/image/upload/v1765201438/rooms5_o7gnhe.webp",
    video: "/videos/premium-room.mp4",
    price: "$220 / night",
    amenities: [
      { icon: <BedDouble size={18} />, text: "Queen Bed" },
      { icon: <Tv size={18} />, text: "Smart TV" },
      { icon: <Wifi size={18} />, text: "Free Wi-Fi" },
      { icon: <Coffee size={18} />, text: "Mini Bar" },
    ],
  },
  {
    name: "Comfort Room",
    desc: "Cozy and functional room ideal for short stays and ultimate comfort.",
    img: "https://res.cloudinary.com/dwirflzyg/image/upload/v1765201440/rooms6_elfmct.webp",
    video: "/videos/comfort-room.mp4",
    price: "$130 / night",
    amenities: [
      { icon: <BedDouble size={18} />, text: "Double Bed" },
      { icon: <Tv size={18} />, text: "Cable TV" },
      { icon: <Wifi size={18} />, text: "Wi-Fi Access" },
      { icon: <Key size={18} />, text: "Digital Lock" },
    ],
  },
];

export default function RoomsSection() {
  const [activeRoom, setActiveRoom] = useState<Room | null>(null);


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

  // 👇 تحديد الغرف المعروضة
  const displayedRooms = isMobile && !showMore ? rooms.slice(0, 3) : rooms;

  return (
    <section
      id="rooms"
      className="relative py-28 overflow-hidden transition-all duration-700
                 bg-gradient-to-b from-white/80 via-gray-100/60 to-white/80 text-gray-800
                 dark:from-black/95 dark:via-gray-900/90 dark:to-black/95 dark:text-yellow-100"
    >
      {/* 💫 خلفية متوهجة */}
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,rgba(59,130,246,0.08),transparent)] blur-[120px]" />

      <div className="container mx-auto text-center px-6 relative z-10">
        {/* 🏰 العنوان */}
        <motion.h2
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 1 }}
          className="text-5xl font-extrabold mb-6
                     bg-gradient-to-r from-blue-600 via-indigo-500 to-cyan-500
                     dark:from-yellow-400 dark:via-yellow-300 dark:to-yellow-500
                     bg-clip-text text-transparent drop-shadow-[0_2px_8px_rgba(59,130,246,0.3)]"
        >
          Our Signature Rooms
        </motion.h2>

        <motion.p
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          transition={{ delay: 0.3, duration: 1 }}
          className="text-base md:text-lg max-w-2xl mx-auto mb-16 
                     text-gray-600 dark:text-gray-300 leading-relaxed"
        >
          Step into a space where elegance and comfort come together — every detail of our rooms tells a story of Moroccan charm and timeless luxury.
        </motion.p>

        {/* 🪄 شبكة الغرف */}
        <div className="grid md:grid-cols-3 gap-12">
          {displayedRooms.map((r, i) => (
            <motion.div
              key={`${r.name}-${i}`}
              initial={isMobile ? false : { opacity: 0, y: 80 }}
              whileInView={isMobile ? {} : { opacity: 1, y: 0 }}
              transition={isMobile ? {} : { duration: 1, delay: i * 0.2 }}
              whileHover={isMobile ? {} : { scale: 1.04 }}
              className="relative overflow-hidden rounded-3xl shadow-[0_0_40px_rgba(59,130,246,0.25)] group cursor-pointer bg-white/5 dark:bg-black/40 backdrop-blur-xl"
            >

              {/* صورة */}
              <motion.img
                src={r.img}
                alt={r.name}
                loading="lazy"
                decoding="async"
                className={`h-96 w-full object-cover transition-transform duration-700 ${
                  !isMobile ? "group-hover:scale-110 group-hover:brightness-110" : ""
                }`}
              />



              {/* تدرج سفلي */}
              <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/30 to-transparent" />

              {/* تفاصيل */}
              <div className="absolute bottom-0 left-0 right-0 p-6 text-left">
                <h3
                  className="text-2xl md:text-3xl font-bold mb-2 flex items-center gap-2 
                             bg-gradient-to-r from-yellow-300 via-yellow-400 to-yellow-500
                             bg-clip-text text-transparent drop-shadow-[0_2px_10px_rgba(255,215,0,0.3)]"
                >
                  <Star size={22} className="text-yellow-400 drop-shadow-[0_0_8px_rgba(255,215,0,0.8)]" />
                  {r.name}
                </h3>

                <p className="text-gray-200 text-sm mb-4 dark:text-gray-300">
                  {r.desc}
                </p>

                {/* المزايا */}
                <div className="grid grid-cols-2 gap-2 mb-5">
                  {r.amenities.map((a, idx) => (
                    <motion.div
                      key={idx}
                      whileHover={isMobile ? {} : { x: 4 }}
                      className="flex items-center gap-2 text-xs text-gray-300 dark:text-gray-200"
                    >

                      <span className="text-blue-400">{a.icon}</span>
                      {a.text}
                    </motion.div>
                  ))}
                </div>

                {/* السعر وزر العرض */}
                <div className="flex items-center justify-between">
                  <motion.span
                    whileHover={isMobile ? {} : {
                      scale: 1.1,
                      boxShadow: "0 0 25px rgba(255,215,0,0.8)",
                    }}
                    className="inline-block bg-gradient-to-r from-yellow-400 to-yellow-600 text-black 
                              px-5 py-2 rounded-full text-sm font-semibold shadow-lg cursor-pointer"
                  >

                    {r.price}
                  </motion.span>

                  <motion.button
                    whileHover={isMobile ? {} : { scale: 1.2 }}
                    className="p-2 rounded-full bg-blue-500/40 hover:bg-blue-500/60 
                              text-blue-200 backdrop-blur-md transition"
                    onClick={() => setActiveRoom(r)}
                  >

                    <PlayCircle size={22} />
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

        {isMobile && showMore && (
          <button
            onClick={() => setShowMore(false)}
            className="mt-6 px-6 py-2 bg-gray-600 text-white rounded-full text-sm shadow-lg"
          >
           Less
          </button>
        )}


        {/* ✨ خط فاصل */}
        <motion.div
          initial={{ width: 0 }}
          whileInView={{ width: "100%" }}
          transition={{ duration: 1.5 }}
          className="mt-20 h-[2px] bg-gradient-to-r from-transparent via-blue-400 to-transparent 
                     shadow-[0_0_30px_rgba(59,130,246,0.8)]"
        />
      </div>

      {/* 🎥 نافذة الفيديو */}
      <AnimatePresence>
        {activeRoom && (
          <motion.div
            className="fixed inset-0 bg-black/90 backdrop-blur-xl flex items-center justify-center z-50"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.4 }}
          >
            <motion.div
              initial={{ scale: 0.8, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.8, opacity: 0 }}
              transition={{ type: 'spring', stiffness: 120, damping: 10 }}
              className="relative w-[90%] md:w-[60%] rounded-2xl overflow-hidden shadow-[0_0_50px_rgba(59,130,246,0.8)]"
            >
              <video
                src={activeRoom.video}
                controls
                autoPlay
                loop
                className="w-full h-auto rounded-2xl"
              />
              <button
                onClick={() => setActiveRoom(null)}
                className="absolute top-4 right-4 p-2 bg-black/60 rounded-full hover:bg-red-600 transition"
              >
                <X className="text-white" />
              </button>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
