import React, { Suspense, lazy, useState, useEffect } from "react";
import { BrowserRouter as Router, Routes, Route, useLocation } from "react-router-dom";
import Navbar from "./components/homepage/Navbar";
import Footer from "./components/homepage/Footer";
import Lottie from "lottie-react";
import loadingAnimation from "./assets/animations/loading.json";
import SuccessBooking, { SuccessBookingPageWrapper } from "./components/SuccessBooking";
import LuxuryLogin from "./components/Login";
import ScrollToTop from "./components/ScrollToTop";
import Dashboard from "./components/dashboard/Dashboard";
import Restaurant from "./components/dashboard/restaurant/Restaurant";
import ClientInfo  from "./components/dashboard/account/ClientInfo";



const Hero = lazy(() => import("./components/homepage//Hero"));
const RoomsSection = lazy(() => import("./components/homepage/RoomsSection"));
const RestaurantSection = lazy(() => import("./components/homepage/RestaurantSection"));
const SpaSection = lazy(() => import("./components/homepage/SpaSection"));
const GallerySection = lazy(() => import("./components/homepage/GallerySection"));
const OffersSection = lazy(() => import("./components/homepage/OffersSection"));
const QuestionsSection = lazy(() => import("./components/homepage/QuestionsSection"));
const Testimonials = lazy(() => import("./components/homepage/Testimonials"));
const RoomsPage = lazy(() => import("./components/RoomsPage/RoomsPage"));
const ExploreMorePage = lazy(() => import("./components/ExploreMorePage"));
const RestaurantPage = lazy(() => import("./components/RestaurantPage"));
const SpaPage = lazy(() => import("./components/SpaPage"));
const AboutPage = lazy(() => import("./components/ProfilePages/AboutPage/AboutPage"));
const HelpCenterPage = lazy(() => import("./components/ProfilePages/HelpCenter/HelpCenterPage"));


const demoClient = {
  id: "1",
  fullName: "mohamed",
  email: "mohamed@gmail.com",
  phone: "0654321987",
  avatarUrl: "",
};

const demoBooking = {
  id: "B001",
  hotelName: "hotel taj",
  guests: 2,
  price: "1200",
  status: "unpaid",
  checkIn: "2025-01-10",
  checkOut: "2025-01-15",
  roomType: "rooms",
  reference: "REF-001",
};


function AppContent({ darkMode, setDarkMode }: any) {
  const location = useLocation();

  const hideLayout =
    

    location.pathname === "/booking-success" ||
    location.pathname === "/dashboard" ||
    location.pathname === "/customer_restaurant" ||
    location.pathname === "/client_info" ||
    location.pathname === "/login";


  const [loading, setLoading] = useState(true);

  const storedClient = localStorage.getItem("client_profile");
  const client = storedClient ? JSON.parse(storedClient) : null;

  useEffect(() => {
    const componentsToLoad = [
      import("./components/homepage/Hero"),
      import("./components/homepage/RoomsSection"),
      import("./components/homepage/RestaurantSection"),
      import("./components/homepage/SpaSection"),
      import("./components/homepage/GallerySection"),
      import("./components/homepage/OffersSection"),
      import("./components/homepage/QuestionsSection"),
      import("./components/homepage/Testimonials"),
      import("./components/RoomsPage/RoomsPage"),
      import("./components/ExploreMorePage"),
    ];

    Promise.all(componentsToLoad).finally(() => {
      setTimeout(() => setLoading(false), 3000);
    });
  }, [location.pathname]);

  if (loading) {
    return (
      <div className="fixed top-0 left-0 w-screen h-screen flex items-center justify-center bg-[#f9f8f7] z-50">
        <div className="w-40 h-40">
          <Lottie animationData={loadingAnimation} loop autoplay />
        </div>
      </div>
    );
  }

  return (
    <div
      className={`overflow-x-hidden font-inter transition-all duration-700 ${
        darkMode
          ? "bg-gradient-to-b from-[#01040d] via-[#030b18] to-black text-gray-100"
          : "bg-gradient-to-b from-gray-50 to-white text-gray-900"
      }`}
    >
      
      {!hideLayout && (
        <Navbar darkMode={darkMode} setDarkMode={setDarkMode} />
      )}

      <Suspense fallback={null}>
        <Routes>
          <Route
            path="/"
            element={
              <>
                <Hero />
                <RoomsSection />
                <RestaurantSection />
                <SpaSection />
                <GallerySection />
                <OffersSection />
                <QuestionsSection />
                <Testimonials />
              </>
            }
          />
          <Route path="/rooms" element={<RoomsPage />} />
          <Route path="/explore" element={<ExploreMorePage />} />
          <Route path="/restaurant" element={<RestaurantPage />} />
          <Route path="/SpaPage" element={<SpaPage />} />
          <Route path="/RoomsPage" element={<RoomsPage />} />
          <Route path="/about" element={<AboutPage />} />
          <Route path="/help-center" element={<HelpCenterPage />} />
          <Route path="/login" element={<LuxuryLogin />} />
          <Route path="/dashboard" element={<Dashboard />} />
          <Route path="/customer_restaurant" element={<Restaurant />} />
          <Route
            path="/client_info"
            element={<ClientInfo client={demoClient} booking={demoBooking} />}
          />



          
          <Route
            path="/booking-success"
            element={<SuccessBookingPageWrapper />}
          />
        </Routes>
      </Suspense>

      
      {!hideLayout && <Footer />}
    </div>
  );
}


export default function App() {
  const [darkMode, setDarkMode] = useState(true);

  useEffect(() => {
    if (darkMode) document.documentElement.classList.add("dark");
    else document.documentElement.classList.remove("dark");
  }, [darkMode]);

  return (
    <Router>
      <ScrollToTop />
      <AppContent darkMode={darkMode} setDarkMode={setDarkMode} />
    </Router>
  );
}
