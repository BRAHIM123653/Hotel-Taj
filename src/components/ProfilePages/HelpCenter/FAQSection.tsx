import React, { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { ChevronDown, HelpCircle, ChevronRight } from "lucide-react";

import type { Variants } from "framer-motion";

const fadeUp: Variants = {
  hidden: { opacity: 0, y: 30 },
  visible: {
    opacity: 1,
    y: 0,
    transition: {
      duration: 0.6,
      ease: [0.25, 0.1, 0.25, 1], // cubic-bezier curve (equivalent to easeOut)
    },
  },
};

const staggerParent: Variants = {
  hidden: {},
  visible: {
    transition: {
      staggerChildren: 0.15,
    },
  },
};



const faqs = [
  {
    q: "How can I modify my reservation?",
    a: "You can easily modify your booking by accessing your profile or contacting our support team anytime.",
  },
  {
    q: "Do you offer airport transfer?",
    a: "Yes, we provide luxury airport transfer upon request. Please mention it when booking or contact reception.",
  },
  {
    q: "Is breakfast included?",
    a: "Most of our packages include complimentary breakfast. Details are shown at the time of booking.",
  },
  {
    q: "How can I join the loyalty program?",
    a: "Simply register for free in your profile section and enjoy exclusive offers and early access.",
  },
  {
    q: "Do you offer group discounts?",
    a: "Absolutely! We provide tailored packages and exclusive deals for group reservations and corporate events.",
  },
  {
    q: "What if I need early check-in?",
    a: "We offer early check-in depending on availability. Please contact reception 24 hours before your arrival.",
  },
  {
    q: "Can I cancel my booking?",
    a: "Yes, you can cancel anytime based on the cancellation policy stated during booking.",
  },
];

export const FAQSection: React.FC = () => {
  const [active, setActive] = useState<string | null>(null);
  const [showAll, setShowAll] = useState(false);

  const visibleFaqs = showAll ? faqs : faqs.slice(0, 3);

  return (
    <section className="relative py-32 bg-gradient-to-b from-white via-sky-50/60 to-sky-100 dark:from-slate-900 dark:via-slate-800 dark:to-slate-900 overflow-hidden">
      {/* خلفية ضوء متحرك */}
      <motion.div
        className="absolute -top-20 -right-40 w-[600px] h-[600px] bg-sky-400/30 dark:bg-sky-500/20 rounded-full blur-[150px]"
        animate={{ x: [0, 50, -50, 0], y: [0, 40, -40, 0] }}
        transition={{ duration: 16, repeat: Infinity, ease: "easeInOut" }}
      />

      <div className="relative max-w-5xl mx-auto px-6">
        {/* العنوان */}
        <motion.div
          variants={staggerParent}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          className="text-center mb-20"
        >
          <motion.div
            variants={fadeUp}
            className="inline-flex items-center gap-2 bg-sky-100/50 dark:bg-sky-800/30 text-sky-700 dark:text-sky-300 px-4 py-2 rounded-full border border-sky-200/50 dark:border-sky-700/40 backdrop-blur"
          >
            <HelpCircle className="w-4 h-4" />
            <span className="text-sm font-medium">Need Assistance?</span>
          </motion.div>

          <motion.h2
            variants={fadeUp}
            className="text-5xl font-extrabold mt-6 mb-4 text-slate-900 dark:text-white tracking-tight"
          >
            Frequently Asked <span className="text-sky-600 dark:text-sky-400">Questions</span>
          </motion.h2>

          <motion.p
            variants={fadeUp}
            className="text-slate-600 dark:text-slate-300 max-w-2xl mx-auto text-lg"
          >
            Find quick answers to the most common questions about your stay and our services.
          </motion.p>
        </motion.div>

        {/* قائمة الأسئلة */}
        <motion.div
          variants={staggerParent}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: false }}
          className="space-y-5"
        >
          {visibleFaqs.map((item, i) => (
            <motion.div
              key={item.q}
              variants={fadeUp}
              className="group border border-slate-200/80 dark:border-slate-700/70 bg-white/60 dark:bg-slate-800/50 
                         backdrop-blur-xl rounded-2xl shadow-md hover:shadow-xl transition-all duration-300 overflow-hidden"
            >
              <button
                className="flex justify-between items-center w-full text-left px-6 py-5 font-semibold text-slate-800 dark:text-slate-100"
                onClick={() => setActive(active === item.q ? null : item.q)}
              >
                <span>{item.q}</span>
                <motion.div
                  animate={{ rotate: active === item.q ? 180 : 0 }}
                  transition={{ duration: 0.3 }}
                >
                  <ChevronDown className="w-5 h-5 text-sky-500 group-hover:text-sky-600 dark:text-sky-400" />
                </motion.div>
              </button>

              <AnimatePresence initial={false}>
                {active === item.q && (
                  <motion.div
                    key="content"
                    initial={{ opacity: 0, height: 0 }}
                    animate={{ opacity: 1, height: "auto" }}
                    exit={{ opacity: 0, height: 0 }}
                    transition={{ duration: 0.4, ease: "easeInOut" }}
                    className="px-6 pb-6 text-slate-700 dark:text-slate-300 text-sm leading-relaxed border-t border-slate-200/70 dark:border-slate-700/60"
                  >
                    {item.a}
                  </motion.div>
                )}
              </AnimatePresence>
            </motion.div>
          ))}
        </motion.div>

        {/* زر عرض المزيد */}
        <div className="flex justify-center mt-10">
          <motion.button
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.98 }}
            onClick={() => setShowAll(!showAll)}
            className="group inline-flex items-center gap-2 px-6 py-3 rounded-full font-medium
                       text-white bg-sky-600 hover:bg-sky-700 dark:bg-sky-500 dark:hover:bg-sky-600
                       shadow-md hover:shadow-lg transition-all duration-300"
          >
            {showAll ? "Show Less" : "Show More"}
            <ChevronRight
              className={`w-4 h-4 transition-transform duration-300 ${
                showAll ? "rotate-90" : ""
              }`}
            />
          </motion.button>
        </div>
      </div>

      {/* موجة خلفية */}
      <svg
        className="absolute bottom-0 left-0 w-full text-sky-200/40 dark:text-slate-700/40"
        viewBox="0 0 1440 320"
        fill="currentColor"
        xmlns="http://www.w3.org/2000/svg"
      >
        <path
          fillOpacity="0.3"
          d="M0,160L60,165.3C120,171,240,181,360,202.7C480,224,600,256,720,261.3C840,267,960,245,1080,240C1200,235,1320,245,1380,250.7L1440,256L1440,320L1380,320C1320,320,1200,320,1080,320C960,320,840,320,720,320C600,320,480,320,360,320C240,320,120,320,60,320L0,320Z"
        ></path>
      </svg>
    </section>
  );
};
