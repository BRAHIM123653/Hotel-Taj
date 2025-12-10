import React, { useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
  Star,
  Sliders,
  Shield,
  Bell,
  MessageCircle,
  CreditCard,
  Calendar,
  Edit3,
  BarChart2,
  Database,
  X,
} from "lucide-react";

type SidebarProps = {
  isOpen: boolean;
  onClose: () => void;
  className?: string;
};

const menuItems = [
  { label: "Loyalty Points", icon: <Star className="w-5 h-5 text-purple-500" /> },
  { label: "Preferences", icon: <Sliders className="w-5 h-5 text-purple-500" /> },
  { label: "Security", icon: <Shield className="w-5 h-5 text-purple-500" /> },
  { label: "Notifications", icon: <Bell className="w-5 h-5 text-purple-500" /> },
  { label: "Reviews", icon: <MessageCircle className="w-5 h-5 text-purple-500" /> },
  { label: "Payments", icon: <CreditCard className="w-5 h-5 text-purple-500" /> },
  { label: "Bookings", icon: <Calendar className="w-5 h-5 text-purple-500" /> },
  { label: "Edit Data", icon: <Edit3 className="w-5 h-5 text-purple-500" /> },
  { label: "Statistics", icon: <BarChart2 className="w-5 h-5 text-purple-500" /> },
  { label: "Data", icon: <Database className="w-5 h-5 text-purple-500" /> },
];

export default function Sidebar({ isOpen, onClose, className }: SidebarProps) {

  // منع تمرير الصفحة عند فتح الشريط الجانبي
  useEffect(() => {
    if (isOpen) {
      document.body.style.overflow = "hidden";
    } else {
      document.body.style.overflow = "auto";
    }
    return () => {
      document.body.style.overflow = "auto";
    };
  }, [isOpen]);

  return (
    <AnimatePresence>
      {isOpen && (
        <motion.div
          className="fixed inset-0 z-50 flex"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
        >
          {/* خلفية شفافة */}
          <motion.div
            className="fixed inset-0 bg-black/50 backdrop-blur-sm pointer-events-auto"
            onClick={onClose}
            initial={{ opacity: 0 }}
            animate={{ opacity: 0.5 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.3 }}
          />

          {/* القائمة */}
          <motion.div
            className={`relative w-72 bg-white h-full shadow-2xl p-6 flex flex-col overflow-hidden ${className}`}
            initial={{ x: "-100%" }}
            animate={{ x: 0 }}
            exit={{ x: "-100%" }}
            transition={{ type: "spring", stiffness: 250, damping: 25 }}
          >
            {/* زر الإغلاق */}
            <motion.button
              onClick={onClose}
              className="absolute top-4 right-4 w-10 h-10 flex items-center justify-center
                         rounded-full bg-purple-600 text-white
                         hover:bg-purple-700 transition-colors duration-200
                         z-50"
              whileHover={{ scale: 1.1, rotate: 90 }}
              whileTap={{ scale: 0.9 }}
            >
              <X className="w-5 h-5" />
            </motion.button>

            {/* عنوان */}
            <motion.div
              className="mb-6"
              initial={{ opacity: 0, y: -15 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.4 }}
            >
              <h1 className="text-3xl font-extrabold text-transparent bg-clip-text bg-gradient-to-r from-purple-500 via-pink-500 to-red-500 drop-shadow-[0_0_8px_rgba(255,0,150,0.6)]">
                Hotel Taj
              </h1>
              <p className="text-sm text-gray-500 mt-1">Your luxury experience</p>
            </motion.div>

            {/* القائمة */}
            <ul className="flex-1 overflow-y-auto pr-2 space-y-3 scrollbar-thin scrollbar-thumb-purple-300 scrollbar-track-gray-100 hover:scrollbar-thumb-purple-500">
              {menuItems.map((item, index) => (
                <motion.li
                  key={item.label}
                  className="rounded-lg hover:bg-purple-50 transition-colors"
                  initial={{ opacity: 0, x: -20 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: 0.04 * index }}
                >
                  <button className="w-full flex items-center gap-3 p-3 font-medium text-gray-700">
                    {item.icon}
                    {item.label}
                  </button>
                </motion.li>
              ))}
            </ul>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
   