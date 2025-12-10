import React, { Suspense, lazy, useState, useEffect } from "react";
import Lottie from "lottie-react";
import loadingAnimation from "../assets/animations/loading1.json";

import HotelOverview from "./ExploreMorePage/HotelOverview";
import ServicesGallery from "./ExploreMorePage/ServicesGallery";
import FloatingParticles from "./ExploreMorePage/FloatingParticles";

// Lazy load heavy components
const HeroSection = lazy(() => import("./ExploreMorePage/HeroSection"));
const RoomCards = lazy(() => import("./ExploreMorePage/RoomCards"));
const Gallery3D = lazy(() => import("./ExploreMorePage/Gallery3D"));

export default function ExploreMorePage() {
  const [loading, setLoading] = useState(true);
  const [componentsLoaded, setComponentsLoaded] = useState(false);

  useEffect(() => {
    // تحميل جميع الأقسام في الخلفية
    const componentsToLoad = [
      import("./ExploreMorePage/HeroSection"),
      import("./ExploreMorePage/RoomCards"),
      import("./ExploreMorePage/Gallery3D"),
    ];

    Promise.all(componentsToLoad)
      .then(() => setComponentsLoaded(true))
      .catch(() => setComponentsLoaded(true));

    // إبقاء الـ Loader لمدة 10 ثوانٍ
    const timer = setTimeout(() => setLoading(false), 10000);
    return () => clearTimeout(timer);
  }, []);

  if (loading || !componentsLoaded) {
    return (
      <div className="w-screen h-screen flex items-center justify-center bg-[#f9f8f7]">
        {/* أيقونة تحميل Lottie فقط */}
        <div className="w-40 h-40">
          <Lottie animationData={loadingAnimation} loop={true} autoplay={true} />
        </div>
      </div>
    );
  }

  return (
    <div className="relative w-full bg-[#f9f8f7] text-[#0b1020] overflow-x-hidden">
      {/* HeroSection أولاً */}
      <Suspense fallback={null}>
        <HeroSection />
      </Suspense>

      {/* باقي الأقسام */}
      <HotelOverview />
      <ServicesGallery />

      <Suspense fallback={null}>
        <RoomCards />
      </Suspense>

      <Suspense fallback={null}>
        <Gallery3D />
      </Suspense>

      <FloatingParticles />
    </div>
  );
}
