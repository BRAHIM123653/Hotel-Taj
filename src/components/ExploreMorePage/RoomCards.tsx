import React, { useEffect, useRef, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { BedDouble, Waves, Sun, Flower2, Lightbulb } from "lucide-react";

// RoomCards.tsx
// Cinematic, interactive, and luxurious Room Cards component
// - Tailwind CSS assumed for layout
// - Framer Motion for scroll/hover/flip/modal animations
// - Replace placeholder images/videos with production assets
// - Optional: integrate @react-three/fiber later for advanced reflections

export type RoomData = {
  id: string;
  name: string;
  tagline: string;
  price: string; // e.g. "$420 / night"
  guests?: string; // e.g. "2 Guests"
  beds?: string; // e.g. "1 King"
  rating?: number; // 0-5
  media?: { type: "image" | "video"; src: string }[];
  amenities?: string[];
  description?: string;
};

const SAMPLE_ROOMS: RoomData[] = [
  {
    id: "ocean-serenity",
    name: "Ocean Serenity Suite",
    tagline: "Wake to light, rest to sea.",
    price: "$620 / night",
    guests: "2 Guests",
    beds: "1 King",
    rating: 4.9,
    media: [
      { type: "image", src: "https://res.cloudinary.com/dwirflzyg/image/upload/v1765211615/rooms3_wqmvsy.webp" },
    ],
    amenities: ["Sea view", "Private terrace", "Deep soaking tub"],
    description:
      "An expansive suite opening to the horizon — raw limestone, soft linens, and a private terrace tuned to sunrise.",
  },
  {
    id: "linen-haven",
    name: "Linen Haven Room",
    tagline: "Soft geometry and quiet comfort.",
    price: "$420 / night",
    guests: "2 Guests",
    beds: "1 Queen",
    rating: 4.7,
    media: [{ type: "image", src: "https://res.cloudinary.com/dwirflzyg/image/upload/v1765211616/rooms5_vfgvhf.webp" }],
    amenities: ["City view", "King bed options", "In-room spa treatments"],
    description: "A refined room of textiles and light — linen-washed tones and thoughtful materials.",
  },
  // add more rooms as needed
];

export default function RoomCards({ rooms = SAMPLE_ROOMS }: { rooms?: RoomData[] }) {
  const containerRef = useRef<HTMLDivElement | null>(null);
  const [mouse, setMouse] = useState({ x: 0, y: 0 });
  const [expanded, setExpanded] = useState<RoomData | null>(null);

  useEffect(() => {
    const el = containerRef.current;
    if (!el) return;

    function onMove(e: PointerEvent) {
      if (!el) return;
      const r = el.getBoundingClientRect();
      if (!r.width || !r.height) return;
      const x = (e.clientX - r.left) / r.width - 0.5; // -0.5..0.5
      const y = (e.clientY - r.top) / r.height - 0.5;
      setMouse({ x, y });
    }

    el.addEventListener("pointermove", onMove);
    return () => el.removeEventListener("pointermove", onMove);
  }, []);

  return (
  <>
    <section
      ref={containerRef}
      aria-labelledby="rooms-title"
      className="relative w-full py-16 lg:py-24 bg-gradient-to-b from-[#fbfbfd] via-[#f6fbff] to-[#fbfbfd] overflow-hidden"
    >
      {/* subtle parallax background shapes */}
      <div className="absolute inset-0 -z-20 pointer-events-none">
        <div
          className="absolute left-[-10%] top-[-6%] w-[52vw] h-[60vh] rounded-full blur-3xl opacity-30 bg-gradient-to-br from-[#fff6ea] to-[#cbeaff] mix-blend-screen"
          style={{ transform: `translate3d(${mouse.x * 24}px, ${mouse.y * 10}px, 0)` }}
        />
        <div
          className="absolute right-[-8%] bottom-[-6%] w-[48vw] h-[60vh] rounded-full blur-3xl opacity-26 bg-gradient-to-br from-[#e8f8ff] to-[#fff2d6] mix-blend-screen"
          style={{ transform: `translate3d(${mouse.x * -18}px, ${mouse.y * -8}px, 0)` }}
        />
      </div>

      <div className="relative z-10 max-w-7xl mx-auto px-6 lg:px-12">
        <div className="flex items-center justify-between mb-8">
          <div>
            <h3
              id="rooms-title"
              className="text-3xl lg:text-4xl font-serif"
              style={{ fontFamily: '"Playfair Display", Georgia, serif', color: "#07263a" }}
            >
              Rooms & Suites — Worlds of Their Own
            </h3>
            <p className="mt-2 text-sm text-[#274a59] max-w-xl">
              Each room is composed as a small architecture of light, material, and intention.
            </p>
          </div>
          <div className="hidden md:flex items-center gap-3">
            <button className="px-4 py-2 rounded-2xl text-sm bg-white/12 border border-white/10 backdrop-blur-md">
              View All
            </button>
            <a className="text-sm underline decoration-dashed" href="#book">
              Book
            </a>
          </div>
        </div>

        {/* Cards layout */}
        <div className="relative">
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 lg:gap-8">
            {rooms.map((room, i) => (
              <RoomCard
                key={room.id}
                room={room}
                index={i}
                mouse={mouse}
                onExplore={() => setExpanded(room)}
              />
            ))}
          </div>
        </div>
      </div>

      <style>{`
        /* glass shimmer outline */
        .glass-outline {
          box-shadow: 0 6px 34px rgba(2, 20, 30, 0.12);
          border: 1px solid rgba(255, 255, 255, 0.06);
        }

        .room-golden-outline {
          position: absolute;
          inset: 0;
          border-radius: 18px;
          pointer-events: none;
          box-shadow: 0 0 0 2px rgba(255,236,189,0.05) inset,
                      0 0 30px rgba(255,205,150,0.06);
          transition: opacity 420ms ease;
        }

        .price-shimmer {
          background: linear-gradient(
            90deg,
            rgba(255,255,255,0.12),
            rgba(255,230,180,0.26),
            rgba(255,255,255,0.12)
          );
          background-size: 200% 100%;
          animation: shimmer 2.2s linear infinite;
          -webkit-background-clip: text;
          -webkit-text-fill-color: transparent;
        }

        @keyframes shimmer {
          0% { background-position: 200% 0; }
          100% { background-position: -200% 0; }
        }

        .card-hover:hover .room-golden-outline { opacity: 1; }
        .video-cover { object-fit: cover; }
      `}</style>
    </section>

    {/* Modal - moved outside section */}


<AnimatePresence>
  {expanded && (
    <motion.div
      className="fixed inset-0 z-[9999] flex items-center justify-center p-6 bg-black/50" // اجعل الخلفية شفافة داكنة بدون blur
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      onClick={() => setExpanded(null)}
    >
      {/* نافذة المحتوى مصغرة */}
      <motion.div
        className="relative w-full max-w-2xl bg-white rounded-xl shadow-lg overflow-hidden border border-gray-200"
        initial={{ scale: 0.9, y: 20, opacity: 0 }}
        animate={{ scale: 1, y: 0, opacity: 1 }}
        exit={{ scale: 0.9, y: 20, opacity: 0 }}
        transition={{ duration: 0.4 }}
        onClick={(e) => e.stopPropagation()}
      >
        {/* صورة الغرفة بدون ضبابية */}
        <div className="relative h-64 overflow-hidden">
          {expanded.media && expanded.media[0]?.type === "video" ? (
            <video
              src={expanded.media[0].src}
              className="w-full h-full object-cover"
              autoPlay
              muted
              loop
              playsInline
            />
          ) : (
            <img
              src={expanded.media?.[0]?.src ?? "/images/rooms/rooms.webp"}
              alt={expanded.name}
              className="w-full h-full object-cover"
            />
          )}
        </div>

        {/* محتوى الغرفة */}
        <div className="p-6">
          <h4 className="text-xl font-serif text-gray-800">{expanded.name}</h4>
          <p className="mt-2 text-gray-600 text-sm">{expanded.description}</p>
          <div className="mt-4 flex justify-between items-center">
            <span className="font-semibold text-gray-900">{expanded.price}</span>
            <button
              className="px-4 py-2 bg-gradient-to-r from-yellow-200 via-yellow-100 to-blue-100 rounded-md"
              onClick={() => alert("Booking flow")}
            >
              Book Now
            </button>
          </div>
        </div>
      </motion.div>
    </motion.div>
  )}
</AnimatePresence>


  </>
);
}

// ------------------ RoomCard component ------------------
function RoomCard({ room, index = 0, mouse, onExplore }:{ room: RoomData; index?: number; mouse: { x:number; y:number }; onExplore: ()=>void }){
  const ref = useRef<HTMLDivElement | null>(null);
  const [hovered, setHovered] = useState(false);
  const [flipped, setFlipped] = useState(false);

  // tilt based on mouse relative to card
  const rx = (mouse.y || 0) * 6;
  const ry = (mouse.x || 0) * -6;
  const scale = hovered ? 1.02 : 1;

  // transition delay per index
  const delay = 0.12 + index * 0.06;

  return (
    <motion.article
      ref={ref}
      className={`relative card-hover rounded-2xl overflow-hidden glass-outline bg-white/6 border border-white/8`}
      initial={{ opacity: 0, y: 18, scale: 0.995 }}
      whileInView={{ opacity: 1, y: 0, scale: 1 }}
      viewport={{ once: true, amount: 0.35 }}
      transition={{ duration: 0.85, delay, ease: [0.25,0.1,0.25,1] }}
      onMouseEnter={()=>setHovered(true)}
      onMouseLeave={()=>{ setHovered(false); setFlipped(false); }}
      style={{ transform: `perspective(900px) rotateX(${rx}deg) rotateY(${ry}deg) scale(${scale})`, background: 'linear-gradient(180deg, rgba(255,255,255,0.02), rgba(255,255,255,0.01))' }}
    >
      <div className="relative h-56 sm:h-64 lg:h-60">
        {/* media layer: image or video (choose first video if available) */}
        {room.media && room.media.find((m)=>m.type==='video') ? (
          <video className="absolute inset-0 w-full h-full video-cover" src={room.media!.find((m)=>m.type==='video')!.src} autoPlay muted loop playsInline />
        ) : (
          <img className="absolute inset-0 w-full h-full object-cover" src={room.media && room.media[0]?.src} alt={room.name} />
        )}

        {/* info overlay */}
        <div className="absolute left-4 bottom-4 z-10">
          <div className="backdrop-blur-sm bg-white/8 px-3 py-2 rounded-xl border border-white/8">
            <div className="flex items-baseline gap-3">
              <h4 className="text-lg font-serif" style={{ fontFamily: '"Playfair Display", Georgia, serif' }}>{room.name}</h4>
              <div className="text-sm text-[#294a59] price-shimmer font-semibold">{room.price}</div>
            </div>
            <div className="mt-1 text-xs text-[#274a59]">{room.tagline}</div>
          </div>
        </div>

        {/* floating icons & golden outline */}
        <div className="room-golden-outline opacity-0" />
        <div className="absolute right-4 top-4 flex flex-col gap-2 items-end z-10">
          <div className="backdrop-blur-sm bg-white/8 px-2 py-1 rounded-lg text-xs">{room.guests}</div>
          <div className="backdrop-blur-sm bg-white/8 px-2 py-1 rounded-lg text-xs">{room.beds}</div>
        </div>
      </div>

      <div className="p-5 sm:p-6">
        <div className="flex items-center justify-between">
          <div>
            <div className="text-sm text-[#274a59]">{room.amenities?.slice(0,2).join(" • ")}</div>
            <div
  className="mt-1 text-base font-semibold bg-gradient-to-r from-[#b97a56] via-[#d8a25e] to-[#f1c27d] bg-clip-text text-transparent drop-shadow-sm"
  style={{ fontFamily: '"Playfair Display", serif' }}
>
  {room.name}
</div>

<div
  className="text-xs mt-1 bg-gradient-to-r from-[#6e7f91] to-[#a8b9c7] bg-clip-text text-transparent"
>
  {room.tagline}
</div>

          </div>

          <div className="flex flex-col items-end gap-2">
            <div className="text-sm font-semibold bg-gradient-to-r from-[#f8d29d] to-[#e7b679] bg-clip-text text-transparent">
              {room.price}
            </div>
            <div className="text-xs text-[#294a59]">{room.rating} ★</div>
            <div className="mt-2 flex gap-2">
              <button className="px-3 py-2 rounded-lg bg-white/12 border border-white/10 text-sm" onClick={onExplore}>Explore</button>
              <button className="px-3 py-2 rounded-lg bg-gradient-to-r from-[#fff6ea] via-[#fff2d6] to-[#e8f8ff] text-sm" onClick={()=>alert('Book flow')}>Book</button>
            </div>
          </div>
        </div>

        {/* flip card back preview */}
        <AnimatePresence>
          {flipped && (
            <motion.div initial={{ opacity: 0, y: 8 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0 }} className="mt-4 text-sm text-[#274a59]">
              {room.description}
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </motion.article>
  );
}
