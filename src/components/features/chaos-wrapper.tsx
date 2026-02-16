"use client";

import React, { useEffect, useRef, useState } from "react";
import { useSystem } from "@/hooks/use-system";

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
    if (trustScore < 70) {
      flickerInterval = setInterval(() => {
        setIsFlickering(true);
        setTimeout(() => setIsFlickering(false), 100);
      }, Math.random() * 5000 + 3000);
    }
    return () => clearInterval(flickerInterval);
  }, [trustScore]);


  return (
    <div ref={wrapperRef} className={isFlickering ? 'flicker' : ''}>
      {children}
    </div>
  );
}
