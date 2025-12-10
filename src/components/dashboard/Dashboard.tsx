// src/components/dashboard/Dashboard.tsx
import React from "react";
import Navbar from "./navbar/Navbar";
import DashboardMain from "./dashboardMain/DashboardMain";
import { Client } from "./dashboardMain/types";

const client: Client = {
  id: "1",
  fullName: "John Doe",
  email: "john.doe@example.com",
  phone: "+1 234 567 890",
  avatar: undefined,
  bookingReference: "ABCD1234",
  roomType: "Deluxe Suite",
  checkin: "2025-12-20",
  checkout: "2025-12-25",
  status: "Confirmed",
};

const Dashboard: React.FC = () => {
  const [theme, setTheme] = React.useState<"light" | "dark">("light");

  const toggleTheme = () => setTheme((t) => (t === "light" ? "dark" : "light"));

  return (
    <div className="min-h-screen bg-gray-50 dark:bg-gray-900 transition-colors duration-300">
      {/* Navbar */}
      <Navbar
        user={{
          id: client.id,
          name: client.fullName,
          email: client.email,
          avatar: client.avatar,
        }}
        theme={theme}
        toggleTheme={toggleTheme}
      />

      {/* Main Content */}
      <main className="pt-[85px] md:pt-[90px] p-6 md:p-10 transition-colors duration-300">
        <DashboardMain client={client} />
      </main>
    </div>
  );
};

export default Dashboard;
