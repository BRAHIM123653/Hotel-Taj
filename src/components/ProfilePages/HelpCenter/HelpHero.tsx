import React from "react";
import { motion } from "framer-motion";
import { fadeUp, staggerParent } from "../AboutPage/motionVariants";
import { Headphones, MessageCircle } from "lucide-react";

export const HelpHero: React.FC = () => {
  return (
    <section className="relative overflow-hidden py-28 bg-gradient-to-b from-white via-sky-50 to-sky-100 dark:from-slate-900 dark:via-slate-850 dark:to-slate-800 text-center">
      <div className="max-w-5xl mx-auto px-6 relative z-10">
        <motion.div variants={staggerParent} initial="hidden" whileInView="visible" viewport={{ once: true }}>
          <motion.div variants={fadeUp} className="flex justify-center mb-6">
            <div className="flex items-center gap-2 bg-sky-100/50 dark:bg-slate-700/40 px-5 py-2 rounded-full text-sm backdrop-blur-md border border-slate-200/40 dark:border-slate-600/30">
              <Headphones className="w-4 h-4 text-sky-500" />
              <span className="font-medium text-slate-700 dark:text-slate-200">
                24/7 Guest Assistance
              </span>
            </div>
          </motion.div>

          <motion.h1 variants={fadeUp} className="text-5xl md:text-6xl font-extrabold mb-6 text-slate-900 dark:text-white">
            How can we <span className="text-sky-500">help</span> you today?
          </motion.h1>

          <motion.p variants={fadeUp} className="text-lg text-slate-600 dark:text-slate-300 max-w-2xl mx-auto">
            Whether you have a question about your stay, amenities, or reservations — our team is here to make it effortless.
          </motion.p>

          <motion.div variants={fadeUp} className="mt-10 flex justify-center gap-4">
            <button className="px-6 py-3 bg-sky-600 text-white rounded-full font-semibold hover:bg-sky-700 transition">
              Contact Support
            </button>
            <button className="px-6 py-3 bg-white dark:bg-slate-800 text-sky-700 dark:text-sky-300 border border-sky-300 rounded-full font-semibold hover:bg-sky-50 dark:hover:bg-slate-700 transition">
              Browse FAQs
            </button>
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
};
