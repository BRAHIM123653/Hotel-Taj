import React from "react";
import { motion } from "framer-motion";
import {
  Bed,
  Users,
  CalendarCheck,
  ChevronRight,
  Heart,
} from "lucide-react";
import { Room } from "./data";

// دالة لتنسيق السعر
function formatCurrency(value: number) {
  return new Intl.NumberFormat("en-US", {
    style: "currency",
    currency: "USD",
    minimumFractionDigits: 0,
  }).format(value);
}

type HeroProps = {
  suggestion: Room;
  onBook: () => void;
};

export default function Hero({ suggestion, onBook }: HeroProps) {
  return (
    <section className="grid grid-cols-1 lg:grid-cols-2 gap-8 items-center bg-gradient-to-b from-[#faf7f2] via-[#fffdfa] to-[#ffffff]">
      <motion.div
        initial={{ opacity: 0, x: -12 }}
        whileInView={{ opacity: 1, x: 0 }}
        viewport={{ once: true }}
        className="pt-6"
      >
        <p className="text-sm tracking-widest text-[#777777]">
          Hotel Taj
        </p>

        <h1 className="mt-4 text-4xl lg:text-5xl font-serif leading-tight">
          Quiet luxury, beautifully considered.
        </h1>

        <p className="mt-4 max-w-lg text-[#555555]">
          A minimalist sanctuary with carefully curated services. Book a suite
          designed for calm and craft your stay around privacy and presence.
        </p>

        <div className="mt-6 flex items-center gap-4">
          <button
            onClick={onBook}
            className="group inline-flex items-center gap-3 rounded-2xl px-6 py-3 bg-white border border-[#f1e9d6] shadow-[0_8px_20px_rgba(0,0,0,0.04)] hover:scale-[1.01] transition-transform duration-300"
          >
            <span className="text-sm">Book Suggested</span>
            <ChevronRight className="w-4 h-4 text-[#bfae7a]" />
          </button>

          <button className="inline-flex items-center gap-3 text-sm text-[#777777] px-3 py-2 rounded-lg hover:text-[#bfae7a] transition-colors">
            <Heart className="w-4 h-4" /> Save
          </button>
        </div>

        <div className="mt-8 flex flex-wrap items-center gap-6">
          <div className="flex items-center gap-3 text-sm text-[#777777]">
            <Bed className="w-4 h-4" /> {suggestion.beds} Beds
          </div>
          <div className="flex items-center gap-3 text-sm text-[#777777]">
            <Users className="w-4 h-4" /> {suggestion.capacity} Guests
          </div>
          <div className="flex items-center gap-3 text-sm text-[#777777]">
            <CalendarCheck className="w-4 h-4" /> {formatCurrency(suggestion.price)} / night
          </div>
        </div>
      </motion.div>

      <motion.div
        initial={{ opacity: 0, x: 12 }}
        whileInView={{ opacity: 1, x: 0 }}
        viewport={{ once: true }}
        className="relative rounded-2xl overflow-hidden bg-[#f9f6f2]"
      >
        <img
          alt="hero muted"
          src="/images/employees/user7.webp"
          className="w-full h-72 lg:h-[420px] object-cover"
        />
        <div className="absolute bottom-4 left-4 bg-white/60 backdrop-blur rounded-xl px-4 py-2 text-sm">
          Muted ambient — white balance
        </div>
      </motion.div>
    </section>
  );
}
