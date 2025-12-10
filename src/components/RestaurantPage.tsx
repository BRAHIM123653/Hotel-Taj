import React, { Suspense, lazy } from "react";
import { motion } from "framer-motion";

// أقسام الصفحة
import HeroSection from "./RestaurantPage/HeroSection";
import StorySection from "./RestaurantPage/StorySection";
import SignatureDishes from "./RestaurantPage/SignatureDishes";
import ChefSection from "./RestaurantPage/ChefSection";
import MenuGallery from "./RestaurantPage/MenuGallery";
import TestimonialsSection from "./RestaurantPage/TestimonialsSection";
import RestaurantStats from "./RestaurantPage/RestaurantStats";


export default function RestaurantPage() {
  return (
    <div className="w-full min-h-screen bg-gradient-to-b from-[#0a0d10] via-[#13171c] to-black text-gray-100 overflow-hidden">
      <HeroSection />
      <StorySection />
      <SignatureDishes />
      <ChefSection />
      <MenuGallery />
      <RestaurantStats />
      <TestimonialsSection />
    </div>
  );
}
