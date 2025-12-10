import { useEffect, useState } from "react";

export type BackgroundMode =
  | "light"
  | "dark"
  | "cyberpunk"
  | "luxury"
  | "gradient";

export const useBackground = () => {
  const [background, setBackground] = useState<BackgroundMode>(() => {
    return (localStorage.getItem("bg-mode") as BackgroundMode) || "light";
  });

  useEffect(() => {
    localStorage.setItem("bg-mode", background);
    document.documentElement.setAttribute("data-bg-mode", background);
  }, [background]);

  return { background, setBackground };
};
