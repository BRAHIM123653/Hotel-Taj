import React, { useEffect, useState } from "react";
import { motion, cubicBezier } from "framer-motion";

import {
  Star,
  Flame,
  TrendingUp,
  Award,
  ArrowRightCircle,
} from "lucide-react";

/**
 * MostSoldMeals.tsx
 *
 * A modern, ultra-premium React + TypeScript component that displays the top-selling meals
 * in a responsive grid dashboard. Designed to be dropped into a React dashboard project.
 *
 * Features:
 * - Responsive grid (1-3 columns)
 * - Card with rounded corners, gradient badges, hover scale/glow/shadow
 * - Framer Motion animations (mount, hover, image zoom)
 * - Lucide icons with animated hover effects
 * - Shimmer image placeholder while loading
 * - Fully typed with TypeScript interfaces
 *
 * NOTE: This file injects scoped CSS into the document head on mount so no extra CSS files
 * are required. It assumes your project has `framer-motion` and `lucide-react` installed.
 */

/* ----------------------------- Types & Data ------------------------------ */

interface Meal {
  id: number;
  name: string;
  image: string;
  rating: number; // 0-5
  sold: number;
  tag?: string;
  // gradient for badge/button (choice of gradients for visual variety)
  gradient?: string;
}

/* Three sample meals with Unsplash images */
const SAMPLE_MEALS: Meal[] = [
  {
    id: 1,
    name: "Smoky Bourbon Glazed Steak",
    image: "/images/restaurant/1.webp",
    rating: 4.9,
    sold: 4250,
    tag: "Chef's Choice",
    gradient: "linear-gradient(135deg,#ff5f6d 0%, #ffc371 100%)", // red -> orange
  },
  {
    id: 2,
    name: "Truffle Burrata & Heirloom Tomatoes",
    image: "/images/restaurant/2.webp",
    rating: 4.8,
    sold: 3721,
    tag: "Top Rated",
    gradient: "linear-gradient(135deg,#667eea 0%, #764ba2 100%)", // blue -> purple
  },
  {
    id: 3,
    name: "Chili-Lime Crispy Fish Tacos",
    image: "/images/restaurant/7.webp",
    rating: 4.7,
    sold: 2899,
    tag: "Best Seller",
    gradient: "linear-gradient(135deg,#ff7e5f 0%, #feb47b 100%)", // warm gradient
  },
  {
    id: 4,
    name: "Garlic Parmesan Crispy Chicken",
    image: "/images/restaurant/3.webp",
    rating: 4.9,
    sold: 3180,
    tag: "Customer Favorite",
    gradient: "linear-gradient(135deg,#43cea2 0%, #185a9d 100%)", // green -> blue
  },
  {
    id: 5,
    name: "Spicy Shrimp Alfredo Pasta",
    image: "/images/restaurant/4.webp",
    rating: 4.8,
    sold: 3012,
    tag: "Hot Pick",
    gradient: "linear-gradient(135deg,#ff416c 0%, #ff4b2b 100%)", // pink -> red
  },
  {
    id: 6,
    name: "Mediterranean Grilled Salmon",
    image: "/images/restaurant/5.webp",
    rating: 4.9,
    sold: 3425,
    tag: "Healthy Choice",
    gradient: "linear-gradient(135deg,#36d1dc 0%, #5b86e5 100%)", // aqua -> blue
  },
];


/* ---------------------------- Utility Helpers --------------------------- */

const formatNumber = (n: number) => {
  if (n >= 1000000) return (n / 1000000).toFixed(1) + "M";
  if (n >= 1000) return (n / 1000).toFixed(1) + "k";
  return String(n);
};

/* ------------------------------- CSS Injection -------------------------- */

/**
 * We inject a scoped stylesheet to keep the component self-contained.
 * This avoids requiring the user to add separate CSS files.
 */
const STYLES_ID = "most-sold-meals-styles";

const styles = `
/* Scoped styles for MostSoldMeals component */
.most-sold-root {
  font-family: Inter, ui-sans-serif, system-ui, -apple-system, "Segoe UI", Roboto, "Helvetica Neue", Arial;
  padding: 18px;
  color: var(--msm-text, #111827);
}

/* --- PREMIUM SECTION TITLE --- */
.msm-section-title-wrapper {
  text-align: center;
  margin-bottom: 28px;
}

.msm-main-title {
  font-size: 2.1rem;
  font-weight: 900;
  background: linear-gradient(92deg,#ff7e5f,#ffd084,#9b7bff,#6a5bff);
  -webkit-background-clip: text;
  color: transparent;
  letter-spacing: -0.03em;
}

.msm-main-sub {
  margin-top: 6px;
  font-size: 1rem;
  color: #7b8aa3;
}


/* Section Title */
.msm-header {
  display:flex;
  flex-direction: column;
  align-items:center;        /* ← يجعل العنوان في الوسط */
  justify-content:center;
  text-align:center;
  gap:16px;
  margin-bottom: 18px;
}

.msm-title {
  font-size: 1.35rem;
  line-height:1;
  font-weight:700;
  background: linear-gradient(92deg, #ff7e5f 0%, #ffb199 20%, #7b61ff 60%);
  -webkit-background-clip: text;
  background-clip: text;
  color: transparent;
  letter-spacing: -0.02em;
}
.msm-subtitle {
  font-size: 0.875rem;
  color: var(--msm-muted, #6b7280);
}

/* Responsive grid */
.msm-grid {
  display: grid;
  grid-template-columns: 1fr;
  gap: 18px;
  align-items: stretch;
}
@media (min-width: 680px) {
  .msm-grid { grid-template-columns: repeat(2, 1fr); }
}
@media (min-width: 1024px) {
  .msm-grid { grid-template-columns: repeat(3, 1fr); }
}

/* Card base */
.msm-card {
  position:relative;
  overflow: hidden;
  border-radius: 14px;
  padding: 14px;
  display:flex;
  flex-direction:column;
  gap:12px;
  transition: transform 250ms cubic-bezier(.2,.9,.2,1), box-shadow 250ms ease, backdrop-filter 250ms ease;
  box-shadow: 0 6px 18px rgba(2,6,23,0.08);
  background: var(--msm-card-bg, #ffffff);
  border: 1px solid rgba(15, 23, 42, 0.04);
  min-height: 320px;
}

/* Dark mode support */
@media (prefers-color-scheme: dark) {
  .most-sold-root { color: #e6eef8; }
  .msm-subtitle { color: #9aa6bd; }
  .msm-card {
    --msm-card-bg: linear-gradient(180deg, rgba(255,255,255,0.02), rgba(255,255,255,0.01));
    border: 1px solid rgba(255,255,255,0.04);
    box-shadow: 0 8px 28px rgba(2,6,23,0.6);
    backdrop-filter: blur(6px);
  }
}

/* Hover state (applied via Framer whileHover to scale) */
.msm-card:hover {
  transform: translateY(-8px) scale(1.01);
  box-shadow: 0 18px 40px rgba(99,102,241,0.12), 0 8px 32px rgba(0,0,0,0.12);
}

/* Top-right Rank Badge */
.msm-rank {
  position:absolute;
  top:12px;
  right:12px;
  display:flex;
  align-items:center;
  gap:8px;
  padding:8px 10px;
  border-radius:999px;
  color:#fff;
  font-weight:700;
  font-size:0.95rem;
  box-shadow: 0 6px 18px rgba(0,0,0,0.12);
  z-index:4;
  transform-origin: top right;
  border: 1px solid rgba(255,255,255,0.12);
}

/* Badge inner small label */
.msm-badge-icon {
  width:28px;
  height:28px;
  display:inline-grid;
  place-items:center;
  border-radius:999px;
  background: rgba(255,255,255,0.13);
  margin-right:4px;
}

/* Image area with shimmer */
.msm-media {
  position:relative;
  border-radius: 10px;
  overflow:hidden;
  height: 170px;
  display:block;
}
.msm-image {
  width:100%;
  height:100%;
  object-fit:cover;
  display:block;
  backface-visibility:hidden;
  will-change: transform, opacity;
}

/* Shimmer placeholder */
.msm-shimmer {
  width:100%;
  height:100%;
  background: linear-gradient(90deg, rgba(255,255,255,0.03) 0%, rgba(255,255,255,0.06) 50%, rgba(255,255,255,0.03) 100%);
  animation: shimmer 1.6s linear infinite;
  position:absolute;
  top:0;left:0;
}
@keyframes shimmer {
  0% { transform: translateX(-100%);}
  100% { transform: translateX(100%); }
}

/* Info row */
.msm-info {
  display:flex;
  align-items:center;
  justify-content:space-between;
  gap:12px;
}
.msm-name {
  font-size:1.05rem;
  font-weight:700;
  line-height:1.05;
}
.msm-tag {
  font-size:0.75rem;
  color: var(--msm-muted, #6b7280);
  padding:6px 8px;
  border-radius:999px;
  background: rgba(99,102,241,0.06);
  display:inline-flex;
  gap:8px;
  align-items:center;
  font-weight:600;
}

/* Stats row */
.msm-stats {
  display:flex;
  gap:12px;
  align-items:center;
  color: var(--msm-muted, #6b7280);
  font-size:0.92rem;
}
.msm-stat {
  display:flex;
  gap:8px;
  align-items:center;
  padding:8px 10px;
  border-radius:10px;
  background: rgba(15,23,42,0.02);
}

/* Button */
.msm-actions {
  margin-top:auto;
  display:flex;
  align-items:center;
  justify-content:space-between;
  gap:12px;
}
.msm-details-btn {
  display:inline-flex;
  align-items:center;
  gap:10px;
  padding:10px 14px;
  border-radius: 12px;
  color:#fff;
  background: linear-gradient(135deg,#667eea, #764ba2);
  font-weight:700;
  border: none;
  cursor: pointer;
  box-shadow: 0 8px 30px rgba(118,75,162,0.18);
  transition: transform 160ms ease, box-shadow 160ms ease;
  outline: none;
}
.msm-details-btn:active { transform: translateY(1px) scale(.995); }

/* Lightweight secondary button */
.msm-secondary {
  display:inline-flex;
  align-items:center;
  gap:8px;
  padding:8px 10px;
  border-radius:10px;
  background:transparent;
  color: var(--msm-muted, #6b7280);
  border: 1px solid rgba(15,23,42,0.04);
}

/* Animated icons on hover (flicker/glow for Flame) */
.msm-card:hover .msm-flame {
  animation: flameFlicker 950ms infinite;
  filter: drop-shadow(0 6px 18px rgba(255,96,72,0.14));
}
@keyframes flameFlicker {
  0% { transform: translateY(0) scale(1); opacity: 0.95; }
  30% { transform: translateY(-2px) scale(1.03); opacity: 1; }
  60% { transform: translateY(0) scale(0.99); opacity: 0.9; }
  100% { transform: translateY(0) scale(1); opacity: 0.95; }
}

/* Icon micro animations */
.msm-details-btn .msm-arrow {
  transition: transform 230ms cubic-bezier(.2,.9,.25,1);
}
.msm-details-btn:hover .msm-arrow {
  transform: translateX(6px) scale(1.06);
}

/* small helper for numeric emphasis */
.msm-strong {
  font-weight:800;
  color: var(--msm-accent, #111827);
}

/* --- ULTRA GLOW DIVIDER --- */
.msm-divider {
  width: 100%;
  height: 5px;
  background: linear-gradient(90deg,#ff7e5f,#ffd084,#9b7bff,#6a5bff);
  border-radius: 999px;
  position: relative;
  overflow: hidden;
  margin: 24px auto 38px;
}

.msm-divider::after {
  content: "";
  position: absolute;
  top: 0;
  left: -40%;
  width: 40%;
  height: 100%;
  background: rgba(255,255,255,0.7);
  filter: blur(12px);
  animation: msmShine 2.4s linear infinite;
}

@keyframes msmShine {
  0% { left: -40%; }
  100% { left: 110%; }
}


/* --- EPIC PULSING NEON ICONS --- */
.msm-glow-icon {
  width: 38px;
  height: 38px;
  border-radius: 999px;
  display: flex;
  align-items: center;
  justify-content: center;
  background: radial-gradient(circle at 50% 50%, #ff9f7c, #ff5f6d);
  box-shadow: 0 0 18px rgba(255, 95, 109, 0.45), 0 0 32px rgba(255, 95, 109, 0.25);
  animation: msmGlowPulse 2.4s infinite ease-in-out;
}

@keyframes msmGlowPulse {
  0%   { transform: scale(1);     box-shadow: 0 0 14px rgba(255,95,109,.4); }
  50%  { transform: scale(1.18);  box-shadow: 0 0 32px rgba(255,95,109,.7); }
  100% { transform: scale(1);     box-shadow: 0 0 14px rgba(255,95,109,.4); }
}


/* Reduce image motion on prefers-reduced-motion */
@media (prefers-reduced-motion: reduce) {
  .msm-card { transition: none; transform: none; }
  .msm-image { transition: none; }
  .msm-details-btn .msm-arrow { transition: none; }
  .msm-flame { animation: none !important; }
}
`;

/* ----------------------------- Component ------------------------------- */

const MostSoldMeals: React.FC = () => {
  // track image load for shimmer placeholder
  const [loaded, setLoaded] = useState<Record<number, boolean>>(() =>
    SAMPLE_MEALS.reduce((acc, m) => ({ ...acc, [m.id]: false }), {})
  );

  // inject styles once
  useEffect(() => {
    if (!document.getElementById(STYLES_ID)) {
      const styleEl = document.createElement("style");
      styleEl.id = STYLES_ID;
      styleEl.innerHTML = styles;
      document.head.appendChild(styleEl);
    }
  }, []);

  // image onLoad handler
  const handleImageLoad = (id: number) => {
    setLoaded((prev) => ({ ...prev, [id]: true }));
  };

  // framer-motion variants for cards
  const cardVariants = {
  hidden: { opacity: 0, scale: 0.975, y: 10 },

  visible: (i: number) => ({
    opacity: 1,
    scale: 1,
    y: 0,
    transition: {
      delay: i * 0.08,
      duration: 0.46,
      ease: cubicBezier(0.2, 0.9, 0.2, 1),
    },
  }),

  hover: {
    y: -6,
    transition: {
      duration: 0.18,
      ease: cubicBezier(0.4, 0, 0.2, 1),
    },
  },
};


  return (
    <section className="most-sold-root" aria-label="Most sold meals">
      {/* Header */}

      {/* Divider must be OUTSIDE the flex container */}
      <div className="msm-divider"></div>

      
      <div className="msm-header">
        <div className="msm-section-title-wrapper">
          <div className="msm-main-title">Top-Selling Meals</div>
          <div className="msm-main-sub">
            The freshest picks from our finest chefs — trending now
          </div>
        </div>

        <div style={{ display: "flex", gap: 8, alignItems: "center" }}>
          <div className="msm-secondary" title="Trending" style={{ background: "transparent", border: "none" }}>
            <div className="msm-glow-icon">
              <TrendingUp size={18} color="#fff" />
            </div>
            <span style={{ fontSize: 14, fontWeight: 800, color: "#ff7e5f" }}>Live</span>
          </div>
        </div>
      </div>

      {/* Divider must be OUTSIDE the flex container */}
      <div className="msm-divider"></div>


      <div className="msm-grid">
        {SAMPLE_MEALS.map((meal, idx) => {
          const delayIndex = idx + 1;
          return (
            <motion.article
              key={meal.id}
              className="msm-card"
              initial="hidden"
              animate="visible"
              whileHover="hover"
              custom={delayIndex}
              variants={cardVariants}
              aria-labelledby={`meal-${meal.id}-title`}
            >
              {/* Rank badge - gradient determined by meal.gradient or defaults */}
              <div
                className="msm-rank"
                style={{
                  background: meal.gradient || "linear-gradient(135deg,#667eea,#764ba2)",
                }}
                aria-hidden
              >
                <div className="msm-badge-icon" style={{ background: "rgba(255,255,255,0.14)" }}>
                  <Award size={14} color="#fff" />
                </div>
                <div style={{ display: "flex", gap: 8, alignItems: "center" }}>
                  <div style={{ fontSize: 12, opacity: 0.95 }}>#{idx + 1}</div>
                  <div style={{ fontSize: 12, opacity: 0.92, fontWeight: 600 }}>{meal.tag}</div>
                </div>
              </div>

              {/* Media */}
              <div className="msm-media" role="img" aria-label={meal.name}>
                {/* Shimmer while loading */}
                {!loaded[meal.id] && <div className="msm-shimmer" />}
                {/* Using framer-motion for optional image zoom on hover */}
                <motion.img
                  src={meal.image}
                  alt={meal.name}
                  className="msm-image"
                  initial={{ scale: 1.02 }}
                  whileHover={{ scale: 1.06 }}
                  transition={{ duration: 0.7, ease: cubicBezier(0.2, 0.9, 0.2, 1) }}
                  onLoad={() => handleImageLoad(meal.id)}
                  style={{ opacity: loaded[meal.id] ? 1 : 0.001, transition: "opacity 350ms ease" }}
                />
              </div>

              {/* Title & Tag */}
              <div className="msm-info">
                <div style={{ display: "flex", flexDirection: "column", gap: 6 }}>
                  <div id={`meal-${meal.id}-title`} className="msm-name">
                    {meal.name}
                  </div>
                  <div className="msm-subtitle" style={{ fontSize: 13 }}>
                    A hand-crafted signature dish — premium ingredients, masterfully prepared.
                  </div>
                </div>

                <div style={{ display: "flex", flexDirection: "column", alignItems: "flex-end", gap: 6 }}>
                  <div className="msm-tag" style={{ background: "rgba(0,0,0,0.04)" }}>
                    <Flame className="msm-flame" size={14} color="currentColor" />
                    <span style={{ fontSize: 12 }}>{formatNumber(meal.sold)} sold</span>
                  </div>
                </div>
              </div>

              {/* Stats */}
              <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", gap: 12 }}>
                <div className="msm-stats" role="list" aria-label="meal stats">
                  <div className="msm-stat" role="listitem" title={`${meal.rating} rating`}>
                    <Star size={16} color="#fbbf24" />
                    <div style={{ display: "flex", flexDirection: "column" }}>
                      <span style={{ fontSize: 13, fontWeight: 700 }}>{meal.rating.toFixed(1)}</span>
                      <span style={{ fontSize: 11, opacity: 0.8 }}>rating</span>
                    </div>
                  </div>

                  <div className="msm-stat" role="listitem" title={`${meal.sold} sold`}>
                    <TrendingUp size={16} color="#60a5fa" />
                    <div style={{ display: "flex", flexDirection: "column" }}>
                      <span className="msm-strong">{formatNumber(meal.sold)}</span>
                      <span style={{ fontSize: 11, opacity: 0.8 }}>sold</span>
                    </div>
                  </div>
                </div>

                <div style={{ marginLeft: "auto" }} />
              </div>

              {/* Actions */}
              <div className="msm-actions">
                <motion.button
                  className="msm-details-btn"
                  whileHover={{ scale: 1.02 }}
                  whileTap={{ scale: 0.99 }}
                  aria-label={`View details for ${meal.name}`}
                  style={{
                    background: meal.gradient || "linear-gradient(135deg,#667eea,#764ba2)",
                  }}
                  onClick={() => {
                    // placeholder - integrate navigation or modal opening in your app
                    // eslint-disable-next-line no-console
                    console.log(`View details for ${meal.name}`);
                  }}
                >
                  <span style={{ display: "inline-flex", alignItems: "center", gap: 8 }}>
                    <ArrowRightCircle className="msm-arrow" size={18} />
                    Details
                  </span>
                </motion.button>

                <button
                  className="msm-secondary"
                  aria-label={`Award ${meal.name}`}
                  onClick={() => {
                    // placeholder action for awarding / favorite
                    // eslint-disable-next-line no-console
                    console.log(`Awarded ${meal.name}`);
                  }}
                >
                  <Award size={16} />
                  <span style={{ fontSize: 13, fontWeight: 700 }}>Award</span>
                </button>
              </div>
            </motion.article>
          );
        })}
      </div>

      {/* Small footer note */}
      <div style={{ marginTop: 14, color: "var(--msm-muted, #7b8aa3)", fontSize: 13 }}>
        <Flame size={14} style={{ verticalAlign: "middle", marginRight: 8 }} /> Updated just now — live sales data
      </div>
    </section>
  );
};

export default MostSoldMeals;