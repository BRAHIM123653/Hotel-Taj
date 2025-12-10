import React from "react";
import { motion } from "framer-motion";
import { LucideIcon } from "lucide-react";

interface ServiceIconProps {
  icon: LucideIcon;
  label: string;
}

const ServiceIcon: React.FC<ServiceIconProps> = ({ icon: Icon, label }) => {
  return (
    <motion.div
      className="group cursor-pointer flex flex-col items-center justify-center gap-2 p-5 md:p-6 rounded-3xl bg-gradient-to-tr from-white/10 to-white/5 backdrop-blur-2xl border border-white/20 shadow-lg hover:shadow-2xl transition-all duration-500"
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      whileHover={{ scale: 1.2 }}
      transition={{ duration: 0.6, ease: "easeOut" }}
    >
      <motion.div
        className="p-4 rounded-2xl bg-white/20 border border-white/30 shadow-inner hover:shadow-[0_0_20px_rgba(255,255,255,0.4)]"
        whileHover={{ rotate: 12, scale: 1.3 }}
        transition={{ type: "spring", stiffness: 220, damping: 12 }}
      >
        <Icon className="w-10 h-10 md:w-12 md:h-12 text-white drop-shadow-md" />
      </motion.div>

      <motion.span
        className="text-white text-sm md:text-base font-semibold tracking-wide select-none"
        initial={{ opacity: 0, y: 5 }}
        whileHover={{ opacity: 1, y: -2 }}
        transition={{ duration: 0.3, ease: "easeOut" }}
      >
        {label}
      </motion.span>
    </motion.div>
  );
};

export default ServiceIcon;
