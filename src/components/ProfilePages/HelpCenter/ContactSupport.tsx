import React from "react";
import { motion } from "framer-motion";
import { fadeUp, staggerParent } from "../AboutPage/motionVariants";
import { Phone, Mail, MapPin, Sparkles } from "lucide-react";

export const ContactSupport: React.FC = () => {
  const contactInfo = [
    {
      icon: <Phone className="w-8 h-8 text-sky-500" />,
      title: "Call Us",
      text: "+1 234 567 890",
      link: "tel:+1234567890",
    },
    {
      icon: <Mail className="w-8 h-8 text-sky-500" />,
      title: "Email",
      text: "support@hotel.com",
      link: "mailto:support@hotel.com",
    },
    {
      icon: <MapPin className="w-8 h-8 text-sky-500" />,
      title: "Visit Us",
      text: "123 Ocean Drive, Miami",
      link: "https://maps.google.com?q=123+Ocean+Drive,+Miami",
    },
  ];

  return (
    <section className="relative py-32 bg-gradient-to-b from-white via-sky-50/50 to-sky-100/60 dark:from-slate-950 dark:via-slate-900 dark:to-slate-800 overflow-hidden">
      {/* خلفية متحركة ناعمة */}
      <motion.div
        className="absolute top-[-100px] left-[-150px] w-[500px] h-[500px] bg-sky-400/30 dark:bg-sky-600/20 rounded-full blur-[160px]"
        animate={{ x: [0, 50, -50, 0], y: [0, 30, -30, 0] }}
        transition={{ duration: 18, repeat: Infinity, ease: "easeInOut" }}
      />
      <motion.div
        className="absolute bottom-[-150px] right-[-200px] w-[600px] h-[600px] bg-sky-300/20 dark:bg-sky-500/10 rounded-full blur-[180px]"
        animate={{ x: [0, -60, 60, 0], y: [0, -40, 40, 0] }}
        transition={{ duration: 22, repeat: Infinity, ease: "easeInOut" }}
      />

      {/* المحتوى */}
      <div className="relative max-w-6xl mx-auto px-6 text-center">
        <motion.div
          variants={staggerParent}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
        >
          {/* العنوان */}
          <motion.div
            variants={fadeUp}
            className="inline-flex items-center gap-2 bg-sky-100/40 dark:bg-sky-800/30 text-sky-700 dark:text-sky-300 px-4 py-2 rounded-full border border-sky-200/50 dark:border-sky-700/40 backdrop-blur mb-6"
          >
            <Sparkles className="w-4 h-4" />
            <span className="text-sm font-medium tracking-wide">
              Contact Support
            </span>
          </motion.div>

          <motion.h2
            variants={fadeUp}
            className="text-5xl md:text-6xl font-extrabold mb-6 text-slate-900 dark:text-white tracking-tight"
          >
            We're <span className="text-sky-600 dark:text-sky-400">Here</span> to Help
          </motion.h2>

          <motion.p
            variants={fadeUp}
            className="max-w-3xl mx-auto text-lg text-slate-600 dark:text-slate-300 mb-16 leading-relaxed"
          >
            Whether it’s a question about reservations, special requests, or general
            inquiries — our dedicated support team is always ready to assist you.
          </motion.p>
        </motion.div>

        {/* بطاقات التواصل */}
        <motion.div
          variants={staggerParent}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          className="grid md:grid-cols-3 gap-10"
        >
          {contactInfo.map((info, i) => (
            <motion.a
              key={i}
              href={info.link}
              target="_blank"
              rel="noopener noreferrer"
              variants={fadeUp}
              className="group relative border border-slate-200/60 dark:border-slate-700/60 rounded-3xl
                         bg-white/70 dark:bg-slate-800/40 backdrop-blur-xl p-10 shadow-lg
                         hover:shadow-sky-100 dark:hover:shadow-sky-900/40 hover:-translate-y-2
                         transition-all duration-500 overflow-hidden"
            >
              {/* تأثير داخلي */}
              <div className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-500 bg-gradient-to-br from-sky-100/40 to-transparent dark:from-sky-900/20 pointer-events-none" />

              <motion.div
                className="flex flex-col items-center gap-4 relative z-10"
                whileHover={{ scale: 1.05 }}
                transition={{ type: "spring", stiffness: 250, damping: 20 }}
              >
                <div className="p-4 bg-sky-100/50 dark:bg-sky-900/40 rounded-2xl shadow-inner">
                  {info.icon}
                </div>
                <h3 className="text-xl font-semibold text-slate-900 dark:text-white">
                  {info.title}
                </h3>
                <p className="text-slate-600 dark:text-slate-300">{info.text}</p>
              </motion.div>
            </motion.a>
          ))}
        </motion.div>
      </div>

      {/* موجة زخرفية أنيقة */}
      <svg
        className="absolute bottom-0 left-0 w-full text-sky-200/40 dark:text-slate-700/40"
        viewBox="0 0 1440 320"
        fill="currentColor"
        xmlns="http://www.w3.org/2000/svg"
      >
        <path
          fillOpacity="0.3"
          d="M0,160L60,165.3C120,171,240,181,360,202.7C480,224,600,256,720,261.3C840,267,960,245,1080,240C1200,235,1320,245,1380,250.7L1440,256L1440,320L0,320Z"
        ></path>
      </svg>
    </section>
  );
};
