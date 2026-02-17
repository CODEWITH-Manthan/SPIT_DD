"use client";

import { useSystem } from "@/hooks/use-system";
import { cn } from "@/lib/utils";
import React, { useState, useEffect } from "react";

export function CustomCursor() {
  const [position, setPosition] = useState({ x: -100, y: -100 });
  const [size, setSize] = useState(24);
  const { trustScore, isLightMode } = useSystem();

  useEffect(() => {
    const updatePosition = (e: MouseEvent) => {
      setPosition({ x: e.clientX, y: e.clientY });
    };

    const randomizeSize = () => {
      setSize(Math.random() * 20 + 10);
    }

    window.addEventListener("mousemove", updatePosition);
    const sizeInterval = setInterval(randomizeSize, 3000);

    return () => {
      window.removeEventListener("mousemove", updatePosition);
      clearInterval(sizeInterval);
    };
  }, []);

  const cursorStyle: React.CSSProperties = {
    left: `${position.x}px`,
    top: `${position.y}px`,
    width: `${size}px`,
    height: `${size}px`,
    borderColor: isLightMode ? 'hsl(var(--foreground))' : 'hsl(var(--accent))',
  };

  return (
    <div
      className={cn(
        "fixed pointer-events-none -translate-x-1/2 -translate-y-1/2 rounded-full border-2 transition-all duration-100 z-[9999]",
        trustScore < 20 && "animate-ping"
      )}
      style={cursorStyle}
    ></div>
  );
}
