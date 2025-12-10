import React, { useState } from "react";
import { motion } from "framer-motion";
import { useLocation } from "react-router-dom";
import { useNavigate } from "react-router-dom";

import {
  CheckCircle2,
  Home,
  LogIn,
  Download,
  Sparkles,
  Star,
  Gift,
  ArrowRight,
  Copy,
} from "lucide-react";

interface SuccessProps {
  bookingId: string | number;
  onHome: () => void;
  onLogin: () => void;
}

export function SuccessBookingPageWrapper() {
  const location = useLocation();
  const booking = location.state?.bookingData;
  const navigate = useNavigate();


  return (
    <SuccessBooking
      bookingId={booking?.booking_reference}
      onHome={() => (window.location.href = "/")}
      onLogin={() => navigate("/login")}
    />
  );
}

export default function SuccessBooking({
  bookingId,
  onHome,
  onLogin,
}: SuccessProps) {
  const [copied, setCopied] = useState(false);

  const [downloading, setDownloading] = useState(false);


  // 📌 نسخ رقم الحجز
  const copyId = () => {
    navigator.clipboard.writeText(String(bookingId));
    setCopied(true);
    setTimeout(() => setCopied(false), 1500);
  };

  // 📌 تحميل بطاقة الحجز (ملف ZIP من Django)
  const downloadReceipt = async () => {
  if (!bookingId) {
    alert("Booking reference missing!");
    return;
  }

  if (downloading) return;

  setDownloading(true);

  try {
    const response = await fetch(
      `http://127.0.0.1:8000/download-receipt/${bookingId}/`,
      { method: "GET" }
    );

    if (!response.ok) {
      alert("Failed to download receipt.");
      setDownloading(false);
      return;
    }

    const blob = await response.blob();
    const url = window.URL.createObjectURL(blob);
    const a = document.createElement("a");

    a.href = url;
    a.download = `Hotel_Taj_Receipt_${bookingId}.zip`;
    document.body.appendChild(a);
    a.click();
    a.remove();

    window.URL.revokeObjectURL(url);
  } catch (err) {
    console.error("Error downloading:", err);
  }

  setDownloading(false);
};


  return (
    <div className="min-h-screen bg-gradient-to-br from-[#faf5e6] via-[#f1e4c8] to-[#e1d2b2] flex items-center justify-center p-6">

      {/* GOLD LIGHT EFFECT */}
      <div className="absolute w-96 h-96 bg-yellow-200 blur-[120px] opacity-20 rounded-full -top-10 -left-10"></div>
      <div className="absolute w-96 h-96 bg-yellow-300 blur-[160px] opacity-10 rounded-full -bottom-10 -right-10"></div>

      <motion.div
        initial={{ scale: 0.9, opacity: 0 }}
        animate={{ scale: 1, opacity: 1 }}
        transition={{ type: "spring", stiffness: 110, damping: 12 }}
        className="relative bg-white/80 backdrop-blur-xl shadow-[0_20px_60px_rgba(0,0,0,0.25)] rounded-3xl p-10 max-w-2xl w-full border border-[#d5c49a]"
      >
        {/* ICON */}
        <motion.div
          initial={{ rotate: -20 }}
          animate={{ rotate: 0 }}
          transition={{ duration: 0.5 }}
          className="flex justify-center"
        >
          <CheckCircle2 className="w-20 h-20 text-green-600 drop-shadow-2xl" />
        </motion.div>

        {/* TITLE */}
        <h1 className="text-center text-4xl font-serif mt-4 text-[#5a4a29]">
          Reservation Confirmed
        </h1>

        <p className="text-center text-[#6d6a60] mt-2 text-lg">
          Your luxury stay is officially booked.  
          We're excited to welcome you!
        </p>

        {/* BOOKING ID BOX */}
        <motion.div
          initial={{ y: 50, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          className="mt-6 bg-[#f7edd4] text-[#6b5a33] border border-[#d4c69a] rounded-2xl p-6 text-center shadow-inner relative"
        >
          <div className="text-sm opacity-70">Reservation ID</div>

          <div className="text-4xl font-bold tracking-wider mt-1">
            #{bookingId || "N/A"}
          </div>

          {/* COPY BUTTON */}
          <button
            onClick={copyId}
            className="absolute top-4 right-4 p-2 bg-white/70 border border-[#c9b98c] rounded-xl hover:bg-white transition flex items-center gap-1"
          >
            <Copy className="w-4 h-4 text-[#6b5a33]" />
          </button>

          {/* TOAST */}
          {copied && (
            <motion.div
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0 }}
              className="absolute -bottom-10 left-1/2 -translate-x-1/2 bg-[#6b5a33] text-white px-4 py-2 rounded-xl shadow-lg text-sm"
            >
              Copied!
            </motion.div>
          )}
        </motion.div>

        {/* LINES */}
        <div className="mt-10 space-y-3 text-center text-gray-700">
          <div className="flex justify-center items-center gap-2">
            <Sparkles className="w-5 h-5 text-yellow-600" />
            <span>Enjoy exclusive guest privileges.</span>
          </div>
          <div className="flex justify-center items-center gap-2">
            <Star className="w-5 h-5 text-yellow-600" />
            <span>Collect reward points with every stay.</span>
          </div>
          <div className="flex justify-center items-center gap-2">
            <Gift className="w-5 h-5 text-yellow-600" />
            <span>Unlock premium services instantly.</span>
          </div>
        </div>

        {/* BUTTONS */}
        <div className="mt-10 grid gap-4">
          <button
            onClick={onLogin}
            className="w-full bg-gradient-to-r from-[#c4a76d] to-[#8b6f3e] text-white py-3 rounded-xl font-semibold shadow-lg flex items-center justify-center gap-2 hover:scale-[1.03] transition"
          >
            <LogIn className="w-5 h-5" /> Sign in to your account
          </button>

          <button
            onClick={downloadReceipt}
            disabled={downloading}
            className={`w-full border border-[#c4a76d] py-3 rounded-xl font-semibold text-[#6c5a33] shadow-sm flex items-center justify-center gap-2 transition
                ${downloading ? "opacity-60 cursor-not-allowed" : "hover:bg-[#f4e7cd]"}`}
            >
            {downloading ? (
                <>
                <svg
                    className="w-5 h-5 animate-spin text-[#6c5a33]"
                    xmlns="http://www.w3.org/2000/svg"
                    fill="none"
                    viewBox="0 0 24 24"
                >
                    <circle
                    className="opacity-25"
                    cx="12"
                    cy="12"
                    r="10"
                    stroke="currentColor"
                    strokeWidth="4"
                    ></circle>
                    <path
                    className="opacity-75"
                    fill="currentColor"
                    d="M4 12a8 8 0 018-8v4l3-3-3-3v4a8 8 0 100 16v-4l-3 3 3 3v-4a8 8 0 01-8-8z"
                    ></path>
                </svg>
                Downloading…
                </>
            ) : (
                <>
                <Download className="w-5 h-5" /> Download Receipt
                </>
            )}
            </button>


          <button
            onClick={onHome}
            className="w-full py-3 rounded-xl bg-white border border-gray-300 font-semibold text-gray-700 shadow flex items-center justify-center gap-2 hover:bg-gray-100 transition"
          >
            <Home className="w-5 h-5" /> Return Home
          </button>
        </div>

        {/* ARROW */}
        <div className="mt-10 flex justify-center opacity-70">
          <motion.div
            animate={{ y: [0, -6, 0] }}
            transition={{ repeat: Infinity, duration: 1.5 }}
          >
            <ArrowRight className="w-6 h-6 text-[#8c753f]" />
          </motion.div>
        </div>
      </motion.div>
    </div>
  );
}
