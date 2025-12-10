export interface Client {
  id: string;             // موجود لاستخدامه في Navbar/UserMenu
  fullName: string;       // الاسم الكامل
  email: string;
  phone: string;
  avatar?: string;        // صورة الملف الشخصي
  bookingReference: string;
  roomType: string;
  checkin: string;
  checkout: string;
  status: "Confirmed" | "Pending" | "Canceled";
}

export interface Stat {
  label: string;
  value: string | number;
  icon: React.ReactNode;
}

export interface Tip {
  title: string;
  description: string;
  colorGradient: string;
}
