/**
 * ReservationModal.tsx
 *
 * Improved reservation/order modal:
 * - English text only.
 * - Flat, modern visual design (no heavy "3D" shadows; subtle flat borders and soft gradients).
 * - Advanced, decorative SVG plate icon with gradient (inline, dependency-free).
 * - Improved confirmation modal and success panel with an animated checkmark.
 * - Keeps behavior: overlay clicks and Escape do NOT close the modal (close only via explicit buttons).
 * - Accessible: focus trap, aria attributes, returns focus on close, portal rendering.
 *
 * Usage (compatible with MealCard usage):
 *   <ReservationModal open={open} onClose={() => setOpen(false)} meal={meal} guest={guest} onConfirm={handler} />
 *
 * Notes:
 * - No external dependencies.
 * - All labels in English as requested.
 */

import React, { useEffect, useRef, useState } from "react";
import ReactDOM from "react-dom";

export type Meal = {
  id?: string | number;
  name: string;
  price?: number; // per-unit numeric price
  currency?: string;
  image?: string;
  isAvailable?: boolean;
};

export type Guest = {
  fullName?: string;
  email?: string;
};

export type ConfirmPayload = {
  fullName?: string;
  email?: string;
  dishName: string;
  quantity: number;
  deliveryMethod: "room" | "pickup";
  mealType: "" | "breakfast" | "lunch" | "dinner";
  notes?: string;
  totalPrice: number;
};

type Props = {
  open: boolean;
  onClose: () => void;
  meal: Meal;
  guest?: Guest;
  onConfirm?: (payload: ConfirmPayload) => Promise<void> | void;
};

const FOCUSABLE =
  'a[href], area[href], input:not([disabled]):not([readonly]), select:not([disabled]), textarea:not([disabled]), button:not([disabled]), [tabindex]:not([tabindex="-1"])';

/* Helper: currency formatting */
function formatCurrency(amount: number, currency?: string): string {
  try {
    const cur = currency || "USD";
    return new Intl.NumberFormat(undefined, { style: "currency", currency: cur }).format(amount);
  } catch {
    return `${amount.toFixed(2)} ${currency ?? ""}`;
  }
}

/* Decorative advanced plate icon: gradient + fork/knife silhouette */
function DecorativePlate({ size = 88 }: { size?: number }) {
  const id = `plate-grad-${Math.round(Math.random() * 1e6)}`;
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 120 120"
      role="img"
      aria-hidden
      style={{ display: "block" }}
    >
      <defs>
        <radialGradient id={id} cx="35%" cy="30%" r="80%">
          <stop offset="0%" stopColor="#fff9f5" />
          <stop offset="55%" stopColor="#fff1e8" />
          <stop offset="100%" stopColor="#ffe6d9" />
        </radialGradient>
        <linearGradient id={`${id}-rim`} x1="0" x2="1">
          <stop offset="0%" stopColor="#FF8A65" />
          <stop offset="50%" stopColor="#FF6F59" />
          <stop offset="100%" stopColor="#FF3B6C" />
        </linearGradient>
      </defs>

      {/* Rim */}
      <circle cx="60" cy="60" r="56" fill={`url(#${id}-rim)`} opacity="0.12" />
      {/* Plate body */}
      <circle cx="60" cy="60" r="46" fill={`url(#${id})`} stroke="#fff" strokeOpacity="0.6" strokeWidth="1" />

      {/* Fork (left) */}
      <g transform="translate(36,38)" fill="none" stroke="#6b4a3a" strokeWidth="2.6" strokeLinecap="round" strokeLinejoin="round">
        <path d="M6 4v22" />
        <path d="M2 4v8" />
        <path d="M10 4v8" />
        <path d="M6 28v6" />
        <path d="M0 36h12" />
      </g>

      {/* Knife (right) */}
      <g transform="translate(72,34)" fill="none" stroke="#6b4a3a" strokeWidth="2.6" strokeLinecap="round" strokeLinejoin="round">
        <path d="M2 2c8 6 12 24 2 36" />
        <path d="M2 2l8 2" />
      </g>
    </svg>
  );
}

/* Animated checkmark for success */
function AnimatedCheck({ size = 88 }: { size?: number }) {
  return (
    <svg width={size} height={size} viewBox="0 0 120 120" aria-hidden role="img">
      <circle cx="60" cy="60" r="56" fill="#E6FFEF" />
      <path
        d="M36 64l12 10 36-36"
        fill="none"
        stroke="#065F46"
        strokeWidth="6"
        strokeLinecap="round"
        strokeLinejoin="round"
        strokeDasharray="100"
        strokeDashoffset="100"
        className="checkmark-path"
      />
      <style>{`
        .checkmark-path {
          animation: draw 700ms ease forwards;
          animation-delay: 100ms;
        }
        @keyframes draw {
          to { stroke-dashoffset: 0; }
        }
      `}</style>
    </svg>
  );
}

/* Main component */
export default function ReservationModal({ open, onClose, meal, guest, onConfirm }: Props) {
  const portal = typeof document !== "undefined" ? document.body : null;
  const dialogRef = useRef<HTMLDivElement | null>(null);
  const prevFocus = useRef<HTMLElement | null>(null);

  // Form fields (per user's requested fields)
  const [fullName, setFullName] = useState<string>(guest?.fullName ?? "");
  const [email, setEmail] = useState<string>(guest?.email ?? "");
  const [quantity, setQuantity] = useState<number>(1);
  const [deliveryMethod, setDeliveryMethod] = useState<"room" | "pickup">("room");
  const [mealType, setMealType] = useState<"" | "breakfast" | "lunch" | "dinner">("");
  const [notes, setNotes] = useState<string>("");

  // UI
  const [showConfirm, setShowConfirm] = useState<boolean>(false);
  const [showSuccess, setShowSuccess] = useState<boolean>(false);
  const [submitting, setSubmitting] = useState<boolean>(false);
  const [error, setError] = useState<string>("");

  useEffect(() => {
    if (!open) return;
    prevFocus.current = (document.activeElement as HTMLElement) ?? null;
    // initialize from guest prop
    setFullName(guest?.fullName ?? "");
    setEmail(guest?.email ?? "");
    // focus first interactive field after mount
    setTimeout(() => {
      const el = dialogRef.current;
      if (!el) return;
      const next = el.querySelector<HTMLElement>("input:not([readonly]), select, textarea, button");
      if (next) next.focus();
    }, 40);
    const prev = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    return () => {
      document.body.style.overflow = prev;
      // return focus
      if (prevFocus.current) prevFocus.current.focus();
    };
  }, [open, guest]);

  // Focus trap (do NOT close on Escape)
  useEffect(() => {
    if (!open) return;
    function onKey(e: KeyboardEvent) {
      if (e.key === "Tab") {
        const el = dialogRef.current;
        if (!el) return;
        const nodes = Array.from(el.querySelectorAll<HTMLElement>(FOCUSABLE));
        const focusables = nodes.filter((n) => n.offsetParent !== null);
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
      // Skip handling Escape intentionally.
    }
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [open]);

  if (!portal) return null;
  if (!open) return null;

  const unitPrice = Number(meal.price ?? 0);
  const totalPrice = Math.max(1, quantity) * unitPrice;

  function validate(): string | null {
    if (quantity < 1) return "Quantity must be at least 1.";
    // we keep fullName/email readonly by default per original markup; no required validation here
    if (unitPrice <= 0) return null; // allow zero-priced items
    return null;
  }

  async function handleSubmit(e?: React.FormEvent) {
    if (e) e.preventDefault();
    setError("");
    const v = validate();
    if (v) {
      setError(v);
      return;
    }
    setShowConfirm(true);
  }

  async function confirmOrder() {
    setShowConfirm(false);
    setSubmitting(true);
    setError("");
    try {
      const payload: ConfirmPayload = {
        fullName: fullName || guest?.fullName,
        email: email || guest?.email,
        dishName: meal.name,
        quantity: Math.max(1, quantity),
        deliveryMethod,
        mealType,
        notes: notes || undefined,
        totalPrice,
      };
      if (onConfirm) {
        await onConfirm(payload);
      } else {
        // simulate network call
        await new Promise((r) => setTimeout(r, 700));
      }
      setShowSuccess(true);
    } catch (err) {
      setError("Failed to send order. Please try again.");
      // eslint-disable-next-line no-console
      console.error(err);
    } finally {
      setSubmitting(false);
    }
  }

  function resetAndClose() {
    setQuantity(1);
    setDeliveryMethod("room");
    setMealType("");
    setNotes("");
    setShowConfirm(false);
    setShowSuccess(false);
    setError("");
    onClose();
  }

  /* Scoped minimal flat styles (no heavy 3D shadows). Uses subtle borders and soft gradients. */
  const css = `
    .res-root { position: fixed; inset: 0; z-index: 2500; display:flex; align-items:center; justify-content:center; padding:20px; background: rgba(2,6,23,0.6); }
    .res-card {
      width: 100%; max-width: 520px; border-radius:12px; background: linear-gradient(180deg,#ffffff,#fffaf9); border:1px solid rgba(8,12,20,0.06);
      display:flex; flex-direction:column; max-height:86vh; overflow:hidden;
    }

    /* Header */
    .res-header { display:flex; align-items:center; justify-content:space-between; gap:12px; padding:14px 18px; border-bottom:1px solid rgba(8,12,20,0.03); }
    .res-title { margin:0; font-weight:800; font-size:1rem; color:#1F2937; }
    .res-close {
      background: transparent; border: none; width:40px; height:40px; border-radius:10px; cursor:pointer; color:#374151; font-size:20px;
    }

    /* Content (flat fields) */
    .res-body { padding:16px; overflow:auto; text-align:left; direction:ltr; }
    label { display:block; margin-bottom:8px; font-weight:700; color:#374151; font-size:0.95rem; }
    .field, .select, textarea {
      width:100%; padding:10px 12px; border-radius:8px; border:1px solid rgba(9,30,66,0.08);
      background: #fff; color:#111827; font-size:14px; outline:none;
    }
    input[readonly] { background:#F3F4F6; color:#374151; }
    textarea { min-height:76px; resize:vertical; }

    /* Buttons (flat) */
    .actions { padding:14px 16px; border-top:1px solid rgba(8,12,20,0.03); display:flex; gap:10px; justify-content:flex-end; background: linear-gradient(180deg,#fff,#fffdf8); }
    .btn { padding:10px 14px; border-radius:10px; border:none; cursor:pointer; font-weight:800; font-size:0.95rem; }
    .btn-primary { background: linear-gradient(90deg,#FF7A59,#FF3B6C); color:white; }
    .btn-secondary { background: transparent; color:#374151; border:1px solid rgba(55,65,81,0.06); }

    /* Confirmation card (centered overlay card) */
    .overlay-card { width:100%; max-width:420px; border-radius:12px; background: linear-gradient(180deg,#ffffff,#fffaf9); border:1px solid rgba(8,12,20,0.06); padding:18px; text-align:left; }
    .confirm-grid { display:flex; gap:12px; align-items:center; }
    .confirm-details { flex:1; font-size:14px; color:#111827; white-space:pre-wrap; }

    /* Success panel */
    .success-panel { display:flex; flex-direction:column; align-items:center; gap:12px; padding:14px 10px; text-align:center; }

    /* keep inputs and cards flat (no 3D shadows) */
    @media (max-width:560px) { .res-card { max-width:94%; } }
  `;

  return ReactDOM.createPortal(
    <>
      <style>{css}</style>

      {/* Main Modal */}
      <div className="res-root" role="presentation" aria-hidden={false} onMouseDown={(e) => e.stopPropagation()}>
        <div
          className="res-card"
          role="dialog"
          aria-modal="true"
          aria-labelledby="reservationTitle"
          ref={dialogRef}
          onClick={(e) => e.stopPropagation()}
        >
          <div className="res-header">
            <div style={{ display: "flex", gap: 12, alignItems: "center" }}>
              <DecorativePlate />
              <div>
                <h3 id="reservationTitle" className="res-title">Guest Information</h3>
                <div style={{ fontSize: 13, color: "#6B7280" }}>Please review and confirm the order details</div>
              </div>
            </div>

            <button
              aria-label="Close"
              className="res-close"
              onClick={() => {
                resetAndClose();
              }}
              title="Close"
              type="button"
            >
              ✕
            </button>
          </div>

          <div className="res-body" style={{ paddingBottom: 8 }}>
            <form
              id="orderForm"
              onSubmit={(e) => {
                e.preventDefault();
                handleSubmit();
              }}
            >
              <div style={{ marginBottom: 12 }}>
                <label htmlFor="fullName">Full name</label>
                <input id="fullName" name="fullName" className="field" type="text" value={fullName} readOnly />
              </div>

              <div style={{ marginBottom: 12 }}>
                <label htmlFor="email">Email</label>
                <input id="email" name="email" className="field" type="email" value={email} readOnly />
              </div>

              <div style={{ marginBottom: 12 }}>
                <label htmlFor="dishName">Dish</label>
                <input id="dishName" name="dishName" className="field" type="text" value={meal.name} readOnly />
              </div>

              <div style={{ marginBottom: 12 }}>
                <label htmlFor="quantity">Quantity</label>
                <input
                  id="quantity"
                  name="quantity"
                  className="field"
                  type="number"
                  min={1}
                  value={quantity}
                  onChange={(e) => {
                    const v = Number(e.target.value || 1);
                    setQuantity(Number.isNaN(v) ? 1 : Math.max(1, Math.floor(v)));
                  }}
                />
              </div>

              <div style={{ marginBottom: 12 }}>
                <label htmlFor="deliveryMethod">Delivery method</label>
                <select id="deliveryMethod" name="deliveryMethod" className="select" value={deliveryMethod} onChange={(e) => setDeliveryMethod(e.target.value as any)}>
                  <option value="room">To room</option>
                  <option value="pickup">Pickup</option>
                </select>
              </div>

              <div style={{ marginBottom: 12 }}>
                <label htmlFor="mealType">Meal type (optional)</label>
                <select id="mealType" name="mealType" className="select" value={mealType} onChange={(e) => setMealType(e.target.value as any)}>
                  <option value="">-- Choose meal type --</option>
                  <option value="breakfast">Breakfast</option>
                  <option value="lunch">Lunch</option>
                  <option value="dinner">Dinner</option>
                </select>
              </div>

              <div style={{ marginBottom: 12 }}>
                <label htmlFor="notes">Notes</label>
                <textarea id="notes" name="notes" className="field" value={notes} onChange={(e) => setNotes(e.target.value)} placeholder="e.g. No salt" />
              </div>

              <div style={{ marginBottom: 12 }}>
                <label htmlFor="totalPrice">Total price</label>
                <input id="totalPrice" name="totalPrice" className="field" type="text" value={formatCurrency(totalPrice, meal.currency)} readOnly />
              </div>

              {error && <div style={{ color: "#B00020", fontWeight: 800, marginBottom: 8 }}>{error}</div>}

              {/* hidden native submit so Enter works on inputs */}
              <button type="submit" style={{ display: "none" }} aria-hidden />
            </form>
          </div>

          <div className="actions">
            <button className="btn btn-secondary" onClick={() => resetAndClose()} type="button">Cancel</button>
            <button
              className="btn btn-primary"
              onClick={() => handleSubmit()}
              type="button"
              disabled={submitting || !meal.isAvailable}
              title={meal.isAvailable ? "Confirm order" : "Unavailable"}
            >
              {submitting ? "Processing..." : meal.isAvailable ? "Confirm Order" : "Unavailable"}
            </button>
          </div>
        </div>
      </div>

      {/* Confirmation modal (improved) */}
      {showConfirm && (
        <div className="res-root" role="presentation" aria-hidden={false} onMouseDown={(e) => e.stopPropagation()}>
          <div className="overlay-card" role="dialog" aria-modal="true" aria-labelledby="confirmTitle" onClick={(e) => e.stopPropagation()}>
            <div style={{ display: "flex", gap: 14, alignItems: "center" }}>
              <DecorativePlate size={64} />
              <div style={{ flex: 1 }}>
                <h3 id="confirmTitle" style={{ margin: 0, fontSize: 18, color: "#111827" }}>Confirm Order</h3>
                <div style={{ marginTop: 6, color: "#6B7280", fontSize: 13 }}>Please review the order details before sending.</div>
              </div>
            </div>

            <div style={{ marginTop: 12, display: "flex", gap: 12 }}>
              <div className="confirm-details" style={{ flex: 1 }}>
{`Name: ${fullName || "—"}
Email: ${email || "—"}
Dish: ${meal.name}
Quantity: ${quantity}
Delivery: ${deliveryMethod === "room" ? "To room" : "Pickup"}
Meal type: ${mealType || "—"}
Notes: ${notes || "—"}
Total: ${formatCurrency(totalPrice, meal.currency)}`}
              </div>
            </div>

            <div style={{ marginTop: 14, display: "flex", gap: 8, justifyContent: "flex-end" }}>
              <button className="sub-btn" style={{ padding: "10px 12px", borderRadius: 8, border: "1px solid rgba(55,65,81,0.06)", background: "transparent", cursor: "pointer" }} onClick={() => setShowConfirm(false)}>Cancel</button>
              <button className="sub-btn" style={{ padding: "10px 12px", borderRadius: 8, background: "linear-gradient(90deg,#FF7A59,#FF3B6C)", color: "#fff", fontWeight: 800 }} onClick={() => confirmOrder()} disabled={submitting}>
                {submitting ? "Sending..." : "Send Order"}
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Success modal with animated checkmark */}
      {showSuccess && (
        <div className="res-root" role="presentation" onMouseDown={(e) => e.stopPropagation()}>
          <div className="overlay-card" role="dialog" aria-modal="true" aria-labelledby="successTitle" onClick={(e) => e.stopPropagation()}>
            <div className="success-panel">
              <AnimatedCheck size={96} />
              <div style={{ fontWeight: 900, color: "#065F46", fontSize: 18 }}>Order Sent Successfully!</div>
              <div style={{ color: "#374151", fontSize: 14 }}>Thank you — your order has been received by LALLA FORTUNE.</div>

              <div style={{ marginTop: 10, width: "100%" }}>
                <button className="btn btn-primary" style={{ width: "100%" }} onClick={() => { setShowSuccess(false); resetAndClose(); }}>
                  Done
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </>,
    portal
  );
}