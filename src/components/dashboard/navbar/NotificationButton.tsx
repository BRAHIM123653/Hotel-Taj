// NotificationsMenu.tsx
import React, { useEffect, useRef, useState } from "react";
import { createPortal } from "react-dom";

type NotificationItem = {
  id: string;
  title: string;
  desc: string;
  icon: string; // SVG path
};

const NOTIFICATIONS: NotificationItem[] = [
  { id: "n1", title: "Booking Confirmed", desc: "Your reservation is confirmed", icon: `<path d="M5 13l4 4L19 7" stroke="#8e6bff" stroke-width="2" fill="none"/>` },
  { id: "n2", title: "New Message", desc: "You have received a new message", icon: `<circle cx="12" cy="12" r="10" stroke="#ff6fcf" stroke-width="2" fill="none"/><path d="M8 12h8" stroke="#7ef0ff" stroke-width="2"/>` },
  { id: "n3", title: "Special Offer", desc: "Get 20% off your next stay", icon: `<path d="M12 2l3 7h7l-5.5 4 2 7-6.5-4-6.5 4 2-7L2 9h7z" fill="#ff7bff"/>` },
];

export default function NotificationsMenu({ width = 360 }: { width?: number }) {
  const triggerRef = useRef<HTMLButtonElement | null>(null);
  const popRef = useRef<HTMLDivElement | null>(null);
  const [open, setOpen] = useState(false);
  const [coords, setCoords] = useState<{ left: number; top: number } | null>(null);
  const [darkMode, setDarkMode] = useState(document.documentElement.classList.contains("dark"));

  useEffect(() => {
    const observer = new MutationObserver(() => {
      setDarkMode(document.documentElement.classList.contains("dark"));
    });
    observer.observe(document.documentElement, { attributes: true, attributeFilter: ['class'] });
    return () => observer.disconnect();
  }, []);

  const isOverTrigger = useRef(false);
  const isOverPopover = useRef(false);
  let hideTimeout = useRef<number | null>(null);

  const computePosition = (pw = width) => {
    const btn = triggerRef.current;
    if (!btn) return null;
    const rect = btn.getBoundingClientRect();
    const margin = 12;
    // إذا كان الزر على اليسار، نزح النافذة قليلاً إلى اليسار
    let left = rect.left + rect.width / 2 - pw / 2;
    if (left < margin) left = margin; 
    if (left + pw > window.innerWidth - margin) left = window.innerWidth - pw - margin;
    return { left, top: rect.bottom + 8 };
  };

  const showPopover = () => {
    if (hideTimeout.current) {
      window.clearTimeout(hideTimeout.current);
      hideTimeout.current = null;
    }
    const pos = computePosition(width);
    if (pos) setCoords(pos);
    setOpen(true);
  };

  const hidePopover = (immediate = false) => {
    if (immediate) { setOpen(false); return; }
    hideTimeout.current = window.setTimeout(() => {
      if (!isOverTrigger.current && !isOverPopover.current) setOpen(false);
      hideTimeout.current = null;
    }, 120);
  };

  const onTriggerEnter = () => { isOverTrigger.current = true; showPopover(); };
  const onTriggerLeave = (e?: React.PointerEvent) => {
    isOverTrigger.current = false;
    const related = e?.relatedTarget;
    if (popRef.current && related instanceof Node && popRef.current.contains(related)) {
      isOverPopover.current = true;
      return;
    }
    hidePopover();
  };
  const onPopoverEnter = () => { isOverPopover.current = true; if (hideTimeout.current) { window.clearTimeout(hideTimeout.current); hideTimeout.current = null; } };
  const onPopoverLeave = () => { isOverPopover.current = false; hidePopover(); };

  const popover = open && coords ? createPortal(
    <div
      ref={popRef}
      role="dialog"
      aria-label="Notifications menu"
      onPointerEnter={onPopoverEnter}
      onPointerLeave={onPopoverLeave}
      style={{
        position: "fixed",
        left: coords.left,
        top: coords.top,
        width: Math.min(width, window.innerWidth - 24),
        zIndex: 9999,
        background: darkMode ? "#1f1f2e" : "#fff",
        borderRadius: 12,
        padding: 14,
        boxShadow: darkMode ? "0 12px 30px rgba(0,0,0,0.45)" : "0 10px 24px rgba(0,0,0,0.15)",
        display: "flex",
        flexDirection: "column",
        gap: 10,
      }}
    >
      {NOTIFICATIONS.map((n) => (
        <button
          key={n.id}
          style={{
            display: "flex",
            alignItems: "center",
            gap: 10,
            padding: "8px 12px",
            borderRadius: 8,
            border: "none",
            background: darkMode ? "#2b2b3b" : "#f9f9f9",
            cursor: "pointer",
            transition: "transform 0.2s, background 0.2s",
          }}
          onMouseEnter={(e) => { e.currentTarget.style.transform = "translateY(-2px)"; e.currentTarget.style.background = darkMode ? "#3c3c55" : "#ececff"; }}
          onMouseLeave={(e) => { e.currentTarget.style.transform = ""; e.currentTarget.style.background = darkMode ? "#2b2b3b" : "#f9f9f9"; }}
        >
          <svg width={22} height={22} viewBox="0 0 24 24" dangerouslySetInnerHTML={{ __html: n.icon }} />
          <div style={{ textAlign: "left" }}>
            <div style={{ fontWeight: 700, color: darkMode ? "#e6e7ea" : "#0f1724" }}>{n.title}</div>
            <div style={{ fontSize: 12, color: darkMode ? "rgba(200,200,255,0.6)" : "#4b5563" }}>{n.desc}</div>
          </div>
        </button>
      ))}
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
        onClick={() => (open ? hidePopover(true) : showPopover())}
        style={{
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          padding: 6,
          border: "none",
          borderRadius: 8,
          background: "transparent",
          cursor: "pointer",
        }}
      >
        {/* أيقونة رنين فقط */}
        <svg width={24} height={24} viewBox="0 0 24 24" fill="none" stroke={darkMode ? "#e6e7ea" : "#0f1724"} strokeWidth={2} strokeLinecap="round" strokeLinejoin="round">
          <path d="M18 8a6 6 0 0 0-12 0c0 7-3 9-3 9h18s-3-2-3-9" />
          <path d="M13.73 21a2 2 0 0 1-3.46 0" />
        </svg>
      </button>
      {popover}
    </div>
  );
}
