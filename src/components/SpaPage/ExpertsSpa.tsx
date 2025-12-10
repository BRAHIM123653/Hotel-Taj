"use client";
import React from "react";
import { motion } from "framer-motion";
import "../styles/spaExperts.css";


const experts = [
  {
    id: 1,
    name: "Lina Moreau",
    role: "Aromatherapy Specialist",
    img: "https://images.unsplash.com/photo-1605296867304-46d5465a13f1?auto=format&fit=crop&w=900&q=60",
    desc: "Fragrance is the key to unlocking inner calm and relaxation.",
  },
  {
    id: 2,
    name: "Rami Haddad",
    role: "Hammam Master",
    img: "https://images.unsplash.com/photo-1590080875839-1f1a6c4d8d9a?auto=format&fit=crop&w=900&q=60",
    desc: "True purification begins with tradition, warmth, and wisdom.",
  },
  {
    id: 3,
    name: "Amelia Tan",
    role: "Luxury Facial Expert",
    img: "https://images.unsplash.com/photo-1606112219348-204d7d8b94ee?auto=format&fit=crop&w=900&q=60",
    desc: "Every treatment is a dance between science and serenity.",
  },
  {
    id: 4,
    name: "Daniel Cho",
    role: "Thai Massage Therapist",
    img: "https://images.unsplash.com/photo-1605296867424-35fc25c921d4?auto=format&fit=crop&w=900&q=60",
    desc: "Healing through ancient movement and mindful touch.",
  },
];

export default function SpaExperts() {
  return (
    <section className="py-24 px-6 relative bg-gradient-to-b from-blue-50 via-white to-rose-50 overflow-hidden">
      {/* خلفيات ضبابية */}
      <div className="absolute inset-0 -z-10">
        <div className="absolute top-20 left-16 w-96 h-96 bg-cyan-100 rounded-full blur-3xl" />
        <div className="absolute bottom-10 right-16 w-[28rem] h-[28rem] bg-pink-100 rounded-full blur-3xl" />
      </div>

      <motion.h2
        initial={{ opacity: 0, y: 40 }}
        whileInView={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8 }}
        className="text-center text-5xl md:text-6xl font-extrabold mb-16 bg-gradient-to-r from-pink-400 to-cyan-400 bg-clip-text text-transparent"
      >
        Meet Our Spa Experts
      </motion.h2>

      {/* شبكة البطاقات */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-10 max-w-7xl mx-auto">
        {experts.map((expert, i) => (
          <motion.div
            key={expert.id}
            initial={{ opacity: 0, y: 50 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ delay: i * 0.2 }}
            className="flip-card"
          >
            <div className="flip-card-inner">
              {/* الوجه الأمامي */}
              <div className="flip-card-front">
                <img src={expert.img} alt={expert.name} />
                <div className="overlay">
                  <h3>{expert.name}</h3>
                  <p>{expert.role}</p>
                </div>
              </div>

              {/* الوجه الخلفي */}
              <div className="flip-card-back">
                <h3>{expert.name}</h3>
                <p className="role">{expert.role}</p>
                <p className="desc">“{expert.desc}”</p>
                <div className="stars">
                  {Array.from({ length: 5 }).map((_, idx) => (
                    <span key={idx} className={idx < 4 ? "star" : "star dim"}>
                      ★
                    </span>
                  ))}
                </div>
                <button className="flip-btn">
                  Book with {expert.name.split(" ")[0]}
                </button>
              </div>
            </div>
          </motion.div>
        ))}
      </div>
    </section>
  );
}
