// src/components/ui/switch.tsx
import React from "react";
import { motion } from "framer-motion";

interface SwitchProps {
  checked: boolean;
  onChange: (checked: boolean) => void;
}

export const Switch: React.FC<SwitchProps> = ({ checked, onChange }) => {
  return (
    <div
      onClick={() => onChange(!checked)}
      className={`w-12 h-6 flex items-center rounded-full p-1 cursor-pointer transition-colors ${
        checked ? "bg-blue-500" : "bg-gray-300"
      }`}
    >
      <motion.div
        layout
        className="bg-white w-4 h-4 rounded-full shadow-md"
        transition={{ type: "spring", stiffness: 700, damping: 30 }}
      />
    </div>
  );
};
