import React from "react";
import { motion } from "framer-motion";
import { Tip } from "./types";

interface TipsHighlightsProps {
  tips?: Tip[];
}

const defaultTips: Tip[] = [
  {
    title: "Booking Tip",
    description: "Confirm bookings 24 hours prior to arrival to avoid cancellations.",
    colorGradient: "from-purple-50 to-blue-50 dark:from-purple-900/30 dark:to-blue-800/30",
  },
  {
    title: "VIP Highlight",
    description: "VIP clients receive lounge access and priority check-in.",
    colorGradient: "from-yellow-50 to-orange-50 dark:from-yellow-900/30 dark:to-orange-800/30",
  },
];

const TipsHighlights: React.FC<TipsHighlightsProps> = ({ tips = defaultTips }) => {
  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      transition={{ delay: 0.2, duration: 0.5 }}
      className="mt-12 grid grid-cols-1 md:grid-cols-2 gap-6"
    >
      {tips.map((tip, idx) => (
        <div
          key={idx}
          className={`p-6 rounded-2xl shadow-2xl border border-white/20 dark:border-gray-700/30 bg-gradient-to-r ${tip.colorGradient}`}
        >
          <h3 className="text-lg font-semibold text-gray-700 dark:text-gray-200 mb-2">{tip.title}</h3>
          <p className="text-gray-500 dark:text-gray-400 text-sm">{tip.description}</p>
        </div>
      ))}
    </motion.div>
  );
};

export default TipsHighlights;
