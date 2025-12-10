import { useState, useEffect } from "react";
import { useSearchParams } from "react-router-dom";

import ClientInfo from "./ClientInfo";
import ClientStats from "./ClientStats";
import ClientEditForm from "./ClientEditForm";
import ClientBookings from "./ClientBookings";
import ClientPayments from "./ClientPayments";
import ClientReviews from "./ClientReviews";
import ClientNotifications from "./ClientNotifications";
import ClientSecurity from "./ClientSecurity";
import ClientPreferences from "./ClientPreferences";
import ClientLoyalty from "./ClientLoyalty";

const client = {
  id: "1",
  fullName: "محمد أحمد",
  email: "mohamed@gmail.com",
  phone: "0654321987",
  avatarUrl: "",
};

const booking = {
  id: "B001",
  hotelName: "فندق النخيل",
  guests: 2,
  price: "1200",
  status: "unpaid",
  checkIn: "2025-01-10",
  checkOut: "2025-01-15",
  roomType: "غرفة ديلوكس",
  reference: "REF-001",
};

export default function Account() {
  const [params, setParams] = useSearchParams();
  const tabParam = params.get("tab") || "info";
  const [tab, setTab] = useState(tabParam);

  useEffect(() => {
    setTab(tabParam);
  }, [tabParam]);

  const changeTab = (value: string) => {
    setParams({ tab: value });
  };

  return (
    <div style={{ padding: 20 }}>
      {tab !== "info" && (
        <div style={{ display: "flex", gap: 10, margin: "20px 0" }}>
          <button onClick={() => changeTab("info")}>البيانات</button>
          <button onClick={() => changeTab("stats")}>الإحصائيات</button>
          <button onClick={() => changeTab("edit")}>تعديل البيانات</button>
          <button onClick={() => changeTab("bookings")}>الحجوزات</button>
          <button onClick={() => changeTab("payments")}>المدفوعات</button>
          <button onClick={() => changeTab("reviews")}>التقييمات</button>
          <button onClick={() => changeTab("notifications")}>الإشعارات</button>
          <button onClick={() => changeTab("security")}>الأمان</button>
          <button onClick={() => changeTab("preferences")}>التفضيلات</button>
          <button onClick={() => changeTab("loyalty")}>نقاط الولاء</button>
        </div>
      )}

      {tab === "info" && <ClientInfo client={client} booking={booking} />}
      {tab === "stats" && <ClientStats />}
      {tab === "edit" && <ClientEditForm />}
      {tab === "bookings" && <ClientBookings />}
      {tab === "payments" && <ClientPayments />}
      {tab === "reviews" && <ClientReviews />}
      {tab === "notifications" && <ClientNotifications />}
      {tab === "security" && <ClientSecurity />}
      {tab === "preferences" && <ClientPreferences />}
      {tab === "loyalty" && <ClientLoyalty />}
    </div>
  );
}
