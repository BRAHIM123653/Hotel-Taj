import React, { useEffect, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { User as UserType } from "./types";
import { useNavigate } from "react-router-dom";
import ClientInfo from "../account/ClientInfo";
import {
  LogOut,
  User,
  Settings,
  ChevronRight,
  BadgeCheck,
  ShieldCheck,
} from "lucide-react";

interface Props {
  user?: UserType | null;
}

export default function UserMenu({ user }: Props) {

  const navigate = useNavigate();
  const [showAccount, setShowAccount] = useState(false);


  const [darkMode, setDarkMode] = useState(document.documentElement.classList.contains("dark"));
  
  useEffect(() => {
    const observer = new MutationObserver(() => {
      setDarkMode(document.documentElement.classList.contains('dark'));
    });
    observer.observe(document.documentElement, { attributes: true, attributeFilter: ['class'] });
    return () => observer.disconnect();
  }, []);


  const [open, setOpen] = useState(false);

  if (!user) return null;

  return (
    <div
      className="relative group select-none"
      onMouseEnter={() => setOpen(true)}
      onMouseLeave={() => setOpen(false)}
    >
      {/* AURA GLOW ANIMATION */}
      <motion.div
        initial={false}
        animate={{ opacity: open ? 1 : 0 }}
        transition={{ duration: 0.6 }}
        className={`
          absolute inset-0 w-12 h-12 -top-1 rounded-full blur-xl pointer-events-none
          ${darkMode
            ? "bg-gradient-to-br from-purple-500/50 via-blue-400/40 to-cyan-300/30"
            : "bg-gradient-to-br from-purple-400/40 via-blue-300/30 to-cyan-200/30"
          }
        `}
      />

      {/* AVATAR */}
      <div className="relative">
        <motion.img
          src={user.avatar}
          alt={user.name}
          whileHover={{ scale: 1.07 }}
          transition={{ type: "spring", stiffness: 200, damping: 14 }}
          className="
            w-11 h-11 object-cover rounded-full cursor-pointer
            border border-gray-300/70 dark:border-gray-700/70
            shadow-lg
            relative z-10
          "
        />

        {/* ONLINE INDICATOR */}
        <motion.span
          animate={{ scale: open ? 1 : 1 }}
          className="
            absolute bottom-0 right-0 w-3.5 h-3.5 rounded-full 
            bg-green-500 border-[2.5px]
            border-white dark:border-gray-900 shadow-md
          "
        />
      </div>

      {/* DROPDOWN */}
      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ opacity: 0, y: 14, scale: 0.94 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 14, scale: 0.94 }}
            transition={{ duration: 0.22, ease: "easeOut" }}
            className={`
              absolute right-0 mt-4 w-64 z-[999]
              rounded-3xl p-4 backdrop-blur-3xl transition-all

              ${darkMode
                ? "bg-gradient-to-br from-black/90 to-gray-900/85 border border-gray-700/60 shadow-[0_0_35px_rgba(0,0,0,0.55)]"
                : "bg-gradient-to-br from-white/90 to-gray-50/90 border border-gray-300/70 shadow-[0_8px_25px_rgba(0,0,0,0.1)]"
              }
            `}
          >
            {/* USER CARD */}
            <div className="pb-3 border-b border-gray-300/30 dark:border-gray-600/30">
              <div className="flex items-center gap-3">
                <img
                  src={user.avatar}
                  className="w-9 h-9 rounded-full border border-gray-300 dark:border-gray-700"
                />
                <div>
                  <p className="text-sm font-semibold text-gray-900 dark:text-gray-100">
                    {user.name}
                  </p>
                  <p className="text-xs text-gray-500 dark:text-gray-400">
                    {user.email}
                  </p>
                </div>
              </div>

              {/* ROLE BADGE */}
              <motion.div
                whileHover={{ scale: 1.05 }}
                className={`
                  mt-3 inline-flex items-center gap-1.5
                  px-2.5 py-1 rounded-xl text-xs font-medium backdrop-blur-sm

                  ${darkMode
                    ? "bg-blue-600/20 text-blue-300"
                    : "bg-blue-500/10 text-blue-700"
                  }
                `}
              >
                <ShieldCheck className="w-3.5 h-3.5" />
                Verified Member
              </motion.div>
            </div>

            {/* MENU ITEMS */}
            <div className="mt-3 space-y-2">
              <DropdownItem
                icon={<User className="w-4 h-4" />}
                label="Profile"
                onClick={() => navigate('/client_info')}
              />


              <DropdownItem
                icon={<Settings className="w-4 h-4" />}
                label="Settings"
              />

              <DropdownItem
                icon={<BadgeCheck className="w-4 h-4 text-blue-500" />}
                label="Achievements"
              />

              <DropdownItem
                icon={<LogOut className="w-4 h-4" />}
                label="Logout"
                danger
              />
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}

/* ------------------ Dropdown Item ------------------ */
function DropdownItem({
  icon,
  label,
  danger,
  onClick,
}: {
  icon: React.ReactNode;
  label: string;
  danger?: boolean;
  onClick?: () => void;
}) {
  return (
    <motion.div
      whileHover={{ x: 6 }}
      whileTap={{ scale: 0.98 }}
      onClick={onClick}
      transition={{ type: "spring", stiffness: 260, damping: 18 }}
      className={`
        flex items-center justify-between p-2 px-3 rounded-xl cursor-pointer
        backdrop-blur-sm border border-transparent
        transition-all 
        ${
          danger
            ? "text-red-600 hover:bg-red-100/60 dark:text-red-300 dark:hover:bg-red-700/30"
            : "text-gray-700 hover:bg-gray-200/60 dark:text-gray-200 dark:hover:bg-gray-700/40"
        }
      `}
    >
      <div className="flex items-center gap-3">
        <span>{icon}</span>
        <span className="text-sm">{label}</span>
      </div>

      <ChevronRight className="w-4 h-4 opacity-40" />

    </motion.div>
    
  );
}
