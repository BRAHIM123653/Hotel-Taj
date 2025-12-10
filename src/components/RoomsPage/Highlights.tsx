import React from "react";
import { motion } from "framer-motion";
import Lottie from "lottie-react";

import spaAnim from "../assets/animations/spa.json";
import beachAnim from "../assets/animations/rooms.json";
import foodAnim from "../assets/animations/food.json";

export default function Highlights() {
  const items = [
    { title: "Oceanfront Spa", anim: spaAnim, desc: "Relaxation with ocean views and organic oils." },
    { title: "Private Beach", anim: beachAnim, desc: "Exclusive access to a calm and pristine shoreline." },
    { title: "Fine Dining", anim: foodAnim, desc: "Culinary artistry with local and international flair." },
  ];

  return (
    <section className="mt-20 text-center bg-gradient-to-b from-[#faf7f2] via-[#fffdfa] to-[#ffffff]">
      <h2 className="text-3xl font-serif">Highlights</h2>
      <p className="text-[#777] mt-2">Every stay includes experiences beyond your room.</p>
      <div className="mt-8 grid grid-cols-1 sm:grid-cols-3 gap-8">
        {items.map((item) => (
          <motion.div
            whileHover={{ y: -4, scale: 1.03 }}
            key={item.title}
            className="rounded-2xl bg-white/60 backdrop-blur p-6 shadow-sm"
          >
            <Lottie animationData={item.anim} loop className="w-24 h-24 mx-auto" />
            <h3 className="font-medium mt-3">{item.title}</h3>
            <p className="text-sm text-[#777] mt-2">{item.desc}</p>
          </motion.div>
        ))}
      </div>
    </section>
  );
}
