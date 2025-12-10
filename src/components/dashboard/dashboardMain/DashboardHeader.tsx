import React from "react";
import { motion } from "framer-motion";
import { Calendar, CreditCard, Star, Sparkles, Home } from "lucide-react";

interface DashboardHeaderProps {
  clientName: string;
  bookingReference: string;
  roomType: string;
  checkin: string;
  checkout: string;
  status: "Confirmed" | "Pending" | "Canceled";
  greeting?: string;
}

interface StatCard {
  label: string;
  value: string | number;
  icon: React.ReactNode;
  gradient: string;
}

const DashboardHeader: React.FC<DashboardHeaderProps> = ({
  clientName,
  bookingReference,
  roomType,
  checkin,
  checkout,
  status,
  greeting,
}) => {
  const stats: StatCard[] = [
    {
      label: "Booking Ref",
      value: bookingReference,
      icon: <CreditCard className="w-5 h-5" />,
      gradient: "from-purple-400 to-pink-500",
    },
    {
      label: "Room Type",
      value: roomType,
      icon: <Home className="w-5 h-5" />,
      gradient: "from-yellow-400 to-red-500",
    },
    {
      label: "Check-In",
      value: checkin,
      icon: <Calendar className="w-5 h-5" />,
      gradient: "from-green-400 to-blue-500",
    },
    {
      label: "Check-Out",
      value: checkout,
      icon: <Calendar className="w-5 h-5" />,
      gradient: "from-pink-400 to-purple-500",
    },
    {
      label: "Status",
      value: status,
      icon: <Star className="w-5 h-5" />,
      gradient:
        status === "Confirmed"
          ? "from-green-400 to-green-600"
          : status === "Pending"
          ? "from-yellow-400 to-yellow-600"
          : "from-red-400 to-red-600",
    },
  ];

  return (
    <motion.div
      initial={{ opacity: 0, y: -40 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.7, ease: "easeOut" }}
      className="relative w-full"
    >
      {/* Decorative Background Circles */}
      <div className="absolute -top-6 -left-6 w-60 h-60 bg-gradient-to-r from-purple-500 via-pink-500 to-blue-500 rounded-full opacity-20 blur-3xl animate-rotate-slow"></div>
      <div className="absolute -bottom-10 -right-16 w-80 h-80 bg-gradient-to-r from-yellow-300 via-red-400 to-pink-500 rounded-full opacity-10 blur-2xl animate-rotate-reverse"></div>

      {/* Header Title */}
      <motion.h1
        whileHover={{ scale: 1.02 }}
        className="relative text-4xl md:text-5xl font-extrabold text-gray-900 dark:text-gray-100 leading-tight flex items-center gap-3 transition-colors duration-300"
      >
        {greeting ? greeting + "," : "Welcome,"}{" "}
        <span className="text-blue-600 dark:text-blue-400">{clientName}</span>
        <Sparkles className="w-6 h-6 text-yellow-400 animate-pulse" />
      </motion.h1>

      <motion.p
        initial={{ opacity: 0, y: 10 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6, delay: 0.3 }}
        className="mt-2 text-gray-600 dark:text-gray-300 text-lg md:text-xl"
      >
        Your current booking details and personalized dashboard.
      </motion.p>

      {/* Stats / Booking Cards */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8, delay: 0.5 }}
        className="mt-6 grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-6"
      >
        {stats.map((stat, idx) => (
          <motion.div
            key={idx}
            whileHover={{ scale: 1.05 }}
            transition={{ type: "spring", stiffness: 300, damping: 20 }}
            className={`flex flex-col items-center justify-center gap-2 p-4 rounded-3xl text-white bg-gradient-to-r ${stat.gradient} shadow-2xl text-center`}
          >
            <div className="p-3 rounded-full bg-white/20 flex items-center justify-center">
              {stat.icon}
            </div>
            <p className="text-xl font-bold">{stat.value}</p>
            <p className="text-sm opacity-80">{stat.label}</p>
          </motion.div>
        ))}
      </motion.div>
    </motion.div>
  );
};

export default DashboardHeader;
