// src/components/ProfilePages/AboutPage.tsx
import React from "react";
import HeroSection from "./HeroSection";
import GallerySection from "./GallerySection";
import { MissionSection } from "./MissionSection";
import { TeamSection } from "./TeamSection";
import { TimelineSection } from "./TimelineSection";
import { ValuesSection } from "./ValuesSection";
import { FinalSection } from "./FinalSection";

export default function AboutPage() {
  return (
    <main className="min-h-screen bg-gradient-to-b from-sky-50 via-white to-slate-50 dark:from-slate-900 dark:via-slate-950 dark:to-slate-900 text-slate-800 dark:text-slate-100 antialiased overflow-x-hidden">
      <HeroSection />

      {/* Gallery */}
      <GallerySection/>

      <MissionSection />
      <TeamSection />
      <TimelineSection />
      <ValuesSection />
      <FinalSection />
    </main>
  );
}
