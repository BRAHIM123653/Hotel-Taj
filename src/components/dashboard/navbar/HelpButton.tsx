import React, { useEffect, useRef, useState } from "react";
import { createPortal } from "react-dom";

type Resource = { id: string; title: string; desc: string; href?: string; svg?: string };

const MY_POST = {
  title: "Welcome to Hotel Taj Help Center",
  date: "Updated on November 19, 2025",
  href: "#my-post",
  thumb:
    "https://images.unsplash.com/photo-1560347876-aeef00ee58a1?auto=format&fit=crop&w=800&q=80",
};

const MY_RESOURCES: Resource[] = [
  {
    id: "checkin",
    title: "Check-in Guide",
    desc: "Step by step instructions for smooth check-in.",
    href: "#checkin",
    svg:
      '<circle cx="12" cy="12" r="10" stroke="#ff7bff" stroke-width="2" fill="none"/><path d="M8 12l3 3 5-5" stroke="#9a7bff" stroke-width="2" fill="none"/>',
  },
  {
    id: "spa",
    title: "Spa Services",
    desc: "Discover luxury spa treatments and offers.",
    href: "#spa",
    svg:
      '<path d="M12 2C6 2 2 12 2 12s4 10 10 10 10-10 10-10S18 2 12 2zm0 14a4 4 0 1 1 0-8 4 4 0 0 1 0 8z" fill="#ff6fcf"/>',
  },
  {
    id: "dining",
    title: "Dining Options",
    desc: "Explore exquisite culinary experiences.",
    href: "#dining",
    svg: '<rect x="3" y="6" width="18" height="12" rx="2" fill="#9a7bff"/><path d="M7 10h10" stroke="#fff" stroke-width="2"/>',
  },
  {
    id: "faq",
    title: "FAQs",
    desc: "Answers to common questions.",
    href: "#faq",
    svg:
      '<path d="M12 17v.01" stroke="#ff7bff" stroke-width="2"/><path d="M9.5 10a2.5 2.5 0 115 0c0 1.5-2.5 2.2-2.5 3" stroke="#ff6fcf" stroke-width="2"/>',
  },
];

export default function HelpButton({
  width = 560,
  post = MY_POST,
  resources = MY_RESOURCES,
}: {
  width?: number;
  post?: typeof MY_POST;
  resources?: Resource[];
}) {
  const triggerRef = useRef<HTMLButtonElement | null>(null);
  const popRef = useRef<HTMLDivElement | null>(null);

  const [open, setOpen] = useState(false);
  const [coords, setCoords] = useState<{ left: number; top: number } | null>(null);
  const [caretLeft, setCaretLeft] = useState(0);


  const [darkMode, setDarkMode] = useState(document.documentElement.classList.contains("dark"));

  useEffect(() => {
const observer = new MutationObserver(() => {
    setDarkMode(document.documentElement.classList.contains("dark"));
});
observer.observe(document.documentElement, { attributes: true, attributeFilter: ["class"] });
return () => observer.disconnect();
}, []);


  const isOverTrigger = useRef(false);
  const isOverPopover = useRef(false);

  // ---------------------------------------------------
  //   NEW: حساب تموضع النافذة + السهم حسب مركز الزر
  // ---------------------------------------------------
  function computePosition(pw = width) {
    const btn = triggerRef.current;
    if (!btn) return null;

    const rect = btn.getBoundingClientRect();
    const margin = 8;

    // popover centered
    const popLeft = Math.max(
      margin,
      Math.min(rect.left + rect.width / 2 - pw / 2, window.innerWidth - pw - margin)
    );

    const popTop = rect.bottom + 10;

    // new: real caret x inside popover
    const caretX =
      rect.left + rect.width / 2 - popLeft - 8; // 8px نصف حجم السهم 16

    return { left: popLeft, top: popTop, caretLeft: caretX };
  }

  const showPopover = () => {
    const pos = computePosition(width);
    if (pos) {
      setCoords({ left: pos.left, top: pos.top });
      setCaretLeft(pos.caretLeft);
    }
    setOpen(true);
  };

  const hidePopover = () => setOpen(false);

  // Hover logic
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
    if (!isOverPopover.current) hidePopover();
  };

  const onPopoverEnter = () => {
    isOverPopover.current = true;
  };

  const onPopoverLeave = (e?: React.PointerEvent) => {
    isOverPopover.current = false;
    const related = e?.relatedTarget;
    if (triggerRef.current && related instanceof Node && triggerRef.current.contains(related)) {
      isOverTrigger.current = true;
      return;
    }
    if (!isOverTrigger.current) hidePopover();
  };

  // click-away + escape
  useEffect(() => {
    const onDocDown = (ev: MouseEvent) => {
      if (!open) return;
      const target = ev.target;
      if (
        target instanceof Node &&
        (triggerRef.current?.contains(target) || popRef.current?.contains(target))
      )
        return;
      hidePopover();
    };

    const onKey = (ev: KeyboardEvent) => {
      if (!open) return;
      if (ev.key === "Escape") {
        hidePopover();
        triggerRef.current?.focus();
      }
    };

    document.addEventListener("mousedown", onDocDown);
    document.addEventListener("keydown", onKey);

    return () => {
      document.removeEventListener("mousedown", onDocDown);
      document.removeEventListener("keydown", onKey);
    };
  }, [open]);

  // reposition on resize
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

  const popover =
    open && coords ? (
      <div
        ref={popRef}
        role="dialog"
        onPointerEnter={onPopoverEnter}
        onPointerLeave={onPopoverLeave}
        style={{
          position: "fixed",
          left: coords.left,
          top: coords.top,
          width: Math.min(width, window.innerWidth - 16),
          zIndex: 1600,
          transformOrigin: "top center",
          transition: "opacity 150ms ease, transform 150ms ease",
        }}
      >
        {/* ---------------- Arrow that follows button center ---------------- */}
        <div
            style={{
                position: "absolute",
                top: -8,
                left: caretLeft,
                width: 16,
                height: 16,
                transform: "rotate(45deg)",
                background: darkMode
                ? "rgba(7,8,10,0.98)"
                : "rgba(255,255,255,0.9)",
                borderTop: darkMode
                ? "1px solid rgba(255,255,255,0.04)"
                : "1px solid rgba(0,0,0,0.08)",
                borderLeft: darkMode
                ? "1px solid rgba(255,255,255,0.04)"
                : "1px solid rgba(0,0,0,0.08)",
                boxShadow: darkMode
                ? "0 8px 20px rgba(2,6,12,0.28)"
                : "0 6px 20px rgba(0,0,0,0.12)",
            }}
          />


        {/* POP CONTENT */}
        <div
            style={{
                background: darkMode
                ? "linear-gradient(180deg, rgba(8,9,11,0.98), rgba(6,6,8,0.98))"
                : "linear-gradient(180deg, rgba(255,255,255,0.95), rgba(245,245,250,0.95))",
                border: darkMode ? "1px solid rgba(140,95,255,0.06)" : "1px solid rgba(0,0,0,0.08)",
                boxShadow: darkMode
                ? "0 22px 60px rgba(2,4,12,0.75), inset 0 1px 0 rgba(255,255,255,0.02)"
                : "0 20px 60px rgba(0,0,0,0.15)",
                borderRadius: 14,
                padding: 16,
                color: darkMode ? "#e6e7ea" : "#1f2937",
            }}
        >

          <div
            style={{
              display: "grid",
              gridTemplateColumns: "1fr 280px",
              gap: 14,
              alignItems: "start",
            }}
          >
            {/* LEFT: post */}
            <div>
              <div
                style={{
                    fontSize: 13,
                    fontWeight: 600,
                    color: darkMode ? "#bfc6d8" : "#374151", // فاتح رمادي داكن
                    marginBottom: 10,
                }}
                >
                Latest Help
              </div>

                

              <div
                style={{
                  display: "flex",
                  gap: 12,
                  alignItems: "flex-start",
                  background: "linear-gradient(180deg, rgba(255,255,255,0.01), rgba(255,255,255,0.005))",
                  borderRadius: 10,
                  padding: 10,
                  border: "1px solid rgba(255,255,255,0.03)",
                }}
              >
                <div
                  style={{
                    width: 156,
                    height: 88,
                    borderRadius: 8,
                    backgroundImage: `linear-gradient(135deg, rgba(0,0,0,0.36), rgba(0,0,0,0.36)), url("${post.thumb}")`,
                    backgroundSize: "cover",
                    backgroundPosition: "center",
                    boxShadow: "0 10px 26px rgba(2,6,18,0.6)",
                    border: "1px solid rgba(255,255,255,0.03)",
                    flexShrink: 0,
                  }}
                />
                <div>
                  <div
                    style={{
                        fontSize: 14,
                        fontWeight: 700,
                        color: darkMode ? "#fff" : "#1f2937",
                        lineHeight: 1.12,
                    }}
                    >
                    {post.title}
                    </div>

                    
                  <div
                    style={{
                        marginTop: 8,
                        fontSize: 12,
                        color: darkMode ? "#9aa0b3" : "#6b7280",
                    }}
                    >
                    {post.date}
                  </div>

                  <a
                    href={post.href}
                    onClick={() => setOpen(false)}
                    style={{
                        display: "inline-block",
                        marginTop: 10,
                        color: darkMode ? "#9a7bff" : "#6366f1",
                        fontWeight: 600,
                        textDecoration: "none",
                    }}
                    >
                    Read post →
                  </a>

                </div>
              </div>
            </div>

            {/* RIGHT: resources */}
            <div style={{ display: "flex", flexDirection: "column", gap: 10 }}>
              {resources.map((r) => (
                <a
                  key={r.id}
                  href={r.href}
                  onClick={() => setOpen(false)}
                  style={{
                    display: "flex",
                    gap: 12,
                    alignItems: "flex-start",
                    padding: "8px 6px",
                    borderRadius: 12,
                    textDecoration: "none",
                    color: "inherit",
                    transition: "all 150ms ease",
                  }}
                  onMouseEnter={(ev) => {
                    const el = ev.currentTarget as HTMLElement;
                    el.style.transform = "translateY(-5px)";
                    el.style.boxShadow = darkMode
                        ? "0 12px 32px rgba(3,6,18,0.5)"
                        : "0 12px 32px rgba(0,0,0,0.12)";
                    el.style.background = darkMode
                        ? "linear-gradient(90deg, rgba(255,255,255,0.02), rgba(255,255,255,0.01))"
                        : "linear-gradient(90deg, rgba(220,220,255,0.3), rgba(200,200,255,0.2))";
                 }}

                  onMouseLeave={(ev) => {
                    const el = ev.currentTarget as HTMLElement;
                    el.style.transform = "";
                    el.style.boxShadow = "";
                    el.style.background = "transparent";
                  }}
                >
                  <div
  style={{
    width: 44,
    height: 44,
    minWidth: 44,
    borderRadius: 8,
    display: "flex",
    alignItems: "center",
    justifyContent: "center",
    background: "transparent",
    boxShadow: "none",
    border: "none",
  }}
>

                    <svg
                      width="24"
                      height="24"
                      viewBox="0 0 24 24"
                      fill="none"
                      dangerouslySetInnerHTML={{ __html: r.svg || "" }}
                    />
                  </div>
                  <div style={{ flex: 1 }}>
                    <div style={{ fontSize: 14, fontWeight: 700, color: darkMode ? "#fff" : "#1f2937" }}>
                        {r.title}
                        </div>
                        <div style={{ marginTop: 4, fontSize: 12, color: darkMode ? "#9aa0b3" : "#6b7280" }}>
                        {r.desc}
                    </div>
                  </div>
                </a>
              ))}
            </div>
          </div>
        </div>
      </div>
    ) : null;

  return (
    <div style={{ display: "inline-flex", alignItems: "center", position: "relative" }}>
  <button
    ref={triggerRef}
    aria-haspopup="dialog"
    aria-expanded={open}
    onPointerEnter={onTriggerEnter}
    onPointerLeave={onTriggerLeave}
    onClick={() => (open ? hidePopover() : showPopover())}
    style={{
      display: "inline-flex",
      alignItems: "center",
      gap: 6,
      padding: "4px 6px", // زر مسطح مثل النص
      border: "none", // إزالة أي إطار
      background: "transparent", // شفافة تماما
      cursor: "pointer",
      transition: "color 0.25s ease",
    }}
  >
    <span
      style={{
        fontSize: 14,
        fontWeight: 600,
        color: darkMode ? "#e6e7ea" : "#0f1724", // لون النص حسب الوضع
      }}
    >
      Help
    </span>

    {/* أيقونة فنية حديثة */}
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

  {typeof window !== "undefined" ? createPortal(popover, document.body) : null}
</div>

  );
}
