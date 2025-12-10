import React, { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { ChevronDown, HelpCircle } from "lucide-react";

const faqs = [
  {
    q: "What are the check-in and check-out times?",
    a: "Check-in is available from 3:00 PM, and check-out is at 12:00 PM. Early check-in or late check-out can be arranged upon availability.",
  },
  {
    q: "Does the hotel provide airport transportation?",
    a: "Yes, we offer private airport transfers upon request. Please contact our concierge at least 24 hours prior to arrival to arrange the service.",
  },
  {
    q: "Is breakfast included with my reservation?",
    a: "Many of our room packages include complimentary breakfast. Additional dining options such as à la carte and full-board plans are also available.",
  },
  {
    q: "Are pets allowed at the hotel?",
    a: "Small pets are welcome in select accommodations. Kindly inform us in advance so we can prepare the appropriate arrangements.",
  },
  {
    q: "What is your cancellation policy?",
    a: "Most reservations can be modified or canceled free of charge up to 48 hours before arrival, depending on the selected rate plan.",
  },
];

export default function FAQSection() {
  const [activeIndex, setActiveIndex] = useState<number | null>(null);

  return (
    <section
      id="faq"
      className="relative py-28 px-8 overflow-hidden 
                 bg-gradient-to-b from-white/90 via-gray-100/70 to-white/90 
                 text-gray-800 dark:from-black/95 dark:via-gray-900 dark:to-black/95 dark:text-yellow-100"
    >
      {/* ✨ تأثيرات خلفية */}
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,rgba(56,189,248,0.1),transparent)] blur-[160px]" />

      <div className="relative z-10 max-w-5xl mx-auto text-center">
        {/* 💎 العنوان */}
        <motion.h2
          initial={{ opacity: 0, y: 60 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 1 }}
          className="text-5xl md:text-6xl font-extrabold mb-6 
                     bg-gradient-to-r from-blue-600 via-cyan-500 to-blue-700
                     dark:from-yellow-400 dark:via-yellow-300 dark:to-yellow-500
                     bg-clip-text text-transparent drop-shadow-[0_0_8px_rgba(56,189,248,0.4)]"
        >
          Frequently Asked Questions
        </motion.h2>

        <p className="text-gray-600 dark:text-gray-300 max-w-2xl mx-auto mb-16 text-lg leading-relaxed">
          Find quick answers to the most common questions our guests ask —
          everything from booking policies to exclusive services.
        </p>

        {/* 🧩 الأسئلة */}
        <div className="space-y-6 text-left max-w-3xl mx-auto">
          {faqs.map((item, i) => {
            const isOpen = activeIndex === i;
            return (
              <motion.div
                key={i}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ delay: i * 0.1, duration: 0.6 }}
                className="bg-white/60 dark:bg-white/5 backdrop-blur-xl 
                           border border-blue-400/20 rounded-2xl p-5 shadow-[0_0_25px_rgba(59,130,246,0.15)] 
                           hover:shadow-[0_0_40px_rgba(56,189,248,0.25)] transition-all cursor-pointer"
                onClick={() => setActiveIndex(isOpen ? null : i)}
              >
                <div className="flex items-center justify-between">
                  <h3 className="text-lg md:text-xl font-semibold flex items-center gap-2">
                    <HelpCircle className="w-5 h-5 text-blue-500 dark:text-yellow-400" />
                    {item.q}
                  </h3>
                  <motion.div
                    animate={{ rotate: isOpen ? 180 : 0 }}
                    transition={{ duration: 0.3 }}
                  >
                    <ChevronDown className="w-5 h-5 text-blue-500 dark:text-yellow-300" />
                  </motion.div>
                </div>

                <AnimatePresence initial={false}>
                  {isOpen && (
                    <motion.div
                      initial={{ opacity: 0, height: 0 }}
                      animate={{ opacity: 1, height: "auto" }}
                      exit={{ opacity: 0, height: 0 }}
                      transition={{ duration: 0.4 }}
                      className="overflow-hidden"
                    >
                      <p className="text-gray-700 dark:text-gray-300 mt-4 pl-7 pr-3 leading-relaxed text-base">
                        {item.a}
                      </p>
                    </motion.div>
                  )}
                </AnimatePresence>
              </motion.div>
            );
          })}
        </div>

        {/* 🌟 اقتباس ختامي */}
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.6, duration: 1 }}
          className="mt-20 italic text-lg text-blue-500/80 dark:text-yellow-200/80 max-w-xl mx-auto"
        >
          “Every question brings you closer to a seamless experience.”
        </motion.div>

        {/* ⚜️ خط زخرفي */}
        <motion.div
          initial={{ width: 0 }}
          whileInView={{ width: "100%" }}
          transition={{ duration: 1.5 }}
          className="mt-20 h-[2px] bg-gradient-to-r from-transparent via-blue-400 to-transparent 
                     shadow-[0_0_25px_rgba(56,189,248,0.8)]"
        />
      </div>
    </section>
  );
}
