import React, { useState } from "react";
import Logo from "./Logo";
import NavLinks from "./NavLinks";
import NotificationButton from "./NotificationButton";
import ServicesMenu from "./ServicesMenu";
import UserMenu from "./UserMenu";
import HelpButton from "./HelpButton";
import MobileMenu from "./MobileMenu";
import ThemeToggle from "./ThemeToggle";
import { NavbarProps } from "./types";

import {
  Menu,
  Calendar,
  Headphones,
  Tag,
  CreditCard,
  Star,
  MessageSquare,
  Newspaper,
} from "lucide-react";

import { motion, AnimatePresence } from "framer-motion";

export default function Navbar({ user }: NavbarProps) {
  const [mobileOpen, setMobileOpen] = useState(false);

  const links = [
    { label: "Bookings", href: "/bookings", icon: <Calendar className="w-4 h-4" /> },
    { label: "Offers", href: "/offers", icon: <Tag className="w-4 h-4" /> },
    { label: "Billing", href: "/billing", icon: <CreditCard className="w-4 h-4" /> },
    { label: "Favorites", href: "/favorites", icon: <Star className="w-4 h-4" /> },
    { label: "Reviews", href: "/reviews", icon: <MessageSquare className="w-4 h-4" /> },
    { label: "News", href: "/news", icon: <Newspaper className="w-4 h-4" /> },
  ];

  return (
    <motion.nav
      initial={{ y: -80 }}
      animate={{ y: 0 }}
      transition={{ duration: 0.5, ease: "easeOut" }}
      className="
        fixed top-0 w-full z-50
        backdrop-blur-xl bg-white/70 dark:bg-gray-900/70
        border-b border-white/20 dark:border-gray-800/40
        shadow-md
      "
    >
      <div className="max-w-7xl mx-auto px-5 py-3 flex items-center justify-between">

        {/* LEFT SECTION */}
        <div className="flex items-center gap-8">
          <Logo />

          {/* ⭐ SERVICES MENU كأول زر بعد اللوجو */}
          <ServicesMenu />
          <HelpButton />

          {/* Desktop NavLinks */}
          <NavLinks links={links} />
        </div>

        {/* RIGHT SECTION */}
        <div className="flex items-center gap-4">
          <ThemeToggle />
          <NotificationButton />
          <UserMenu user={user} />

          {/* Mobile Menu Button */}
          <button
            className="md:hidden p-2 rounded-lg hover:bg-gray-200/50 dark:hover:bg-gray-700/40 transition-all"
            onClick={() => setMobileOpen(true)}
          >
            <Menu className="w-7 h-7 text-gray-700 dark:text-gray-300" />
          </button>
        </div>
      </div>

      {/* Mobile Menu */}
      <AnimatePresence>
        {mobileOpen && (
          <MobileMenu
            open={mobileOpen}
            onClose={() => setMobileOpen(false)}
            links={links}
          />
        )}
      </AnimatePresence>

      {/* Neon Accent Bar */}
      <motion.div
        className="absolute bottom-0 left-0 w-full h-0.5 bg-gradient-to-r from-purple-500 via-blue-500 to-cyan-400"
        initial={{ scaleX: 0 }}
        animate={{ scaleX: 1 }}
        transition={{ duration: 0.8, ease: "easeOut" }}
      />
    </motion.nav>
  );
}
