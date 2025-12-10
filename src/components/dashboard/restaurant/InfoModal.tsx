
import React, { useEffect, useRef, useState } from "react";
import ReactDOM from "react-dom";

type Nutrition = {
  calories?: number;
  protein?: number; // grams
  carbs?: number; // grams
  fat?: number; // grams
};

type Chef = {
  name: string;
  avatar?: string;
};

export type Meal = {
  id: string | number;
  name: string;
  description?: string;
  price?: number;
  currency?: string;
  image?: string;
  rating?: number; // 0-5
  reviews?: number;
  prepTime?: string;
  spicyLevel?: 0 | 1 | 2 | 3;
  tags?: string[];
  badges?: string[];
  ingredients?: string[];
  nutrition?: Nutrition;
  chef?: Chef;
  allergens?: string[];
  isAvailable?: boolean;
};

const FOCUSABLE_SELECTOR =
  'a[href], area[href], input:not([disabled]), select:not([disabled]), textarea:not([disabled]), button:not([disabled]), [tabindex]:not([tabindex="-1"])';

/* -------------------------
   Inline SVG Icons (no external package)
   ------------------------- */
const Icon = {
  Close: ({ size = 18 }: { size?: number }) => (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none" aria-hidden>
      <path d="M6 6l12 12M18 6L6 18" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  ),
  Star: ({ size = 16 }: { size?: number }) => (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none" aria-hidden>
      <path d="M12 17.3l-6.16 3.24 1.18-6.88L2 9.76l6.92-1.01L12 2.5l3.08 6.25L22 9.76l-5.02 3.9 1.18 6.88z" fill="#FFB020" />
    </svg>
  ),
  Clock: ({ size = 14 }: { size?: number }) => (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none" aria-hidden>
      <path d="M12 7v5l3 1" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" />
      <circle cx="12" cy="12" r="8" stroke="currentColor" strokeWidth="1.6" />
    </svg>
  ),
  Tag: ({ size = 14 }: { size?: number }) => (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none" aria-hidden>
      <path d="M20 12l-8 8-8-8 8-8 8 8z" stroke="currentColor" strokeWidth="1.2" strokeLinejoin="round" strokeLinecap="round" />
      <circle cx="9" cy="9" r="1.2" fill="currentColor" />
    </svg>
  ),
  User: ({ size = 14 }: { size?: number }) => (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none" aria-hidden>
      <path d="M20 21v-1a4 4 0 00-4-4H8a4 4 0 00-4 4v1" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round" strokeLinejoin="round" />
      <circle cx="12" cy="7" r="4" stroke="currentColor" strokeWidth="1.4" />
    </svg>
  ),
  Heart: ({ size = 16, filled = false }: { size?: number; filled?: boolean }) => (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none" aria-hidden>
      <path d="M20.84 4.61a5.5 5.5 0 00-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 00-7.78 7.78L12 21.23l8.84-8.84a5.5 5.5 0 000-7.78z" fill={filled ? "#FF4D6D" : "none"} stroke="currentColor" strokeWidth="1.4" />
    </svg>
  ),
  Cart: ({ size = 16 }: { size?: number }) => (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none" aria-hidden>
      <path d="M6 6h15l-1.5 9h-12z" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round" strokeLinejoin="round" />
      <circle cx="9" cy="20" r="1" fill="currentColor" />
      <circle cx="18" cy="20" r="1" fill="currentColor" />
    </svg>
  ),
  Meal: ({ size = 16 }: { size?: number }) => (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none" aria-hidden>
      <path d="M3 3v18" stroke="currentColor" strokeWidth="1.2" strokeLinecap="round" />
      <path d="M7 6v12" stroke="currentColor" strokeWidth="1.2" strokeLinecap="round" />
      <path d="M14 5c3 0 3 5 0 5s0 5 0 5" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  ),
  Chili: ({ size = 14 }: { size?: number }) => (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none" aria-hidden>
      <path d="M21 3s-2 2-5 2-5 2-6 4c0 0-1 3 2 5" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  ),
  Info: ({ size = 14 }: { size?: number }) => (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none" aria-hidden>
      <circle cx="12" cy="12" r="9" stroke="currentColor" strokeWidth="1.2" />
      <path d="M12 10v4" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round" />
      <path d="M12 7h.01" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" />
    </svg>
  ),
  Nutrition: ({ size = 16 }: { size?: number }) => (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none" aria-hidden>
      <rect x="3" y="6" width="6" height="12" rx="1" stroke="currentColor" strokeWidth="1.2" />
      <rect x="10.5" y="3" width="6" height="15" rx="1" stroke="currentColor" strokeWidth="1.2" />
      <rect x="18" y="9" width="3" height="9" rx="1" stroke="currentColor" strokeWidth="1.2" />
    </svg>
  ),


  Chef: ({ size = 18 }: { size?: number }) => (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none">
        <path d="M4 21v-2a4 4 0 014-4h8a4 4 0 014 4v2" stroke="#FF7A59" strokeWidth="1.6" strokeLinecap="round"/>
        <circle cx="12" cy="7" r="4" stroke="#FF7A59" strokeWidth="1.6"/>
        <path d="M8 3a4 4 0 018 0" stroke="#FFB677" strokeWidth="1.6" strokeLinecap="round"/>
    </svg>
  ),

  Ingredient: ({ size = 16 }: { size?: number }) => (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none">
        <path 
        d="M12 2C8 6 4 10 4 14s3 8 8 8 8-4 8-8-4-8-8-12z"
        stroke="#FF4D8A"
        strokeWidth="1.6"
        fill="rgba(255,77,138,0.15)"
        />
    </svg>
  ),

  Fire: ({ size = 16 }: { size?: number }) => (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none">
        <path 
        d="M12 2s3 3 3 6-3 4-3 7 3 4 3 4-1 3-3 3-3-2-3-3 3-2 3-4-3-3-3-7 3-6 3-6z"
        stroke="#FF5E3A"
        strokeWidth="1.6"
        fill="rgba(255,94,58,0.20)"
        />
    </svg>
  ),

  Allergen: ({ size = 15 }: { size?: number }) => (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none">
        <circle cx="12" cy="12" r="9" stroke="#C32BAD" strokeWidth="1.8"/>
        <path d="M8 12h8M12 8v8" stroke="#C32BAD" strokeWidth="1.8" strokeLinecap="round"/>
    </svg>
  ),

};

/* -------------------------
   Helper: Currency format
   ------------------------- */
function formatCurrency(amount?: number, currency = "USD"): string {
  if (amount == null) return "";
  try {
    return new Intl.NumberFormat(undefined, { style: "currency", currency }).format(amount);
  } catch {
    return `${currency} ${amount.toFixed(2)}`;
  }
}

/* -------------------------
   Modal Component
   ------------------------- */
export default function InfoModal({ open, onClose, meal }: { open: boolean; onClose: () => void; meal: Meal }) {
  const dialogRef = useRef<HTMLDivElement | null>(null);
  const previouslyFocused = useRef<HTMLElement | null>(null);
  const [favorite, setFavorite] = useState<boolean>(false);
  const [adding, setAdding] = useState<boolean>(false);

  useEffect(() => {
    if (!open) return;
    previouslyFocused.current = (document.activeElement as HTMLElement) ?? null;
    // Slight delay to allow portal insert
    setTimeout(() => {
      const el = dialogRef.current;
      if (!el) return;
      const next = el.querySelector<HTMLElement>(FOCUSABLE_SELECTOR);
      if (next) next.focus();
      else el.focus();
    }, 60);

    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    return () => {
      document.body.style.overflow = prevOverflow;
      if (previouslyFocused.current) previouslyFocused.current.focus();
    };
  }, [open]);

  useEffect(() => {
    if (!open) return;

    function onKey(e: KeyboardEvent) {
      if (e.key === "Escape") {
        e.preventDefault();
        onClose();
        return;
      }
      if (e.key === "Tab") {
        const el = dialogRef.current;
        if (!el) return;
        const focusables = Array.from(el.querySelectorAll<HTMLElement>(FOCUSABLE_SELECTOR)).filter((f) => f.offsetParent !== null);
        if (focusables.length === 0) {
          e.preventDefault();
          return;
        }
        const first = focusables[0];
        const last = focusables[focusables.length - 1];
        if (e.shiftKey && document.activeElement === first) {
          e.preventDefault();
          last.focus();
        } else if (!e.shiftKey && document.activeElement === last) {
          e.preventDefault();
          first.focus();
        }
      }
    }

    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [open, onClose]);

  if (!open) return null;

  const handleAdd = async () => {
    if (!meal.isAvailable) return;
    setAdding(true);
    await new Promise((res) => setTimeout(res, 600));
    setAdding(false);
    // Here you would dispatch to your cart store / API
    // For demo we only set a short temporary state
    alert("Added to cart!");
  };

  // simple nutrition colors
  const nutColors = {
    protein: "#FF7A59",
    carbs: "#FFCB6B",
    fat: "#7BC992",
  };

  // Inline styles are grouped into CSS string injected into the portal for maintainability.
  const css = `
    .info-modal-overlay {
      position: fixed;
      inset: 0;
      background: linear-gradient(180deg, rgba(2,6,23,0.50), rgba(2,6,23,0.65));
      backdrop-filter: blur(6px);
      z-index: 1400;
      display: flex;
      align-items: center;
      justify-content: center;
      padding: 20px;
    }
    .info-modal-card {
      width: min(1100px, 96%);
      max-height: calc(100vh - 80px);
      background: linear-gradient(
        145deg,
        #ffffff 0%,
        #fafaff 40%,
        #ffe7f1 100%
      );
      border-radius: 14px;
      display: grid;
      box-shadow:
        0 14px 40px rgba(7,16,40,0.45),
        0 0 60px rgba(255,90,100,0.18),
        0 0 90px rgba(255,160,180,0.12);
      grid-template-columns: 420px 1fr;
      overflow: hidden;
      border: 1px solid rgba(0,0,0,0.04);
      transform-origin: center;
      transition: transform 240ms cubic-bezier(.2,.9,.3,1), opacity 220ms ease;
      color: #071131;
    }
    @media (max-width: 880px) {
      .info-modal-card { grid-template-columns: 1fr; max-height: 92vh; }
      .info-modal-media { min-height: 260px; }
    }
    .info-modal-media {
      position: relative;
      min-height: 340px;
      display: flex;
      align-items: center;
      justify-content: center;
      background: radial-gradient(
        circle at top right,
        rgba(255, 94, 58, 0.25),
        rgba(255, 184, 108, 0.12) 40%,
        transparent 70%
      );

    }
    .info-modal-media img {
      width:100%; height:100%; object-fit: cover; object-position:center;
      transition: transform 0.8s cubic-bezier(.22,1,.36,1);
    }
    .info-modal-media img:hover { transform: scale(1.05); }
    .info-modal-badges {
      position: absolute;
      top: 14px;
      right: 14px;
      display:flex; gap:8px; flex-direction: column; align-items:flex-end;
    }
    .info-badge {
      display:inline-flex; gap:8px; align-items:center;
      padding:6px 10px; border-radius:999px; font-weight:700; font-size:12px;
      background: rgba(15,23,42,0.04); color:#071131;
    }
    .info-badge.accent {
      background: linear-gradient(90deg,#ff8a65,#ff5252); color:white; box-shadow: 0 6px 18px rgba(255,82,82,0.12);
    }
    .info-content { padding:24px 26px; overflow:auto; display:flex; flex-direction:column; gap:12px; position:relative; }
    .info-close {
      position:absolute; top:12px; right:12px; width:44px; height:44px; border-radius:999px;
      background: rgba(255,255,255,0.9); border:none; display:inline-flex; align-items:center; justify-content:center;
      box-shadow: 0 8px 30px rgba(7,16,40,0.06); cursor:pointer;
    }
    .info-title { margin:0; font-size:20px; font-weight:800; overflow:hidden; text-overflow:ellipsis; white-space:nowrap; }
    .info-sub { margin:2px 0 0 0; color:#475569; font-size:13px; }
    .stat-row { display:flex; gap:12px; align-items:center; flex-wrap:wrap; }
    .stat-pill { background: rgba(7,17,40,0.04); padding:8px 12px; border-radius:12px; font-weight:700; display:inline-flex; gap:8px; align-items:center; }
    .description { color:#334155; margin:6px 0 0 0; font-size:14px; line-height:1.45; }
    .ingredients {
        list-style: none;
        padding: 0;
        margin: 8px 0 0 0;
        display: grid;
        grid-template-columns: repeat(auto-fill, minmax(120px, 1fr));
        gap: 8px;
    }
    .ingredients li { display:flex; gap:8px; align-items:center; }
    .nutri-wrap { display:flex; gap:14px; align-items:center; margin-top:8px; flex-wrap:wrap; }
    .nutri-bar { flex:1 1 140px; min-width:120px; background: rgba(7,17,40,0.06); height:10px; border-radius:999px; position:relative; overflow:hidden; }
    .nutri-bar > .fill { position:absolute; left:0; top:0; bottom:0; width:0%; border-radius:999px; transition: width 900ms cubic-bezier(.22,1,.36,1); }
    .footer {
        display: flex;
        gap: 12px;
        align-items: center;
        justify-content: space-between;
        flex-wrap: wrap;
        margin-top: 0;
        padding-top: 0;
    }
    
    .footer button {
        margin-top: -100px;
    }


    .ghost { padding:10px 12px; border-radius:12px; background: rgba(7,17,40,0.04); border:none; display:inline-flex; gap:8px; align-items:center; cursor:pointer; font-weight:700; }
    .primary { padding:12px 16px; border-radius:12px; border:none; color:white; background: linear-gradient(90deg,#ff7a59,#ff3b6c); font-weight:800; cursor:pointer; box-shadow:0 8px 30px rgba(255,59,108,0.16); }
    .unavailable-badge { position:absolute; top:16px; left:16px; padding:8px 12px; border-radius:10px; color:white; background: linear-gradient(90deg,#334155,#0f172a); font-weight:800; font-size:13px; opacity:0.95; }
    
    .favorite-btn {
        position: absolute;
        top: 12px;
        left: 12px;
        z-index: 20;
        padding: 10px 12px;
        border-radius: 12px;
        background: rgba(255,255,255,0.9);
        border: none;
        display: flex;
        align-items: center;
        gap: 8px;
        font-weight: 700;
        cursor: pointer;
        box-shadow: 0 4px 18px rgba(0,0,0,0.08);
    }

    .chef-pill {
        display: inline-flex;
        align-items: center;
        gap: 8px;
        padding: 6px 12px;
        border-radius: 12px;
        background: linear-gradient(90deg, #ff9e57, #ff5e3a);
        color: white;
        font-weight: 700;
        box-shadow: 0 6px 20px rgba(255,94,58,0.25);
    }

    .ing-item {
        display: flex;
        align-items: center;
        gap: 6px;
        padding: 6px 10px;
        border-radius: 10px;
        background: rgba(255,77,138,0.12);
        color: #ff4d8a;
        font-weight: 700;
        font-size: 12px; /* ← تصغير الخط تلقائياً */
        max-width: 100%;
        white-space: nowrap;       /* يمنع تمدد السطر */
        overflow: hidden;          /* يخفي الزيادة */
        text-overflow: ellipsis;   /* ← يضيف ... إذا النص طويل */
    }


    

    .allergen-pill {
        display: flex;
        align-items: center;
        gap: 8px;
        padding: 6px 10px;
        border-radius: 10px;
        background: rgba(195,43,173,0.12);
        color: #C32BAD;
        font-weight: 700;
        box-shadow: 0 3px 14px rgba(195,43,173,0.15);
    }


    .info-modal-card {
        animation: modal-zoom-in 0.45s cubic-bezier(.16,1,.3,1);
    }

    @keyframes modal-zoom-in {
        0% { transform: scale(.7); opacity: 0; }
        100% { transform: scale(1); opacity: 1; }
    }

    .info-modal-overlay {
        animation: overlay-fade 0.35s ease;
    }
    @keyframes overlay-fade {
        from { opacity: 0; backdrop-filter: blur(0px); }
        to   { opacity: 1; backdrop-filter: blur(6px); }
    }

    .ghost[aria-pressed="true"] span svg {
        animation: pulse 0.6s ease;
    }
    @keyframes pulse {
        0% { transform: scale(1); }
        40% { transform: scale(1.25); }
        100% { transform: scale(1); }
    }

    .nutri-bar .fill {
        animation: growBar 1.3s cubic-bezier(.16,1,.3,1);
    }
    @keyframes growBar {
        from { width: 0%; }
        to { width: inherit; }
    }





  `;

  // compute nutrition fill widths (simple mapping)
  const proteinWidth = Math.min(100, ((meal.nutrition?.protein ?? 0) / 2) || 0);
  const carbsWidth = Math.min(100, ((meal.nutrition?.carbs ?? 0) / 3) || 0);
  const fatWidth = Math.min(100, ((meal.nutrition?.fat ?? 0) / 2) || 0);

  return ReactDOM.createPortal(
    <div
        className="info-modal-overlay"
        onClick={onClose}   // الضغط خارج النافذة يغلق
    >

      <style>{css}</style>
      <div
        className="info-modal-card"
        onClick={(e) => e.stopPropagation()}   // الضغط داخل البطاقة لا يغلق
      >

        <div
          className="info-modal-media"
          onClick={(e) => {
            // if user clicks the left area (image) we do not close; overlay click closes
            e.stopPropagation();
          }}
        >
          {meal.image ? (
            <img src={meal.image} alt={meal.name} />
          ) : (
            <div style={{ width: "100%", height: "100%", display: "grid", placeItems: "center" }}>
              <div style={{ display: "flex", gap: 8, alignItems: "center", color: "#ff7a59", fontWeight: 800 }}>
                <svg width="64" height="64" viewBox="0 0 24 24" fill="none" aria-hidden>
                  <path d="M3 3v18" stroke="#ff7a59" strokeWidth="1.6" strokeLinecap="round" />
                  <path d="M7 6v12" stroke="#ff7a59" strokeWidth="1.6" strokeLinecap="round" />
                  <path d="M14 5c3 0 3 5 0 5s0 5 0 5" stroke="#ff7a59" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" />
                </svg>
              </div>
            </div>
          )}

          {!meal.isAvailable && <div className="unavailable-badge">Unavailable</div>}

          <div className="info-modal-badges" aria-hidden>
            {meal.badges && meal.badges.slice(0, 2).map((b, i) => (
              <div key={i} className={`info-badge ${i === 0 ? "accent" : ""}`}>
                <span style={{ display: "inline-flex", alignItems: "center" }}><Icon.Tag /></span>
                <span>{b}</span>
              </div>
            ))}
          </div>

          <button
            className="favorite-btn"
            aria-pressed={favorite}
            onClick={() => setFavorite((v) => !v)}
            type="button"
            >
            <Icon.Heart filled={favorite} />
          </button>

        </div>

        <div className="info-content" onClick={(e) => e.stopPropagation()}>
          <button
            className="info-close"
            aria-label="Close dialog"
            onClick={() => onClose()}
            title="Close"
            type="button"
          >
            <Icon.Close />
          </button>

          <div style={{ display: "flex", justifyContent: "space-between", gap: 12 }}>
            <div style={{ minWidth: 0 }}>
              <h3 id={`meal-title-${meal.id}`} className="info-title">{meal.name}</h3>
              <div className="info-sub">
                {meal.chef ? (
                  <span style={{ display: "inline-flex", gap: 8, alignItems: "center" }}>
                    <div className="chef-pill">
                        <Icon.Chef />
                        {meal.chef?.name}
                    </div>
                    <span style={{ opacity: 0.6 }}>·</span>
                    <span>{meal.prepTime ?? "Prep time unknown"}</span>
                  </span>
                ) : (
                  <span>{meal.prepTime ?? "Prep time unknown"}</span>
                )}
              </div>
            </div>

            <div style={{ display: "flex", gap: 8, alignItems: "center" }}>
              <div className="stat-pill" title={`${meal.rating ?? 0} / 5`}>
                <span style={{ display: "inline-flex" }} aria-hidden><Icon.Star /></span>
                <span style={{ fontWeight: 900 }}>{(meal.rating ?? 0).toFixed(1)}</span>
                <span style={{ opacity: 0.6, marginLeft: 6, fontWeight: 700 }}>({meal.reviews ?? 0})</span>
              </div>

              <div className="info-badge" title="Prep time">
                <span style={{ display: "inline-flex" }} aria-hidden><Icon.Clock /></span>
                <span>{meal.prepTime ?? "—"}</span>
              </div>

              <div className="info-badge" title={meal.spicyLevel ? "Spicy level" : "Not spicy"}>
                <span style={{ display: "inline-flex" }} aria-hidden><Icon.Chili /></span>
                <span>{meal.spicyLevel ? "Spicy".slice(0, 6) : "Mild"}</span>
              </div>
            </div>
          </div>

          <div style={{ display: "flex", justifyContent: "space-between", marginTop: 6, gap: 12 }}>
            <div>
              <div className="stat-row" aria-hidden>
                {meal.tags && meal.tags.slice(0, 3).map((t, i) => (
                  <div key={i} className="stat-pill"><span style={{ display: "inline-flex" }} aria-hidden><Icon.Tag /></span>{t}</div>
                ))}
              </div>
            </div>

            <div style={{ textAlign: "right" }}>
              <div style={{ fontSize: 18, fontWeight: 900 }}>{formatCurrency(meal.price, meal.currency)}</div>
              <div style={{ fontSize: 12, color: "#64748b" }}>{meal.isAvailable ? "Available" : "Unavailable"}</div>
            </div>
          </div>

          <p id={`meal-desc-${meal.id}`} className="description">{meal.description ?? "No description available."}</p>

          {meal.ingredients && meal.ingredients.length > 0 && (
            <>
              <h4 style={{ margin: "12px 0 6px 0", fontSize: 14 }}>Ingredients</h4>
              <ul className="ingredients">
                {meal.ingredients.map((ing, i) => (
                    <li key={i} className="ing-item">
                    <Icon.Ingredient />
                    {ing}
                    </li>
                ))}
              </ul>

            </>
          )}

          <div style={{ display: "flex", gap: 18, marginTop: 12, alignItems: "flex-start", flexWrap: "wrap" }}>

  {/* Left: Nutrition */}
  <div style={{ minWidth: 220 }}>
    <h4 style={{ margin: 0, fontSize: 13 }}>Nutrition</h4>

    {/* Calories */}
    <div style={{ marginTop: 8 }}>
        <div style={{ 
            display: "flex",
            alignItems: "center",
            gap: 8,
            fontSize: 13,
            color: "#334155",
            fontWeight: 700
            }}>
            <Icon.Fire size={16} />
            <span>Calories:</span>
            <span style={{ 
                color: "#ff4d6d", 
                fontWeight: 900,
                fontSize: 14
            }}>
            {meal.nutrition?.calories ?? "—"} kcal
            </span>
        </div>
      </div>


    {/* Macros */}
    <div style={{ flex: 1, minWidth: 220, marginTop: 14 }}>
      <div style={{ display: "flex", gap: 8, marginTop: 6, flexDirection: "column" }}>

        {/* Protein */}
        <div style={{ display: "flex", gap: 8, alignItems: "center" }}>
          <div style={{ width: 80, fontSize: 13, color: "#334155" }}>Protein</div>
          <div className="nutri-bar">
            <div className="fill" style={{ width: `${proteinWidth}%`, background: nutColors.protein }} />
          </div>
          <div style={{ width: 44, textAlign: "right", fontWeight: 700 }}>
            {meal.nutrition?.protein ?? "--"}g
          </div>
        </div>

        {/* Carbs */}
        <div style={{ display: "flex", gap: 8, alignItems: "center" }}>
          <div style={{ width: 80, fontSize: 13, color: "#334155" }}>Carbs</div>
          <div className="nutri-bar">
            <div className="fill" style={{ width: `${carbsWidth}%`, background: nutColors.carbs }} />
          </div>
          <div style={{ width: 44, textAlign: "right", fontWeight: 700 }}>
            {meal.nutrition?.carbs ?? "--"}g
          </div>
        </div>

        {/* Fat */}
        <div style={{ display: "flex", gap: 8, alignItems: "center" }}>
          <div style={{ width: 80, fontSize: 13, color: "#334155" }}>Fat</div>
          <div className="nutri-bar">
            <div className="fill" style={{ width: `${fatWidth}%`, background: nutColors.fat }} />
          </div>
          <div style={{ width: 44, textAlign: "right", fontWeight: 700 }}>
            {meal.nutrition?.fat ?? "--"}g
          </div>
        </div>

      </div>
    </div>
  </div>

  {/* Right: Allergens */}
  {meal.allergens && meal.allergens.length > 0 && (
    <div style={{ minWidth: 160 }}>
      <h4 style={{ margin: 0, fontSize: 13 }}>Allergens</h4>

      <div style={{ display: "flex", gap: 8, flexDirection: "column", marginTop: 8 }}>
        {meal.allergens.map((a, i) => (
          <div key={i} className="allergen-pill">
              <Icon.Allergen />
              {a}
          </div>
        ))}
      </div>
    </div>
  )}

</div>


          <div className="footer">
            <div></div>

            <div style={{ display: "flex", gap: 8, alignItems: "center" }}>
              <div style={{ textAlign: "right", marginRight: 6 }}>
                <div style={{ fontSize: 12, color: "#475569" }}>Total price</div>
                <div style={{ fontWeight: 900 }}>{formatCurrency(meal.price, meal.currency)}</div>
              </div>

              <button
                className="primary"
                onClick={handleAdd}
                disabled={adding || !meal.isAvailable}
                aria-disabled={adding || !meal.isAvailable}
                type="button"
                title={meal.isAvailable ? "Add to cart" : "Unavailable"}
                style={{ opacity: adding || !meal.isAvailable ? 0.6 : 1 }}
              >
                <span style={{ display: "inline-flex", marginRight: 8 }} aria-hidden><Icon.Cart /></span>
                <span>{adding ? "Adding..." : meal.isAvailable ? "Add to cart" : "Unavailable"}</span>
              </button>
            </div>
          </div>
        </div>
      </div>

      
    </div>,
    // portal target (safe check)
    typeof document !== "undefined" ? document.body : (null as unknown as Element)
  );
}