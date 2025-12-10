import React from "react";
import { motion } from "framer-motion";
import { fadeUp, staggerParent } from "../AboutPage/motionVariants";
import { Star } from "lucide-react";

export const FeedbackSection: React.FC = () => {
  return (
    <section className="py-28 bg-gradient-to-b from-sky-50 to-white dark:from-slate-800 dark:to-slate-900 text-center">
      <div className="max-w-4xl mx-auto px-6">
        <motion.div variants={staggerParent} initial="hidden" whileInView="visible" viewport={{ once: true }}>
          <motion.h2 variants={fadeUp} className="text-4xl font-bold mb-6">
            Share Your Experience
          </motion.h2>
          <motion.p variants={fadeUp} className="text-slate-600 dark:text-slate-300 mb-8">
            We value your feedback — help us make every stay even better.
          </motion.p>

          <motion.button
            variants={fadeUp}
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.97 }}
            className="inline-flex items-center gap-2 px-8 py-3 bg-gradient-to-r from-sky-500 to-cyan-500 text-white font-semibold rounded-full shadow-lg hover:shadow-sky-400/40 transition"
          >
            <Star className="w-5 h-5 text-amber-300" /> Leave Feedback
          </motion.button>
        </motion.div>
      </div>
    </section>
  );
};
