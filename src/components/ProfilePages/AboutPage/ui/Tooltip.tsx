import React from "react";

export const Tooltip: React.FC<{ content?: string; children?: React.ReactNode }> = ({ children }) => (
  <span className="relative inline-block">{children}</span>
);
