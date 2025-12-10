import React from "react";
import ReactDOM from "react-dom/client";
import App from "./App";
import "./index.css"; // تحميل TailwindCSS والأنماط العامة

// إنشاء نقطة الدخول للتطبيق React
const root = ReactDOM.createRoot(document.getElementById("root") as HTMLElement);
root.render(
  <React.StrictMode>
    <App /> {/* تحميل الصفحة الرئيسية للتطبيق */}
  </React.StrictMode>
);
