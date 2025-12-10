"use client";

/*
  HotelServices.tsx
  - Updated per request: removed the navigation bar, removed the hero section,
    and removed the footer "Ready to book your experience?" CTA section.
  - Retains: premium, full-width service sections, floating filter bar, booking modal,
    inline validation (no external form/validation), Framer Motion animations and lucide icons.
  - Images use plain <img> tags (no next/image).
*/

import React, { useEffect, useMemo, useRef, useState } from "react";
import { Heart, Coffee, Activity, MapPin, Users, Check } from "lucide-react";
import { motion, useScroll, useTransform } from "framer-motion";
import type { Variants } from "framer-motion";

/* ----------------------------- Type Definitions ---------------------------- */

export interface ServiceFeature {
  id: string;
  label: string;
  icon?: React.ReactNode;
}

export interface Service {
  id: string;
  title: string;
  description: string;
  imageUrl: string;
  icon?: React.ReactNode;
  features: ServiceFeature[];
  category?: string;
}

export interface BookingRequest {
  fullName: string;
  guests: number;
  serviceId: string;
  date: string; // ISO date
  time: string; // hh:mm
  notes?: string;
}

/* ----------------------------- Static Data -------------------------------- */

const SERVICES: Service[] = [
  {
    id: "spa-wellness",
    title: "Spa & Wellness",
    description:
      "Rejuvenate body and mind with our bespoke spa experiences — from thermal rituals to signature massages tailored by expert therapists.",
    imageUrl:
      "https://images.unsplash.com/photo-1556228720-6a2da5dcd3c7?auto=format&fit=crop&w=2000&q=80",
    icon: <Heart className="w-6 h-6 text-rose-500" aria-hidden />,
    category: "Wellness",
    features: [
      { id: "f1", label: "Signature Massages", icon: <Heart className="w-4 h-4 text-rose-400" /> },
      { id: "f2", label: "Holistic Treatments", icon: <Users className="w-4 h-4 text-indigo-400" /> },
      { id: "f3", label: "Thermal Suite", icon: <Activity className="w-4 h-4 text-amber-400" /> },
    ],
  },
  {
    id: "restaurants-dining",
    title: "Restaurants & Dining",
    description:
      "An exceptional culinary journey across seasonal menus, chef-led tasting experiences, and curated wine lists in elegant surroundings.",
    imageUrl:
      "https://images.unsplash.com/photo-1544025162-d76694265947?auto=format&fit=crop&w=2000&q=80",
    icon: <Coffee className="w-6 h-6 text-amber-600" aria-hidden />,
    category: "Dining",
    features: [
      { id: "f4", label: "Chef's Tasting Menu", icon: <Coffee className="w-4 h-4 text-amber-400" /> },
      { id: "f5", label: "Private Dining", icon: <Users className="w-4 h-4 text-slate-400" /> },
      { id: "f6", label: "Rooftop Bar", icon: <Activity className="w-4 h-4 text-pink-400" /> },
    ],
  },
  {
    id: "fitness-center",
    title: "Fitness Center",
    description:
      "State-of-the-art fitness facilities, personal training and wellness coaching to maintain your routine or kickstart a healthier lifestyle.",
    imageUrl:
      "https://images.unsplash.com/photo-1554284126-aa88f22d8c33?auto=format&fit=crop&w=2000&q=80",
    icon: <Activity className="w-6 h-6 text-emerald-500" aria-hidden />,
    category: "Fitness",
    features: [
      { id: "f7", label: "Personal Training", icon: <Users className="w-4 h-4 text-emerald-400" /> },
      { id: "f8", label: "Cardio & Strength", icon: <Activity className="w-4 h-4 text-indigo-400" /> },
      { id: "f9", label: "Yoga Studio", icon: <Heart className="w-4 h-4 text-rose-400" /> },
    ],
  },
  {
    id: "activities-tours",
    title: "Activities & Tours",
    description:
      "Curated local experiences: cultural tours, outdoor adventures, and bespoke excursions designed for discovery and relaxation.",
    imageUrl:
      "https://images.unsplash.com/photo-1500530855697-b586d89ba3ee?auto=format&fit=crop&w=2000&q=80",
    icon: <MapPin className="w-6 h-6 text-sky-500" aria-hidden />,
    category: "Experiences",
    features: [
      { id: "f10", label: "Guided Tours", icon: <MapPin className="w-4 h-4 text-sky-400" /> },
      { id: "f11", label: "Outdoor Adventures", icon: <Activity className="w-4 h-4 text-amber-400" /> },
      { id: "f12", label: "Family Activities", icon: <Users className="w-4 h-4 text-indigo-400" /> },
    ],
  },
];

/* ----------------------------- Utilities ---------------------------------- */

// Mock asynchronous booking creation
async function createBooking(req: BookingRequest): Promise<{ success: true; id: string }> {
  return new Promise((resolve) => {
    setTimeout(() => {
      resolve({ success: true, id: "bk_" + Math.random().toString(36).slice(2, 9) });
    }, 1100);
  });
}

/* ----------------------------- Simple Validation -------------------------- */

function validateBooking(values: Partial<BookingRequest>) {
  const errors: Partial<Record<keyof BookingRequest, string>> = {};




  if (!values.fullName || values.fullName.trim().length < 2) {
    errors.fullName = "Please enter at least 2 characters for your name.";
  }

  if (values.guests === undefined || values.guests === null || Number.isNaN(values.guests)) {
    errors.guests = "Number of guests is required.";
  } else {
    const g = Number(values.guests);
    if (!Number.isInteger(g) || g < 1) errors.guests = "At least 1 guest required.";
    if (g > 20) errors.guests = "Maximum 20 guests allowed.";
  }

  if (!values.serviceId) {
    errors.serviceId = "Please select a service.";
  }

  if (!values.date || Number.isNaN(Date.parse(values.date))) {
    errors.date = "Please select a valid date.";
  } else {
    const day = new Date(values.date);
    const today = new Date();
    today.setHours(0, 0, 0, 0);
    if (day < today) {
      errors.date = "Date cannot be in the past.";
    }
  }

  if (!values.time || values.time.trim().length < 3) {
    errors.time = "Please select a time.";
  }

  if (values.notes && values.notes.length > 500) {
    errors.notes = "Notes must be 500 characters or fewer.";
  }

  return errors;
}

/* ----------------------------- Small UI Bits ------------------------------- */

function Toast({ message, onClose }: { message: string; onClose: () => void }) {
  useEffect(() => {
    const t = setTimeout(onClose, 3500);
    return () => clearTimeout(t);
  }, [onClose]);

  return (
    <div
      role="status"
      aria-live="polite"
      className="fixed right-6 bottom-6 z-50 bg-emerald-600 text-white px-4 py-3 rounded-lg shadow-lg flex items-center gap-3"
    >
      <Check className="w-5 h-5" />
      <div className="text-sm">{message}</div>
    </div>
  );
}

/* ----------------------------- Booking Modal ------------------------------- */

function BookingModal({
  open,
  onClose,
  defaultServiceId,
  onSuccess,
}: {
  open: boolean;
  onClose: () => void;
  defaultServiceId?: string;
  onSuccess?: (msg: string) => void;
}) {
  const [fullName, setFullName] = useState("");
  const [guests, setGuests] = useState<number>(1);
  const [serviceId, setServiceId] = useState<string>(defaultServiceId ?? "");
  const [date, setDate] = useState<string>("");
  const [time, setTime] = useState<string>("");
  const [notes, setNotes] = useState<string>("");

  const [errors, setErrors] = useState<Partial<Record<keyof BookingRequest, string>>>({});
  const [loading, setLoading] = useState(false);
  const [toastMessage, setToastMessage] = useState<string | null>(null);

  useEffect(() => {
    if (defaultServiceId) setServiceId(defaultServiceId);
  }, [defaultServiceId]);

  useEffect(() => {
    function onKey(e: KeyboardEvent) {
      if (e.key === "Escape") onClose();
    }
    if (open) window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [open, onClose]);

  useEffect(() => {
    if (toastMessage) {
      const t = setTimeout(() => setToastMessage(null), 3000);
      return () => clearTimeout(t);
    }
  }, [toastMessage]);

  if (!open) return null;

  const resetForm = () => {
    setFullName("");
    setGuests(1);
    setServiceId(defaultServiceId ?? "");
    setDate("");
    setTime("");
    setNotes("");
    setErrors({});
  };

  const handleSubmit = async (e?: React.FormEvent) => {
    e?.preventDefault();
    const values: Partial<BookingRequest> = { fullName, guests, serviceId, date, time, notes };
    const vErrors = validateBooking(values);
    setErrors(vErrors);
    if (Object.keys(vErrors).length > 0) return;

    setLoading(true);
    try {
      await createBooking(values as BookingRequest);
      setToastMessage("Booking confirmed — check your email for details.");
      onSuccess?.("Booking confirmed — check your email for details.");
      resetForm();
      setTimeout(() => onClose(), 800);
    } catch {
      alert("Failed to create booking. Please try again.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <>
      <motion.div
        className="fixed inset-0 bg-black/50 z-40"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        onClick={onClose}
        aria-hidden
      />

      <motion.div
        role="dialog"
        aria-modal="true"
        aria-label="Book a service"
        className="fixed inset-0 z-50 flex items-center justify-center p-4"
        initial={{ opacity: 0, y: 12 }}
        animate={{ opacity: 1, y: 0 }}
      >
        <div className="w-full max-w-2xl bg-white rounded-2xl shadow-xl overflow-hidden">
          <header className="flex items-center justify-between px-6 py-4 border-b">
            <div>
              <h3 className="text-lg font-semibold">Book Service</h3>
              <p className="text-sm text-slate-500">Reserve a spot for any of our premium services</p>
            </div>
            <button onClick={onClose} aria-label="Close booking dialog" className="text-slate-600 hover:text-slate-800">
              ✕
            </button>
          </header>

          <form onSubmit={(e) => handleSubmit(e)} className="p-6 grid grid-cols-1 gap-4">
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <label className="flex flex-col">
                <span className="text-sm font-medium text-slate-700">Full Name</span>
                <input
                  value={fullName}
                  onChange={(ev) => setFullName(ev.target.value)}
                  className="mt-2 p-3 rounded-md border border-slate-200 focus:outline-none focus:ring-2 focus:ring-indigo-400"
                  placeholder="Jane Doe"
                />
                {errors.fullName && <span className="text-sm text-rose-600 mt-1">{errors.fullName}</span>}
              </label>

              <label className="flex flex-col">
                <span className="text-sm font-medium text-slate-700">Number of Guests</span>
                <input
                  value={String(guests)}
                  onChange={(ev) => setGuests(Number(ev.target.value))}
                  type="number"
                  min={1}
                  max={20}
                  className="mt-2 p-3 rounded-md border border-slate-200 focus:outline-none focus:ring-2 focus:ring-indigo-400"
                />
                {errors.guests && <span className="text-sm text-rose-600 mt-1">{errors.guests}</span>}
              </label>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
              <label className="flex flex-col col-span-1 sm:col-span-2">
                <span className="text-sm font-medium text-slate-700">Service</span>
                <select
                  value={serviceId}
                  onChange={(ev) => setServiceId(ev.target.value)}
                  className="mt-2 p-3 rounded-md border border-slate-200 focus:outline-none focus:ring-2 focus:ring-indigo-400"
                >
                  <option value="">Choose a service</option>
                  {SERVICES.map((s) => (
                    <option key={s.id} value={s.id}>
                      {s.title}
                    </option>
                  ))}
                </select>
                {errors.serviceId && <span className="text-sm text-rose-600 mt-1">{errors.serviceId}</span>}
              </label>

              <label className="flex flex-col">
                <span className="text-sm font-medium text-slate-700">Date</span>
                <input
                  type="date"
                  value={date}
                  onChange={(ev) => setDate(ev.target.value)}
                  className="mt-2 p-3 rounded-md border border-slate-200 focus:outline-none focus:ring-2 focus:ring-indigo-400"
                />
                {errors.date && <span className="text-sm text-rose-600 mt-1">{errors.date}</span>}
              </label>

              <label className="flex flex-col">
                <span className="text-sm font-medium text-slate-700">Time</span>
                <input
                  type="time"
                  value={time}
                  onChange={(ev) => setTime(ev.target.value)}
                  className="mt-2 p-3 rounded-md border border-slate-200 focus:outline-none focus:ring-2 focus:ring-indigo-400"
                />
                {errors.time && <span className="text-sm text-rose-600 mt-1">{errors.time}</span>}
              </label>
            </div>

            <label className="flex flex-col">
              <span className="text-sm font-medium text-slate-700">Notes</span>
              <textarea
                value={notes}
                onChange={(ev) => setNotes(ev.target.value)}
                rows={3}
                className="mt-2 p-3 rounded-md border border-slate-200 focus:outline-none focus:ring-2 focus:ring-indigo-400"
                placeholder="Any preferences or details we should know"
              />
              {errors.notes && <span className="text-sm text-rose-600 mt-1">{errors.notes}</span>}
            </label>

            <div className="flex items-center justify-end gap-3 mt-2">
              <button
                type="button"
                onClick={() => {
                  resetForm();
                  onClose();
                }}
                className="px-4 py-2 rounded-md text-sm bg-slate-100 hover:bg-slate-200"
              >
                Cancel
              </button>
              <button
                type="submit"
                disabled={loading}
                className="px-5 py-2 rounded-md bg-indigo-600 text-white text-sm hover:scale-[1.01] transition-transform shadow"
              >
                {loading ? "Confirming..." : "Confirm Booking"}
              </button>
            </div>
          </form>
        </div>
      </motion.div>

      {toastMessage && <Toast message={toastMessage} onClose={() => setToastMessage(null)} />}
    </>
  );
}

/* ----------------------------- Main Page Component ------------------------- */

export default function HotelServices() {


  // Detect dark mode dynamically
  const [darkMode, setDarkMode] = useState(document.documentElement.classList.contains("dark"));

  useEffect(() => {
    const observer = new MutationObserver(() => {
      setDarkMode(document.documentElement.classList.contains("dark"));
    });
    observer.observe(document.documentElement, { attributes: true, attributeFilter: ["class"] });
    return () => observer.disconnect();
  }, []);

  // Filter + booking state
  const [filter, setFilter] = useState<string>("All");
  const [openBooking, setOpenBooking] = useState(false);
  const [bookingDefaultService, setBookingDefaultService] = useState<string | undefined>(undefined);
  const [successMessage, setSuccessMessage] = useState<string | null>(null);

  // Scroll progress (displayed at top)
  const { scrollYProgress } = useScroll();
  const progress = useTransform(scrollYProgress, [0, 1], ["0%", "100%"]);

  // refs for each service section (used for subtle UI interactions)
  const sectionRefs = useRef<Record<string, HTMLElement | null>>({});

  // filtering
  const servicesByFilter = useMemo(() => {
    if (filter === "All") return SERVICES;
    return SERVICES.filter((s) => s.category === filter);
  }, [filter]);

  const categories = useMemo(() => {
    const set = new Set(SERVICES.map((s) => s.category ?? "Other"));
    return ["All", ...Array.from(set)];
  }, []);

  const reveal: Variants = {
    hidden: { opacity: 0, y: 20 },
    show: {
        opacity: 1,
        y: 0,
        transition: {
        duration: 0.6,
        ease: [0.25, 0.1, 0.25, 1]
        }
    }
    };


  const openBookingFor = (serviceId?: string) => {
    setBookingDefaultService(serviceId);
    setOpenBooking(true);
  };

  useEffect(() => {
    if (successMessage) {
      const t = setTimeout(() => setSuccessMessage(null), 4000);
      return () => clearTimeout(t);
    }
  }, [successMessage]);

  return (
    <main
  className={`min-h-screen transition-colors duration-300 ${
      darkMode ? "bg-gray-900 text-gray-100" : "bg-white text-slate-800"
    }`}
  >

      {/* Scroll progress indicator */}
      <motion.div
        className="fixed top-0 left-0 right-0 h-1 z-50 bg-transparent"
        style={{ pointerEvents: "none" }}
      >
        <motion.div
          className="h-1 bg-gradient-to-r from-indigo-500 via-emerald-400 to-rose-400"
          style={{ width: progress }}
        />
      </motion.div>

      {/* Floating Filter Bar (kept) */}
      <div className="fixed right-6 bottom-8 z-40">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className={`backdrop-blur-md px-3 py-2 rounded-full border shadow-md flex items-center gap-2 transition-colors duration-300 ${
            darkMode
              ? "bg-gray-800/90 text-gray-200 border-gray-700"
              : "bg-white/90 text-slate-700 border-slate-200"
          }`}
          role="toolbar"
          aria-label="Filter services"
        >
          <span className="text-sm text-slate-600 font-medium">Filter</span>
          <div className="flex items-center gap-1">
            {categories.map((c) => (
              <button
                key={c}
                onClick={() => setFilter(c)}
                className={`text-sm px-3 py-1 rounded-full ${filter === c ? "bg-indigo-600 text-white" : "text-slate-700"}`}
                aria-pressed={filter === c}
              >
                {c}
              </button>
            ))}
          </div>
        </motion.div>
      </div>

      {/* Services List (primary content) */}
      <section className="max-w-7xl mx-auto px-6 py-12 space-y-20">
        {servicesByFilter.map((service, idx) => {
          const isImageLeft = idx % 2 === 0;
          return (
            <section
              key={service.id}
              ref={(el) => {
                sectionRefs.current[service.id] = el || null;
                }}

              data-id={service.id}
              aria-labelledby={`${service.id}-title`}
              className="w-full"
            >
              <div className="flex flex-col lg:flex-row items-stretch gap-8">
                {/* Image pane */}
                <motion.div
                  className={`relative flex-1 overflow-hidden rounded-3xl shadow-lg ${isImageLeft ? "lg:order-1" : "lg:order-2"}`}
                  initial="hidden"
                  whileInView="show"
                  viewport={{ once: true, amount: 0.25 }}
                  variants={reveal}
                >
                  <div className="absolute inset-0 transform-gpu hover:scale-[1.02] transition-transform duration-700">
                    <img
                      src={service.imageUrl}
                      alt={service.title}
                      className="object-cover w-full h-80 md:h-[38rem] lg:h-full"
                    />
                    <div className="absolute inset-0 bg-gradient-to-b from-transparent via-black/10 to-black/40" />
                  </div>
                </motion.div>

                {/* Text pane */}
                <motion.div
                  className={`flex-1 flex flex-col justify-center py-6 lg:py-12 ${isImageLeft ? "lg:pl-12" : "lg:pr-12"}`}
                  initial={{ opacity: 0, x: isImageLeft ? 40 : -40 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true, amount: 0.3 }}
                  transition={{ duration: 0.7 }}
                >
                  <div className="flex items-center gap-3 mb-3">
                    <div className="bg-gradient-to-br from-indigo-50 to-rose-50 p-3 rounded-xl shadow-sm">{service.icon}</div>
                    <div>
                      <h2 id={`${service.id}-title`} className="text-2xl md:text-3xl font-bold">
                        {service.title}
                      </h2>
                      <p className="text-sm text-slate-500 mt-1">{service.category}</p>
                    </div>
                  </div>

                  <p
                      className={`mt-4 text-lg leading-relaxed transition-colors duration-300 ${
                        darkMode ? "text-gray-200" : "text-gray-800"
                      }`}
                    >
                      {service.description}
                  </p>


                  <ul className="mt-6 grid grid-cols-1 sm:grid-cols-2 gap-3">
                    {service.features.map((f) => (
                      <li key={f.id} className="flex items-start gap-3">
                        <span className={`p-2 rounded-md text-indigo-600 ${darkMode ? "bg-gray-800" : "bg-slate-50"}`}>{f.icon}</span>
                        <div>
                          <div className="font-medium">{f.label}</div>
                          <div className="text-sm text-slate-500">Included in your experience</div>
                        </div>
                      </li>
                    ))}
                  </ul>

                  <div className="mt-8 flex items-center gap-4">
                    <button
                      onClick={() => openBookingFor(service.id)}
                      className={`px-5 py-3 rounded-md font-semibold shadow hover:scale-[1.01] transition-transform ${
                        darkMode ? "bg-indigo-500 text-white" : "bg-indigo-600 text-white"
                      }`}
                    >
                      Book Service
                    </button>


                    <button
                      onClick={() => {
                        const el = sectionRefs.current[service.id];
                        if (el) el.classList.add("ring-4", "ring-indigo-100");
                        setTimeout(() => el && el.classList.remove("ring-4", "ring-indigo-100"), 700);
                      }}
                      className="px-4 py-2 rounded-md border border-slate-200 text-sm"
                    >
                      Learn More
                    </button>
                  </div>
                </motion.div>
              </div>
            </section>
          );
        })}
      </section>

      {/* Booking Modal */}
      <BookingModal
        open={openBooking}
        onClose={() => setOpenBooking(false)}
        defaultServiceId={bookingDefaultService}
        onSuccess={(msg) => setSuccessMessage(msg)}
      />

      {/* Page-level success toast */}
      {successMessage && <Toast message={successMessage} onClose={() => setSuccessMessage(null)} />}
    </main>
  );
}