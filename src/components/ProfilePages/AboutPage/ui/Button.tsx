import React from "react";

export const Button: React.FC<
  React.ButtonHTMLAttributes<HTMLButtonElement> & { variant?: "solid" | "outline" }
> = ({ children, className = "", variant = "solid", ...rest }) => {
  const base =
    "inline-flex items-center justify-center gap-2 rounded-lg px-4 py-2 text-sm font-medium transition focus:outline-none focus:ring-2 focus:ring-sky-300/40 ";
  const solid =
    "bg-sky-600 text-white hover:bg-sky-700 shadow-md dark:bg-sky-500/90 dark:hover:bg-sky-400/90";
  const outline =
    "bg-white/30 dark:bg-transparent border border-slate-200 dark:border-slate-700 text-slate-700 dark:text-slate-100";
  return (
    <button className={base + (variant === "solid" ? solid : outline) + " " + className} {...rest}>
      {children}
    </button>
  );
};
