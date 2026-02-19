"use client";

import React, { useEffect, useRef, useState } from "react";
import { useSystem } from "@/hooks/use-system";
import { cn } from "@/lib/utils";

export function ChaosWrapper({ children }: { children: React.ReactNode }) {
  const { systemStability } = useSystem();
  const [isFlickering, setIsFlickering] = useState(false);
  const wrapperRef = useRef<HTMLDivElement>(null);
  const [driftingPixel, setDriftingPixel] = useState<{top: string, left: string} | null>(null);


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
    if (systemStability < 80) {
      const interval = 500 + (systemStability * 50); // Becomes more frequent as stability drops
      flickerInterval = setInterval(() => {
        setIsFlickering(true);
        setTimeout(() => setIsFlickering(false), Math.random() * 75 + 50);
      }, Math.random() * 500 + interval);
    }
    return () => clearInterval(flickerInterval);
  }, [systemStability]);

  // Drifting pixel
  useEffect(() => {
    let pixelInterval: NodeJS.Timeout;
    if (systemStability < 70) {
      if (!driftingPixel) {
        setDriftingPixel({
            top: `${Math.random() * 100}%`,
            left: `${Math.random() * 100}%`,
        });
      }
      pixelInterval = setInterval(() => {
          setDriftingPixel({
              top: `${Math.random() * 100}%`,
              left: `${Math.random() * 100}%`,
          });
      }, 2000 + (systemStability * 80)); // Moves faster as stability drops
    } else {
        setDriftingPixel(null);
    }
    return () => clearInterval(pixelInterval);
  }, [systemStability, driftingPixel]);


  return (
    <>
      <div ref={wrapperRef} className={cn('glitch-effect', isFlickering ? 'flicker' : '')}>
        {children}
      </div>
      {driftingPixel && (
        <div 
          className="fixed w-2 h-2 bg-destructive z-[9999] pointer-events-none transition-all duration-[4s] ease-linear"
          style={{ top: driftingPixel.top, left: driftingPixel.left }}
        />
      )}
    </>
  );
}
