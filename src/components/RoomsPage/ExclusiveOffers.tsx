import React from "react";
import { motion } from "framer-motion";
import { Gift, Plane, Sparkles } from "lucide-react";

export default function ExclusiveOffers() {
  const offers = [
    {
      icon: Gift,
      title: "Stay 3 Nights — Pay 2",
      desc: "Enjoy an extra night on us when you stay for three. Includes daily breakfast and late checkout.",
      tag: "Limited Offer",
    },
    {
      icon: Plane,
      title: "Fly & Stay Package",
      desc: "Seamless luxury — includes airport pickup, welcome drink, and private transfer back.",
      tag: "Travel Deal",
    },
    {
      icon: Sparkles,
      title: "Romantic Escape",
      desc: "A serene couple’s retreat with candlelit dinner, spa treatment, and rose décor.",
      tag: "Couples Exclusive",
    },
  ];

  return (
    <section className="mt-20 text-center relative bg-gradient-to-b from-[#faf7f2] via-[#fffdfa] to-[#ffffff]">
      <div className="absolute inset-0 bg-gradient-to-b from-[#f9f6f1] via-white to-[#fffaf3]" />

      <div className="relative max-w-6xl mx-auto px-6">
        <motion.h2
          initial={{ opacity: 0, y: 12 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          viewport={{ once: true }}
          className="text-3xl md:text-4xl font-serif"
        >
          Exclusive Offers
        </motion.h2>

        <motion.p
          initial={{ opacity: 0, y: 8 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.1 }}
          className="text-[#777] mt-2 text-sm md:text-base"
        >
          Tailored experiences designed for those who seek quiet luxury.
        </motion.p>

        <div className="mt-12 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
          {offers.map((offer, index) => (
            <motion.div
              key={offer.title}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              viewport={{ once: true }}
              whileHover={{ y: -6 }}
              className="rounded-3xl bg-white/70 backdrop-blur-md p-6 shadow-[0_10px_40px_rgba(0,0,0,0.05)] border border-[#f3efe8] transition-transform"
            >
              <div className="flex justify-center mb-4">
                <offer.icon className="w-10 h-10 text-[#bfae7a]" />
              </div>
              <h3 className="font-medium text-lg">{offer.title}</h3>
              <p className="text-sm text-[#777] mt-3 leading-relaxed">{offer.desc}</p>
              <div className="mt-4 inline-block text-xs uppercase tracking-wide text-[#bfae7a] bg-[#faf6ec] rounded-full px-3 py-1">
                {offer.tag}
              </div>
            </motion.div>
          ))}
        </div>

        <motion.button
          whileHover={{ scale: 1.05 }}
          className="mt-10 px-6 py-3 bg-gradient-to-r from-[#f7e9c0] to-[#bfae7a] rounded-full text-sm font-medium shadow-sm hover:shadow-md transition"
        >
          View All Offers
        </motion.button>
      </div>
    </section>
  );
}
