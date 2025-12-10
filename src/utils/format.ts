// مساعدات تنسيقية صغيرة لـ Hero
export function formatBookingDate(iso?: string) {
  if (!iso) return "—";
  try {
    const d = new Date(iso);
    // خيارات بسيطة وقابلة للتعريب لاحقًا
    return d.toLocaleString(undefined, {
      weekday: "short",
      day: "numeric",
      month: "short",
      hour: "2-digit",
      minute: "2-digit",
    });
  } catch {
    return iso;
  }
}

// يعطي فئات tailwind لونية بحسب حالة الحجز
export function statusColorClass(status?: string) {
  const s = (status || "").toLowerCase();
  if (s.includes("confirm") || s.includes("confirmed")) {
    return "bg-green-100 text-green-800";
  }
  if (s.includes("pending")) {
    return "bg-yellow-100 text-yellow-800";
  }
  if (s.includes("checked") || s.includes("checked-in") || s.includes("checked in")) {
    return "bg-blue-100 text-blue-800";
  }
  if (s.includes("cancel")) {
    return "bg-red-100 text-red-800";
  }
  return "bg-gray-100 text-gray-800";
}