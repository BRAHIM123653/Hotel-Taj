import React from "react";
import { motion } from "framer-motion";
import { useNavigate } from "react-router-dom";
import {
  Facebook,
  Instagram,
  Twitter,
  Mail,
  Linkedin,
  Globe2,
  Star,
} from "lucide-react";

export default function Footer() {
  const navigate = useNavigate();

  const linkRoutes: Record<string, string> = {
    "About Us": "/about",
    "Suites & Villas": "/suites",
    "Dining Experience": "/restaurant",
    "Spa & Wellness": "/spa",
    "Gallery": "/gallery",
    "Help Center": "/help-center",
    "Terms & Conditions": "/terms",
    "Privacy Policy": "/privacy",
    "FAQs": "/faqs",
    "Rooms": "/rooms",
    "Restaurant": "/restaurant",
    "SPA": "/spa",
    "Transportation": "/transportation",
  };

  return (
    <footer
      className="
        relative 
        bg-gradient-to-b from-[#01040d] via-[#030b18] to-[#000000]
        text-gray-300 
        pt-20 pb-10 px-6
        sm:pt-24 sm:pb-12 sm:px-8
        border-t border-blue-900/30 
        overflow-hidden
      "
    >
      {/* 🔹 الخلفيات */}
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_bottom_left,rgba(56,189,248,0.15),transparent_70%)] blur-[120px]" />
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_top_right,rgba(59,130,246,0.12),transparent_80%)] blur-[140px]" />

      {/* 🌍 الكرة — تظهر فقط من md */}
      <motion.div
        animate={{ rotate: 360, scale: [1, 1.1, 1], opacity: [0.2, 0.35, 0.2] }}
        transition={{ duration: 28, repeat: Infinity, ease: "linear" }}
        className="absolute -top-8 -right-10 hidden md:block"
      >
        <Globe2 size={160} className="text-cyan-400/20" />
      </motion.div>

      {/* 🌟 النجم */}
      <motion.div
        animate={{ scale: [1, 1.4, 1], opacity: [0.3, 1, 0.3] }}
        transition={{ duration: 2, repeat: Infinity, ease: "easeInOut" }}
        className="absolute top-20 left-12 text-cyan-300/70 max-sm:hidden"
      >
        <Star size={22} />
      </motion.div>

      <div className="relative z-10 container mx-auto max-w-7xl">
        {/* 🔹 الصف الأول */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 pb-16 border-b border-white/10 max-sm:text-center">
          {/* ✨ وصف العلامة */}
          <motion.div
            initial={{ opacity: 0, y: 40 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
          >
            <h3 className="text-3xl sm:text-4xl font-extrabold bg-gradient-to-r from-cyan-300 via-blue-400 to-cyan-500 bg-clip-text text-transparent drop-shadow-[0_0_15px_rgba(56,189,248,0.3)]">
              Hotel Taj
            </h3>
            <p className="mt-4 text-sm sm:text-base max-w-lg leading-relaxed text-gray-400 mx-auto lg:mx-0">
              Immerse yourself in Morocco’s refined hospitality — where heritage
              meets innovation in a realm of elegance.
            </p>
          </motion.div>

          {/* ✉️ الاشتراك */}
          <motion.div
            initial={{ opacity: 0, y: 40 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="flex flex-col justify-center max-sm:items-center max-sm:text-center"
          >
            <h4 className="text-lg font-semibold mb-4 uppercase tracking-wider text-cyan-400">
              Stay Updated
            </h4>

            <form
              onSubmit={(e) => e.preventDefault()}
              className="
                group flex items-center 
                bg-white/5 backdrop-blur-xl rounded-full overflow-hidden 
                border border-cyan-500/20 
                focus-within:border-cyan-400 transition-all
                max-sm:w-full
              "
            >
              <Mail className="ml-4 text-cyan-400 opacity-80" size={18} />
              <input
                type="email"
                placeholder="Enter your email"
                className="flex-1 bg-transparent text-sm text-gray-200 px-3 py-3 focus:outline-none"
              />
              <motion.button
                whileHover={{ scale: 1.05 }}
                className="bg-gradient-to-r from-cyan-500 to-blue-600 text-black px-6 py-3 text-sm font-semibold rounded-r-full hover:brightness-110 transition-all"
              >
                Subscribe
              </motion.button>
            </form>

            <p className="mt-3 text-xs text-gray-500">
              Exclusive offers & news. Unsubscribe anytime.
            </p>
          </motion.div>
        </div>

        {/* 🔹 الصف الثاني */}
        <div
          className="
            grid 
            grid-cols-1 sm:grid-cols-2 lg:grid-cols-4
            gap-10 sm:gap-14 
            pt-16 
            max-sm:text-center
          "
        >
          <FooterColumn
            title="Explore"
            delay={0.2}
            links={[
              "About Us",
              "Suites & Villas",
              "Dining Experience",
              "Spa & Wellness",
              "Gallery",
            ]}
            navigate={navigate}
            linkRoutes={linkRoutes}
          />

          <FooterColumn
            title="Support"
            delay={0.3}
            links={[
              "Help Center",
              "Terms & Conditions",
              "Privacy Policy",
              "FAQs",
            ]}
            navigate={navigate}
            linkRoutes={linkRoutes}
          />

          <FooterColumn
            title="Services"
            delay={0.4}
            links={["Rooms", "Restaurant", "SPA", "Transportation"]}
            navigate={navigate}
            linkRoutes={linkRoutes}
          />

          {/* 🌐 التواصل */}
          <motion.div
            initial={{ opacity: 0, y: 40 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.5 }}
          >
            <h4 className="text-lg sm:text-xl font-semibold mb-6 uppercase tracking-wider text-cyan-400">
              Connect
            </h4>

            <p className="text-sm text-gray-400 leading-relaxed mb-6">
              Follow us for daily inspirations, stories, and upcoming events.
            </p>

            <div className="flex items-center gap-5 max-sm:justify-center">
              {[Facebook, Instagram, Twitter, Linkedin].map((Icon, i) => (
                <motion.a
                  key={i}
                  href="#"
                  whileHover={{ scale: 1.2, y: -3 }}
                  className="text-gray-400 hover:text-cyan-300 transition"
                >
                  <Icon size={22} />
                </motion.a>
              ))}
            </div>
          </motion.div>
        </div>

        <div className="mt-16 border-t border-white/10"></div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.3 }}
          className="mt-8 text-center text-xs text-gray-500"
        >
          © {new Date().getFullYear()} Lalla Fortune — Designed with elegance in Morocco ✨
        </motion.div>
      </div>
    </footer>
  );
}

/* 🧩 مكون الأعمدة */
const FooterColumn = ({
  title,
  links,
  delay = 0,
  navigate,
  linkRoutes,
}: {
  title: string;
  links: string[];
  delay?: number;
  navigate: (path: string) => void;
  linkRoutes: Record<string, string>;
}) => (
  <motion.div
    initial={{ opacity: 0, y: 40 }}
    whileInView={{ opacity: 1, y: 0 }}
    transition={{ duration: 0.8, delay }}
    className="relative max-sm:pb-6"
  >
    <h4 className="text-lg sm:text-xl font-semibold mb-6 uppercase tracking-wider text-cyan-400">
      {title}
    </h4>

    <ul className="space-y-3 text-sm text-gray-300">
      {links.map((item) => (
        <li key={item}>
          <button
            onClick={() =>
              linkRoutes[item]
                ? navigate(linkRoutes[item])
                : console.warn(`No route defined for ${item}`)
            }
            className="group relative inline-block text-left cursor-pointer"
          >
            <span className="group-hover:text-cyan-300 transition">
              {item}
            </span>
            <span className="absolute bottom-0 left-0 w-0 h-[1px] bg-gradient-to-r from-blue-400 to-cyan-400 group-hover:w-full transition-all duration-300" />
          </button>
        </li>
      ))}
    </ul>
  </motion.div>
);
