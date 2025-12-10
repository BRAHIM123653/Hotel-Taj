import React, { useEffect, useMemo, useState, useCallback, KeyboardEvent } from "react";
import { motion } from "framer-motion";
import { Globe, Utensils, Hotel, Camera, Users, Star, Heart, MapPin } from "lucide-react";

/**
 * UltimateClientDashboard.enhanced.tsx
 *
 * An upgraded, production-minded rewrite of the original component:
 * - English copy and documentation
 * - Stronger types and clear data model for each section
 * - Accessibility improvements (ARIA roles, keyboard navigation)
 * - Image preloading + lazy loading + "switch image" action
 * - Action links (book, menu, AR preview) and placeholders for integration
 * - Hooks and structure that make it easy to replace local data with an API
 * - Inline suggestions and TODOs for advanced features (analytics, personalization, caching, SSR)
 *
 * Notes:
 * - This is framework-agnostic React (works with CRA / Vite / Next.js with minimal changes).
 * - Replace inline SECTIONS with a fetch hook (react-query / SWR) for full dynamic behavior.
 */

/* ---------- Types ---------- */
type SectionId = "rooms" | "restaurants" | "culture" | "experiences";

type ActionLinks = {
  bookUrl?: string;
  menuUrl?: string;
  mapUrl?: string;
  arPreviewUrl?: string;
};

type TopPick = {
  id: string;
  title: string;
  description?: string;
  icon?: React.ComponentType<any>;
  tag?: string;
};

type Section = {
  id: SectionId;
  title: string;
  shortDescription: string;
  longDescription: string;
  tips: string[];
  icon: React.ComponentType<any>;
  media: string[]; // image URLs
  topPicks: TopPick[];
  features: string[];
  actions?: ActionLinks;
};

/* ---------- Local dataset (mock) ----------
   Replace with a real API: e.g., GET /api/sections -> Section[]
   Consider using react-query for caching, background refresh, and optimistic updates.
*/
const SECTIONS: Section[] = [
  {
    id: "rooms",
    title: "Rooms",
    shortDescription: "Luxury rooms tailored to your comfort.",
    longDescription:
      "Hand-picked rooms with details like bed size, view, in-room amenities (coffee machine, smart audio), and special pillow menus. Includes high-res previews and AR-enabled room tours where available.",
    tips: ["Request a sea-facing room for calm mornings.", "Book early for connecting rooms for families."],
    icon: Hotel,
    media: [
      "/images/rooms/rooms.webp",
      "/images/rooms/rooms.webp",
    ],
    topPicks: [
      { id: "r1", title: "Sea View", description: "Sunrise-facing balcony", icon: MapPin, tag: "Best view" },
      { id: "r2", title: "Family Suite", description: "Extra space and privacy", tag: "Family" },
    ],
    features: ["Room specs", "Date-based pricing", "Flexible cancellation"],
    actions: { bookUrl: "https://example.com/book/rooms" },
  },
  {
    id: "restaurants",
    title: "Restaurants",
    shortDescription: "Award-winning dining from local to global flavors.",
    longDescription:
      "Chef menus, daily specials, dietary filters (vegan, nut-free), reservation links, and quick previews. Includes chef's tasting recommendations and pairing notes.",
    tips: ["Reserve at least 48 hours in advance for peak nights.", "Ask for ingredient details if you have allergies."],
    icon: Utensils,
    media: [
      "https://images.unsplash.com/photo-1540189549336-e6e99c3679fe?w=1400&q=80",
      "https://images.unsplash.com/photo-1555992336-03a23c7db9e3?w=1400&q=80",
    ],
    topPicks: [
      { id: "f1", title: "Rooftop Dinner", description: "Tasting menu + cocktails", icon: Star, tag: "Chef's pick" },
      { id: "f2", title: "Local Café", description: "Brewed coffee & pastries", tag: "Local" },
    ],
    features: ["Reserve table", "Weekly chef menu", "Member perks"],
    actions: { menuUrl: "https://example.com/menus/today", bookUrl: "https://example.com/book/restaurant" },
  },
  {
    id: "culture",
    title: "Culture",
    shortDescription: "Cultural guides: tours, heritage, and events.",
    longDescription:
      "Local guided tours, heritage sites, audio guides, event calendars, and downloadable city guides (PDF). Consider bundling audio + AR content for richer tours.",
    tips: ["Respect photography rules at sacred sites.", "Check event hours during local holidays."],
    icon: Globe,
    media: [
      "https://images.unsplash.com/photo-1512453979798-5ea266f8880c?w=1400&q=80",
      "https://images.unsplash.com/photo-1529333166437-7750a6dd5a70?w=1400&q=80",
    ],
    topPicks: [
      { id: "c1", title: "Heritage Walk", description: "Local guide + multimedia", tag: "Guided" },
      { id: "c2", title: "Regional Museum", description: "Permanent & rotating exhibits", tag: "Museum" },
    ],
    features: ["Interactive map", "Audio guide", "Tour booking"],
    actions: { mapUrl: "https://maps.example.com/culture" },
  },
  {
    id: "experiences",
    title: "Experiences",
    shortDescription: "Unique activities: adventure, wellness, hands-on classes.",
    longDescription:
      "Private boat trips, cooking classes, spa packages, and curated night experiences. Display duration, fitness level, meeting points, and transport options.",
    tips: ["Wear appropriate shoes for outdoor activities.", "Double-check weather-sensitive bookings."],
    icon: Camera,
    media: [
      "https://images.unsplash.com/photo-1526778548025-fa2f459cd5c0?w=1400&q=80",
      "https://images.unsplash.com/photo-1487412947147-5cebf100ffc2?w=1400&q=80",
    ],
    topPicks: [
      { id: "e1", title: "Private Sunset Cruise", description: "Sunset + drinks", tag: "Private" },
      { id: "e2", title: "Local Cooking Workshop", description: "Hands-on experience", tag: "Hands-on" },
    ],
    features: ["Book activity", "Timing & transport", "Cancellation policy"],
    actions: { bookUrl: "https://example.com/book/experiences", arPreviewUrl: "https://ar.example.com/exp/1" },
  },
];

/* ---------- Utility: Preload images ---------- */
function usePreloadImages(urls: string[]) {
  useEffect(() => {
    const imgs: HTMLImageElement[] = [];
    urls.forEach((u) => {
      const img = new Image();
      img.src = u;
      imgs.push(img);
    });
    // browsers manage memory; no explicit cleanup needed beyond deref
    // returning a cleanup function for symmetry
    return () => {
      // dereference - helps some environments
    };
  }, [urls.join("|")]);
}

/* ---------- Motion variants ---------- */
const variants = {
  container: { hidden: { opacity: 0, y: 12 }, visible: { opacity: 1, y: 0 } },
  card: { hidden: { opacity: 0, y: 6 }, visible: { opacity: 1, y: 0 } },
};

/* ---------- Component ---------- */
export default function UltimateClientDashboardEnhanced() {
  const [active, setActive] = useState<SectionId>("rooms");
  const [mediaIndex, setMediaIndex] = useState(0);

  // Find current section efficiently
  const current = useMemo(() => SECTIONS.find((s) => s.id === active)!, [active]);

  // Preload section images to make transitions smooth
  usePreloadImages(current.media);

  // Reset hero image when section changes
  useEffect(() => {
    setMediaIndex(0);
  }, [active]);

  // Keyboard navigation for tabs
  const onKeyDown = useCallback(
    (e: KeyboardEvent) => {
      if (e.key === "ArrowRight") {
        const idx = SECTIONS.findIndex((s) => s.id === active);
        const next = SECTIONS[(idx + 1) % SECTIONS.length].id;
        setActive(next);
      } else if (e.key === "ArrowLeft") {
        const idx = SECTIONS.findIndex((s) => s.id === active);
        const prev = SECTIONS[(idx - 1 + SECTIONS.length) % SECTIONS.length].id;
        setActive(prev);
      }
    },
    [active]
  );

  return (
    <div className="min-h-screen bg-gradient-to-b from-gray-900 via-indigo-900 to-purple-800 text-white p-6">
      {/* HERO */}
      <motion.header
        className="max-w-6xl mx-auto rounded-3xl overflow-hidden shadow-2xl relative"
        initial="hidden"
        animate="visible"
        variants={variants.container}
      >
        <img
          src={current.media[mediaIndex]}
          alt={`${current.title} hero`}
          className="w-full h-80 md:h-96 object-cover brightness-90"
          loading="lazy"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent flex flex-col justify-end p-6">
          <h1 className="text-3xl md:text-5xl font-extrabold">{current.title}</h1>
          <p className="mt-2 text-white/90 max-w-2xl">{current.shortDescription}</p>

          <div className="mt-4 flex gap-3">
            {current.actions?.bookUrl && (
              <a
                href={current.actions.bookUrl}
                className="inline-flex items-center gap-2 px-4 py-2 rounded-xl bg-gradient-to-r from-pink-500 to-yellow-400 text-black font-semibold shadow-lg"
                target="_blank"
                rel="noreferrer"
                aria-label={`Book ${current.title}`}
              >
                <Star className="w-4 h-4" /> Book now
              </a>
            )}
            {current.actions?.menuUrl && (
              <a
                href={current.actions.menuUrl}
                className="inline-flex items-center gap-2 px-4 py-2 rounded-xl bg-white/10 hover:bg-white/20"
                target="_blank"
                rel="noreferrer"
                aria-label={`${current.title} menu`}
              >
                View menu
              </a>
            )}
            {current.actions?.arPreviewUrl && (
              <a
                href={current.actions.arPreviewUrl}
                className="inline-flex items-center gap-2 px-4 py-2 rounded-xl bg-white/10 hover:bg-white/20"
                target="_blank"
                rel="noreferrer"
                aria-label="AR preview"
              >
                AR preview
              </a>
            )}
          </div>
        </div>
      </motion.header>

      {/* TABS */}
      <nav
        className="max-w-6xl mx-auto mt-8 flex gap-4 overflow-x-auto"
        role="tablist"
        aria-label="Dashboard sections"
        onKeyDown={onKeyDown}
      >
        {SECTIONS.map((sec) => {
          const Icon = sec.icon;
          const isActive = sec.id === active;
          return (
            <button
              key={sec.id}
              role="tab"
              aria-selected={isActive}
              aria-controls={`panel-${sec.id}`}
              id={`tab-${sec.id}`}
              onClick={() => setActive(sec.id)}
              className={`flex items-center gap-2 px-4 py-2 rounded-xl transition-all font-semibold focus:outline-none ${
                isActive ? "bg-gradient-to-r from-pink-500 to-yellow-400 text-black shadow-lg" : "hover:bg-white/10"
              }`}
            >
              <Icon className="w-5 h-5" />
              <span className="truncate max-w-[10rem]">{sec.title}</span>
            </button>
          );
        })}
      </nav>

      {/* MAIN GRID */}
      <motion.main
        className="max-w-6xl mx-auto mt-8 grid md:grid-cols-3 gap-6"
        initial="hidden"
        animate="visible"
        variants={variants.container}
      >
        {/* Main column */}
        <section id={`panel-${current.id}`} aria-labelledby={`tab-${current.id}`} className="md:col-span-2 flex flex-col gap-6" role="region">
          {/* Overview */}
          <motion.div className="rounded-3xl overflow-hidden shadow-xl bg-white/5 p-4" variants={variants.card}>
            <div className="flex items-start justify-between gap-4">
              <div>
                <h2 className="text-xl font-bold mb-2">{current.title}</h2>
                <p className="text-white/80 mb-4">{current.longDescription}</p>

                <div className="flex flex-wrap gap-2">
                  {current.features.map((f, i) => (
                    <span key={i} className="text-sm bg-white/6 px-3 py-1 rounded-full">
                      {f}
                    </span>
                  ))}
                </div>
              </div>

              <div className="flex flex-col items-end gap-2">
                <div className="text-right text-sm text-white/70">Quick tips</div>
                <ul className="text-white/80 text-sm list-inside list-disc">
                  {current.tips.slice(0, 3).map((t, i) => (
                    <li key={i}>{t}</li>
                  ))}
                </ul>
                <div className="mt-3 flex gap-2">
                  <button
                    onClick={() => setMediaIndex((m) => (m + 1) % current.media.length)}
                    className="px-3 py-1 rounded-md bg-white/8 hover:bg-white/12"
                    aria-label="Cycle hero image"
                  >
                    Switch image
                  </button>
                  <button className="px-3 py-1 rounded-md bg-white/8 hover:bg-white/12 inline-flex items-center gap-2" aria-label="Save to favorites">
                    <Heart className="w-4 h-4" /> Save
                  </button>
                </div>
              </div>
            </div>

            {/* Media grid */}
            <div className="grid md:grid-cols-2 gap-4 mt-4">
              {current.media.map((img, i) => (
                <div key={i} className="rounded-2xl overflow-hidden shadow-md">
                  <img src={img} alt={`${current.title} ${i + 1}`} className="w-full h-44 object-cover" loading="lazy" />
                </div>
              ))}
            </div>
          </motion.div>

          {/* Why you'll love it */}
          <motion.div className="rounded-3xl bg-white/5 p-4 shadow-xl" variants={variants.card}>
            <h3 className="text-lg font-bold">Why you'll love these picks</h3>
            <p className="text-white/80 mt-2">
              Tailored recommendations, operational details for ease of booking, and exclusive perks for registered guests. This section is plumbed for user-specific suggestions when connected to a personalization service.
            </p>
            <ul className="mt-3 list-disc list-inside text-white/80 space-y-1">
              <li>Recommendations based on previous bookings and preferences.</li>
              <li>High-res imagery, optional AR/360 previews where available.</li>
              <li>Direct links to booking and quick actions.</li>
            </ul>
          </motion.div>
        </section>

        {/* Sidebar */}
        <aside className="flex flex-col gap-6" aria-label="Sidebar">
          <motion.div className="rounded-3xl bg-white/5 p-4 shadow-lg" variants={variants.card}>
            <div className="flex items-center justify-between">
              <h4 className="font-bold">Top Picks</h4>
              <span className="text-sm text-white/60">{current.topPicks.length} items</span>
            </div>
            <ul className="mt-2 space-y-3 text-white/80 text-sm">
              {current.topPicks.map((p) => (
                <li key={p.id} className="flex items-start gap-3">
                  <div className="w-10 h-10 rounded-lg bg-white/6 flex items-center justify-center">
                    {p.icon ? <p.icon className="w-4 h-4" /> : <Star className="w-4 h-4" />}
                  </div>
                  <div className="flex-1">
                    <div className="flex items-center justify-between">
                      <div className="font-semibold">{p.title}</div>
                      {p.tag && <span className="text-xs bg-white/8 px-2 py-0.5 rounded">{p.tag}</span>}
                    </div>
                    {p.description && <div className="text-white/70 text-sm">{p.description}</div>}
                  </div>
                </li>
              ))}
            </ul>
          </motion.div>

          <motion.div className="rounded-3xl bg-white/5 p-4 shadow-lg" variants={variants.card}>
            <h4 className="font-bold">Cultural tips</h4>
            <ul className="mt-2 space-y-1 text-white/80 text-sm list-disc list-inside">
              {current.tips.map((t, i) => (
                <li key={i}>{t}</li>
              ))}
            </ul>
          </motion.div>

          <motion.div className="rounded-3xl bg-white/5 p-4 shadow-lg" variants={variants.card}>
            <h4 className="font-bold">Useful links</h4>
            <div className="mt-2 flex flex-col gap-2">
              {current.actions?.mapUrl && (
                <a href={current.actions.mapUrl} className="text-sm hover:underline text-white/80" target="_blank" rel="noreferrer">
                  <MapPin className="inline-block w-4 h-4 mr-2 align-text-bottom" /> View map
                </a>
              )}
              {current.actions?.menuUrl && (
                <a href={current.actions.menuUrl} className="text-sm hover:underline text-white/80" target="_blank" rel="noreferrer">
                  Menu / details
                </a>
              )}
              <button
                onClick={() => alert("Share - hook up real share logic or social integration here")}
                className="text-left text-sm text-white/80 hover:underline"
              >
                Share recommendations
              </button>
            </div>
          </motion.div>
        </aside>
      </motion.main>

      <footer className="max-w-6xl mx-auto mt-10 text-center text-white/70 text-sm">© {new Date().getFullYear()} · Premium Client Dashboard</footer>
    </div>
  );
}

/* ---------- Developer notes & next steps ----------
- Replace SECTIONS with an API endpoint; use react-query for caching, background refresh & optimistic updates.
- Add feature flags (LaunchDarkly / Unleash) to gate AR, new layouts, or experiments.
- Connect analytics events to every CTA (Book, Save, Switch Image) for conversion tracking.
- Consider server-side rendering for SEO and first-contentful-paint (Next.js/Edge functions).
- Add unit tests (React Testing Library) and storybook stories for each UI state.
- Accessibility: validate with axe-core and test keyboard-only navigation and screen reader flow.
---------------------------------------------------------------- */