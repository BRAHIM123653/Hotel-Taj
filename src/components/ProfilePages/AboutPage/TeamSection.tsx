import React from "react";
import { motion } from "framer-motion";
import { fadeUp, staggerParent } from "./motionVariants";
import { Avatar } from "./ui/Avatar";
import { Linkedin, Twitter, Instagram, ArrowRight } from "lucide-react";
import { Button } from "./ui/Button";

const team = [
  {
    name: "Sophia Laurent",
    role: "General Manager",
    img: "https://images.unsplash.com/photo-1502685104226-ee32379fefbe?auto=format&fit=crop&w=500&q=80",
  },
  {
    name: "Ethan Romero",
    role: "Creative Director",
    img: "https://images.unsplash.com/photo-1595152772835-219674b2a8a6?auto=format&fit=crop&w=500&q=80",
  },
  {
    name: "Léa Nasser",
    role: "Guest Experience Lead",
    img: "https://images.unsplash.com/photo-1607746882042-944635dfe10e?auto=format&fit=crop&w=500&q=80",
  },
  {
    name: "William Zhang",
    role: "Head of Culinary Arts",
    img: "https://images.unsplash.com/photo-1595152772835-219674b2a8a6?auto=format&fit=crop&w=500&q=80",
  },
  {
    name: "Amelia Torres",
    role: "Marketing Manager",
    img: "https://images.unsplash.com/photo-1595152772835-219674b2a8a6?auto=format&fit=crop&w=500&q=80",
  },
];

export const TeamSection: React.FC = () => {
  return (
    <section className="py-28 bg-gradient-to-b from-white to-sky-50 dark:from-slate-900 dark:to-slate-800">
      <div className="max-w-7xl mx-auto px-6 text-center">
        {/* Section Header */}
        <motion.div
          variants={staggerParent}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
        >
          <motion.h2
            variants={fadeUp}
            className="text-3xl sm:text-4xl font-bold mb-6"
          >
            Meet Our Team
          </motion.h2>
          <motion.p
            variants={fadeUp}
            className="max-w-2xl mx-auto text-slate-600 dark:text-slate-300 mb-16"
          >
            A dedicated group of professionals driven by passion, creativity, and a shared vision to redefine luxury hospitality.
          </motion.p>
        </motion.div>

        {/* Team Grid */}
        <motion.div
          className="grid grid-cols-2 xs:grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-8"
          variants={staggerParent}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
        >
          {team.map((member, i) => (
            <motion.div
              key={i}
              variants={fadeUp}
              whileHover={{ scale: 1.05 }}
              className="flex flex-col items-center bg-white/70 dark:bg-slate-800/70 rounded-2xl p-5 sm:p-6 shadow-md hover:shadow-xl transition-all duration-300 w-full"            >
              <div className="relative w-32 h-32 mb-4">
                <Avatar src={member.img} alt={member.name} size={128} />
              </div>
              <h3 className="font-semibold text-lg">{member.name}</h3>
              <p className="text-sm text-slate-500 mb-3">{member.role}</p>
              <div className="flex gap-3 text-sky-600">
                <Linkedin size={18} className="hover:text-sky-800 transition" />
                <Twitter size={18} className="hover:text-sky-800 transition" />
                <Instagram size={18} className="hover:text-sky-800 transition" />
              </div>
            </motion.div>
          ))}
        </motion.div>

        {/* View More Button */}
        <motion.div
          variants={fadeUp}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          className="mt-16"
        >
          <Button className="bg-sky-600 hover:bg-sky-700 text-white font-medium px-6 py-3 rounded-full inline-flex items-center gap-2 transition">
            View More
            <ArrowRight size={18} />
          </Button>
        </motion.div>
      </div>
    </section>
  );
};
