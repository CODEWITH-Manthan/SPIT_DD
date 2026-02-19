"use client";

import { useSystem } from "@/hooks/use-system";
import { cn } from "@/lib/utils";
import React, { useState, useEffect, useRef } from "react";

export function CustomCursor() {
  const [position, setPosition] = useState({ x: -100, y: -100 });
  const { systemStability, isLightMode, changeStability, triggerCritique } = useSystem();
  
  const lastPosition = useRef({ x: 0, y: 0, time: Date.now() });

  useEffect(() => {
    const updatePosition = (e: MouseEvent) => {
      const now = Date.now();
      const timeDiff = now - lastPosition.current.time;
      
      // Throttle to avoid excessive calculations
      if (timeDiff > 20) {
        const xDiff = e.clientX - lastPosition.current.x;
        const yDiff = e.clientY - lastPosition.current.y;
        const distance = Math.sqrt(xDiff * xDiff + yDiff * yDiff);
        const speed = distance / timeDiff;

        // Speed is in pixels per millisecond.
        // A speed > 1.5 is very fast movement.
        if (speed > 1.5) {
          changeStability(-0.15, "erratic cursor movement");
          if (Math.random() < 0.01) { // Rarely, trigger a critique
            triggerCritique('cursor', 'detected high velocity movement');
          }
        }

        lastPosition.current = { x: e.clientX, y: e.clientY, time: now };
      }
      
      setPosition({ x: e.clientX, y: e.clientY });
    };

    window.addEventListener("mousemove", updatePosition);

    return () => {
      window.removeEventListener("mousemove", updatePosition);
    };
  }, [changeStability, triggerCritique]);
  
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
