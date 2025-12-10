"use client";

/*
  MoroccoStory.tsx
  - A high-quality, production-ready React/Next.js page component that tells the story of Morocco:
    tourism, culture, climate, food, regions, and practical travel tips.
  - Design intentionally different from HotelServices.tsx:
    * Editorial vertical storytelling with alternating large imagery
    * Full-bleed media strips, timeline blocks, an interactive lightbox gallery
    * SVG climate infographic and dynamic reveal animations using IntersectionObserver
    * No external UI packages (no next/image, no framer-motion, no icon libs)
  - Tech: React + TypeScript + Tailwind CSS (assumed in environment)
  - Accessibility: semantic structure, ARIA attributes, keyboard support for gallery modal
  - Notes: Replace Unsplash URLs with your CDN/assets in production for consistent performance & licensing.
*/

import React, { useEffect, useMemo, useRef, useState } from "react";

/* ----------------------------- Type Definitions ---------------------------- */

export interface ImageAsset {
  id: string;
  src: string;
  alt: string;
  credit?: string;
}

export interface StorySection {
  id: string;
  title: string;
  subtitle?: string;
  body: string; // rich text plain HTML allowed carefully (we render as paragraph)
  image?: ImageAsset;
  accentColor?: string;
}

export interface MoroccoData {
  hero: {
    title: string;
    subtitle: string;
    cover: ImageAsset;
  };
  sections: StorySection[];
  gallery: ImageAsset[];
  climate: {
    // monthly average temps (C)
    months: string[];
    avgHighC: number[]; // length 12
    avgLowC: number[]; // length 12
  };
}

/* ----------------------------- Static Content ------------------------------ */

/*
  High-quality imagery (Unsplash source examples).
  Swap to your own assets in production.
*/
const DATA: MoroccoData = {
  hero: {
    title: "Morocco — Crossroads of Culture, Color & Climate",
    subtitle:
      "From the ochre alleys of Marrakech to the wind-sculpted dunes of the Sahara and the blue-clad port of Chefchaouen — Morocco is a mosaic of experiences.",
    cover: {
      id: "hero-1",
      src:
        "https://images.unsplash.com/photo-1518684079-4b9d6b0a09c7?auto=format&fit=crop&w=2500&q=80",
      alt: "Sunset over the Moroccan medina with minaret silhouette",
      credit: "Photo: Unsplash",
    },
  },

  sections: [
    {
      id: "quick-intro",
      title: "A Traveler's Snapshot",
      subtitle: "Why Morocco captivates travelers",
      body:
        "Morocco blends ancient tradition and modern hospitality. Its medinas, souks, riads and landscapes — from the Rif and Atlas mountains to the Atlantic and Sahara — offer immersive experiences for culture seekers, adventure travelers, and food lovers alike.",
      image: {
        id: "intro-1",
        src:
          "https://images.unsplash.com/photo-1526772662000-3f88f10405ff?auto=format&fit=crop&w=2000&q=80",
        alt: "Colorful textiles in a Moroccan souk",
        credit: "Photo: Unsplash",
      },
      accentColor: "from-orange-100 to-rose-50",
    },

    {
      id: "culture",
      title: "Culture & Heritage",
      subtitle: "Music, craftsmanship, festivals",
      body:
        "Moroccan culture is a tapestry of Amazigh (Berber), Arab, Andalusian, and sub-Saharan influences. Traditional crafts — zellij tilework, tadelakt plaster, woven carpets and metalwork — remain living arts. Seasonal festivals like the Fes Festival of World Sacred Music and Imilchil Marriage Festival reveal local customs and community life.",
      image: {
        id: "culture-1",
        src:
          "https://images.unsplash.com/photo-1529070538774-1843cb3265df?auto=format&fit=crop&w=2000&q=80",
        alt: "Traditional Moroccan musicians performing",
        credit: "Photo: Unsplash",
      },
      accentColor: "from-indigo-50 to-indigo-100",
    },

    {
      id: "cuisine",
      title: "Cuisine: Flavor as Story",
      subtitle: "Tagine, couscous, mint tea",
      body:
        "Moroccan cuisine is built on layered spices and fresh local produce. Meals are communal; a tagine or couscous platter tells a seasonal story. Street food like msemen, b'stilla, and skewered meats are essential to exploring daily life.",
      image: {
        id: "cuisine-1",
        src:
          "https://images.unsplash.com/photo-1604908177079-4b7a7a45d0ae?auto=format&fit=crop&w=2000&q=80",
        alt: "A colorful Moroccan tagine and sides",
        credit: "Photo: Unsplash",
      },
      accentColor: "from-amber-50 to-amber-100",
    },

    {
      id: "landscapes",
      title: "Landscapes & Adventure",
      subtitle: "Atlas peaks, Atlantic surf, Sahara dunes",
      body:
        "The High Atlas offers alpine trekking and winter slopes; the Rif mountains present green terraces and blue towns; the Atlantic coast is a surf mecca; and the Sahara invites desert treks and stargazing. Each landscape supports a distinct set of outdoor activities and cultural encounters.",
      image: {
        id: "landscapes-1",
        src:
          "https://images.unsplash.com/photo-1501785888041-af3ef285b470?auto=format&fit=crop&w=2000&q=80",
        alt: "Sand dunes in the Moroccan Sahara",
        credit: "Photo: Unsplash",
      },
      accentColor: "from-amber-50 to-amber-200",
    },

    {
      id: "practical",
      title: "Practical Travel Notes",
      subtitle: "Timing, safety, etiquette",
      body:
        "Best travel months depend on destination: spring (Mar–May) and fall (Sep–Nov) offer mild weather across most regions. Respect local customs: dress modestly in rural and religious areas, ask before photographing people, and learn a few Arabic/French phrases — hospitality flourishes with a little effort.",
      image: {
        id: "practical-1",
        src:
          "https://images.unsplash.com/photo-1512453979798-5ea266f8880c?auto=format&fit=crop&w=2000&q=80",
        alt: "Moroccan riad courtyard with citrus trees",
        credit: "Photo: Unsplash",
      },
      accentColor: "from-slate-50 to-slate-100",
    },
  ],

  gallery: [
    {
      id: "g1",
      src:
        "https://images.unsplash.com/photo-1505765059244-0ec9f3d7a8a2?auto=format&fit=crop&w=2000&q=80",
      alt: "Blue buildings of Chefchaouen",
      credit: "Unsplash",
    },
    {
      id: "g2",
      src:
        "https://images.unsplash.com/photo-1519608425089-7f3bfa7f9f30?auto=format&fit=crop&w=2000&q=80",
      alt: "Spices piled in a Marrakech market",
      credit: "Unsplash",
    },
    {
      id: "g3",
      src:
        "https://images.unsplash.com/photo-1514454529243-3d2a7f3f8b5b?auto=format&fit=crop&w=2000&q=80",
      alt: "A rooftop view over a medina at dusk",
      credit: "Unsplash",
    },
    {
      id: "g4",
      src:
        "https://images.unsplash.com/photo-1478720568477-152d9b164e26?auto=format&fit=crop&w=2000&q=80",
      alt: "Camels caravanning across Sahara dunes",
      credit: "Unsplash",
    },
  ],

  climate: {
    months: ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"],
    // Representative averages for Marrakech region (C)
    avgHighC: [17, 18, 21, 25, 29, 33, 36, 36, 33, 29, 22, 17],
    avgLowC: [5, 6, 8, 10, 14, 18, 20, 20, 17, 13, 8, 6],
  },
};

/* ----------------------------- Utilities ---------------------------------- */

/**
 * Hook: useInViewReveal
 * Adds 'is-revealed' class to observed elements when they cross the viewport.
 */
function useInViewReveal(rootMargin = "-10% 0px -20% 0px") {
  useEffect(() => {
    const els = Array.from(document.querySelectorAll<HTMLElement>("[data-reveal]"));
    if (!els.length) return;

    const obs = new IntersectionObserver(
      (entries, observer) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("is-revealed");
            observer.unobserve(entry.target);
          }
        });
      },
      { root: null, rootMargin, threshold: 0.12 }
    );

    els.forEach((el) => obs.observe(el));
    return () => obs.disconnect();
  }, [rootMargin]);
}

/* ----------------------------- Lightbox Gallery ---------------------------- */

/**
 * Lightweight, accessible lightbox for the gallery.
 * Keyboard support: Esc to close, ArrowLeft/ArrowRight to navigate.
 */
function useLightbox(images: ImageAsset[]) {
  const [open, setOpen] = useState(false);
  const [index, setIndex] = useState(0);

  useEffect(() => {
    function onKey(e: KeyboardEvent) {
      if (!open) return;
      if (e.key === "Escape") setOpen(false);
      if (e.key === "ArrowRight") setIndex((i) => Math.min(images.length - 1, i + 1));
      if (e.key === "ArrowLeft") setIndex((i) => Math.max(0, i - 1));
    }
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [open, images.length]);

  return {
    open,
    index,
    openAt: (i: number) => {
      setIndex(i);
      setOpen(true);
    },
    close: () => setOpen(false),
    next: () => setIndex((i) => Math.min(images.length - 1, i + 1)),
    prev: () => setIndex((i) => Math.max(0, i - 1)),
    setIndex,
  };
}

/* ----------------------------- Climate Chart SVG -------------------------- */

/**
 * Renders a simple, responsive SVG line chart for monthly temps.
 * No external chart libs — fully accessible with aria and text labels.
 */
function ClimateChart({ months, highs, lows }: { months: string[]; highs: number[]; lows: number[] }) {
  // Dimensions
  const width = 800;
  const height = 240;
  const padding = { top: 20, right: 24, bottom: 30, left: 40 };

  // Compute scales
  const all = [...highs, ...lows];
  const min = Math.floor(Math.min(...all)) - 2;
  const max = Math.ceil(Math.max(...all)) + 2;
  const xStep = (width - padding.left - padding.right) / (months.length - 1);
  const yScale = (v: number) =>
    padding.top + ((max - v) / (max - min)) * (height - padding.top - padding.bottom);

  const linePath = (arr: number[]) =>
    arr
      .map((v, i) => `${i === 0 ? "M" : "L"} ${padding.left + i * xStep},${yScale(v)}`)
      .join(" ");

  return (
    <figure className="w-full max-w-4xl mx-auto" role="group" aria-labelledby="climate-title">
      <figcaption id="climate-title" className="sr-only">
        Monthly average high and low temperatures (°C)
      </figcaption>

      <svg viewBox={`0 0 ${width} ${height}`} aria-hidden={false} role="img" className="w-full">
        {/* Y grid lines & labels */}
        {Array.from({ length: 5 }, (_, i) => {
          const t = min + ((max - min) / 4) * i;
          const y = yScale(t);
          return (
            <g key={i}>
              <line x1={padding.left} x2={width - padding.right} y1={y} y2={y} stroke="#E6E9EE" strokeWidth="1" />
              <text x={8} y={y + 4} fontSize={11} fill="#6B7280">
                {t}°C
              </text>
            </g>
          );
        })}

        {/* Low temp polygon fill */}
        <path
          d={`${linePath(lows)} L ${padding.left + (months.length - 1) * xStep},${height - padding.bottom} L ${
            padding.left
          },${height - padding.bottom} Z`}
          fill="rgba(14,165,233,0.06)"
          stroke="none"
        />

        {/* High temp line */}
        <path d={linePath(highs)} fill="none" stroke="#ef4444" strokeWidth={2.5} strokeLinejoin="round" strokeLinecap="round" />

        {/* Low temp line */}
        <path d={linePath(lows)} fill="none" stroke="#3b82f6" strokeWidth={2} strokeDasharray="4 4" />

        {/* Circles */}
        {highs.map((v, i) => (
          <circle key={`h-${i}`} cx={padding.left + i * xStep} cy={yScale(v)} r={3.5} fill="#ef4444" />
        ))}

        {lows.map((v, i) => (
          <circle key={`l-${i}`} cx={padding.left + i * xStep} cy={yScale(v)} r={3.5} fill="#3b82f6" />
        ))}

        {/* X labels */}
        {months.map((m, i) => (
          <text key={m} x={padding.left + i * xStep} y={height - 8} fontSize={12} textAnchor="middle" fill="#374151">
            {m}
          </text>
        ))}

        {/* Legend */}
        <g transform={`translate(${width - padding.right - 160}, ${padding.top})`}>
          <rect x={0} y={0} width={160} height={44} rx={8} fill="white" stroke="#E6E9EE" />
          <circle cx={14} cy={14} r={5} fill="#ef4444" />
          <text x={26} y={18} fontSize={12} fill="#111827">
            Avg High (°C)
          </text>
          <circle cx={14} cy={30} r={5} fill="#3b82f6" />
          <text x={26} y={34} fontSize={12} fill="#111827">
            Avg Low (°C)
          </text>
        </g>
      </svg>

      <p className="mt-3 text-sm text-slate-600 max-w-4xl mx-auto">
        Representative monthly averages for central Moroccan regions (example: Marrakech). Conditions vary by altitude and
        proximity to the coast.
      </p>
    </figure>
  );
}

/* ----------------------------- Main Page Component ------------------------- */

export default function MoroccoStory() {
  // Initialize reveal hook for scroll animations
  useInViewReveal();

  // Theme mode state
  const [darkMode, setDarkMode] = useState(document.documentElement.classList.contains("dark"));
  
    useEffect(() => {
      const observer = new MutationObserver(() => {
        setDarkMode(document.documentElement.classList.contains("dark"));
      });
      observer.observe(document.documentElement, { attributes: true, attributeFilter: ["class"] });
      return () => observer.disconnect();
    }, []);


  // Lightbox
  const lightbox = useLightbox(DATA.gallery);

  // Small in-page table-of-contents quick-links (visual but compact)
  const tocRef = useRef<HTMLDivElement | null>(null);
  const [tocOpen, setTocOpen] = useState(false);

  // Smooth scroll helper
  const scrollToId = (id: string) => {
    const el = document.getElementById(id);
    if (el) el.scrollIntoView({ behavior: "smooth", block: "start" });
  };

  // Precompute reading time estimate (simple)
  const totalWords = DATA.sections.reduce((acc, s) => acc + s.body.split(/\s+/).length, 0);
  const readingMinutes = Math.max(2, Math.round(totalWords / 200));

  return (
    <main
      className={`prose mx-auto px-6 py-10 max-w-6xl transition-colors duration-300 ${
        darkMode ? "bg-gray-900 text-gray-200" : "bg-white text-gray-800"
      }`}
    >

      {/* Compact header */}
      <header className="mb-6">
        <div className="flex items-start justify-between gap-6">
          <div>
            <h1 className={`text-4xl font-extrabold leading-tight transition-colors duration-300 ${
              darkMode ? "text-gray-200" : "text-gray-900"
            }`}>
              {DATA.hero.title}
            </h1>
            <p className="mt-3 text-lg text-slate-600">{DATA.hero.subtitle}</p>
            <p className="mt-4 text-sm text-slate-500">Estimated read: {readingMinutes} minutes</p>
          </div>

          {/* TOC control */}
          <div className="hidden md:flex flex-col items-end">
            <button
              className="px-3 py-2 rounded-md bg-slate-100 text-slate-800 text-sm"
              onClick={() => setTocOpen((v) => !v)}
              aria-expanded={tocOpen}
              aria-controls="toc"
            >
              {tocOpen ? "Hide contents" : "Contents"}
            </button>
            <nav id="toc" ref={tocRef} className={`mt-3 w-56 transition-all ${tocOpen ? "opacity-100" : "opacity-0 pointer-events-none"}`}>
              <ul className="text-sm text-slate-600 space-y-2">
                {DATA.sections.map((s) => (
                  <li key={s.id}>
                    <button
                      className="text-left hover:underline"
                      onClick={() => {
                        scrollToId(s.id);
                        setTocOpen(false);
                      }}
                    >
                      {s.title}
                    </button>
                  </li>
                ))}
                <li>
                  <button className="text-left hover:underline" onClick={() => scrollToId("climate")}>
                    Climate
                  </button>
                </li>
                <li>
                  <button className="text-left hover:underline" onClick={() => scrollToId("gallery")}>
                    Gallery
                  </button>
                </li>
              </ul>
            </nav>
          </div>
        </div>
      </header>

      {/* Full-bleed hero cover (different design than HotelServices) */}
      <figure className="relative w-full rounded-xl overflow-hidden mb-8" aria-hidden>
        <img src={DATA.hero.cover.src} alt={DATA.hero.cover.alt} className="w-full h-64 md:h-96 object-cover" />
        <div className="absolute inset-0 bg-gradient-to-b from-black/10 to-black/30" />
        <figcaption className="absolute left-6 bottom-6 text-white bg-black/30 backdrop-blur-sm px-4 py-2 rounded">
          {DATA.hero.cover.credit}
        </figcaption>
      </figure>

      {/* Story sections: alternating editorial layout */}
      <article>
        {DATA.sections.map((s, idx) => {
          const leftImage = idx % 2 === 0;
          return (
            <section key={s.id} id={s.id} className="mb-12">
              <div
                className={`grid gap-6 md:grid-cols-12 items-center`}
                data-reveal
                aria-labelledby={`${s.id}-title`}
              >
                {/* Image column */}
                {s.image && (
                  <div className={`md:col-span-6 ${leftImage ? "md:order-1" : "md:order-2"}`}>
                    <div
                      className={`rounded-xl overflow-hidden border shadow-sm transform transition-transform hover:scale-[1.01] transition-colors duration-300 ${
                        darkMode ? "border-gray-700 bg-gray-800" : "border-slate-100 bg-white"
                      }`}
                    >
                      <img src={s.image.src} alt={s.image.alt} className="w-full h-64 object-cover" />
                      <div
                        className={`p-3 text-sm transition-colors duration-300 ${
                          darkMode ? "bg-gray-800/70 text-gray-300" : "bg-white/70 text-slate-600"
                        }`}
                      >
                      </div>
                    </div>
                  </div>
                )}

                {/* Text column */}
                <div className={`md:col-span-6 ${leftImage ? "md:order-2" : "md:order-1"}`}>
                  <h2
                    id={`${s.id}-title`}
                    className={`text-2xl font-bold transition-colors duration-300 ${
                      darkMode ? "text-gray-200" : "text-gray-800"
                    }`}
                  >
                    {s.title}
                  </h2>
                  { s.subtitle && <p className={`mt-1 transition-colors duration-300 ${darkMode ? "text-gray-400" : "text-slate-500"}`}>{s.subtitle}</p> }
                  <p
                    className={`mt-4 leading-relaxed transition-colors duration-300 ${
                      darkMode ? "text-gray-200" : "text-gray-800"
                    }`}
                  >
                    {s.body}
                  </p>


                  {/* Example inline callouts for each section */}
                  <div className="mt-4 flex flex-wrap gap-3">
                    <span
                      className={`inline-flex items-center gap-2 px-3 py-1 rounded-full text-sm transition-colors duration-300 ${
                        darkMode ? "bg-gray-700 text-gray-200" : "bg-slate-50 text-slate-700"
                      }`}
                    >
                      <svg width="14" height="14" viewBox="0 0 24 24" fill="none" aria-hidden>
                        <path d="M12 2v20" stroke="#0ea5a4" strokeWidth="1.8" strokeLinecap="round" />
                        <path d="M5 7h14" stroke="#0ea5a4" strokeWidth="1.8" strokeLinecap="round" />
                      </svg>
                      Explore local crafts
                    </span>

                    <span
                        className={`inline-flex items-center gap-2 px-3 py-1 rounded-full text-sm transition-colors duration-300 ${
                          darkMode ? "bg-gray-700 text-gray-200" : "bg-slate-50 text-slate-700"
                        }`}
                      >
                      <svg width="14" height="14" viewBox="0 0 24 24" fill="none" aria-hidden>
                        <path d="M12 2l3 6 6 .5-4.5 3 1.5 6L12 14l-6 4.5L7.5 11 3 8l6-.5L12 2z" stroke="#f97316" strokeWidth="1" strokeLinejoin="round" />
                      </svg>
                      Seasonal itineraries
                    </span>
                  </div>
                </div>
              </div>
            </section>
          );
        })}
      </article>

      {/* Climate infographic */}
      <section id="climate" className="my-12" data-reveal>
        <h3 className="text-xl font-semibold mb-4">Climate & Best Times to Visit</h3>
        <ClimateChart months={DATA.climate.months} highs={DATA.climate.avgHighC} lows={DATA.climate.avgLowC} />
      </section>

      {/* Gallery grid with interactive lightbox (different visual from HotelServices) */}
      <section id="gallery" className="my-12" data-reveal>
        <h3 className="text-xl font-semibold mb-4">A Visual Tour</h3>
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
          {DATA.gallery.map((img, i) => (
            <button
              key={img.id}
              onClick={() => lightbox.openAt(i)}
              className="group block rounded-lg overflow-hidden shadow-sm focus:outline-none focus:ring-2 focus:ring-indigo-400"
              aria-label={`Open image ${img.alt}`}
            >
              <img src={img.src} alt={img.alt} className="w-full h-40 object-cover transform group-hover:scale-105 transition-transform" />
              <div className="p-2 text-xs text-slate-600 bg-white/80">{img.credit}</div>
            </button>
          ))}
        </div>
      </section>

      {/* Lightbox markup */}
      {lightbox.open && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label="Gallery image"
          className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/70"
        >
          <div className="relative w-full max-w-4xl rounded-lg overflow-hidden bg-white">
            <div className="relative">
              <img src={DATA.gallery[lightbox.index].src} alt={DATA.gallery[lightbox.index].alt} className="w-full h-80 md:h-[560px] object-cover" />
              <button
                onClick={() => lightbox.close()}
                className="absolute top-3 right-3 bg-white/80 rounded-full p-2 text-slate-700 shadow"
                aria-label="Close image"
              >
                ✕
              </button>
            </div>

            <div className="p-4 flex items-center justify-between gap-4">
              <div className="text-sm text-slate-600">
                {DATA.gallery[lightbox.index].alt} • <span className="italic">{DATA.gallery[lightbox.index].credit}</span>
              </div>

              <div className="flex items-center gap-2">
                <button
                  onClick={() => lightbox.prev()}
                  disabled={lightbox.index === 0}
                  className="px-3 py-2 rounded-md bg-slate-100 disabled:opacity-40"
                >
                  ← Prev
                </button>
                <button
                  onClick={() => lightbox.next()}
                  disabled={lightbox.index === DATA.gallery.length - 1}
                  className="px-3 py-2 rounded-md bg-slate-100 disabled:opacity-40"
                >
                  Next →
                </button>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Closing editorial note */}
      <section className="mt-12">
        <h3 className="text-lg font-semibold">Final Thought</h3>
        <p className="mt-3 text-slate-700">
          Morocco rewards slow travel: linger in a riad courtyard, follow a local guide through a souk, and allow the
          rhythms of town and desert to shape your journey. Use this guide as a starting point — each corner of the
          country writes its own story.
        </p>
      </section>
    </main>
  );
}