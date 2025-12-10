

import React from "react";

export const Card: React.FC<{ className?: string; children?: React.ReactNode }> = ({
  className = "",
  children,
}) => (
  <div
    className={
      "rounded-2xl border border-slate-100 dark:border-slate-700 bg-white/60 dark:bg-slate-800/40 backdrop-blur p-4 " +
      className
    }
  >
    {children}
  </div>
);

export const CardContent: React.FC<{ children?: React.ReactNode }> = ({ children }) => (
  <div>{children}</div>
);
