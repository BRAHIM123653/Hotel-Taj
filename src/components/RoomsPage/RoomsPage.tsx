import React, { useState, useMemo, useEffect } from "react";
import { motion, AnimatePresence, Variants } from "framer-motion";
import { Eye, Image as ImageIcon, Video } from "lucide-react";
import Lottie from "lottie-react";
import Tilt from "react-parallax-tilt";
import { Gift, Clock, Plane } from "lucide-react";
import { Room, SAMPLE_ROOMS } from "./data";
import { RoomCard } from "./RoomCard";
import Testimonials from "./Testimonials";
import Highlights from "./Highlights";
import ExclusiveOffers from "./ExclusiveOffers";
import Hero from "./Hero";
import FiltersBar from "./FiltersBar";
import BookingModalAdvanced from "./BookingModalAdvanced";
import Navbar from "./NavbarRooms";






import {
  Bed,
  Users,
  Star,
  Calendar as CalendarIcon,
  Search,
  Filter,
  X,
  Heart,
  ChevronRight,
  MessageCircle,
  Sparkles,
} from "lucide-react";

import spaAnim from "../assets/animations/spa.json";
import beachAnim from "../assets/animations/rooms.json";
import foodAnim from "../assets/animations/food.json";

/* ------------------------ Types & Sample Data ------------------------ */




/* ------------------------ Utility ------------------------ */
const formatCurrency = (n: number) =>
  new Intl.NumberFormat("en-US", {
    style: "currency",
    currency: "USD",
    maximumFractionDigits: 0,
  }).format(n);

/* ------------------------ Motion Variants ------------------------ */
const fadeUp: Variants = {
  hidden: { opacity: 0, y: 12 },
  show: { opacity: 1, y: 0, transition: { duration: 0.6 } }, // يستخدم ease الافتراضي
};

const cardHover = { scale: 1.02 };

/* ------------------------ Main Component ------------------------ */
export default function RoomsPage(): React.ReactElement {
  const [rooms] = useState<Room[]>(SAMPLE_ROOMS);
  const [query, setQuery] = useState("");
  const [filterView, setFilterView] = useState<string | null>(null);
  const [maxPrice, setMaxPrice] = useState<number | null>(null);
  const [selected, setSelected] = useState<Room | null>(null);
  const [isBookingOpen, setIsBookingOpen] = useState(false);
  const [guestCount, setGuestCount] = useState(2);
  const [nights, setNights] = useState(2);
  const [darkMode, setDarkMode] = useState(false);
  const [showAll, setShowAll] = useState(false);
  const [isMobile, setIsMobile] = useState(false);

  useEffect(() => {
    const checkMobile = () => {
      const el = document.getElementById("mobile-flag");
      setIsMobile(!!el && window.getComputedStyle(el).display !== "none");
    };

    checkMobile(); // تحقق عند التحميل
    window.addEventListener("resize", checkMobile);
    return () => window.removeEventListener("resize", checkMobile);
  }, []);


  const suggestions = useMemo(() => {
    const suitable = rooms.filter((r) => r.capacity >= guestCount).sort((a, b) => a.price - b.price);
    return suitable[0] ?? rooms[0];
  }, [rooms, guestCount]);

  const filtered = useMemo(
    () =>
      rooms.filter((r) => {
        if (query && !r.title.toLowerCase().includes(query.toLowerCase()))
          return false;
        if (filterView && r.view !== filterView) return false;
        if (maxPrice && r.price > maxPrice) return false;
        return true;
      }),
    [rooms, query, filterView, maxPrice]
  );

  /* إذا كنا على الهاتف → اعرض 3 فقط */
  const visibleRooms =
    isMobile && !showAll ? filtered.slice(0, 3) : filtered;

  return (
    <>
      {/* ✅ Navbar في الأعلى فقط */}
      <Navbar darkMode={darkMode} setDarkMode={setDarkMode} />


      <main className="min-h-screen bg-white text-[#1b1b1b] antialiased pt-20">
        <div id="mobile-flag"></div>

        <div className="max-w-[1200px] mx-auto px-6 lg:px-8 py-12">
          <Hero
            suggestion={suggestions}
            onBook={() => {
              setSelected(suggestions);
              setIsBookingOpen(true);
            }}
          />

          <FiltersBar
            query={query}
            onQuery={setQuery}
            guestCount={guestCount}
            setGuestCount={setGuestCount}
            nights={nights}
            setNights={setNights}
            filterView={filterView}
            setFilterView={setFilterView}
            maxPrice={maxPrice}
            setMaxPrice={setMaxPrice}
          />

          <motion.section
            initial="hidden"
            whileInView="show"
            viewport={{ once: true }}
            className="mt-8"
          >
            <motion.h2
              variants={fadeUp}
              className="text-3xl lg:text-4xl font-serif leading-tight"
            >
              Rooms & Suites
            </motion.h2>
            <motion.p
              variants={fadeUp}
              className="mt-3 text-sm text-[#777777] max-w-xl"
            >
              Calm spaces, considered details — each suite is crafted to be a
              quiet refuge. Choose a room and begin your stay.
            </motion.p>

            <div className="mt-8 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
              <AnimatePresence>
                {visibleRooms.map((room) => (
                  <RoomCard
                    key={room.id}
                    room={room}
                    onOpen={() => {
                      setSelected(room);
                      setIsBookingOpen(true);
                    }}
                  />
                ))}
              </AnimatePresence>
            </div>

            {/* زر Show More للهواتف فقط */}
            {isMobile && !showAll && filtered.length > 3 && (
              <div className="flex justify-center mt-6">
                <button
                  onClick={() => setShowAll(true)}
                  className="px-6 py-3 bg-black text-white rounded-full text-sm font-medium shadow-md active:scale-95 transition-all"
                >
                  Show More
                </button>
              </div>
            )}

          </motion.section>

          {/* ✅ باقي الأقسام */}
          <Highlights />
          <ExclusiveOffers />
          <Testimonials />
          <Footer />
        </div>

        <AnimatePresence>
          {isBookingOpen && selected && (
            <BookingModalAdvanced
              room={selected}
              nights={nights}
              guestCount={guestCount}
              onClose={() => setIsBookingOpen(false)}
              onConfirm={() => {
                alert(
                  `Booked ${selected.title} — ${nights} nights — ${formatCurrency(
                    selected.price * nights
                  )}`
                );
                setIsBookingOpen(false);
              }}
              setNights={setNights}
              setGuestCount={setGuestCount}
            />
          )}
        </AnimatePresence>

        <ConciergeButton
          onOpen={() => alert("Hi — AI Concierge would assist here.")}
        />
      </main>
    </>
  );
}







/* ------------------------ Footer ------------------------ */
function Footer() {
  return <footer className="mt-16 py-12 text-center text-sm text-[#777777]">© {new Date().getFullYear()} Lalla — All rights reserved.</footer>;
}

/* ------------------------ ConciergeButton ------------------------ */
function ConciergeButton({ onOpen }: { onOpen: () => void }) {
  return (
    <motion.button
      onClick={onOpen}
      whileHover={{ scale: 1.05 }}
      className="fixed right-6 bottom-6 z-40 rounded-full p-3 bg-white shadow-[0_10px_30px_rgba(0,0,0,0.06)]"
    >
      <MessageCircle className="w-5 h-5 text-[#bfae7a]" />
    </motion.button>
  );
}
