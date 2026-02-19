"use client";

import React, { useEffect, useRef, useState } from "react";
import { useSystem } from "@/hooks/use-system";
import { cn } from "@/lib/utils";

export function ChaosWrapper({ children }: { children: React.ReactNode }) {
  const { systemStability } = useSystem();
  const [isFlickering, setIsFlickering] = useState(false);
  const wrapperRef = useRef<HTMLDivElement>(null);

  // Inverted scroll
  useEffect(() => {
    const handleWheel = (event: WheelEvent) => {
      event.preventDefault();
      window.scrollBy(0, -event.deltaY);
    };

    if (systemStability < 50) {
      window.addEventListener('wheel', handleWheel, { passive: false });
    }

    return () => {
      window.removeEventListener('wheel', handleWheel);
    };
  }, [systemStability]);
  
  // Screen flicker
  useEffect(() => {
    let flickerInterval: NodeJS.Timeout;
    if (systemStability < 80) { // Start flickering earlier
      flickerInterval = setInterval(() => {
        setIsFlickering(true);
        setTimeout(() => setIsFlickering(false), Math.random() * 100 + 50);
      }, Math.random() * 5000 + 1000); // more frequent as stability drops
    }
    return () => clearInterval(flickerInterval);
  }, [systemStability]);


  return (
    <div ref={wrapperRef} className={cn('glitch-effect', isFlickering ? 'flicker' : '')}>
      {children}
    </div>
  );
}
