import React from "react";

export const Avatar: React.FC<{ src?: string; alt?: string; size?: number }> = ({
  src,
  alt = "avatar",
  size = 56,
}) => (
  <img
    src={src || `https://i.pravatar.cc/150?img=${Math.floor(Math.random() * 70)}`}
    alt={alt}
    width={size}
    height={size}
    className="rounded-full object-cover shadow-sm"
  />
);
