import React, { useEffect, useRef, useState } from "react";
import {
  Menu,
  X,
  Phone,
  Globe,
  Sun,
  Moon,
  Star,
  Sparkles,
  Crown,
  Home,
  BedDouble,
  Coffee,
  LogInIcon,
  Bath,
  Gift,
  MessageCircle,
} from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";
import { Link, useLocation } from "react-router-dom";

/**
 * Final Navbar:
 * - Desktop: preserved (old design/animations)
 * - Mobile: Side Drawer + Bottom Nav (fixed)
 * - Login working everywhere (react-router Link)
 * - Dark mode + Language menu
 *
 * Tailwind required.
 */

const LINKS = [
  { name: "Home", icon: <Home className="w-4 h-4" />, path: "/" },
  { name: "Rooms", icon: <BedDouble className="w-4 h-4" />, path: "/rooms" },
  { name: "Dining", icon: <Coffee className="w-4 h-4" />, path: "/dining" },
  { name: "Spa", icon: <Bath className="w-4 h-4" />, path: "/spa" },
  { name: "Offers", icon: <Gift className="w-4 h-4" />, path: "/offers" },
  { name: "Contact", icon: <MessageCircle className="w-4 h-4" />, path: "/contact" },
  { name: "Login", icon: <LogInIcon className="w-4 h-4" />, path: "/login" },
];

export default function Navbar({
  darkMode,
  setDarkMode,
}: {
  darkMode: boolean;
  setDarkMode: React.Dispatch<React.SetStateAction<boolean>>;
}) {
  // drawerOpen for mobile drawer; langOpen for language menu; scrolled for header bg
  const [drawerOpen, setDrawerOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [langOpen, setLangOpen] = useState(false);
  const location = useLocation();
  const drawerRef = useRef<HTMLDivElement | null>(null);
  const [isMobile, setIsMobile] = useState(window.innerWidth < 768);



  useEffect(() => {
    const check = () => setIsMobile(window.innerWidth < 768);

    check(); // أول مرة

    window.addEventListener("resize", check);
    return () => window.removeEventListener("resize", check);
  }, []);

  // close drawer when route changes
  useEffect(() => {
    setDrawerOpen(false);
  }, [location.pathname]);

  // close drawer when clicking outside
  useEffect(() => {
    function onClick(e: MouseEvent) {
      if (drawerOpen && drawerRef.current && !drawerRef.current.contains(e.target as Node)) {
        setDrawerOpen(false);
      }
    }
    window.addEventListener("mousedown", onClick);
    return () => window.removeEventListener("mousedown", onClick);
  }, [drawerOpen]);

  const languages = [
    { code: "ar", label: "العربية", flag: "🇲🇦" },
    { code: "en", label: "English", flag: "🇬🇧" },
    { code: "fr", label: "Français", flag: "🇫🇷" },
  ];

  return (
    <>
      {/* Header (Desktop preserved style) */}
      <motion.header
        initial={isMobile ? false : { y: -80, opacity: 0 }}
        animate={isMobile ? false : { y: 0, opacity: 1 }}
        transition={isMobile ? {} : { duration: 0.9, ease: "easeOut" }}
        className={`fixed w-full z-50 backdrop-blur-3xl transition-all duration-700 ${
          scrolled
            ? "bg-white/10 dark:bg-black/50 border-b border-blue-500/30 shadow-[0_0_35px_rgba(0,150,255,0.2)]"
            : "bg-transparent"
        }`}
        aria-label="Main navigation"
      >
        <div
          className={`max-w-[1500px] mx-auto px-6 py-4 flex items-center justify-between ${
            darkMode ? "text-white" : "text-gray-900"
          }`}
        >
          {/* Logo (same as old) */}
          <motion.a
            href="/"
            whileHover={{ scale: 1.1, rotate: 2 }}
            transition={{ type: "spring", stiffness: 120 }}
            className="flex items-center gap-3"
          >
            <div className="relative">
              <Sparkles className="absolute text-blue-400 -top-2 -left-2 animate-pulse" size={14} />
              <img
                src="/icons/logo.webp"
                alt="logo"
                className="w-12 h-12 rounded-xl border border-blue-400/40 shadow-[0_0_25px_rgba(59,130,246,0.5)]"
              />
            </div>
            <span
              className={`text-2xl font-extrabold tracking-wide ${
                darkMode
                  ? "text-transparent bg-clip-text bg-gradient-to-r from-blue-400 via-purple-400 to-pink-400"
                  : "text-transparent bg-clip-text bg-gradient-to-r from-indigo-600 via-purple-600 to-blue-600"
              }`}
            >
              Taj
            </span>
            <Crown
              size={20}
              className="text-yellow-400 ml-1 drop-shadow-[0_0_6px_rgba(255,215,0,0.6)] animate-bounce"
            />
          </motion.a>

          {/* Desktop Menu (exactly preserved structure & feel) */}
          {/* Desktop Menu – ALL LINKS have the Login underline effect */}
          <nav className="hidden md:flex items-center gap-10">
            {LINKS.map((link) => (
              <Link
                key={link.name}
                to={link.path}
                className={`flex items-center gap-2 text-sm font-semibold relative group ${
                  darkMode ? "hover:text-blue-400" : "text-gray-700 hover:text-indigo-600"
                }`}
              >
                <span className="transition-transform group-hover:rotate-6">{link.icon}</span>
                {link.name}

                {/* underline animation exactly like Login */}
                <motion.span
                  layoutId="underline"
                  className="absolute left-0 -bottom-1 w-0 group-hover:w-full h-[2px]
                    bg-gradient-to-r from-blue-500 via-purple-500 to-pink-500
                    rounded-full transition-all duration-500"
                />
              </Link>
            ))}

            {/* Theme toggle (unchanged) */}
            <motion.button
              whileTap={{ rotate: 360, scale: 1.2 }}
              onClick={() => setDarkMode(!darkMode)}
              className="p-2 rounded-full bg-gradient-to-r from-blue-500/20 to-pink-500/20 backdrop-blur-xl border border-white/20 shadow-lg hover:shadow-[0_0_20px_rgba(59,130,246,0.5)]"
              aria-label="Toggle theme"
            >
              {darkMode ? <Sun size={18} className="text-yellow-400" /> : <Moon size={18} className="text-blue-600" />}
            </motion.button>

            {/* Language selector (unchanged) */}
            <motion.div className="relative">
              <motion.button
                whileHover={{ rotate: 10, scale: 1.15 }}
                onClick={() => setLangOpen(!langOpen)}
                className="p-2 rounded-full border border-blue-400/30 backdrop-blur-md hover:shadow-[0_0_15px_rgba(59,130,246,0.5)]"
                aria-haspopup="true"
                aria-expanded={langOpen}
                aria-label="Select language"
              >
                <Globe size={18} className="text-blue-300" />
              </motion.button>

              <AnimatePresence>
                {langOpen && (
                  <motion.ul
                    initial={{ opacity: 0, y: -12 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -10 }}
                    transition={{ duration: 0.18 }}
                    className={`absolute right-0 mt-3 rounded-2xl px-4 py-2 shadow-2xl backdrop-blur-xl ${
                      darkMode ? "bg-black/70 text-white" : "bg-white/80 text-gray-900"
                    }`}
                    role="menu"
                  >
                    {languages.map((l) => (
                      <li
                        key={l.code}
                        className="flex items-center gap-2 py-2 cursor-pointer hover:text-blue-400 transition-colors"
                      >
                        <span>{l.flag}</span> {l.label}
                      </li>
                    ))}
                  </motion.ul>
                )}
              </AnimatePresence>
            </motion.div>

            {/* CTA Book Now (unchanged) */}
            <motion.a
              whileHover={{ scale: 1.05 }}
              href="#contact"
              className="ml-4 px-4 py-2 rounded-full bg-gradient-to-r from-blue-600 to-purple-600 text-white font-semibold shadow-lg hover:shadow-[0_0_25px_rgba(59,130,246,0.6)] flex items-center gap-2"
            >
              <Phone size={16} /> Book Now
            </motion.a>
          </nav>

          {/* Mobile controls (keeps the new Drawer trigger) */}
          <div className="flex items-center gap-3 md:hidden">
            {/* Theme toggle small */}
            <button
              onClick={() => setDarkMode(!darkMode)}
              aria-label="Toggle theme"
              className="p-2 rounded-full border border-white/10 bg-white/5"
            >
              {darkMode ? <Sun size={16} className="text-yellow-400" /> : <Moon size={16} className="text-blue-500" />}
            </button>

            {/* Drawer open */}
            <button
              onClick={() => setDrawerOpen(true)}
              aria-label="Open menu"
              className="p-2 rounded-full bg-gradient-to-r from-blue-500/10 to-pink-500/10 border border-white/10"
            >
              <Menu size={22} className="text-blue-400" />
            </button>
          </div>
        </div>
      </motion.header>

      {/* Mobile Drawer + Backdrop */}
      <AnimatePresence>
        {drawerOpen && (
          <>
            <motion.div
              initial={isMobile ? false : { opacity: 0 }}
              animate={{ opacity: 0.55 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.18 }}
              className="fixed inset-0 z-40 bg-black/60"
              aria-hidden="true"
              onClick={() => setDrawerOpen(false)}
            />

            <motion.aside
              initial={{ x: "-100%" }}
              animate={{ x: 0 }}
              exit={{ x: "-100%" }}
              transition={{ type: "spring", stiffness: 260, damping: 28 }}
              ref={drawerRef}
              className="fixed left-0 top-0 z-50 h-full w-[86%] max-w-xs p-5 bg-white/70 dark:bg-black/70 backdrop-blur-xl border-r border-white/10"
              aria-label="Mobile menu"
            >
              <div className="flex items-center justify-between mb-6">
                <Link to="/" className="flex items-center gap-3" onClick={() => setDrawerOpen(false)}>
                  <div className="relative">
                    <Sparkles className="absolute text-blue-400 -top-2 -left-2 animate-pulse" size={12} />
                    <img
                      src="/icons/logo.png"
                      alt="logo"
                      className="w-9 h-9 rounded-lg"
                      loading="lazy"
                    />
                  </div>

                  <div>
                    <div className="text-lg font-bold">Taj</div>
                    <div className="text-xs text-gray-500">Morocco — Hospitality</div>
                  </div>
                </Link>

                <button
                  onClick={() => setDrawerOpen(false)}
                  aria-label="Close menu"
                  className="p-2 rounded-full bg-white/5 border border-white/10"
                >
                  <X size={20} />
                </button>
              </div>

              <nav className="flex flex-col gap-2">
                {LINKS.map((link) => (
                  <Link
                    key={link.name}
                    to={link.path}
                    onClick={() => setDrawerOpen(false)}
                    className="flex items-center gap-3 p-3 rounded-xl hover:bg-white/10 transition-colors"
                    role="menuitem"
                  >
                    <div className="w-10 h-10 rounded-lg bg-white/5 flex items-center justify-center">{link.icon}</div>
                    <div className="flex-1">
                      <div className="font-semibold">{link.name}</div>
                      <div className="text-xs text-gray-500">Quick access</div>
                    </div>

                    {link.name === "Login" && (
                      <span className="px-3 py-1 text-xs rounded-full bg-gradient-to-r from-cyan-500 to-blue-600 text-black font-semibold">
                        Sign in
                      </span>
                    )}
                  </Link>
                ))}
              </nav>

              <div className="my-4 h-px bg-white/10" />

              <div className="flex items-center justify-between gap-3">
                <div className="flex items-center gap-2">
                  <button
                    onClick={() => setLangOpen((s) => !s)}
                    className="px-3 py-2 rounded-lg border border-white/10 bg-white/5"
                    aria-haspopup="true"
                    aria-expanded={langOpen}
                  >
                    <Globe size={16} />
                  </button>

                  <div className="text-sm">
                    <div className="font-semibold">Language</div>
                    <div className="text-xs text-gray-500">العربية / English / Français</div>
                  </div>
                </div>

                <a
                  href="tel:+212600000000"
                  className="px-3 py-2 rounded-lg bg-gradient-to-r from-blue-600 to-purple-600 text-white font-semibold"
                >
                  <Phone size={14} className="inline-block mr-2" />
                  Call Us
                </a>
              </div>

              <AnimatePresence>
                {langOpen && (
                  <motion.ul
                    initial={{ opacity: 0, y: -6 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -6 }}
                    transition={{ duration: 0.12 }}
                    className="mt-3 rounded-lg bg-white/80 dark:bg-black/70 p-2 shadow-sm text-sm"
                  >
                    {languages.map((l) => (
                      <li
                        key={l.code}
                        className="px-3 py-2 rounded-md hover:bg-white/10 cursor-pointer flex items-center gap-2"
                      >
                        <span>{l.flag}</span>
                        <span>{l.label}</span>
                      </li>
                    ))}
                  </motion.ul>
                )}
              </AnimatePresence>
            </motion.aside>
          </>
        )}
      </AnimatePresence>

      {/* Bottom Navigation (Mobile only; FIXED as requested) */}
      <nav className="fixed bottom-4 left-1/2 z-50 -translate-x-1/2 w-[92%] max-w-3xl md:hidden">
        <div className="flex items-center justify-between bg-white/80 dark:bg-black/75 backdrop-blur-xl border border-white/10 rounded-2xl px-3 py-2 shadow-lg">
          {[
            { key: "home", label: "Home", path: "/", icon: <Home /> },
            { key: "rooms", label: "Rooms", path: "/rooms", icon: <BedDouble /> },
            { key: "book", label: "Book", path: "#contact", icon: <Phone /> },
            { key: "offers", label: "Offers", path: "/offers", icon: <Gift /> },
            { key: "account", label: "Login", path: "/login", icon: <LogInIcon /> },
          ].map((item) => {
            const active = location.pathname === item.path;
            const content = (
              <div
                className={`flex flex-col items-center justify-center gap-1 px-3 py-1 rounded-lg transition-all ${
                  active ? "scale-105 bg-white/10" : "hover:bg-white/5"
                }`}
                aria-current={active ? "page" : undefined}
              >
                <div className="text-sm">{item.icon}</div>
                <div className="text-[11px]">{item.label}</div>
              </div>
            );

            if (item.path === "#contact") {
              return (
                <a key={item.key} href={item.path} className="flex-1 flex justify-center">
                  {content}
                </a>
              );
            }

            return (
              <Link key={item.key} to={item.path} className="flex-1 flex justify-center">
                {content}
              </Link>
            );
          })}
        </div>
      </nav>
    </>
  );
}
