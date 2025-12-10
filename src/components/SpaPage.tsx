import React, { Suspense, lazy } from "react";
import { motion } from "framer-motion";

// 🧖 أقسام صفحة السبا
import SpaHero from "./SpaPage/SpaHero";
import SpaSection from "./SpaPage/SpaSection";
import SpaStats from "./SpaPage/SpaStats";
import TestimonialsSection from "./SpaPage/TestimonialsSection";
import StorySection from "./SpaPage/StorySection";
import ExpertsSpa from "./SpaPage/ExpertsSpa";



export default function SpaPage() {
  return (
    <div
      className="w-full min-h-screen overflow-hidden 
                 bg-gradient-to-b from-[#f5f9f7] via-[#e6f5ee] to-[#f5f9f7] 
                 dark:from-[#050505] dark:via-[#0a0f0a] dark:to-black
                 text-gray-900 dark:text-gray-100"
    >
      <SpaHero />
      <StorySection />
      <SpaSection />
      <ExpertsSpa />
      <SpaStats />
      <TestimonialsSection />
    </div>
  );
}
