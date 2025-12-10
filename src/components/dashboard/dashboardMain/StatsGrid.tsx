import React from "react";
import { motion } from "framer-motion";
import { Stat } from "./types";
import { Calendar, Star, Clock } from "lucide-react";

interface StatsGridProps {
  stats?: Stat[];
}

const defaultStats: Stat[] = [
  { label: "Total Bookings", value: 42, icon: <Calendar className="w-5 h-5 text-blue-500" /> },
  { label: "Occupancy Rate", value: "78%", icon: <Star className="w-5 h-5 text-yellow-400" /> },
  { label: "Pending Requests", value: 5, icon: <Clock className="w-5 h-5 text-red-500" /> },
];

const StatsGrid: React.FC<StatsGridProps> = ({ stats = defaultStats }) => {
  return (
    <div className="mt-10 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
      {stats.map((stat, idx) => (
        <motion.div
          key={idx}
          whileHover={{ scale: 1.05, y: -3 }}
          transition={{ type: "spring", stiffness: 200, damping: 15 }}
          className="
            relative bg-white dark:bg-gray-900
            rounded-2xl shadow-xl p-6 flex items-center gap-4
            cursor-pointer border border-transparent hover:border-blue-400/30
            transition-all duration-300
          "
        >
          <div className="p-3 rounded-xl bg-gradient-to-tr from-blue-50 to-blue-100 dark:from-blue-900/40 dark:to-blue-800/30 flex items-center justify-center">
            {stat.icon}
          </div>
          <div>
            <p className="text-xl font-semibold text-gray-800 dark:text-gray-100">{stat.value}</p>
            <p className="text-gray-500 dark:text-gray-400 text-sm">{stat.label}</p>
          </div>
        </motion.div>
      ))}
    </div>
  );
};

export default StatsGrid;
