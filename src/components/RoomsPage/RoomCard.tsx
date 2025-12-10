// src/components/Rooms/RoomCard.tsx
import React, { useCallback, useEffect, useRef, useState } from "react";
import { motion, AnimatePresence, useMotionValue, useTransform } from "framer-motion";
import {
  Eye,
  Image as ImageIcon,
  Video,
  ChevronRight,
  Bed,
  Users,
  Star,
  Sparkles,
  X,
  Play,
  Pause,
} from "lucide-react";
import Lottie from "lottie-react";
import roomAnim from "../../assets/animations/rooms.json";
import type { Room } from "./data";

/**
 * Ultra-Lux RoomCard (Light Opal theme)
 * - Parallax tilt, mouse-follow glass reflection
 * - Modal with tabs: Overview | Gallery | Video
 * - Lottie glow, soft fog overlays, gold accents
 *
 * Requirements:
 * - tailwindcss
 * - framer-motion
 * - lucide-react
 * - lottie-react
 */





/* Helper currency */
const formatCurrency = (n: number) =>
  new Intl.NumberFormat("en-US", { style: "currency", currency: "USD", maximumFractionDigits: 0 }).format(n);

/* Motion configs */
const cardVariants = {
  initial: { opacity: 0, y: 8, scale: 0.995 },
  enter: { 
    opacity: 1, 
    y: 0, 
    scale: 1, 
    transition: { duration: 0.45, ease: [0.22, 0.9, 0.35, 1] as any } 
  },
  hover: { scale: 1.02, transition: { duration: 0.28 } },
  exit: { opacity: 0, y: 8, transition: { duration: 0.25 } },
};


const modalBackdrop = { hidden: { opacity: 0 }, visible: { opacity: 1 }, exit: { opacity: 0 } };

/* Main Component */
export function RoomCard({ room, onOpen }: { room: Room; onOpen?: () => void }) {
  const [hover, setHover] = useState(false);
  const [activeModal, setActiveModal] = useState<"overview" | "gallery" | "video" | null>(null);

  return (
    <>
      <motion.article
        layout
        variants={cardVariants}
        initial="initial"
        animate="enter"
        exit="exit"
        whileHover="hover"
        onHoverStart={() => setHover(true)}
        onHoverEnd={() => setHover(false)}
        className="relative rounded-2xl overflow-hidden bg-white/70 border border-white/60 shadow-lg backdrop-blur-md transform-gpu z-[20]"
      >
        {/* IMAGE AREA */}
        <div className="relative h-56">
          <ImageWithEffects src={room.image} alt={room.title} activeHover={hover} />

          {/* Tools (overview/gallery/video) */}
          <div className="absolute top-4 right-4 flex flex-col gap-2 z-20">
            <IconButton label="Overview" onClick={() => setActiveModal("overview")}>
              <Eye className="w-4 h-4 text-[#bfae7a]" />
            </IconButton>
            <IconButton label="Gallery" onClick={() => setActiveModal("gallery")}>
              <ImageIcon className="w-4 h-4 text-[#bfae7a]" />
            </IconButton>
            <IconButton label="Video" onClick={() => setActiveModal("video")}>
              <Video className="w-4 h-4 text-[#bfae7a]" />
            </IconButton>
          </div>

          {/* Title + price pill */}
          <div className="absolute left-4 bottom-4 bg-white/80 rounded-xl px-3 py-2 text-sm flex items-center gap-3 backdrop-blur-sm z-20 shadow">
            <div>
              <div className="font-serif text-base text-gray-800 leading-tight">{room.title}</div>
              <div className="text-xs text-gray-500 mt-0.5">{formatCurrency(room.price)} / night</div>
            </div>
          </div>

          {/* CTA Chevron */}
          <button
            onClick={onOpen}
            aria-label={`Open ${room.title}`}
            className="absolute right-4 bottom-4 p-3 bg-white/90 rounded-full hover:scale-105 transition z-20 shadow"
          >
            <ChevronRight className="w-4 h-4 text-[#bfae7a]" />
          </button>
        </div>

        {/* FOOTER */}
        <div className="p-4">
          <div className="flex justify-between items-center">
            <div className="flex items-center gap-4 text-sm text-gray-600">
              <div className="flex items-center gap-1"><Bed className="w-4 h-4" /> {room.beds}</div>
              <div className="flex items-center gap-1"><Users className="w-4 h-4" /> {room.capacity}</div>
            </div>
            <div className="flex items-center gap-2 text-[#bfae7a]">
              <Star className="w-4 h-4" />
              <span className="text-sm font-medium text-gray-700">{room.rating}</span>
            </div>
          </div>

          <p className="mt-3 text-sm text-gray-600">{room.amenities?.slice(0, 4).join(" • ")}</p>
        </div>
      </motion.article>

      {/* MODAL */}
      <AnimatePresence>
        {activeModal && (
          <ModalBase title={`${room.title} • Preview`} onClose={() => setActiveModal(null)}>
            <TabbedModalContent
              room={room}
              initialTab={activeModal}
              onClose={() => setActiveModal(null)}
            />
          </ModalBase>
        )}
      </AnimatePresence>
    </>
  );
}

/* ---------- ImageWithEffects (parallax + glass reflection + fog) ---------- */
function ImageWithEffects({ src, alt, activeHover }: { src: string; alt: string; activeHover: boolean }) {
  const containerRef = useRef<HTMLDivElement | null>(null);
  const lightRef = useRef<HTMLDivElement | null>(null);

  // motion values for tilt
  const mx = useMotionValue(0);
  const my = useMotionValue(0);
  const rotateX = useTransform(my, (v) => (-v / 15) * 1.5);
  const rotateY = useTransform(mx, (v) => (v / 15) * 1.5);
  const imgScale = useTransform(mx, () => (activeHover ? 1.06 : 1));

  useEffect(() => {
    const el = containerRef.current;
    if (!el) return;
    const rect = el.getBoundingClientRect();
    if (!el) return;

    function onMove(e: MouseEvent) {
      if (!el) return; // أضف هذا السطر قبلها
      const rect = el.getBoundingClientRect();
      const x = e.clientX - rect.left;
      const y = e.clientY - rect.top;
      const nx = (x / rect.width) - 0.5; // -0.5..0.5
      const ny = (y / rect.height) - 0.5;
      mx.set(nx * rect.width * 0.02); // scaled px
      my.set(ny * rect.height * 0.02);

      // update reflection light
      if (lightRef.current) {
        lightRef.current.style.left = `${(x / rect.width) * 100}%`;
        lightRef.current.style.top = `${(y / rect.height) * 100}%`;
        const dist = Math.hypot(nx, ny);
        lightRef.current.style.opacity = `${Math.max(0.08, 0.6 - dist * 1.3)}`;
        lightRef.current.style.transform = `translate(-50%, -50%) scale(${1 + Math.min(0.4, dist * 1.9)})`;
      }
    }

    function onLeave() {
      mx.set(0);
      my.set(0);
      if (lightRef.current) {
        lightRef.current.style.opacity = "0";
      }
    }

    el.addEventListener("mousemove", onMove);
    el.addEventListener("mouseleave", onLeave);
    el.addEventListener("touchmove", (ev: any) => {
      const t = ev.touches?.[0];
      if (t) onMove(t as any);
    });
    el.addEventListener("touchend", onLeave);

    return () => {
      el.removeEventListener("mousemove", onMove);
      el.removeEventListener("mouseleave", onLeave);
    };
  }, [mx, my]);

  return (
    <motion.div
      ref={containerRef}
      className="w-full h-full relative overflow-hidden rounded-t-2xl"
      style={{ perspective: 900 }}
    >
      {/* parallax image */}
      <motion.img
        src={src}
        alt={alt}
        className="absolute inset-0 w-full h-full object-cover will-change-transform"
        style={{
          rotateX,
          rotateY,
          scale: imgScale,
          transformStyle: "preserve-3d",
        } as any}
        draggable={false}
      />

      {/* fog overlay */}
      <div
        aria-hidden
        className="absolute inset-0 pointer-events-none"
        style={{
          background:
            "linear-gradient(180deg, rgba(255,255,255,0.12), rgba(255,250,240,0.04) 40%, rgba(255,255,255,0.02) 70%)",
          mixBlendMode: "overlay",
        }}
      />

      {/* glass reflection (mouse-follow) */}
      <div
        ref={lightRef}
        aria-hidden
        className="absolute w-56 h-56 rounded-full pointer-events-none mix-blend-screen"
        style={{
          left: "50%",
          top: "35%",
          transform: "translate(-50%, -50%) scale(0.9)",
          background:
            "radial-gradient(circle, rgba(255,255,255,0.95), rgba(255,255,255,0.45) 25%, rgba(255,255,255,0.08) 45%, transparent 70%)",
          opacity: 0,
          transition: "left 0.08s linear, top 0.08s linear, opacity 0.18s ease-out, transform 0.08s linear",
          boxShadow: "0 30px 80px rgba(255,245,230,0.12)",
        }}
      />

      {/* subtle gold sparkles */}
      <div aria-hidden className="absolute inset-0 pointer-events-none">
        <motion.div
          initial={{ opacity: 0.2 }}
          animate={{ opacity: [0.12, 0.32, 0.12] }}
          transition={{ duration: 6, repeat: Infinity }}
          className="absolute -left-6 -top-8 w-32 h-32 rounded-full bg-gradient-to-br from-yellow-100/30 to-transparent blur-2xl"
        />
      </div>
    </motion.div>
  );
}

/* ---------- IconButton (rounded tool buttons) ---------- */
function IconButton({ children, label, onClick }: { children: React.ReactNode; label?: string; onClick?: () => void }) {
  return (
    <button
      onClick={onClick}
      title={label}
      className="p-2 w-10 h-10 rounded-full bg-white/85 border border-white/40 shadow-md flex items-center justify-center hover:scale-105 transition-transform"
    >
      {children}
    </button>
  );
}

/* ---------- ModalBase ---------- */
function ModalBase({ title, children, onClose }: { title: string; children: React.ReactNode; onClose: () => void }) {
  useEffect(() => {
    function onKey(e: KeyboardEvent) {
      if (e.key === "Escape") onClose();
    }
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [onClose]);

  return (
    <motion.div
      variants={modalBackdrop}
      initial="hidden"
      animate="visible"
      exit="exit"
      className="fixed inset-0 z-[9999] flex items-center justify-center p-6"
    >
      <div className="absolute inset-0 bg-black/30 backdrop-blur-sm" onClick={onClose} />
      <motion.div
        initial={{ y: 30, opacity: 0, scale: 0.98 }}
        animate={{ y: 0, opacity: 1, scale: 1 }}
        exit={{ y: 30, opacity: 0, scale: 0.98 }}
        transition={{ duration: 0.36, ease: [0.22, 0.9, 0.35, 1] }}
        className="relative w-full max-w-4xl rounded-3xl bg-white/90 border border-white/60 shadow-2xl overflow-hidden z-[10000]"
      >
        <div className="flex items-center justify-between p-5 border-b border-white/40">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-lg bg-white/70 flex items-center justify-center border border-white/30">
              <Sparkles className="text-yellow-400" />
            </div>
            <div>
              <h3 className="font-serif text-lg text-gray-800">{title}</h3>
              <div className="text-xs text-gray-500">Curated presentation</div>
            </div>
          </div>
          <button onClick={onClose} className="p-2 rounded-full hover:bg-white/40 transition">
            <X className="w-4 h-4 text-gray-700" />
          </button>
        </div>

        <div className="p-6">{children}</div>
      </motion.div>
    </motion.div>
  );
}

/* ---------- Tabbed Modal Content ---------- */
function TabbedModalContent({
  room,
  initialTab,
  onClose,
}: {
  room: Room;
  initialTab: "overview" | "gallery" | "video" | null;
  onClose: () => void;
}) {
  const [tab, setTab] = useState<"overview" | "gallery" | "video">(initialTab ?? "overview");
  const [videoPlaying, setVideoPlaying] = useState(false);

  useEffect(() => setTab(initialTab ?? "overview"), [initialTab]);

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-3 bg-white/60 rounded-full p-1">
          <TabButton active={tab === "overview"} onClick={() => setTab("overview")}>
            <Eye className="w-4 h-4" /> Overview
          </TabButton>
          <TabButton active={tab === "gallery"} onClick={() => setTab("gallery")}>
            <ImageIcon className="w-4 h-4" /> Gallery
          </TabButton>
          <TabButton active={tab === "video"} onClick={() => setTab("video")}>
            <Video className="w-4 h-4" /> Video
          </TabButton>
        </div>

        <div className="text-sm text-gray-600">Explore — {room.title}</div>
      </div>

      {/* content area */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <div className="md:col-span-2 bg-gradient-to-br from-white/80 to-white/60 rounded-2xl p-4 border border-white/40 shadow-sm">
          <AnimatePresence mode="wait">
            {tab === "overview" && (
              <motion.div key="ov" initial={{ opacity: 0, y: 8 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: 8 }}>
                <div className="flex items-start gap-6">
                  <div className="w-40 flex-shrink-0 rounded-lg overflow-hidden border border-white/30 shadow-sm">
                    <img src={room.image} alt={room.title} className="w-full h-full object-cover" />
                  </div>
                  <div className="flex-1">
                    <h4 className="font-serif text-lg text-gray-800 mb-2">{room.title}</h4>
                    <p className="text-sm text-gray-600 mb-3">{room.description ?? room.desc ?? "A refined room crafted with care."}</p>
                    <ul className="text-sm text-gray-700 space-y-2">
                      <li><strong>Size:</strong> {room.size ?? "—"} m²</li>
                      <li><strong>View:</strong> {room.view ?? "N/A"}</li>
                      <li><strong>Amenities:</strong> {room.amenities?.join(" • ") ?? "—"}</li>
                    </ul>
                  </div>
                </div>
                <div className="mt-6 flex items-center gap-3">
                  <motion.button whileHover={{ scale: 1.03 }} className="px-4 py-2 bg-gradient-to-r from-blue-600 to-indigo-600 text-white rounded-full shadow">
                    Book this room
                  </motion.button>
                  <motion.button whileHover={{ scale: 1.03 }} className="px-4 py-2 bg-white border border-white/30 rounded-full text-gray-700">
                    Contact Concierge
                  </motion.button>
                </div>
              </motion.div>
            )}

            {tab === "gallery" && (
              <motion.div key="gal" initial={{ opacity: 0, y: 8 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: 8 }}>
                <GalleryGallery images={[room.image, ...(room.gallery ?? [])]} />
              </motion.div>
            )}

            {tab === "video" && (
              <motion.div key="vid" initial={{ opacity: 0, y: 8 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: 8 }}>
                <div className="relative rounded-xl overflow-hidden bg-black/5 aspect-video flex items-center justify-center">
                  {/* placeholder video area - replace with actual video player as needed */}
                  <div className="w-full h-full relative">
                    <img src={room.videoThumbnail ?? room.image} alt="video" className="w-full h-full object-cover" />
                    <div className="absolute inset-0 flex items-center justify-center">
                      <button
                        onClick={() => setVideoPlaying((s) => !s)}
                        className="p-4 rounded-full bg-white/90 shadow-lg"
                      >
                        {videoPlaying ? <Pause className="w-6 h-6 text-gray-700" /> : <Play className="w-6 h-6 text-gray-700" />}
                      </button>
                    </div>
                  </div>
                </div>
                <p className="text-xs text-gray-500 mt-2">Short cinematic preview — autoplay disabled for comfort.</p>
              </motion.div>
            )}
          </AnimatePresence>
        </div>

        {/* side info */}
        <aside className="rounded-2xl bg-white/90 border border-white/40 p-4 shadow-sm">
          <div className="flex items-center gap-3 mb-3">
            <div className="w-12 h-12 rounded-lg bg-white/70 flex items-center justify-center border border-white/30">
              <Sparkles className="text-yellow-400" />
            </div>
            <div>
              <div className="text-sm font-semibold text-gray-800">{formatCurrency(room.price)}</div>
              <div className="text-xs text-gray-500">per night</div>
            </div>
          </div>

          <div className="text-sm text-gray-700 space-y-2 mb-4">
            <div><strong>Beds:</strong> {room.beds}</div>
            <div><strong>Capacity:</strong> {room.capacity}</div>
            <div><strong>Rating:</strong> {room.rating} <Star className="inline-block w-4 h-4 text-yellow-400 ml-1" /></div>
          </div>

          <div className="flex items-center gap-2">
            <motion.a whileHover={{ scale: 1.03 }} className="flex-1 px-3 py-2 rounded-full text-center bg-gradient-to-r from-blue-600 to-indigo-600 text-white" href="#">
              Reserve
            </motion.a>
            <motion.button whileHover={{ scale: 1.03 }} className="px-3 py-2 rounded-full bg-white border border-white/30">
              Contact
            </motion.button>
          </div>
        </aside>
      </div>
    </div>
  );
}

/* ---------- Gallery (grid + lightbox preview) ---------- */
function GalleryGallery({ images }: { images: string[] }) {
  const [index, setIndex] = useState<number | null>(null);
  return (
    <div>
      <div className="grid grid-cols-2 gap-3">
        {images.slice(0, 4).map((src, i) => (
          <button
            key={i}
            onClick={() => setIndex(i)}
            className="rounded-lg overflow-hidden group relative"
          >
            <img src={src} alt={`gallery-${i}`} className="w-full h-40 object-cover group-hover:scale-105 transition" />
            <div className="absolute inset-0 bg-black/10 opacity-0 group-hover:opacity-60 transition flex items-center justify-center">
              <Play className="w-6 h-6 text-white" />
            </div>
          </button>
        ))}
      </div>

      <AnimatePresence>
        {index !== null && (
          <motion.div className="fixed inset-0 z-[9999] flex items-center justify-center p-6" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}>
            <div className="absolute inset-0 bg-black/50" onClick={() => setIndex(null)} />
            <motion.div initial={{ scale: 0.95 }} animate={{ scale: 1 }} exit={{ scale: 0.95 }} className="relative w-full max-w-4xl rounded-xl overflow-hidden bg-white/95">
              <img src={images[index]} alt="big" className="w-full h-[70vh] object-cover" />
              <button onClick={() => setIndex(null)} className="absolute top-4 right-4 p-2 rounded-full bg-white/90"><X /></button>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}

/* ---------- Small UI helpers ---------- */
function TabButton({ children, active, onClick }: { children: React.ReactNode; active?: boolean; onClick?: () => void }) {
  return (
    <button
      onClick={onClick}
      className={`px-3 py-1 rounded-full text-sm font-medium transition ${active ? "bg-white text-gray-900 shadow" : "text-gray-600"}`}
    >
      {children}
    </button>
  );
}

export default RoomCard;
