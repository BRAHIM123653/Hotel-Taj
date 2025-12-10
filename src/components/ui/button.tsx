// src/components/ui/button.tsx
import React from "react";
import { motion, HTMLMotionProps } from "framer-motion";
import clsx from "clsx";

type ButtonVariant = "primary" | "secondary" | "ghost" | "outline" | "destructive";

interface ButtonProps extends HTMLMotionProps<"button"> {
  variant?: ButtonVariant;
}

export const Button: React.FC<ButtonProps> = ({ children, variant = "primary", className, ...props }) => {
  const baseStyle = "px-5 py-2 rounded-lg font-medium transition-colors duration-200";

  const variants: Record<ButtonVariant, string> = {
    primary: "bg-blue-600 text-white hover:bg-blue-700",
    secondary: "bg-gray-200 text-gray-900 hover:bg-gray-300",
    ghost: "bg-transparent text-blue-600 hover:bg-blue-50",
    outline: "border border-blue-600 text-blue-600 hover:bg-blue-50",
    destructive: "bg-red-600 text-white hover:bg-red-700",
  };

  return (
    <motion.button
      whileHover={{ scale: 1.05 }}
      whileTap={{ scale: 0.95 }}
      className={clsx(baseStyle, variants[variant], className)}
      {...props}
    >
      {children}
    </motion.button>
  );
};
