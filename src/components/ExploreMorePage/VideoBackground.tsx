import React from "react";

const VIDEO_BG_SRC = "https://cdn.example.com/ocean-reflections-loop.mp4"; // TODO: Replace with licensed asset

export default function VideoBackground() {
  return (
    <div className="absolute inset-0 -z-10 h-full w-full overflow-hidden">
      <video
        className="w-full h-full object-cover"
        playsInline
        autoPlay
        loop
        muted
        src={VIDEO_BG_SRC}
      />

      {/* ✅ Soft gradient overlay */}
      <div className="absolute inset-0 bg-gradient-to-b from-transparent via-white/10 to-white/40 pointer-events-none" />
    </div>
  );
}
