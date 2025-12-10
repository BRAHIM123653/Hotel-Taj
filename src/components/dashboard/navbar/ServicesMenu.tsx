// UserMegaMenuNeon.tsx
import React, { useEffect, useRef, useState } from "react";
import { createPortal } from "react-dom";
import { useNavigate } from "react-router-dom";

type Item = {
  id: string;
  title: string;
  desc: string;
  href?: string;
  svg: string;
};

type Section = {
  title: string;
  items: Item[];
};

const HOTEL_SECTIONS: Section[] = [
  {
    title: "Hotel Essentials",
    items: [
      {
        id: "rooms",
        title: "Rooms & Suites",
        desc: "Premium rooms, VIP floors",
        svg: `
  <svg viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">

    <!-- Glow Filter -->
    <defs>
      <filter id="softGlow" x="-50%" y="-50%" width="200%" height="200%">
        <feGaussianBlur stdDeviation="2" result="blur"/>
        <feMerge>
          <feMergeNode in="blur"/>
          <feMergeNode in="SourceGraphic"/>
        </feMerge>
      </filter>
    </defs>

    <!-- Bed Frame -->
    <rect x="3" y="10" width="18" height="8" rx="2"
      fill="#8e6bff"
      filter="url(#softGlow)"
    />

    <!-- Mattress Highlight -->
    <rect x="5" y="12" width="14" height="3" rx="1.5"
      fill="#ff5ec7"
      opacity="0.9"
      filter="url(#softGlow)"
    />

    <!-- Bed Headboard -->
    <rect x="3" y="7" width="18" height="3" rx="2"
      fill="#8e6bff"
      opacity="0.8"
    />

    <!-- Pillows -->
    <rect x="6" y="8" width="4" height="2" rx="1" fill="#ff5ec7" />
    <rect x="14" y="8" width="4" height="2" rx="1" fill="#ff5ec7" />

  </svg>
`,
      },
      {
        id: "room-service",
        title: "Room Service",
        href: "/customer_restaurant",
        desc: "Order food & beverages anytime",
        svg: `<circle cx="12" cy="12" r="9" stroke="#ff7bff" stroke-width="1.6" fill="none"/><path d="M8 12h8" stroke="#7ef0ff" stroke-width="1.6"/>`,
      },
      {
        id: "vip",
        title: "VIP Access",
        desc: "Private lounges & elite areas",
        svg: `<path d="M12 2l3 7h7l-5.5 4 2 7-6.5-4-6.5 4 2-7L2 9h7z" fill="#ff6fcf"/>`,
      },
    ],
  },
  {
    title: "Relax & Wellness",
    items: [
      {
        id: "spa",
        title: "Luxury Spa",
        desc: "Massage, sauna & steam therapy",
        svg: `<circle cx="12" cy="12" r="9" fill="#ff7bff"/><path d="M8 14c2 2 6 2 8 0" stroke="#fff" stroke-width="1.6"/>`,
      },
      {
        id: "fitness",
        title: "Fitness Center",
        desc: "24/7 advanced equipment",
        svg: `<rect x="4" y="10" width="4" height="8" rx="1" fill="#9a7bff"/><rect x="16" y="10" width="4" height="8" rx="1" fill="#7ef0ff"/><rect x="9" y="8" width="6" height="12" rx="1" fill="#ff6fcf"/>`,
      },
      {
        id: "bar",
        title: "Bar & Lounge",
        desc: "Signature drinks & cocktails",
        svg: `<path d="M6 4h12L14 12v6H10v-6L6 4z" fill="#8ef0ff"/>`,
      },
    ],
  },
  {
    title: "Dining & Leisure",
    items: [
      {
        id: "restaurants",
        title: "Restaurants",
        desc: "International & local cuisine",
        svg: `<path d="M8 4v10a4 4 0 108 0V4" stroke="#ff7bff" stroke-width="1.6"/><path d="M12 14v6" stroke="#9a7bff" stroke-width="1.6"/>`,
      },
      {
        id: "tours",
        title: "City Tours",
        desc: "Guided trips & private tours",
        svg: `<path d="M3 12l9-9 9 9-9 9-9-9z" stroke="#7ef0ff" stroke-width="1.6" fill="none"/>`,
      },
      {
        id: "transport",
        title: "Transportation",
        desc: "VIP airport pickup & rides",
        svg: `<rect x="3" y="10" width="18" height="7" rx="2" fill="#9a7bff"/><circle cx="8" cy="17" r="2" fill="#ff6fcf"/><circle cx="16" cy="17" r="2" fill="#7ef0ff"/>`,
      },
    ],
  },
];

export default function ServicesMenu({ width = 820 }: { width?: number }) {
  const triggerRef = useRef<HTMLButtonElement | null>(null);
  const popRef = useRef<HTMLDivElement | null>(null);
  const [open, setOpen] = useState(false);
  const [coords, setCoords] = useState<{ left: number; top: number } | null>(null);
  const [caretLeft, setCaretLeft] = useState<number | null>(null);
  const [darkMode, setDarkMode] = useState(document.documentElement.classList.contains("dark"));
  const navigate = useNavigate();

  useEffect(() => {
    const observer = new MutationObserver(() => {
      setDarkMode(document.documentElement.classList.contains('dark'));
    });
    observer.observe(document.documentElement, { attributes: true, attributeFilter: ['class'] });
    return () => observer.disconnect();
  }, []);

  const isOverTrigger = useRef(false);
  const isOverPopover = useRef(false);
  let hideTimeout = useRef<number | null>(null);

  // compute positions so caret follows button center
  function computePosition(pw = width) {
    const btn = triggerRef.current;
    if (!btn) return null;
    const rect = btn.getBoundingClientRect();
    const margin = 12;
    const popLeft = Math.max(margin, Math.min(rect.left + rect.width / 2 - pw / 2, window.innerWidth - pw - margin));
    const popTop = rect.bottom + 12;
    // caret inside pop: center relative to popLeft, minus half caret size (8)
    const caretX = rect.left + rect.width / 2 - popLeft - 8;
    return { left: popLeft, top: popTop, caretLeft: caretX };
  }

  const showPopover = () => {
    if (hideTimeout.current) {
      window.clearTimeout(hideTimeout.current);
      hideTimeout.current = null;
    }
    const pos = computePosition(width);
    if (pos) {
      setCoords({ left: pos.left, top: pos.top });
      setCaretLeft(pos.caretLeft);
    }
    setOpen(true);
  };

  const hidePopover = (immediate = false) => {
    if (immediate) {
      setOpen(false);
      return;
    }
    // small delay to avoid flicker when moving between button & pop
    hideTimeout.current = window.setTimeout(() => {
      if (!isOverTrigger.current && !isOverPopover.current) setOpen(false);
      hideTimeout.current = null;
    }, 120);
  };

  // Trigger handlers
  const onTriggerEnter = () => {
    isOverTrigger.current = true;
    showPopover();
  };

  const onTriggerLeave = (e?: React.PointerEvent) => {
    isOverTrigger.current = false;
    const related = e?.relatedTarget;
    if (popRef.current && related instanceof Node && popRef.current.contains(related)) {
      isOverPopover.current = true;
      return;
    }
    hidePopover();
  };

  const onPopoverEnter = () => {
    isOverPopover.current = true;
    if (hideTimeout.current) {
      window.clearTimeout(hideTimeout.current);
      hideTimeout.current = null;
    }
  };

  const onPopoverLeave = (e?: React.PointerEvent) => {
    isOverPopover.current = false;
    const related = e?.relatedTarget;
    if (triggerRef.current && related instanceof Node && triggerRef.current.contains(related)) {
      isOverTrigger.current = true;
      return;
    }
    hidePopover();
  };

  // click-away & escape
  useEffect(() => {
    function onDocDown(ev: MouseEvent) {
      if (!open) return;
      const t = ev.target;
      if (t instanceof Node && (triggerRef.current?.contains(t) || popRef.current?.contains(t))) return;
      setOpen(false);
    }
    function onKey(ev: KeyboardEvent) {
      if (!open) return;
      if (ev.key === "Escape") {
        setOpen(false);
        triggerRef.current?.focus();
      }
    }
    document.addEventListener("mousedown", onDocDown);
    document.addEventListener("keydown", onKey);
    return () => {
      document.removeEventListener("mousedown", onDocDown);
      document.removeEventListener("keydown", onKey);
    };
  }, [open]);

  // reposition on resize/scroll
  useEffect(() => {
    if (!open) return;
    const onResize = () => {
      const pos = computePosition(width);
      if (pos) {
        setCoords({ left: pos.left, top: pos.top });
        setCaretLeft(pos.caretLeft);
      }
    };
    window.addEventListener("resize", onResize);
    window.addEventListener("scroll", onResize, true);
    return () => {
      window.removeEventListener("resize", onResize);
      window.removeEventListener("scroll", onResize, true);
    };
  }, [open, width]);

  // POPUP content
  const popover = open && coords ? createPortal(
    <div
      ref={popRef}
      role="dialog"
      aria-label="Hotel mega menu"
      onPointerEnter={onPopoverEnter}
      onPointerLeave={onPopoverLeave}
      style={{
        position: "fixed",
        left: coords.left,
        top: coords.top,
        width: Math.min(width, window.innerWidth - 24),
        zIndex: 9999,
        transformOrigin: "top center",
        transition: "opacity 180ms ease, transform 180ms cubic-bezier(.2,.9,.3,1)",
        opacity: open ? 1 : 0,
        pointerEvents: open ? "auto" : "none",
      }}
    >
      {/* Caret follows button center */}
      <div
        aria-hidden
        style={{
          position: "absolute",
          top: -8,
          left: Math.max(12, Math.min(caretLeft ?? 0, (Math.min(width, window.innerWidth - 24) - 16 - 12))),
          width: 16,
          height: 16,
          transform: "rotate(45deg)",
          background: darkMode
            ? "linear-gradient(135deg, rgba(16,16,18,0.98), rgba(8,6,12,0.99))"
            : "linear-gradient(135deg, rgba(255,255,255,0.9), rgba(240,240,240,0.95))",
          boxShadow: darkMode
            ? "0 10px 30px rgba(0,0,0,0.45)"
            : "0 6px 20px rgba(0,0,0,0.12)",
          borderTop: darkMode
            ? "1px solid rgba(255,255,255,0.02)"
            : "1px solid rgba(0,0,0,0.08)",
          borderLeft: darkMode
            ? "1px solid rgba(255,255,255,0.02)"
            : "1px solid rgba(0,0,0,0.08)",
        }}
      />


      {/* Container: glass panel */}
      <div
        style={{
          borderRadius: 14,
          padding: 18,
          overflow: "hidden",
          backdropFilter: "blur(8px) saturate(1.2)",
          background: darkMode
            ? "linear-gradient(180deg, rgba(8,6,14,0.82), rgba(6,6,8,0.86))"
            : "linear-gradient(180deg, rgba(255,255,255,0.95), rgba(245,245,245,0.95))",

          boxShadow: darkMode
            ? "0 30px 80px rgba(5,6,12,0.8), inset 0 1px 0 rgba(255,255,255,0.02)"
            : "0 20px 60px rgba(0,0,0,0.15)",
          border: darkMode
            ? "1px solid rgba(255,255,255,0.04)"
            : "1px solid rgba(0,0,0,0.08)",
        }}
      >

        {/* Header area: title + search (optional) */}
        <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", gap: 12, marginBottom: 14 }}>
          <div>
            <div style={{ fontSize: 13, fontWeight: 700, color: darkMode ? "rgba(190,200,230,0.7)" : "rgba(55,65,81,0.7)" }}>
              Need help? Explore
            </div>
          </div>

        </div>

        {/* Horizontal grid: sections side-by-side */}
        <div style={{
          display: "grid",
          gridTemplateColumns: `repeat(${HOTEL_SECTIONS.length}, 1fr)`,
          gap: 18,
          alignItems: "start",
        }}>
          {HOTEL_SECTIONS.map((section, sIdx) => (
            <div key={section.title} style={{ minWidth: 0 }}>
              {/* neon gradient title */}
              <div style={{
                fontSize: 13,
                fontWeight: 800,
                background: darkMode
                  ? "linear-gradient(90deg,#ff6fcf,#8e6bff,#7ef0ff)" // Neon للداكن
                  : "linear-gradient(90deg,#6366f1,#8b5cf6,#7c3aed)", // Gradient جذاب للفاتح
                color: "transparent",
                WebkitBackgroundClip: "text",
                backgroundClip: "text",
                marginBottom: 12,
                letterSpacing: 0.4,
              }}>
                {section.title}
              </div>

              <div style={{ display: "flex", flexDirection: "column", gap: 10 }}>
                {section.items.map((it, idx) => (
                  <a
                    key={it.id}
                    href={it.href || "#"}
                    onClick={() => setOpen(false)}
                    style={{
                      display: "flex",
                      gap: 12,
                      alignItems: "center",
                      padding: "10px 8px",
                      borderRadius: 12,
                      textDecoration: "none",
                      color: darkMode ? "#e9eefc" : "#1f2937",
                      transition: "transform 180ms cubic-bezier(.2,.9,.3,1), box-shadow 180ms",
                    }}
                    onMouseEnter={(e) => {
  const el = e.currentTarget as HTMLElement;

  el.style.transform = "translateY(-1px)";
  el.style.background = darkMode
    ? "rgba(255,255,255,0.06)"
    : "rgba(0,0,0,0.05)";

  el.style.transition = "transform 180ms ease, background 180ms ease";
}}

onMouseLeave={(e) => {
  const el = e.currentTarget as HTMLElement;

  el.style.transform = "translateY(0px)";
  el.style.background = "transparent";
}}


                    
                  >
                    <div style={{
  width: 32,
  height: 32,
  flexShrink: 0,
  display: "flex",
  alignItems: "center",
  justifyContent: "center",
  background: "transparent",
  border: "none",
  boxShadow: "none",
  padding: 0,
}}>
  <svg width="26" height="26" viewBox="0 0 24 24" dangerouslySetInnerHTML={{ __html: it.svg }} />
</div>


                    <div style={{ minWidth: 0 }}>
                      <div style={{ fontSize: 14, fontWeight: 800, color: darkMode ? "#e9eefc" : "#1f2937" }}>
                        {it.title}
                      </div>
                      <div style={{ fontSize: 12, marginTop: 4, color: darkMode ? "rgba(190,200,230,0.7)" : "rgba(55,65,81,0.7)" }}>
                        {it.desc}
                      </div>
                    </div>

                    {/* badge neon on right for emphasis */}
                    <div style={{ marginLeft: "auto", display: "flex", alignItems: "center", gap: 8 }}>
                      <div style={{
                        fontSize: 11,
                        fontWeight: 800,
                        color: "#fff",
                        padding: "6px 8px",
                        borderRadius: 999,
                        background: darkMode
                          ? sIdx === 0 ? "linear-gradient(90deg,#ff6fcf,#8e6bff)"
                            : sIdx === 1 ? "linear-gradient(90deg,#7ef0ff,#9a7bff)"
                            : "linear-gradient(90deg,#ff7bff,#7ef0ff)"
                          : sIdx === 0 ? "linear-gradient(90deg,#6366f1,#818cf8)"
                            : sIdx === 1 ? "linear-gradient(90deg,#3b82f6,#60a5fa)"
                            : "linear-gradient(90deg,#f472b6,#fb7185)",

                        boxShadow: "0 8px 28px rgba(148,100,255,0.12)",
                      }}>
                        Go
                      </div>
                    </div>
                  </a>
                ))}
              </div>
            </div>
          ))}
        </div>

        {/* footer small */}
        <div style={{ marginTop: 14, display: "flex", justifyContent: "space-between", alignItems: "center" }}>
          <div style={{ color: darkMode ? "rgba(200,200,255,0.6)" : "rgba(55,65,81,0.7)", fontSize: 13 }}>
            Need personal help? <a
              href="#"
              onClick={() => setOpen(false)}
              style={{
                color: darkMode ? "#ffb6ff" : "#6366f1", // ألوان جذابة للوضع الفاتح
                fontWeight: 800,
                textDecoration: "none"
              }}
            >
              Contact concierge
            </a>
          </div>
        </div>
      </div>
    </div>,
    document.body
  ) : null;

  return (
    <div style={{ display: "inline-block", position: "relative" }}>
  <button
    ref={triggerRef}
    aria-haspopup="dialog"
    aria-expanded={open}
    onPointerEnter={onTriggerEnter}
    onPointerLeave={onTriggerLeave}
    onFocus={() => { isOverTrigger.current = true; showPopover(); }}
    onBlur={() => { isOverTrigger.current = false; hidePopover(); }}
    onClick={() => (open ? hidePopover(true) : showPopover())}
    style={{
      display: "inline-flex",
      alignItems: "center",
      gap: 8,
      padding: "4px 8px", // زر مسطح وخفيف
      border: "none", // إزالة أي إطار
      borderRadius: 8, // زاوية بسيطة
      background: "transparent", // مسطح تمامًا
      cursor: "pointer",
      transition: "color 0.25s ease, transform 0.25s ease",
    }}
  >
    <span
      style={{
        fontSize: 14,
        fontWeight: 600,
        color: darkMode ? "#e6e7ea" : "#0f1724", // نص حسب الوضع
      }}
    >
      Services
    </span>

    {/* أيقونة مسطحة وفنية */}
    <svg
      width="20"
      height="20"
      viewBox="0 0 24 24"
      style={{
        transform: open ? "rotate(180deg)" : "rotate(0deg)",
        transition: "transform 0.3s ease",
        stroke: darkMode ? "#9a7bff" : "#6366f1",
      }}
      fill="none"
      strokeWidth={2}
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      <circle cx="12" cy="12" r="10" />
      <path d="M12 6v6l4 2" />
      <path d="M16 12l-4 4-4-4" />
    </svg>
  </button>

  {popover}
</div>

  );
}
