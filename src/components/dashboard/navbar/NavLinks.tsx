import React from "react";
import { NavLink } from "./types";
import { motion } from "framer-motion";
import { cn } from "../../../utils/cn";

interface Props {
  links: NavLink[];
  className?: string;
}

const hoverVariants = {
  initial: { y: 0 },
  hover: { y: -3 },
};

export default function NavLinks({ links, className }: Props) {
  return (
    <ul className={cn("hidden md:flex items-center gap-6", className)}>
      {links.map((link, idx) => (
        <motion.li
          key={idx}
          variants={hoverVariants}
          initial="initial"
          whileHover="hover"
          transition={{
            type: "spring",
            stiffness: 300,
            damping: 20,
            mass: 0.2,
            duration: 0.2,
          }}
        >
          <a
            href={link.href}
            aria-label={link.label}
            className={cn(
              "group flex items-center gap-2 text-sm font-medium transition-colors",
              "text-gray-700 dark:text-gray-300",
              "hover:text-blue-600 dark:hover:text-blue-400"
            )}
          >
            {/* Icon animation */}
            <motion.span
              className="text-lg"
              whileHover={{ rotate: 6, scale: 1.1 }}
              transition={{ duration: 0.15 }}
            >
              {link.icon}
            </motion.span>

            {/* Text underline animation */}
            <span className="relative">
              {link.label}
              <span
                className="absolute left-0 -bottom-0.5 h-0.5 w-0 bg-blue-600 dark:bg-blue-400 
                transition-all duration-300 group-hover:w-full"
              />
            </span>
          </a>
        </motion.li>
      ))}
    </ul>
  );
}
