import React, { useState } from "react";
import "./ClientInfo.css";
import Sidebar from "./Sidebar";
import { Bed, Wifi, Spool, Box, Clock, Mail } from 'lucide-react';
import { CalendarDays, ClipboardList, Check, Info, AlertCircle, ShieldAlert } from "lucide-react";
import { CheckCircle, User, Calendar, Gift, DollarSign, Edit2, Copy, MessageCircle, PhoneCall } from "lucide-react";
import { FileText, Share2  } from "lucide-react";

const LucideIconsMap: Record<string, any> = {
  bed: Bed,
  wifi: Wifi,
  pool: Spool,  // بدل Pool
  breakfast: Clock,
};



type Client = {
  id: string;
  fullName: string;
  email: string;
  phone?: string;
  avatarUrl?: string;
  notes?: string;
  country?: string;
  passport?: string;
};

type Booking = {
  id: string;
  hotelName: string;
  roomType: string;
  checkIn: string;
  checkOut: string;
  guests: number;
  price: string;
  status: "Pending" | "Confirmed" | "Cancelled" | "Paid" | "Unpaid" | string;
  reference?: string;
  extras?: string[];
  amenities?: string[]; // equipment
};

type ClientInfoProps = {
  heroImage?: string;
  client: Client;
  booking: Booking;
  gallery?: string[];
  onConfirm?: () => void;
  onEdit?: () => void;
  onMessage?: () => void;
  onCall?: () => void;
  onDownloadPDF?: () => void;
};


const Icon = ({ name }: { name: string }) => {
  // small icon set (extendable)
  const icons: Record<string, React.ReactNode> = {
    check: (<svg viewBox="0 0 24 24" aria-hidden><path d="M9 16.2L4.8 12l-1.4 1.4L9 19 21 7l-1.4-1.4z"/></svg>),
    edit: (<svg viewBox="0 0 24 24" aria-hidden><path d="M3 17.25V21h3.75L17.81 9.94l-3.75-3.75L3 17.25zM20.71 7.04a1 1 0 000-1.42l-2.34-2.34a1 1 0 00-1.42 0L15.12 4.25l3.59 3.59 1.99-0.8z"/></svg>),
    message: (<svg viewBox="0 0 24 24" aria-hidden><path d="M20 2H4a2 2 0 00-2 2v16l4-4h14a2 2 0 002-2V4a2 2 0 00-2-2z"/></svg>),
    phone: (<svg viewBox="0 0 24 24" aria-hidden><path d="M6.62 10.79a15.053 15.053 0 006.59 6.59l2.2-2.2a1 1 0 011.01-.24c1.12.37 2.33.57 3.57.57a1 1 0 011 1v3.5a1 1 0 01-1 1C10.07 21.5 2.5 13.93 2.5 4a1 1 0 011-1H7a1 1 0 011 1c0 1.24.2 2.45.57 3.57a1 1 0 01-.24 1.01l-2.71 2.21z"/></svg>),
    pdf: (<svg viewBox="0 0 24 24" aria-hidden><path d="M14 2H6a2 2 0 00-2 2v16a2 2 0 002 2h12a2 2 0 002-2V8z"/><path d="M14 2v6h6"/></svg>),
    clock: (<svg viewBox="0 0 24 24" aria-hidden><path d="M12 1a11 11 0 1011 11A11.013 11.013 0 0012 1zm1 12.59V7h-2v6l5 3 1-1.66z"/></svg>),
    bed: (<svg viewBox="0 0 24 24" aria-hidden><path d="M21 10V7a2 2 0 00-2-2H5a2 2 0 00-2 2v3H1v8h2v-2h18v2h2v-8zM5 7h14v3H5z"/></svg>),
    wifi: (<svg viewBox="0 0 24 24" aria-hidden><path d="M12 18.5l1.41-1.41a4.5 4.5 0 01-2.82 0zM5.11 8.53a10.95 10.95 0 0113.78 0l1.41-1.41a12.95 12.95 0 00-16.6 0zM2 12.07l1.41-1.41a14.96 14.96 0 0119.18 0L22 12.07a17.96 17.96 0 00-20 0z"/></svg>),
    pool: (<svg viewBox="0 0 24 24" aria-hidden><path d="M2 6c3 0 3 2 6 2s3-2 6-2 3 2 6 2v10a2 2 0 01-2 2H4a2 2 0 01-2-2V6z"/></svg>),
  };
  return <span className="ci-icon-inline" aria-hidden>{icons[name] ?? null}</span>;
};

function formatDate(dateStr: string) {
  const d = new Date(dateStr);
  if (Number.isNaN(d.getTime())) return dateStr;
  return d.toLocaleDateString(undefined, { year: "numeric", month: "short", day: "numeric" });
}

export default function ClientInfo({
  heroImage = "https://images.unsplash.com/photo-1507525428034-b723cf961d3e?q=80&w=1600&auto=format&fit=crop",
  client,
  booking,
  gallery = [],
  onConfirm,
  onEdit,
  onMessage,
  onCall,
  onDownloadPDF,
}: ClientInfoProps) {
  const handlePrint = () => {
    if (onDownloadPDF) onDownloadPDF();
    // simple print as PDF (browser)
    window.print();
  };

  const [sidebarOpen, setSidebarOpen] = useState(false);

  const amenitiesMap: Record<string, { icon: string; label: string }> = {
    bed: { icon: "bed", label: "King Bed" },
    wifi: { icon: "wifi", label: "Free WiFi" },
    pool: { icon: "pool", label: "Pool Access" },
    breakfast: { icon: "clock", label: "Breakfast Included" },
  };


  const [selectedStep, setSelectedStep] = useState<any>(null);

  const timelineSteps = [
    { 
      date: "Jan 10, 2025", 
      label: "Check-in expected", 
      icon: CalendarDays,
      info: "Guest expected to check in at 3 PM.",
      tip: "Prepare guest documents and keys.",
      warning: "Late arrivals may cause delay in room assignment."
    },
    { 
      date: "Jan 15, 2025", 
      label: "Check-out", 
      icon: ClipboardList,
      info: "Guest check-out scheduled at 12 PM.",
      tip: "Ensure all items are returned.",
      warning: "Overstaying may incur extra charges."
    },
    { 
      date: "11/24/2025", 
      label: "Registration verified", 
      icon: Check,
      info: "All guest information verified.",
      tip: "Confirm payments and receipt issued.",
      warning: "Incorrect info may delay booking confirmation."
    }
  ];

  const flowSteps = [
    { label: "Start", bg: "bg-blue-600", text: "text-white", icon: Info, info: "The booking process starts here." },
    { label: "Booking Received", bg: "bg-white", text: "text-gray-700", border: true, icon: Info, info: "Booking successfully received." },
    { label: "Verification Step", bg: "bg-white", text: "text-gray-700", border: true, icon: Info, info: "All guest data verified." },
    { label: "Completed", bg: "bg-cyan-500", text: "text-white", icon: Info, info: "Booking process completed." }
  ];

  return (
    <div className="ci-page light">
      <Sidebar isOpen={sidebarOpen} onClose={() => setSidebarOpen(false)} />
      <header
  className="ci-hero relative overflow-hidden rounded-b-3xl shadow-2xl"
  style={{
    backgroundImage: `url(${heroImage})`,
    backgroundSize: "cover",
    backgroundPosition: "center",
  }}
>
  {/* ===== Floating Menu Top-Left ===== */}
  {!sidebarOpen && (
    <button
      className="ci-hero-menu absolute top-6 left-6 w-12 h-12 flex items-center justify-center rounded-full bg-black/40 hover:bg-black/70 shadow-lg transition-transform duration-300 hover:scale-110 z-50"
      onClick={() => setSidebarOpen(true)}
      aria-label="Open Menu"
    >
      <svg viewBox="0 0 24 24" className="w-6 h-6 stroke-white">
        <path d="M3 6h18M3 12h18M3 18h18" strokeWidth="2" strokeLinecap="round" />
      </svg>
    </button>
  )}


  
  {/* ===== Overlay Gradient ===== */}
  <div className="ci-hero-overlay flex flex-col justify-center items-center text-center p-6 bg-black/30 backdrop-blur-sm relative z-10">
    
    {/* ===== Hotel Title ===== */}
    <div className="ci-hero-title mb-6 animate-fadeIn">
      <h1 className="text-5xl md:text-6xl font-extrabold text-transparent bg-clip-text bg-gradient-to-r from-blue-400 via-cyan-400 to-blue-600 tracking-tight drop-shadow-lg animate-gradient-text">
        Hotel Taj
      </h1>
      <p className="muted text-lg md:text-xl mt-2">
        Guest: <span className="font-semibold">{client.fullName}</span>
      </p>
      <p className="muted text-lg md:text-xl">
        Reservation: <span className="font-semibold">{formatDate(booking.checkIn)} — {formatDate(booking.checkOut)}</span>
      </p>
    </div>

    {/* ===== Decorative Hero Icons ===== */}
    <div className="ci-hero-decor flex gap-6 mb-6">
      <Bed className="hover:scale-125 transition-transform duration-500 text-cyan-400 drop-shadow-lg" />
      <Wifi className="hover:scale-125 transition-transform duration-500 text-blue-400 drop-shadow-lg" />
      <Clock className="hover:scale-125 transition-transform duration-500 text-purple-400 drop-shadow-lg" />
      <Bed className="hover:scale-125 transition-transform duration-500 text-pink-400 drop-shadow-lg" />
    </div>

    {/* ===== Toolbar: Save / Print & Share ===== */}
    <div className="ci-toolbar flex gap-4 mt-4">
      <button
        className="btn primary flex items-center gap-2 px-6 py-3 bg-gradient-to-r from-blue-500 via-cyan-500 to-blue-600 hover:from-blue-600 hover:via-cyan-600 hover:to-blue-700 shadow-xl hover:scale-105 transform transition-all duration-300"
        onClick={handlePrint}
      >
        <FileText className="w-5 h-5" /> Save / Print
      </button>
      <button
        className="btn outline flex items-center gap-2 px-6 py-3 border border-white text-white hover:bg-white hover:text-blue-600 shadow-lg transform transition-all duration-300"
        onClick={() => alert("Share clicked")}
      >
        <Share2 className="w-5 h-5" /> Share
      </button>
    </div>
  </div>

  {/* ===== Floating Particles / Decorative ===== */}
  <div className="absolute top-0 left-0 w-full h-full pointer-events-none overflow-hidden">
    {[...Array(15)].map((_, i) => (
      <span
        key={i}
        className={`particle absolute bg-white/20 w-2 h-2 rounded-full animate-float delay-[${i * 300}ms]`}
        style={{ left: `${Math.random() * 100}%`, bottom: `${Math.random() * 10}%` }}
      ></span>
    ))}
  </div>

  {/* ===== Extra CSS Animations ===== */}
  <style>{`
    .animate-gradient-text {
      background-size: 200% 200%;
      animation: gradientText 5s ease infinite;
    }
    @keyframes gradientText {
      0% { background-position: 0% 50%; }
      50% { background-position: 100% 50%; }
      100% { background-position: 0% 50%; }
    }

    .animate-fadeIn {
      animation: fadeInUp 1.2s ease forwards;
    }
    @keyframes fadeInUp {
      0% { opacity: 0; transform: translateY(20px); }
      100% { opacity: 1; transform: translateY(0); }
    }

    .animate-float {
      animation: floatParticle linear infinite;
    }
    @keyframes floatParticle {
      0% { transform: translateY(0) translateX(0) scale(1); opacity: 0.6; }
      50% { transform: translateY(-120%) translateX(30px) scale(1.2); opacity: 0.3; }
      100% { transform: translateY(-240%) translateX(-20px) scale(1); opacity: 0; }
    }
  `}</style>
</header>




      <main className="ci-main container">
        <section className="ci-grid">
          <aside className="ci-left-col">
            <article className="ci-container bg-white p-8 rounded-xl shadow-lg border border-blue-200">

  {/* ===== SECTION TITLE ===== */}
  <div className="mb-6 text-center">
    <h1 className="text-4xl md:text-5xl font-extrabold bg-clip-text text-transparent bg-gradient-to-r from-blue-500 to-teal-400 drop-shadow-lg">
      Booking & Client Overview
    </h1>
    <p className="text-blue-500 mt-2 text-lg md:text-xl">
      All essential information at a glance
    </p>
  </div>

  {/* ================= MAIN CONTENT ================= */}
  <div className="flex flex-col md:flex-row gap-8 relative">
    {/* ===== LEFT HALF ===== */}
    <div className="flex-1 pr-4 border-r border-blue-300">
      {/* Contact */}
      <div className="mb-6">
        <h3 className="text-xl font-semibold text-blue-700 flex items-center gap-2 pb-2 border-b border-blue-200">
          <svg className="w-5 h-5 text-blue-500" fill="currentColor" viewBox="0 0 24 24">
            <path d="M2 4v16h20V4H2zm2 2h16v2H4V6zm0 4h16v2H4v-2zm0 4h16v6H4v-6z"/>
          </svg>
          Contact
        </h3>
        <p className="mt-3"><strong>Email:</strong> <a href={`mailto:${client.email}`} className="text-blue-600 hover:underline">{client.email}</a></p>
        {client.phone && <p><strong>Phone:</strong> <a href={`tel:${client.phone}`} className="text-blue-600 hover:underline">{client.phone}</a></p>}
      </div>

      {/* Stay Info */}
      <div className="mb-6">
        <h3 className="text-xl font-semibold text-blue-700 flex items-center gap-2 pb-2 border-b border-blue-200">
          <svg className="w-5 h-5 text-blue-500" fill="currentColor" viewBox="0 0 24 24">
            <path d="M3 12h18v8H3v-8zm2 2v4h14v-4H5zm1-6h12V4H6v4z"/>
          </svg>
          Stay
        </h3>
        <p className="mt-3"><strong>Room:</strong> {booking.roomType}</p>
        <p><strong>Guests:</strong> {booking.guests}</p>
        <p><strong>Dates:</strong> {formatDate(booking.checkIn)} — {formatDate(booking.checkOut)}</p>
      </div>
    </div>

    {/* ===== RIGHT HALF ===== */}
    <div className="flex-1 pl-4 space-y-6">
      {/* ===== CLIENT SUMMARY ===== */}
      <div className="p-4 bg-blue-50 border border-blue-200 rounded-lg shadow-sm">
        <h3 className="text-xl font-semibold text-blue-700 flex items-center gap-2 border-b border-blue-200 pb-2 mb-3">
          <svg className="w-5 h-5 text-blue-500 inline-block mr-2" fill="currentColor" viewBox="0 0 24 24">
            <path d="M12 12c2.21 0 4-1.79 4-4S14.21 4 12 4 8 5.79 8 8s1.79 4 4 4zm0 2c-2.67 0-8 1.34-8 4v2h16v-2c0-2.66-5.33-4-8-4z"/>
          </svg>
          Client Info
        </h3>
        <p className="text-blue-700 font-semibold text-lg">{client.fullName}</p>
        <p className="text-blue-500 mb-2">{client.country ?? "—"} • {client.passport ?? "Passport N/A"}</p>
        <div className="flex gap-3">
          <span className={`px-3 py-1 rounded-full text-white font-semibold text-sm ${
            booking.status.toLowerCase() === 'confirmed' ? 'bg-green-500' :
            booking.status.toLowerCase() === 'pending' ? 'bg-yellow-400' : 'bg-gray-400'}`}>
            {booking.status ?? "Unpaid"}
          </span>
          <span className="px-3 py-1 rounded-full bg-blue-100 text-blue-700 text-sm font-medium">
            Ref: {booking.reference ?? booking.id}
          </span>
        </div>
      </div>

      {/* ===== AMENITIES ===== */}
      {(booking.amenities ?? []).length > 0 && (
        <div className="p-4 bg-blue-50 border border-blue-200 rounded-lg shadow-sm">
          <h3 className="text-xl font-semibold text-blue-700 flex items-center gap-2 border-b border-blue-200 pb-2 mb-3">
            <svg className="w-5 h-5 text-blue-500" fill="currentColor" viewBox="0 0 24 24">
              <path d="M4 4h16v16H4V4z"/>
            </svg>
            Amenities
          </h3>
          <div className="flex flex-wrap gap-2">
            {(booking.amenities ?? []).map((a,i) => {
              const AmenityIcon = LucideIconsMap[a] || Box;
              return (
                <div key={i} className="flex items-center gap-1 px-3 py-1 rounded-lg bg-blue-50 text-blue-700 text-sm font-medium shadow-sm hover:scale-105 transition-transform">
                  <AmenityIcon className="w-4 h-4" />
                  <span>{a}</span>
                </div>
              )
            })}
          </div>
        </div>
      )}
    </div>
  </div>
</article>



            

<article className="w-full max-w-4xl mx-auto py-10 md:py-12 px-3 md:px-0 relative">

      {/* ===== عنوان متقدم ===== */}
      <div className="mb-10 text-center relative">
        <h2 className="text-3xl md:text-4xl font-extrabold bg-clip-text text-transparent bg-gradient-to-r from-blue-600 to-cyan-500 tracking-tight">
          Reservation Progress Overview
        </h2>
        <p className="text-gray-500 mt-2 text-sm md:text-base">Full visual timeline & booking flow</p>
        <div className="w-32 h-[3px] bg-gradient-to-r from-blue-600 to-cyan-500 mx-auto mt-3 rounded-full animate-pulse"></div>
      </div>

      {/* ===== شبكة Timeline + Flowchart ===== */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6 md:gap-12 items-start relative overflow-visible">

        {/* ===== Timeline ===== */}
        <div className="relative pl-3 md:pl-6">
          <div className="absolute left-1 md:left-3 top-2 bottom-2 w-[2px] bg-gradient-to-b from-blue-400 via-cyan-300 to-blue-400 rounded-full" aria-hidden></div>
          <div className="space-y-6 relative z-20">
            {timelineSteps.map((step, idx) => {
              const IconComponent = step.icon;
              return (
                <div key={idx} className="relative flex items-center min-h-[64px] space-x-4 animate-fadeIn cursor-pointer"
                     onClick={() => setSelectedStep(step)}>
                  <div className="relative w-12 h-12 bg-blue-600 rounded-full flex items-center justify-center shadow-md ring-2 ring-white text-white">
                    <IconComponent className="w-6 h-6" />
                  </div>
                  <div>
                    <h3 className="text-lg md:text-xl font-semibold text-blue-700">{step.date}</h3>
                    <p className="text-gray-600 mt-1 text-base">{step.label}</p>
                  </div>
                </div>
              );
            })}
          </div>
        </div>

        {/* ===== Flowchart ===== */}
        <div className="relative flex flex-col items-start gap-4 md:gap-6 px-1 md:px-0">
          <div className="absolute right-[-36px] md:right-[-60px] top-1/3 opacity-15 pointer-events-none z-0 animate-spin-slow">
            <svg className="w-[140px] h-[140px] md:w-[160px] md:h-[160px]" viewBox="0 0 200 200" aria-hidden>
              <rect x="20" y="20" width="160" height="160" rx="20" stroke="#3b82f6" strokeWidth="1.0" fill="none" />
              <rect x="50" y="50" width="100" height="100" rx="16" stroke="#60a5fa" strokeWidth="0.8" fill="none" />
            </svg>
          </div>

          {flowSteps.map((step, idx) => {
            const IconComponent = step.icon;
            return (
              <React.Fragment key={idx}>
                <div className={`relative flex items-center gap-3 px-5 py-2 rounded-full font-semibold shadow-md tracking-wide text-base cursor-pointer ${step.bg} ${step.text} ${step.border ? 'border border-blue-200/60 rounded-md' : ''}`}
                     onClick={() => setSelectedStep(step)}>
                  <IconComponent className="w-5 h-5" />
                  {step.label}
                </div>
                {idx < flowSteps.length - 1 && (
                  <div className="relative flex items-center ml-5">
                    <div className="w-1 h-8 bg-gradient-to-b from-blue-400 via-cyan-300 to-blue-400 rounded-full"></div>
                    <svg className="w-4 h-4 absolute -left-1 top-2 text-blue-400" fill="currentColor" viewBox="0 0 24 24">
                      <path d="M12 0l8 12-8 12-1-1 6-11H3v-2h14l-6-11 1-1z" />
                    </svg>
                  </div>
                )}
              </React.Fragment>
            );
          })}
        </div>
      </div>

      {selectedStep && (
  <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 backdrop-blur-sm p-4">
    <div className="bg-gradient-to-r from-blue-50 to-cyan-50 rounded-2xl shadow-2xl max-w-md w-full p-6 relative animate-fadeInScale space-y-4">
      <button
        className="absolute top-3 right-3 text-gray-500 hover:text-gray-700 text-lg"
        onClick={() => setSelectedStep(null)}
      >
        ✕
      </button>

      {/* Header */}
      <div className="flex items-center gap-3 mb-4">
        <selectedStep.icon className="w-6 h-6 text-blue-600" />
        <h3 className="text-xl font-bold text-blue-700">{selectedStep.label}</h3>
      </div>

      {/* Information */}
      <div className="flex items-start gap-3 p-3 bg-blue-100 rounded-lg shadow-inner">
        <Info className="w-5 h-5 text-blue-600 mt-1" />
        <p className="text-gray-700 text-sm">{selectedStep.info}</p>
      </div>

      {/* Tip / تنبيه */}
      <div className="flex items-start gap-3 p-3 bg-yellow-100 rounded-lg shadow-inner">
        <AlertCircle className="w-5 h-5 text-yellow-600 mt-1" />
        <p className="text-gray-700 text-sm">{selectedStep.tip}</p>
      </div>

      {/* Warning / تحذير */}
      <div className="flex items-start gap-3 p-3 bg-red-100 rounded-lg shadow-inner">
        <ShieldAlert className="w-5 h-5 text-red-600 mt-1" />
        <p className="text-gray-700 text-sm">{selectedStep.warning}</p>
      </div>
    </div>
  </div>
)}

<style>
{`
  @keyframes fadeInScale {
    0% { opacity: 0; transform: translateY(10px) scale(0.95); }
    100% { opacity: 1; transform: translateY(0) scale(1); }
  }
  .animate-fadeInScale { animation: fadeInScale 0.35s ease forwards; }
`}
</style>


    </article>
          </aside>

          <section className="ci-right-col space-y-8">

  {/* ===== بطاقة الملخص ===== */}
  <div className="ci-card booking-summary book-style bg-gradient-to-r from-blue-50 to-cyan-50 rounded-3xl shadow-2xl overflow-hidden border border-blue-200/40 p-6">

    {/* ===== العنوان المبهر مع Gradient + Shadow ===== */}
    <div className="book-header text-center mb-8">
      <h2 className="text-4xl md:text-5xl font-extrabold bg-clip-text text-transparent bg-gradient-to-r from-blue-600 to-cyan-500 tracking-tight animate-gradient-text drop-shadow-lg">
        Reservation Summary
      </h2>
      <p className="muted text-sm md:text-base mt-2">Presented in a premium, interactive book-like layout</p>
    </div>

    {/* ===== محتوى البطاقة ===== */}
    <div className="book-body">
      <div className="two-page relative flex gap-10">

  {/* ===== الصفحة اليسرى ===== */}
  <div className="page left flex-1 flex flex-col gap-4">

    {/* Guest */}
    <div className="flex items-center gap-2">
      <User className="w-6 h-6 text-blue-600 flex-shrink-0" />
      <span className="inline-flex items-center text-xl font-bold text-blue-700 border-b border-blue-200 pb-1 leading-none">Guest</span>
    </div>
    <p className="text-gray-800 font-medium leading-snug"><strong>{client.fullName}</strong></p>
    <p className="text-gray-500 text-sm leading-snug">ID: {client.id}</p>

    {/* Booking */}
    <div className="flex items-center gap-2 mt-4">
      <Calendar className="w-6 h-6 text-blue-500 flex-shrink-0" />
      <span className="inline-flex items-center text-lg font-semibold text-blue-600 leading-none">Booking</span>
    </div>
    <p className="text-gray-700 leading-snug">{booking.roomType} • {booking.guests} guest(s)</p>
    <p className="text-gray-500 leading-snug">{formatDate(booking.checkIn)} — {formatDate(booking.checkOut)}</p>

    {/* Extras */}
    <div className="flex items-center gap-2 mt-4">
      <Gift className="w-6 h-6 text-green-500 flex-shrink-0" />
      <span className="inline-flex items-center text-lg font-semibold text-green-600 leading-none">Extras</span>
    </div>
    <ul className="list-disc list-inside text-gray-700 space-y-1 ml-1">
      {(booking.extras ?? []).map((e, i) => <li key={i}>{e}</li>)}
      {(booking.extras ?? []).length === 0 && <li>No extras selected</li>}
    </ul>
  </div>

  {/* ===== الصفحة اليمنى ===== */}
  <div className="page right flex-1 flex flex-col gap-4">

    {/* Invoice */}
    <div className="flex items-center gap-2">
      <DollarSign className="w-6 h-6 text-blue-600 flex-shrink-0" />
      <span className="inline-flex items-center text-xl font-bold text-blue-700 border-b border-blue-200 pb-1 leading-none">Invoice</span>
    </div>
    <div className="invoice bg-white rounded-xl shadow-inner p-5 space-y-2">
      <div className="inv-row flex justify-between text-gray-700 leading-snug"><span>Room</span><span>{booking.price}</span></div>
      <div className="inv-row flex justify-between text-gray-400 leading-snug"><span>Tax & Fees</span><span>$0.00</span></div>
      <div className="inv-row flex justify-between font-bold text-blue-700 border-t border-blue-200 pt-2 leading-snug"><span>Total</span><span>{booking.price}</span></div>
    </div>

    {/* Actions */}
    <div className="flex flex-wrap items-center gap-3 mt-2">
      <button className="btn primary flex items-center gap-2 px-5 py-2">
        <CheckCircle className="w-5 h-5" /> <span className="leading-none">Confirm</span>
      </button>
      <button className="btn outline flex items-center gap-2 px-5 py-2">
        <Edit2 className="w-5 h-5" /> <span className="leading-none">Edit</span>
      </button>
      <button className="btn ghost flex items-center gap-2 px-4 py-2"
        onClick={() => navigator.clipboard?.writeText(booking.reference ?? booking.id)}>
        <Copy className="w-4 h-4" /> <span className="leading-none">Copy Ref</span>
      </button>
    </div>

    {/* Share Tools */}
    <div className="flex flex-wrap items-center gap-4 mt-2">
      <button className="link flex items-center gap-2 text-blue-600 hover:underline" onClick={() => onMessage?.()}>
        <MessageCircle className="w-4 h-4" /> <span className="leading-none">Send Message</span>
      </button>
      <button className="link flex items-center gap-2 text-blue-600 hover:underline" onClick={() => onCall?.()}>
        <PhoneCall className="w-4 h-4" /> <span className="leading-none">Call Guest</span>
      </button>
    </div>
  </div>

  {/* ===== spine separator ===== */}
  <div className="absolute left-1/2 top-0 bottom-0 w-0.5 bg-gradient-to-b from-blue-200 to-blue-100"></div>
</div>

    </div>
  </div>

  {/* ===== معرض الصور ===== */}
  {gallery.length > 0 && (
    <div className="ci-card gallery-card bg-white rounded-2xl shadow-xl border border-blue-100 p-4">
      <h3 className="text-lg font-semibold text-blue-700 mb-3 flex items-center gap-2">
        <Gift className="w-5 h-5 text-green-500" /> Photos
      </h3>
      <div className="ci-gallery grid grid-cols-2 md:grid-cols-4 gap-3">
        {gallery.map((g, i) => (
          <figure key={i} className="thumb rounded-lg overflow-hidden shadow-md bg-gray-100 hover:scale-105 transition-transform duration-300 relative group" style={{ backgroundImage: `url(${g})`, backgroundSize: 'cover', backgroundPosition: 'center', aspectRatio: '1/1' }}>
            <figcaption className="absolute inset-0 bg-black/25 opacity-0 group-hover:opacity-100 flex items-center justify-center text-white font-semibold transition-opacity">Photo {i + 1}</figcaption>
          </figure>
        ))}
      </div>
    </div>
  )}

</section>

<style>
{`
  .animate-gradient-text {
    background-size: 200% 200%;
    animation: gradientText 3s ease infinite;
  }
  @keyframes gradientText {
    0% { background-position: 0% 50%; }
    50% { background-position: 100% 50%; }
    100% { background-position: 0% 50%; }
  }
`}
</style>
        </section>
      </main>
    </div>
  );
}

/* Demo for quick local preview */
export const DemoClientInfo = () => {
  const client: Client = {
    id: "C-2025-987",
    fullName: "Layla Al-Farsi",
    email: "layla@example.com",
    phone: "+971 50 123 4567",
    notes: "Prefers quiet room, late check-in. Loves hardcover books.",
    country: "UAE",
    passport: "UAE1234567",
    avatarUrl: "",
  };

  const booking: Booking = {
    id: "B-2025-1122",
    hotelName: "Azure Palms Resort",
    roomType: "Panorama Suite",
    checkIn: new Date().toISOString(),
    checkOut: new Date(Date.now() + 4 * 86400000).toISOString(),
    guests: 2,
    price: "$1,450",
    status: "Pending",
    reference: "AZ-REF-1122",
    extras: ["Airport pickup", "Late checkout"],
    amenities: ["bed", "wifi", "pool", "breakfast"],
  };

  const gallery = [
    "https://images.unsplash.com/photo-1505691723518-36a81ee2ccad?q=80&w=1200&auto=format&fit=crop",
    "https://images.unsplash.com/photo-1501117716987-c8e3c3e71f58?q=80&w=1200&auto=format&fit=crop",
    "https://images.unsplash.com/photo-1496417263034-38ec4f0b665a?q=80&w=1200&auto=format&fit=crop",
  ];

  return (
    <ClientInfo
      client={client}
      booking={booking}
      gallery={gallery}
      onConfirm={() => alert("Confirmed (demo)")}
      onEdit={() => alert("Edit (demo)")}
      onMessage={() => alert("Message (demo)")}
      onCall={() => alert("Call (demo)")}
      onDownloadPDF={() => console.log("Prepare PDF... (demo)")}
    />
  );
};