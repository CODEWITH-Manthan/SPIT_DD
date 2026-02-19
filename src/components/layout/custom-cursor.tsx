"use client";

import { useSystem } from "@/hooks/use-system";
import { cn } from "@/lib/utils";
import React, { useState, useEffect } from "react";

export function CustomCursor() {
  const [position, setPosition] = useState({ x: -100, y: -100 });
  const { systemStability, isLightMode } = useSystem();

  useEffect(() => {
    const updatePosition = (e: MouseEvent) => {
      setPosition({ x: e.clientX, y: e.clientY });
    };

    window.addEventListener("mousemove", updatePosition);

    return () => {
      window.removeEventListener("mousemove", updatePosition);
    };
  }, []);
  
  const size = 24 - (100 - systemStability) * 0.15;

  const cursorStyle: React.CSSProperties = {
    left: `${position.x}px`,
    top: `${position.y}px`,
    width: `${size}px`,
    height: `${size}px`,
    borderColor: systemStability === 0 ? 'hsl(var(--destructive))' : (isLightMode ? 'hsl(var(--foreground))' : 'hsl(var(--accent))'),
  };

  return (
    <div
      className={cn(
        "fixed pointer-events-none -translate-x-1/2 -translate-y-1/2 rounded-none border-2 transition-all duration-100 z-[9999]",
        systemStability < 20 && "animate-ping"
      )}
      style={cursorStyle}
    ></div>
  );
}
