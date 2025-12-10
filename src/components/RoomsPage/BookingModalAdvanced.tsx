// BookingModalAdvanced.tsx
import React, { useMemo, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import SuccessBooking from "../SuccessBooking";
import { useNavigate } from "react-router-dom";

import {
  X,
  CalendarDays,
  Users,
  Mail,
  User,
  CheckCircle2,
  Sparkles,
  MapPin,
  Phone,
  Bed,
  Globe,
  CreditCard,
  Airplay,      // بديل Airplane
  UserCheck,    // بديل IdentificationBadge
  Briefcase     // بديل SuitcaseRolling
} from "lucide-react";

import { Room } from "./data";

/**
 * Notes:
 * - Make sure Tailwind is configured in the project.
 * - You can tweak image URLs below to your assets or an API.
 */

const formatCurrency = (n: number) =>
  new Intl.NumberFormat("en-US", {
    style: "currency",
    currency: "USD",
    maximumFractionDigits: 0,
  }).format(n);

type DocType = "passport" | "id" | "other";
type Lang = "en" | "fr" | "ar" | "es";

interface Props {
  room: Room;
  nights: number;
  guestCount: number;
  onClose: () => void;
  onConfirm: (payload: any) => void; // payload contains booking data
  setNights: (n: number) => void;
  setGuestCount: (n: number) => void;
}

export default function BookingModalAdvanced({
  room,
  nights,
  guestCount,
  onClose,
  onConfirm,
  setNights,
  setGuestCount,
}: Props) {
  const [step, setStep] = useState(1);
  const navigate = useNavigate();


  // Alerts + Loading
  const [loading, setLoading] = useState(false);
  const [successMsg, setSuccessMsg] = useState("");
  const [errorMsg, setErrorMsg] = useState("");
  const [warningMsg, setWarningMsg] = useState("");

  const [showSuccess, setShowSuccess] = useState(false);
  const [successData, setSuccessData] = useState<any>(null);



  // Guest info
  const [name, setName] = useState("");
  const [phone, setPhone] = useState("");
  const [email, setEmail] = useState("");
  const [docType, setDocType] = useState<DocType>("passport");
  const [docNumber, setDocNumber] = useState("");

  // Dates
  const [checkIn, setCheckIn] = useState<string>(""); // yyyy-mm-dd
  const [checkOut, setCheckOut] = useState<string>("");

  // Extras
  const [extraChildBed, setExtraChildBed] = useState(false);
  const [earlyCheckin, setEarlyCheckin] = useState(false);
  const [airportTransfer, setAirportTransfer] = useState(false);
  const [specialNotes, setSpecialNotes] = useState("");

  // Country / language
  const [country, setCountry] = useState("ma"); // ISO lower-case code for flagcdn
  const [language, setLanguage] = useState<Lang>("en");

  // Payment placeholder
  const [cardName, setCardName] = useState("");
  const [cardLast4, setCardLast4] = useState(""); // For demo only

  // Images carousel (sample ultra-lux images from unsplash)
  const IMAGES = [
    "/images/employees/user1.webp",
    "/images/rooms/hot1.webp",
    "/images/lounge/lounge6.webp",
  ];

  // Pricing logic
  const extrasPrice = useMemo(() => {
    let extras = 0;
    if (extraChildBed) extras += 25 * nights;
    if (earlyCheckin) extras += 40;
    if (airportTransfer) extras += 60;
    return extras;
  }, [extraChildBed, earlyCheckin, airportTransfer, nights]);

  const roomTotal = room.price * nights;
  const taxes = Math.round((roomTotal + extrasPrice) * 0.12); // 12% tax
  const grandTotal = roomTotal + extrasPrice + taxes;

  // Validation for steps
  const canProceed = useMemo(() => {
    if (step === 1) {
      // date & basic counts
      return (
        nights > 0 &&
        guestCount > 0 &&
        checkIn !== "" &&
        checkOut !== "" &&
        new Date(checkOut) > new Date(checkIn)
      );
    }
    if (step === 2) {
      // guest info
      return (
        name.trim().length > 2 &&
        /^\+?[0-9\-\s]{7,20}$/.test(phone) &&
        /.+@.+\..+/.test(email) &&
        docNumber.trim().length > 3
      );
    }
    if (step === 3) {
      // extras ok always
      return true;
    }
    if (step === 4) {
      // payment demo
      return cardName.trim().length > 2 && /^\d{4}$/.test(cardLast4);
    }
    return true;
  }, [
    step,
    nights,
    guestCount,
    checkIn,
    checkOut,
    name,
    phone,
    email,
    docNumber,
    cardName,
    cardLast4,
  ]);

  // Country list for selector (small subset)
  const COUNTRIES = [
    { code: "ma", name: "Morocco" },
    { code: "fr", name: "France" },
    { code: "us", name: "United States" },
    { code: "gb", name: "United Kingdom" },
    { code: "es", name: "Spain" },
  ];

  const handleConfirm = async () => {
  setLoading(true);
  setErrorMsg("");
  setSuccessMsg("");
  setWarningMsg("");

  const payload = {
    client: {
      full_name: name,
      email: email,
      phone: phone,
      nationality: country,
      preferred_language: language,
      passport: docType === "passport" ? docNumber : "",
      id_card_number: docType === "id" ? docNumber : ""
    },
    checkin: `${checkIn}T15:00:00`,
    checkout: `${checkOut}T12:00:00`,
    guests: guestCount,
    room_type: room.type,
    room_number: room.number,
    requests: specialNotes,
    notes: specialNotes,
    payment_method: "arrival"
  };

try {
  const response = await fetch("http://127.0.0.1:8000/api/bookings/", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(payload),
  });

  if (!response.ok) {
    const errorBody = await response.json().catch(() => null);
    setErrorMsg("❌ خطأ أثناء تأكيد الحجز: " +
      (errorBody?.detail || JSON.stringify(errorBody) || "Unknown error"));
    setLoading(false);
    return;
  }

  const data = await response.json();
  console.log("📌 FULL BOOKING RESPONSE:", data);
  alert(JSON.stringify(data, null, 2));


  // 🔥 الانتقال لصفحة النجاح
  navigate("/booking-success", {
    state: { bookingData: data },
  });

  // 🔥 إغلاق المودال
  onClose();

} catch (err) {
  setErrorMsg("❌ تعذر الاتصال بالخادم. تأكد من تشغيل الباك.");
}

setLoading(false);
  };



  return (
    <AnimatePresence mode="wait">
      <motion.div
        className="fixed inset-0 z-[999] flex items-center justify-center p-4"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0 }}
      >
        {/* Backdrop */}
        <div
          className="absolute inset-0 bg-gradient-to-tr from-black/50 to-black/30 backdrop-blur-md"
          onClick={onClose}
        />

        {/* Modal */}
        <motion.div
          role="dialog"
          aria-modal="true"
          initial={{ y: 30, opacity: 0, scale: 0.98 }}
          animate={{ y: 0, opacity: 1, scale: 1 }}
          exit={{ y: 30, opacity: 0, scale: 0.98 }}
          transition={{ type: "spring", stiffness: 140, damping: 18 }}
          className="relative w-full max-w-5xl bg-white/95 rounded-3xl shadow-2xl overflow-hidden grid lg:grid-cols-2"
        >
          {/* Left: Image carousel + parallax */}
          <div className="relative h-96 lg:h-full bg-black">
            <motion.div
              className="absolute inset-0"
              initial={{ opacity: 0.9 }}
              animate={{ opacity: 1 }}
            >
              {/* Simple carousel (click to cycle) */}
              <Carousel images={IMAGES} />
            </motion.div>

            <div className="absolute left-4 bottom-6 bg-gradient-to-r from-black/60 to-transparent px-4 py-3 rounded-xl text-white">
              <h3 className="text-2xl font-serif">{room.title}</h3>
              <p className="text-sm opacity-80">
                <MapPin className="inline-block w-4 h-4 mr-2" />
                {room.size} m² • {formatCurrency(room.price)} / night
              </p>
            </div>
          </div>

          {/* Right: Form steps */}
          <div className="p-6 lg:p-8 space-y-6">
            {/* header with close */}
            <div className="flex items-start justify-between">
              <div>
                <div className="text-xs text-[#7a6f4f] font-semibold flex items-center gap-2">
                  <Sparkles className="w-4 h-4" /> Luxury Booking
                </div>
                <div className="text-lg font-medium">{room.title}</div>
                <div className="text-sm text-gray-500">{formatCurrency(grandTotal)} est.</div>
              </div>

              <div className="flex items-center gap-2">
                <select
                  value={language}
                  onChange={(e) => setLanguage(e.target.value as Lang)}
                  className="text-sm bg-transparent border rounded-md px-3 py-1"
                >
                  <option value="en">English</option>
                  <option value="fr">Français</option>
                  <option value="ar">العربية</option>
                  <option value="es">Español</option>
                </select>
                <button
                  onClick={onClose}
                  className="p-2 rounded-full bg-white/70 hover:bg-white transition"
                  aria-label="Close"
                >
                  <X className="w-5 h-5" />
                </button>
              </div>

              

              

            </div>

            {errorMsg && (
              <div className="p-3 rounded-lg bg-red-100 text-red-800 border border-red-300 text-sm">
                {errorMsg}
              </div>
            )}

            {warningMsg && (
              <div className="p-3 rounded-lg bg-yellow-100 text-yellow-800 border border-yellow-300 text-sm">
                {warningMsg}
              </div>
            )}

            {successMsg && (
              <div className="p-3 rounded-lg bg-green-100 text-green-800 border border-green-300 text-sm">
                {successMsg}
              </div>
            )}


            {/* Progress */}
            <div>
              <div className="h-1 bg-gray-200 rounded-full overflow-hidden">
                <motion.div
                  className="h-full bg-gradient-to-r from-[#f7e9c0] to-[#bfae7a]"
                  style={{ width: `${((step - 1) / 3) * 100}%` }}
                  transition={{ duration: 0.35 }}
                />
              </div>
              <div className="flex justify-between text-xs text-gray-500 mt-2">
                <div>Details</div>
                <div>Guest Info</div>
                <div>Extras</div>
                <div>Payment</div>
              </div>
            </div>

            {/* Steps content */}
            <div className="min-h-[260px]">
              {step === 1 && (
                <motion.div
                  initial={{ opacity: 0, x: 20 }}
                  animate={{ opacity: 1, x: 0 }}
                  exit={{ opacity: 0, x: -20 }}
                  className="space-y-4"
                >
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                    <div>
                      <label className="text-sm font-medium">Check-in</label>
                      <div className="flex items-center gap-2 border-b pb-1">
                        <CalendarDays className="w-5 h-5 text-[#bfa764]" />
                        <input
                          type="date"
                          value={checkIn}
                          onChange={(e) => setCheckIn(e.target.value)}
                          className="w-full bg-transparent outline-none py-1"
                        />
                      </div>
                    </div>

                    <div>
                      <label className="text-sm font-medium">Check-out</label>
                      <div className="flex items-center gap-2 border-b pb-1">
                        <CalendarDays className="w-5 h-5 text-[#bfa764]" />
                        <input
                          type="date"
                          value={checkOut}
                          onChange={(e) => setCheckOut(e.target.value)}
                          className="w-full bg-transparent outline-none py-1"
                        />
                      </div>
                    </div>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                    <div>
                      <label className="text-sm font-medium">Nights</label>
                      <div className="flex items-center gap-2 border-b pb-1">
                        <Bed className="w-5 h-5" />
                        <input
                          type="number"
                          min={1}
                          value={nights}
                          onChange={(e) => setNights(Math.max(1, Number(e.target.value)))}
                          className="w-full bg-transparent outline-none py-1"
                        />
                      </div>
                    </div>

                    <div>
                      <label className="text-sm font-medium">Guests</label>
                      <div className="flex items-center gap-2 border-b pb-1">
                        <Users className="w-5 h-5" />
                        <input
                          type="number"
                          min={1}
                          value={guestCount}
                          onChange={(e) => setGuestCount(Math.max(1, Number(e.target.value)))}
                          className="w-full bg-transparent outline-none py-1"
                        />
                      </div>
                    </div>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                    <div>
                      <label className="text-sm font-medium">Country</label>
                      <div className="flex items-center gap-2 border-b pb-1">
                        <img
                          src={`https://flagcdn.com/w20/${country}.png`}
                          alt={country}
                          className="w-5 h-4 object-cover"
                        />
                        <select
                          value={country}
                          onChange={(e) => setCountry(e.target.value)}
                          className="bg-transparent outline-none py-1"
                        >
                          {COUNTRIES.map((c) => (
                            <option key={c.code} value={c.code}>
                              {c.name}
                            </option>
                          ))}
                        </select>
                      </div>
                    </div>

                    <div>
                      <label className="text-sm font-medium">Preferred Arrival Time (optional)</label>
                      <div className="flex items-center gap-2 border-b pb-1">
                        <Airplay className="w-5 h-5" />
                        <input type="time" className="w-full bg-transparent outline-none py-1" />
                      </div>
                    </div>
                  </div>
                </motion.div>
              )}

              {step === 2 && (
                <motion.div
                  initial={{ opacity: 0, x: 20 }}
                  animate={{ opacity: 1, x: 0 }}
                  exit={{ opacity: 0, x: -20 }}
                  className="space-y-4"
                >
                  <div className="grid grid-cols-1 gap-3">
                    <label className="text-sm font-medium">Full name</label>
                    <div className="flex items-center gap-2 border-b pb-1">
                      <User className="w-5 h-5" />
                      <input
                        value={name}
                        onChange={(e) => setName(e.target.value)}
                        className="w-full bg-transparent outline-none py-1"
                        placeholder="e.g. Amine El Khalfi"
                      />
                    </div>
                  </div>

                  <div className="grid sm:grid-cols-2 gap-3">
                    <div>
                      <label className="text-sm font-medium">Phone</label>
                      <div className="flex items-center gap-2 border-b pb-1">
                        <Phone className="w-5 h-5" />
                        <input
                          value={phone}
                          onChange={(e) => setPhone(e.target.value)}
                          className="w-full bg-transparent outline-none py-1"
                          placeholder="+212 6 xx xx xx xx"
                        />
                      </div>
                    </div>

                    <div>
                      <label className="text-sm font-medium">Email</label>
                      <div className="flex items-center gap-2 border-b pb-1">
                        <Mail className="w-5 h-5" />
                        <input
                          value={email}
                          onChange={(e) => setEmail(e.target.value)}
                          className="w-full bg-transparent outline-none py-1"
                          placeholder="you@luxmail.com"
                        />
                      </div>
                    </div>
                  </div>

                  <div className="grid sm:grid-cols-2 gap-3">
                    <div>
                      <label className="text-sm font-medium">Document Type</label>
                      <div className="flex items-center gap-2 border-b pb-1">
                        <UserCheck className="w-5 h-5" />
                        <select
                          value={docType}
                          onChange={(e) => setDocType(e.target.value as DocType)}
                          className="w-full bg-transparent outline-none py-1"
                        >
                          <option value="passport">Passport</option>
                          <option value="id">ID Card</option>
                          <option value="other">Other</option>
                        </select>
                      </div>
                    </div>

                    <div>
                      <label className="text-sm font-medium">Document Number</label>
                      <div className="flex items-center gap-2 border-b pb-1">
                        <Briefcase className="w-5 h-5" />
                        <input
                          value={docNumber}
                          onChange={(e) => setDocNumber(e.target.value)}
                          className="w-full bg-transparent outline-none py-1"
                          placeholder="e.g. P12345678"
                        />
                      </div>
                    </div>
                  </div>
                </motion.div>
              )}

              {step === 3 && (
                <motion.div
                  initial={{ opacity: 0, x: 20 }}
                  animate={{ opacity: 1, x: 0 }}
                  exit={{ opacity: 0, x: -20 }}
                  className="space-y-3"
                >
                  <div className="flex items-center justify-between">
                    <div>
                      <div className="text-sm font-medium">Special Requests</div>
                      <div className="text-xs text-gray-500">Allergies, celebrations, accessibility...</div>
                    </div>
                    <div className="text-sm font-semibold">{formatCurrency(extrasPrice)}</div>
                  </div>

                  <textarea
                    value={specialNotes}
                    onChange={(e) => setSpecialNotes(e.target.value)}
                    className="w-full min-h-[80px] bg-transparent border border-gray-100 rounded-md p-3 outline-none"
                    placeholder="e.g. Anniversary arrangement, low-alcohol minibar, gluten-free breakfast..."
                  />

                  <div className="grid sm:grid-cols-2 gap-3">
                    <label className="flex items-center gap-3 p-3 border rounded-lg hover:shadow">
                      <input
                        type="checkbox"
                        checked={extraChildBed}
                        onChange={(e) => setExtraChildBed(e.target.checked)}
                      />
                      <div className="flex items-center gap-2">
                        <Bed className="w-5 h-5" />
                        <div>
                          <div className="font-medium">Child Bed</div>
                          <div className="text-xs text-gray-500">+$25 / night</div>
                        </div>
                      </div>
                    </label>

                    <label className="flex items-center gap-3 p-3 border rounded-lg hover:shadow">
                      <input type="checkbox" checked={earlyCheckin} onChange={(e) => setEarlyCheckin(e.target.checked)} />
                      <div className="flex items-center gap-2">
                        <ClockIcon />
                        <div>
                          <div className="font-medium">Early Check-in</div>
                          <div className="text-xs text-gray-500">+$40 flat</div>
                        </div>
                      </div>
                    </label>

                    <label className="flex items-center gap-3 p-3 border rounded-lg hover:shadow">
                      <input type="checkbox" checked={airportTransfer} onChange={(e) => setAirportTransfer(e.target.checked)} />
                      <div className="flex items-center gap-2">
                        <Airplay className="w-5 h-5" />
                        <div>
                          <div className="font-medium">Airport Transfer</div>
                          <div className="text-xs text-gray-500">+$60 flat</div>
                        </div>
                      </div>
                    </label>

                    <label className="flex items-center gap-3 p-3 border rounded-lg hover:shadow">
                      <input type="checkbox" />
                      <div className="flex items-center gap-2">
                        <Globe className="w-5 h-5" />
                        <div>
                          <div className="font-medium">Request View</div>
                          <div className="text-xs text-gray-500">Sea / City / Mountain (subject to availability)</div>
                        </div>
                      </div>
                    </label>
                  </div>
                </motion.div>
              )}

              {step === 4 && (
                <motion.div
                  initial={{ opacity: 0, x: 20 }}
                  animate={{ opacity: 1, x: 0 }}
                  exit={{ opacity: 0, x: -20 }}
                  className="space-y-3"
                >
                  <div className="text-sm font-medium">Payment (demo)</div>
                  <div className="grid sm:grid-cols-2 gap-3">
                    <div>
                      <label className="text-xs text-gray-500">Card Holder</label>
                      <div className="flex items-center gap-2 border-b pb-1">
                        <CreditCard className="w-5 h-5" />
                        <input value={cardName} onChange={(e) => setCardName(e.target.value)} className="w-full bg-transparent outline-none py-1" placeholder="Name on card" />
                      </div>
                    </div>
                    <div>
                      <label className="text-xs text-gray-500">Card Last 4 (demo)</label>
                      <div className="flex items-center gap-2 border-b pb-1">
                        <input value={cardLast4} onChange={(e) => setCardLast4(e.target.value)} className="w-full bg-transparent outline-none py-1" placeholder="1234" />
                      </div>
                    </div>
                  </div>

                  <div className="p-3 border rounded-md bg-gray-50">
                    <div className="flex justify-between text-sm">
                      <span>Room ({nights} nights)</span>
                      <span>{formatCurrency(roomTotal)}</span>
                    </div>
                    <div className="flex justify-between text-sm">
                      <span>Extras</span>
                      <span>{formatCurrency(extrasPrice)}</span>
                    </div>
                    <div className="flex justify-between text-sm">
                      <span>Taxes (12%)</span>
                      <span>{formatCurrency(taxes)}</span>
                    </div>
                    <div className="flex justify-between text-base font-semibold mt-2">
                      <span>Total</span>
                      <span>{formatCurrency(grandTotal)}</span>
                    </div>
                  </div>
                </motion.div>
              )}
            </div>

            {/* Actions */}
            <div className="flex items-center gap-3">
              <button
                onClick={() => setStep((s) => Math.max(1, s - 1))}
                disabled={step === 1}
                className="px-4 py-2 rounded-xl bg-white border disabled:opacity-50"
              >
                Back
              </button>

              {step < 4 ? (
                <button
                  onClick={() => {
                    if (!canProceed) {
                      setWarningMsg("⚠️ الرجاء ملء جميع الحقول المطلوبة قبل المتابعة.");
                      return;
                    }
                    setWarningMsg("");
                    setStep((s) => Math.min(4, s + 1));
                  }}

                  disabled={!canProceed}
                  className="ml-auto px-6 py-2 rounded-xl bg-gradient-to-r from-[#e8d8ac] to-[#bfa764] font-semibold disabled:opacity-40"
                >
                  Continue
                </button>
              ) : (
                <button
                  onClick={handleConfirm}
                  disabled={!canProceed || loading}
                  className="ml-auto px-6 py-2 rounded-xl bg-gradient-to-r 
                            from-[#c9b47d] to-[#8f6f32] font-semibold text-white 
                            disabled:opacity-40 flex items-center gap-2"
                >
                  {loading ? (
                    <span className="animate-spin border-2 border-white border-t-transparent rounded-full w-5 h-5"></span>
                  ) : (
                    <CheckCircle2 className="w-5 h-5" />
                  )}
                  {loading ? "Processing..." : "Confirm & Reserve"}
                </button>

              )}
            </div>
          </div>
        </motion.div>
      </motion.div>
    </AnimatePresence>
  );
}

/* -------------------------
   Helper components below
   ------------------------- */

function ClockIcon() {
  return (
    <svg width="18" height="18" viewBox="0 0 24 24" fill="none" className="inline-block">
      <path d="M12 7v6l4 2" stroke="#7a6740" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round"/>
      <circle cx="12" cy="12" r="9" stroke="#7a6740" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round"/>
    </svg>
  );
}

function Carousel({ images }: { images: string[] }) {
  const [index, setIndex] = useState(0);
  const next = () => setIndex((i) => (i + 1) % images.length);
  const prev = () => setIndex((i) => (i - 1 + images.length) % images.length);

  return (
    <div className="h-full relative">
      <motion.img
        key={images[index]}
        src={images[index]}
        alt={`slide-${index}`}
        className="w-full h-full object-cover"
        initial={{ scale: 1.06 }}
        animate={{ scale: 1 }}
        transition={{ duration: 1.2 }}
      />
      <div className="absolute left-4 top-4 flex items-center gap-2">
        <button onClick={prev} className="p-2 bg-white/40 rounded-full hover:bg-white">
          ‹
        </button>
        <button onClick={next} className="p-2 bg-white/40 rounded-full hover:bg-white">
          ›
        </button>
      </div>
      <div className="absolute left-1/2 transform -translate-x-1/2 bottom-4 flex gap-2">
        {images.map((_, i) => (
          <button key={i} onClick={() => setIndex(i)} className={`w-2 h-2 rounded-full ${i === index ? "bg-white" : "bg-white/40"}`} />
        ))}
      </div>
    </div>
  );
}
