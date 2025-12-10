import React, { useCallback, useEffect, useState } from "react";
import ReservationModal from "./ReservationModal";
import InfoModal from "./InfoModal";
import { fakeMeal } from "./mockMeal";
import { motion, AnimatePresence } from "framer-motion";
import {
  X,
  Star,
  User,
  Clock,
  HelpCircle,
  Heart,
  ShoppingCart,
  Share2,
  ArrowRightCircle,
} from "lucide-react";

export interface MealCardProps {
  id?: string | number;
  name: string;
  image: string;
  rating: number; // 0..5
  reviews?: number;
  price: string; // e.g. "$" / "$$" / "$$$"
  category?: string;
  description?: string;
  people?: number; // how many people served / portion size
  timeMinutes?: number; // preparation time
  calories?: number;
  isFavorite?: boolean;
  /**
   * Callbacks
   */
  onReserve?: (id?: string | number) => void;
  onInfo?: (id?: string | number) => void;
  onToggleFavorite?: (id: string | number | undefined, next: boolean) => void;
  className?: string;
}

/**
 * MealCard — highly polished, white-background friendly, animated card with:
 * - stunning photo with gradient overlay and ribbon, rounded corners
 * - colorful badges & accessible icons
 * - compact rating + reviews + people + time
 * - primary Reserve CTA + Info button + Favorite toggle + Share
 * - info drawer (popover) with animated entrance
 *
 * TailwindCSS, Framer Motion, lucide-react required.
 */
export default function MealCard({
  id,
  name,
  image,
  rating,
  reviews = 0,
  price,
  category = "Chef's Choice",
  description = "Delicious, handcrafted dish made from fresh, locally sourced ingredients.",
  people = 1,
  timeMinutes = 15,
  calories,
  isFavorite = false,
  onReserve,
  onInfo,
  onToggleFavorite,
  className = "",
}: MealCardProps) {
  const [fav, setFav] = useState<boolean>(isFavorite);

  useEffect(() => {
    setFav(isFavorite);
  }, [isFavorite]);

  const toggleFav = useCallback(() => {
    const next = !fav;
    setFav(next);
    onToggleFavorite?.(id, next);
  }, [fav, onToggleFavorite, id]);

  const handleReserve = useCallback(
    (e?: React.MouseEvent) => {
      e?.stopPropagation();
      onReserve?.(id);
    },
    [onReserve, id]
  );

  

  
  const stars = Math.round(rating);
  const gradientId = `grad-${String(id ?? name).replace(/\s+/g, "-")}`;
  const [reservationOpen, setReservationOpen] = useState(false);
  const [infoModalOpen, setInfoModalOpen] = useState(false);
  const [imageOpen, setImageOpen] = useState(false);


  return (
    <>
    <motion.article
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      whileHover={{
      scale: 1.01,
      rotateX: -1.2,
      y: 0,
      transformPerspective: 1200,
      boxShadow: "0 16px 38px rgba(0,0,0,0.08)",
    }}
    transition={{ type: "spring", stiffness: 260, damping: 18 }}


      className={`relative bg-white border border-slate-100 rounded-3xl overflow-hidden shadow-sm ${className}`}
    >

      {/* Image area */}
      <div className="relative w-full h-44 md:h-52 lg:h-56">
        <motion.img
          src={image}
          alt={name}
          loading="lazy"
          className="w-full h-full object-cover object-center rounded-t-2xl cursor-pointer"
          whileHover={{}}       // ← لا يوجد hover على الصورة
          onClick={(e) => {         // ← الضغط لفتح fullscreen
            e.stopPropagation();
            setImageOpen(true);
          }}
        />


       




        {/* colorful gradient overlay subtle */}
        <svg className="absolute inset-0 w-full h-full pointer-events-none" aria-hidden>
          <defs>
            <linearGradient id={gradientId} x1="0" x2="1">
              <stop offset="0%" stopColor="rgba(99,102,241,0.10)" />
              <stop offset="100%" stopColor="rgba(236,72,153,0.06)" />
            </linearGradient>
          </defs>
          <rect width="100%" height="100%" fill={`url(#${gradientId})`} />
        </svg>

        {/* Ribbon category top-left */}
        <div className="absolute top-4 left-4">
          <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-gradient-to-r from-indigo-600 to-emerald-400 text-white text-xs font-semibold shadow-md">
            <span className="uppercase tracking-wide">{category}</span>
          </div>
        </div>


        {/* Favorite Heart – Top Right */}
        <motion.button
          onClick={(e) => {
            e.stopPropagation();
            toggleFav();
          }}
          whileTap={{ scale: 0.75 }}
          animate={fav ? { scale: [1, 1.25, 1] } : {}}
          transition={{ duration: 0.35 }}
          className="
            absolute top-4 right-4 w-11 h-11 rounded-full
            bg-white/20 backdrop-blur-md flex items-center justify-center
            hover:bg-white/30 transition
          "
        >
          <Heart
            className={`w-6 h-6 transition-all ${
              fav ? "text-red-500 fill-red-500" : "text-white"
            }`}
          />
        </motion.button>


        <div className="absolute bottom-0 left-0 w-full h-24 bg-gradient-to-t from-black/40 to-transparent" />
      </div>

      {/* Content */}
      <div className="p-4 md:p-5">
        <div className="flex items-start justify-between gap-3">
          <div className="min-w-0">
            <h3 className="text-slate-900 font-semibold text-lg md:text-xl leading-tight">
              {name}
            </h3>

            <p className="text-sm text-slate-500 mt-1 line-clamp-2">{description}</p>

            <div className="mt-3 flex items-center gap-3 flex-wrap">
              {/* People */}
              <div className="inline-flex items-center gap-2 px-2 py-1 rounded-md bg-slate-50 text-slate-700 text-sm">
                <User className="w-4 h-4 text-slate-600" />
                <span>{people} person{people > 1 ? "s" : ""}</span>
              </div>

              {/* Time */}
              <div className="inline-flex items-center gap-2 px-2 py-1 rounded-md bg-slate-50 text-slate-700 text-sm">
                <Clock className="w-4 h-4 text-slate-600" />
                <span>{timeMinutes} min</span>
              </div>

              {/* Calories (optional) */}
              {typeof calories === "number" && (
                <div className="inline-flex items-center gap-2 px-2 py-1 rounded-md bg-slate-50 text-slate-700 text-sm">
                  <svg className="w-4 h-4 text-amber-500" viewBox="0 0 24 24" fill="none" aria-hidden>
                    <path d="M12 2C13.1 2 14 2.9 14 4v10c0 1.1-.9 2-2 2s-2-.9-2-2V6c0-1.1.9-2 2-2z" fill="currentColor" />
                    <path d="M7 20a5 5 0 0010 0H7z" fill="currentColor" opacity="0.9" />
                  </svg>
                  <span>{calories} kcal</span>
                </div>
              )}

              {/* Price tier */}
              <div className="inline-flex items-center gap-2 px-2 py-1 rounded-md bg-white border border-slate-100 text-sm text-slate-700">
                <span className="font-semibold">{price}</span>
              </div>
            </div>
          </div>

          {/* Share icon */}
          <div className="flex-shrink-0">
            <button
              onClick={(e) => {
                e.stopPropagation();
                // simple share fallback
                if (navigator.share) {
                  navigator.share?.({
                    title: name,
                    text: description,
                    url: typeof window !== "undefined" ? window.location.href : undefined,
                  }).catch(() => {});
                } else {
                  // copy url to clipboard as fallback
                  navigator.clipboard?.writeText(typeof window !== "undefined" ? window.location.href : "").catch(() => {});
                }
              }}
              aria-label="Share"
              className="p-2 rounded-md bg-white border border-slate-100 text-slate-700 hover:shadow-sm transition focus:outline-none focus-visible:ring-2 focus-visible:ring-indigo-300"
            >
              <Share2 className="w-4 h-4" />
            </button>
          </div>
        </div>

        {/* Footer row: small actions + rating */}
        {/* Footer row: rating left — info center — book right */}
<div className="mt-5 flex items-center justify-between">

  {/* Rating (Left) */}
  <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full 
      bg-white text-slate-900 text-sm font-medium border border-slate-200 shadow-sm">
    <Star className="w-4 h-4 text-amber-400" />
    <span>{rating.toFixed(1)}</span>
    <span className="text-xs text-slate-400">({reviews})</span>
  </div>

  {/* Info button (Center) */}
  <button
    onClick={() => setInfoModalOpen(true)}
    aria-controls={`info-${id ?? name}`}
    className="
      p-2.5 
      rounded-xl
      bg-white
      border border-[#00000012]
      hover:bg-[#f4ede7]
      transition
      flex items-center justify-center
    "
  >
    <HelpCircle className="w-5 h-5" style={{ color: '#A47148' }} />
  </button>

  {/* Book button (Right) */}
  <button
    onClick={() => setReservationOpen(true)}
    className="
      px-5 py-2.5
      rounded-xl
      font-semibold
      text-white
      bg-[#A47148] 
      hover:bg-[#8B5E3C]
      transition
      border border-[#00000012]
    "
  >
    Book
  </button>

</div>

      </div>

      {/* Info popover / drawer inside card */}
      

          <ReservationModal
            open={reservationOpen}
            onClose={() => setReservationOpen(false)}
            meal={fakeMeal}
          />


    <InfoModal
      open={infoModalOpen}
      onClose={() => setInfoModalOpen(false)}
      meal={fakeMeal}
    />

    </motion.article>


{/* Fullscreen Image Viewer — خار   ج البطاقة 100% */}
<AnimatePresence>
  {imageOpen && (
    <motion.div
      className="fixed inset-0 bg-black/60 backdrop-blur-md flex items-center justify-center z-[999]"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      onClick={() => setImageOpen(false)}
    >
      <motion.img
        src={image}
        alt={name}
        className="max-w-[90%] max-h-[85%] rounded-3xl shadow-2xl"
        initial={{ scale: 0.6, opacity: 0, y: 40 }}
        animate={{ scale: 1, opacity: 1, y: 0 }}
        exit={{ scale: 0.6, opacity: 0, y: 40 }}
        transition={{ type: "spring", stiffness: 180, damping: 18 }}
      />
    </motion.div>
  )}
</AnimatePresence>
</>
  );
}