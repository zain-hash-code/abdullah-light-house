"use client";

import React from "react";

interface Card3DTiltProps {
  children: React.ReactNode;
  className?: string;
  maxTilt?: number;
  scale?: number;
  glareOpacity?: number;
}

export function Card3DTilt({
  children,
  className = "",
}: Card3DTiltProps) {
  return (
    <div className={`relative transition-all duration-300 ease-smooth ${className}`}>
      {children}
    </div>
  );
}
