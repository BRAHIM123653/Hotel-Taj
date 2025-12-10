import React from "react";
import { motion } from "framer-motion";
import { fadeUp, staggerParent } from "./motionVariants";
import { Card, CardContent } from "./ui/Card";
import { Bed, Coffee, Heart, Globe2, Leaf, Sparkles } from "lucide-react";

export const MissionSection: React.FC = () => {
  const items = [
    {
      icon: <Bed className="w-6 h-6 text-sky-600" />,
      title: "Exceptional Comfort",
      desc: "We provide guests with a luxurious stay experience where tranquility and elegance meet.",
    },
    {
      icon: <Coffee className="w-6 h-6 text-sky-600" />,
      title: "Premium Service",
      desc: "Every moment of your stay is carefully curated to deliver warmth, care, and excellence.",
    },
    {
      icon: <Heart className="w-6 h-6 text-sky-600" />,
      title: "Guest Care",
      desc: "Our guests are at the heart of everything we do — creating genuine connections through hospitality.",
    },
    {
      icon: <Globe2 className="w-6 h-6 text-sky-600" />,
      title: "Global Standards",
      desc: "We embrace international hospitality excellence while celebrating local culture and charm.",
    },
    {
      icon: <Leaf className="w-6 h-6 text-sky-600" />,
      title: "Sustainability",
      desc: "Our operations are designed to respect nature and promote eco-friendly practices in every detail.",
    },
    {
      icon: <Sparkles className="w-6 h-6 text-sky-600" />,
      title: "Memorable Experiences",
      desc: "We craft unforgettable moments through personalized touches and world-class amenities.",
    },
  ];

  return (
    <section className="py-28 bg-gradient-to-b from-white to-sky-50 dark:from-slate-900 dark:to-slate-800">
      <div className="max-w-7xl mx-auto px-6 text-center">
        <motion.div
          variants={staggerParent}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
        >
          <motion.h2 variants={fadeUp} className="text-4xl font-bold mb-6">
            Our Mission
          </motion.h2>
          <motion.p
            variants={fadeUp}
            className="max-w-2xl mx-auto text-slate-600 dark:text-slate-300 mb-16"
          >
            To redefine modern hospitality by combining elegance, comfort, and genuine care — creating unforgettable stays for every guest.
          </motion.p>
        </motion.div>

        <motion.div
          className="grid grid-cols-2 md:grid-cols-3 gap-8"
          variants={staggerParent}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
        >
          {items.map((item, i) => (
            <motion.div key={i} variants={fadeUp}>
              <Card className="hover:shadow-xl transition-all duration-300">
                <CardContent>
                  <div className="flex flex-col items-center gap-3">
                    {item.icon}
                    <h3 className="font-semibold text-lg">{item.title}</h3>
                    <p className="text-slate-600 dark:text-slate-300 text-sm text-center">
                      {item.desc}
                    </p>
                  </div>
                </CardContent>
              </Card>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
};
