import React from "react";
import { motion, AnimatePresence } from "framer-motion";
import { X } from "lucide-react";
import { NavLink } from "./types";

interface Props {
  open: boolean;
  onClose: () => void;
  links: NavLink[];
}

export default function MobileMenu({ open, onClose, links }: Props) {
  return (
    <AnimatePresence>
      {open && (
        <>
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 0.4 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 bg-black z-40"
            onClick={onClose}
          />

          <motion.div
            initial={{ x: -260 }}
            animate={{ x: 0 }}
            exit={{ x: -260 }}
            transition={{ type: "spring", stiffness: 120, damping: 22 }}
            className="fixed top-0 left-0 h-full w-64 bg-white dark:bg-gray-900 shadow-lg z-50 p-5"
          >
            <button onClick={onClose} className="mb-6">
              <X className="w-6 h-6 text-gray-600 dark:text-gray-300" />
            </button>

            <ul className="space-y-4">
              {links.map((link, i) => (
                <li key={i}>
                  <a
                    href={link.href}
                    className="flex items-center gap-3 text-gray-700 dark:text-gray-300 text-lg font-medium"
                  >
                    {link.icon}
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </motion.div>
        </>
      )}
    </AnimatePresence>
  );
}
