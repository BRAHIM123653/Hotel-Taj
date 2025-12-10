// src/components/ExploreMorePage/LuxuryGallery2D.tsx
import React, { useMemo, useRef, useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";

/* ---------------- Types ---------------- */
type GalleryItem = {
  id: string;
  title: string;
  subtitle?: string;
  category: string;
  src: string;
  thumb?: string;
};

/* ---------------- Demo Items ---------------- */
const ITEMS: GalleryItem[] = [
  { id: "1", title: "Ocean Serenity Suite", subtitle: "Horizon Room", category: "Rooms", src: "https://res.cloudinary.com/dwirflzyg/image/upload/v1765211615/rooms2_ehzyjj.webp" },
  { id: "2", title: "Infinity Pool", subtitle: "Edge of Light", category: "Pool", src: "https://res.cloudinary.com/dwirflzyg/image/upload/v1765211561/spa3_hzpek3.webp" },
  { id: "3", title: "Ritual Spa", subtitle: "Wellness & Calm", category: "Spa", src: "https://res.cloudinary.com/dwirflzyg/image/upload/v1765211561/spa5_veykpd.webp" },
  { id: "4", title: "Seasonal Dining", subtitle: "Atelier Table", category: "Dining", src: "https://res.cloudinary.com/dwirflzyg/image/upload/v1765211682/16_aoxt2d.webp" },
  { id: "5", title: "Quiet Geometry", subtitle: "Architecture", category: "Architecture", src: "https://res.cloudinary.com/dwirflzyg/image/upload/v1765211674/7_iv5xjd.webp" },
  { id: "6", title: "Coastal Garden", subtitle: "Wild & Tame", category: "Nature", src: "https://res.cloudinary.com/dwirflzyg/image/upload/v1765211721/lounge7_b4084v.webp" },
];

// ---------------- Helper: useOnScreen (fixed) ----------------
function useOnScreen<T extends HTMLElement = HTMLElement>(
  ref: React.RefObject<T | null>,
  rootMargin = "200px"
) {
  const [isVisible, setVisible] = useState(false);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const observer = new IntersectionObserver(
      ([entry]) => setVisible(entry.isIntersecting),
      { rootMargin }
    );
    observer.observe(el);
    return () => observer.disconnect();
  }, [ref, rootMargin]);

  return isVisible;
}

/* ---------------- Progressive Image ---------------- */
function ProgressiveImage({ src, thumb, alt }: { src: string; thumb?: string; alt?: string }) {
  const [loaded, setLoaded] = useState(false);
  return (
    <div className="relative w-full h-full overflow-hidden rounded-3xl">
      {thumb && (
        <img
          src={thumb}
          alt=""
          className={`absolute inset-0 w-full h-full object-cover blur-md scale-105 transition-opacity duration-700 ${
            loaded ? "opacity-0" : "opacity-100"
          }`}
        />
      )}
      <img
        src={src}
        alt={alt}
        loading="lazy"
        onLoad={() => setLoaded(true)}
        className={`absolute inset-0 w-full h-full object-cover transition-opacity duration-700 ${
          loaded ? "opacity-100" : "opacity-0"
        }`}
      />
    </div>
  );
}

/* ---------------- Lightbox Modal ---------------- */
function Lightbox({ item, onClose }: { item: GalleryItem; onClose: () => void }) {
  return (
    <motion.div
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/60 backdrop-blur-md p-6"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      onClick={onClose}
    >
      <motion.div
        onClick={(e) => e.stopPropagation()}
        initial={{ scale: 0.94, opacity: 0 }}
        animate={{ scale: 1, opacity: 1 }}
        exit={{ scale: 0.94, opacity: 0 }}
        transition={{ duration: 0.4, ease: [0.25, 0.9, 0.3, 1] }}
        className="relative max-w-5xl w-full bg-white/10 rounded-3xl overflow-hidden shadow-2xl border border-white/20"
      >
        <img src={item.src} alt={item.title} className="w-full h-[70vh] object-cover" />
        <div className="absolute left-8 bottom-8 text-white">
          <h2 className="text-3xl font-serif drop-shadow-lg">{item.title}</h2>
          <p className="mt-2 text-sm opacity-90 max-w-xl">{item.subtitle}</p>
        </div>
        <button
          onClick={onClose}
          className="absolute top-5 right-5 bg-white/20 text-white px-4 py-2 rounded-lg backdrop-blur-sm hover:bg-white/30"
        >
          Close
        </button>
      </motion.div>
    </motion.div>
  );
}

/* ---------------- Card Component ---------------- */
function GalleryCard({ item, onOpen }: { item: GalleryItem; onOpen: () => void }) {
  const ref = useRef<HTMLButtonElement>(null);
  const visible = useOnScreen(ref, "200px");

  return (
    <motion.button
      ref={ref}
      onClick={onOpen}
      whileHover={{ scale: 1.02 }}
      transition={{ duration: 0.3 }}
      className="group relative overflow-hidden rounded-3xl cursor-pointer shadow-[0_18px_40px_rgba(2,6,8,0.06)] border border-white/20 bg-white/60 backdrop-blur-md"
    >
      <div className="w-full h-64 md:h-72 lg:h-64">
        {visible ? (
          <ProgressiveImage src={item.src} thumb={item.thumb} alt={item.title} />
        ) : (
          <div className="w-full h-full bg-gradient-to-b from-white/90 to-white/70" />
        )}
      </div>

      {/* Overlay text */}
      <div className="absolute left-6 bottom-6 text-white">
        <div className="text-lg font-serif drop-shadow-lg">{item.title}</div>
        <div className="text-xs opacity-90">{item.subtitle}</div>
      </div>

      {/* Hover overlay */}
      <div className="absolute inset-0 pointer-events-none opacity-0 group-hover:opacity-100 transition-opacity duration-500">
        <div className="absolute inset-0 bg-gradient-to-t from-black/40 to-transparent" />
      </div>
    </motion.button>
  );
}

/* ---------------- Main Component ---------------- */
export default function LuxuryGallery2D() {
  const [category, setCategory] = useState<string>("All");
  const [expanded, setExpanded] = useState<GalleryItem | null>(null);

  const categories = useMemo(() => ["All", ...Array.from(new Set(ITEMS.map((i) => i.category)))], []);
  const filtered = useMemo(
    () => (category === "All" ? ITEMS : ITEMS.filter((i) => i.category === category)),
    [category]
  );

  

  return (
    <section className="relative w-full min-h-screen bg-gradient-to-b from-[#fdfdfd] to-[#fafcfd] text-[#0a2a33]">
      {/* Header */}
      <div className="max-w-7xl mx-auto px-6 lg:px-12 pt-16 pb-6 flex flex-col md:flex-row justify-between items-start gap-6">
        <div>
          <h1 className="text-4xl lg:text-5xl font-serif">The Gallery of Light</h1>
          <p className="text-[#56707a] mt-2 max-w-xl">
            A visual story of crafted light, calm geometry, and coastal serenity.
          </p>
        </div>

        <div className="flex flex-wrap gap-2">
          {categories.map((c) => (
            <button
              key={c}
              onClick={() => setCategory(c)}
              className={`px-4 py-2 rounded-2xl text-sm font-medium transition ${
                category === c
                  ? "bg-gradient-to-r from-[#fff6ea] to-[#e8f8ff] shadow"
                  : "bg-white/50 hover:bg-white/80 border border-white/30"
              }`}
            >
              {c}
            </button>
          ))}
        </div>
      </div>

      {/* Masonry Layout */}
      {/* Responsive Grid Layout */}
      <div className="max-w-7xl mx-auto px-6 lg:px-12 pb-20">
        <div
          className="
            grid 
            grid-cols-2 
            sm:grid-cols-2
            md:grid-cols-2
            lg:grid-cols-3 
            gap-6 
            relative z-10
          "
        >
          {filtered.map((item) => (
            <GalleryCard
              key={item.id}
              item={item}
              onOpen={() => setExpanded(item)}
            />
          ))}
        </div>
      </div>


      {/* Lightbox Modal */}
      <AnimatePresence>{expanded && <Lightbox item={expanded} onClose={() => setExpanded(null)} />}</AnimatePresence>
    </section>
  );
}
