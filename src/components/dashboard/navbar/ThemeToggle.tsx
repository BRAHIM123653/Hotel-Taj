import React from "react";
import { Moon, Sun } from "lucide-react";

export default function ThemeToggle() {
  const toggle = () => {
    document.documentElement.classList.toggle("dark");
  };

  return (
    <button
      onClick={toggle}
      className="
        p-2 rounded-full transition shadow-sm
        bg-gray-200 dark:bg-gray-700
        hover:bg-gray-300 dark:hover:bg-gray-600
      "
    >
      <Moon className="w-5 h-5 text-gray-100 hidden dark:block" />
      <Sun className="w-5 h-5 text-gray-700 block dark:hidden" />
    </button>
  );
}
