"use client";

import React, { useEffect, useRef, useState } from "react";
import { useSystem } from "@/hooks/use-system";
import { cn } from "@/lib/utils";

export function ChaosWrapper({ children }: { children: React.ReactNode }) {
  const { trustScore } = useSystem();
  const [isFlickering, setIsFlickering] = useState(false);
  const wrapperRef = useRef<HTMLDivElement>(null);

  // Inverted scroll
  useEffect(() => {
    const handleWheel = (event: WheelEvent) => {
      event.preventDefault();
      window.scrollBy(0, -event.deltaY);
    };

    if (trustScore < 50) {
      window.addEventListener('wheel', handleWheel, { passive: false });
    }

    return () => {
      window.removeEventListener('wheel', handleWheel);
    };
  }, [trustScore]);
  
  // Screen flicker
  useEffect(() => {
    let flickerInterval: NodeJS.Timeout;
    if (trustScore < 90) { // Start flickering earlier
      flickerInterval = setInterval(() => {
        setIsFlickering(true);
        setTimeout(() => setIsFlickering(false), Math.random() * 100 + 50);
      }, Math.random() * 3000 + 500); // more frequent
    }
    return () => clearInterval(flickerInterval);
  }, [trustScore]);


  return (
    <div ref={wrapperRef} className={cn('glitch-effect', isFlickering ? 'flicker' : '')}>
      {children}
    </div>
  );
}
