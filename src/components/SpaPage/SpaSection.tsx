"use client";
import React, { useState } from "react";
import { motion, AnimatePresence, Variants } from "framer-motion";
import { X, Droplets, Flower2, Sparkles } from "lucide-react";

const treatments = [
  {
    name: "Moroccan Hammam",
    desc: "A centuries-old cleansing ritual using black soap, steam, and gentle exfoliation for total renewal.",
    img: "/icons/spa3.jpg",
    duration: "60 min",
    benefit: "Deep detox",
    luxury: "★★★★☆",
  },
  {
    name: "Aromatherapy Massage",
    desc: "A soothing massage combining essential oils and flowing movements to melt away tension.",
    img: "/icons/spa10.svg",
    duration: "75 min",
    benefit: "Relaxation",
    luxury: "★★★★★",
  },
  {
    name: "Luxury Gold Facial",
    desc: "Infused with 24K gold essence, this facial delivers instant glow, hydration, and youthful radiance.",
    img: "/icons/spa6.svg",
    duration: "50 min",
    benefit: "Glow & renewal",
    luxury: "★★★★★",
  },
];

const fadeUp: Variants = {
  hidden: { opacity: 0, y: 40 },
  show: (i: number = 0) => ({
    opacity: 1,
    y: 0,
    transition: { delay: i * 0.2, duration: 0.8 },
  }),
};

const modalMotion = {
  hidden: { opacity: 0, scale: 0.9 },
  show: { opacity: 1, scale: 1, transition: { duration: 0.4 } },
  exit: { opacity: 0, scale: 0.95, transition: { duration: 0.3 } },
};

export default function SpaSection() {
  const [selectedTreatment, setSelectedTreatment] = useState<
    (typeof treatments)[0] | null
  >(null);

  return (
    <section className="relative overflow-hidden py-28 px-6 bg-gradient-to-b from-rose-50 via-white to-sky-50">
      {/* خلفية ناعمة ضبابية */}
      <div className="absolute inset-0 -z-10 overflow-hidden">
        <div className="absolute top-20 left-0 w-96 h-96 bg-pink-100/60 rounded-full blur-3xl" />
        <div className="absolute bottom-10 right-0 w-[30rem] h-[30rem] bg-cyan-100/50 rounded-full blur-3xl" />
      </div>

      {/* العنوان */}
      <motion.div
        initial="hidden"
        whileInView="show"
        viewport={{ once: true }}
        variants={fadeUp}
        className="text-center mb-20"
      >
        <h2 className="text-5xl md:text-6xl font-extrabold tracking-tight mb-6 bg-gradient-to-r from-pink-400 to-sky-400 bg-clip-text text-transparent">
          Serenity & Renewal
        </h2>
        <p className="text-gray-600 text-lg max-w-2xl mx-auto leading-relaxed">
          Discover our signature spa rituals — where tradition meets luxury,
          and every moment is crafted for your inner harmony.
        </p>
      </motion.div>

      {/* شبكة العلاجات */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-10 max-w-6xl mx-auto">
        {treatments.map((t, i) => (
          <motion.div
            key={i}
            custom={i}
            variants={fadeUp}
            initial="hidden"
            whileInView="show"
            viewport={{ once: true }}
            onClick={() => setSelectedTreatment(t)}
            className="relative group overflow-hidden rounded-3xl bg-white/80 backdrop-blur-md shadow-lg hover:shadow-2xl transition-all duration-500 cursor-pointer"
          >
            <img
              src={t.img}
              alt={t.name}
              className="w-full h-[420px] object-cover rounded-3xl transition-transform duration-700 group-hover:scale-105"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-black/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500 flex flex-col justify-end p-6">
              <div className="flex items-center gap-2 text-white mb-2">
                {i === 0 && <Droplets className="text-cyan-400" />}
                {i === 1 && <Flower2 className="text-pink-400" />}
                {i === 2 && <Sparkles className="text-yellow-300" />}
                <h3 className="text-2xl font-semibold">{t.name}</h3>
              </div>
              <p className="text-gray-200 text-sm leading-relaxed">{t.desc}</p>
            </div>
          </motion.div>
        ))}
      </div>

      {/* نافذة العرض الفخمة */}
      <AnimatePresence>
        {selectedTreatment && (
          <motion.div
            key="modal"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 bg-black/40 backdrop-blur-sm z-50 flex items-center justify-center p-6"
            onClick={() => setSelectedTreatment(null)}
          >
            <motion.div
              variants={modalMotion}
              initial="hidden"
              animate="show"
              exit="exit"
              className="relative max-w-3xl w-full rounded-3xl overflow-hidden shadow-2xl bg-white"
              onClick={(e) => e.stopPropagation()}
            >
              <button
                onClick={() => setSelectedTreatment(null)}
                className="absolute top-4 right-4 z-10 bg-black/60 text-white p-2 rounded-full hover:bg-black transition"
              >
                <X className="w-5 h-5" />
              </button>
              <img
                src={selectedTreatment.img}
                alt={selectedTreatment.name}
                className="w-full h-[500px] object-cover rounded-3xl"
              />

              {/* تفاصيل فاخرة تحت الصورة */}
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5 }}
                className="p-8 bg-gradient-to-r from-rose-50 to-sky-50 text-gray-800"
              >
                <h3 className="text-3xl font-bold mb-3 bg-gradient-to-r from-pink-400 to-cyan-400 bg-clip-text text-transparent">
                  {selectedTreatment.name}
                </h3>
                <p className="text-gray-600 mb-6 leading-relaxed">
                  {selectedTreatment.desc}
                </p>
                <div className="flex flex-wrap gap-4 text-sm text-gray-700">
                  <div className="flex items-center gap-2">
                    <Droplets className="text-cyan-500 w-4 h-4" />
                    <span>{selectedTreatment.duration}</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <Flower2 className="text-pink-500 w-4 h-4" />
                    <span>{selectedTreatment.benefit}</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <Sparkles className="text-yellow-400 w-4 h-4" />
                    <span>{selectedTreatment.luxury}</span>
                  </div>
                </div>
              </motion.div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
