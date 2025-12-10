import React from "react";
import { motion } from "framer-motion";
import { fadeUp, staggerParent } from "./motionVariants";
import {
  Leaf,
  ShieldCheck,
  Users2,
  HeartHandshake,
  Sparkles,
  Gem,
} from "lucide-react";
import { Card, CardContent } from "./ui/Card";

export const ValuesSection: React.FC = () => {
  const values = [
    {
      icon: <Leaf className="w-6 h-6 text-green-600" />,
      title: "Sustainability",
      text: "We embrace eco-conscious practices to protect nature while offering refined comfort.",
    },
    {
      icon: <ShieldCheck className="w-6 h-6 text-sky-600" />,
      title: "Integrity",
      text: "We act with honesty, responsibility, and respect — building trust with every guest and partner.",
    },
    {
      icon: <Users2 className="w-6 h-6 text-amber-600" />,
      title: "Community",
      text: "We celebrate local culture and empower the communities that shape our destinations.",
    },
    {
      icon: <HeartHandshake className="w-6 h-6 text-rose-500" />,
      title: "Warmth & Care",
      text: "Our hospitality is driven by empathy — creating moments of genuine connection and belonging.",
    },
    {
      icon: <Sparkles className="w-6 h-6 text-indigo-500" />,
      title: "Excellence",
      text: "We set the highest standards in service, ensuring every detail reflects elegance and perfection.",
    },
    {
      icon: <Gem className="w-6 h-6 text-purple-600" />,
      title: "Luxury with Purpose",
      text: "Our vision of luxury blends artistry, comfort, and sustainability to inspire unforgettable experiences.",
    },
  ];

  return (
    <section className="py-28 bg-gradient-to-b from-white to-sky-50 dark:from-slate-900 dark:to-slate-800">
      <div className="max-w-7xl mx-auto px-6 text-center">
        {/* Header */}
        <motion.div
          variants={staggerParent}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
        >
          <motion.h2
            variants={fadeUp}
            className="text-4xl font-bold mb-6 text-slate-900 dark:text-white"
          >
            Our Core Values
          </motion.h2>
          <motion.p
            variants={fadeUp}
            className="max-w-2xl mx-auto text-slate-600 dark:text-slate-300 mb-16"
          >
            Each value reflects the soul of our hospitality — blending artistry,
            culture, and care into every stay.
          </motion.p>
        </motion.div>

        {/* Value Cards */}
        <motion.div
          className="grid grid-cols-2 sm:grid-cols-2 md:grid-cols-3 gap-8"

          variants={staggerParent}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
        >
          {values.map((val, i) => (
            <motion.div
              key={i}
              variants={fadeUp}
              whileHover={{ scale: 1.05 }}
              className="relative"
            >
              <Card className="hover:shadow-2xl transition-all duration-500 bg-white/80 dark:bg-slate-800/80 backdrop-blur-md border border-slate-100 dark:border-slate-700 rounded-2xl">
                <CardContent>
                  <div className="flex flex-col items-center gap-4 py-6">
                    <div className="p-3 rounded-full bg-gradient-to-br from-sky-100 to-white dark:from-slate-700 dark:to-slate-800 shadow-inner">
                      {val.icon}
                    </div>
                    <h3 className="font-semibold text-lg text-slate-900 dark:text-white">
                      {val.title}
                    </h3>
                    <p className="text-slate-600 dark:text-slate-300 text-sm leading-relaxed">
                      {val.text}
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
