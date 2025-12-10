import React, { useEffect, useState } from "react";
import { Sparkle } from "lucide-react";
import { motion } from "framer-motion";

export default function Logo() {
  const [mouse, setMouse] = useState({ x: 0, y: 0 });

  // Track mouse for interactive sparkles
  useEffect(() => {
    const handleMouseMove = (e: MouseEvent) => {
      setMouse({ x: e.clientX, y: e.clientY });
    };
    window.addEventListener("mousemove", handleMouseMove);
    return () => window.removeEventListener("mousemove", handleMouseMove);
  }, []);

  // Random sparkles config
  const sparkles = Array.from({ length: 6 }).map((_, i) => ({
    id: i,
    size: Math.random() * 4 + 3, // 3-7px
    delay: Math.random() * 2,
    xOffset: Math.random() * 20 - 10,
    yOffset: Math.random() * 20 - 10,
    opacity: Math.random() * 0.5 + 0.4,
  }));

  return (
    <div className="relative flex items-center gap-2 cursor-pointer select-none">
      
      {/* Sparkles */}
      {sparkles.map((s) => (
        <motion.div
          key={s.id}
          className="absolute text-blue-400 dark:text-blue-200"
          style={{
            width: s.size,
            height: s.size,
            top: `50%`,
            left: `50%`,
            opacity: s.opacity,
          }}
          animate={{
            x: [s.xOffset, -s.xOffset, s.xOffset] as any,
            y: [s.yOffset, -s.yOffset, s.yOffset] as any,
            scale: [1, 1.3, 1],
            rotate: [0, 20, -20, 0],
          }}
          transition={{
            repeat: Infinity,
            duration: 3 + Math.random() * 2,
            ease: "easeInOut" as any,
            delay: s.delay,
          }}
        >
          <Sparkle className="w-full h-full" />
        </motion.div>
      ))}

      {/* Main Sparkle */}
      <motion.div
        className="text-blue-600 dark:text-blue-400 z-10"
        animate={{ rotate: [0, 15, -15, 0], scale: [1, 1.1, 1, 1.05] }}
        transition={{ repeat: Infinity, duration: 2, ease: "easeInOut" as any }}
        whileHover={{ scale: 1.3, rotate: 20 }}
      >
        <Sparkle className="w-6 h-6 drop-shadow-md" />
      </motion.div>

      {/* Hotel Name with interactive light sweep */}
      <motion.span
        className="
          text-2xl md:text-3xl font-extrabold tracking-wide
          bg-clip-text text-transparent
          bg-gradient-to-r from-blue-600 to-blue-400
          dark:from-blue-400 dark:to-blue-200
          drop-shadow-lg z-10
        "
        style={{
          backgroundPosition: `${mouse.x * 0.05}% ${mouse.y * 0.05}%`,
        }}
        animate={{
          backgroundPosition: ["0% 0%", "100% 0%", "0% 0%"],
        }}
        transition={{ duration: 5, repeat: Infinity, ease: "linear" }}
      >
        Hotel Taj
      </motion.span>
    </div>
  );
}
