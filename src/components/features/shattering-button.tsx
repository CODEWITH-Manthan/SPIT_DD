"use client";

import { useState, useRef, useEffect } from 'react';
import { Button } from '../ui/button';
import { cn } from '@/lib/utils';
import { useSystem } from '@/hooks/use-system';

const NUM_PIXELS = 100;

export function ShatteringButton() {
  const [isShattered, setIsShattered] = useState(false);
  const [position, setPosition] = useState({ top: 0, left: 0, width: 0, height: 0 });
  const buttonRef = useRef<HTMLButtonElement>(null);
  const { changeStability } = useSystem();

  const handleClick = () => {
    if (buttonRef.current) {
      const rect = buttonRef.current.getBoundingClientRect();
      setPosition({
        top: rect.top,
        left: rect.left,
        width: rect.width,
        height: rect.height,
      });
      setIsShattered(true);
      changeStability(-5, "shattered start button");
    }
  };
  
  useEffect(() => {
    if (isShattered) {
      const timer = setTimeout(() => {
        setIsShattered(false);
      }, 2000);
      return () => clearTimeout(timer);
    }
  }, [isShattered]);

  return (
    <div className="h-20 w-80 relative">
      {!isShattered && (
        <Button
          ref={buttonRef}
          onClick={handleClick}
          className="brutalist-button w-full h-full font-pixel text-4xl"
          style={{
            transform: isShattered ? 'scale(0)' : 'scale(1)',
            transition: 'transform 0.1s ease-in',
            opacity: isShattered ? 0 : 1,
          }}
        >
          START GAME
        </Button>
      )}
      {isShattered &&
        Array.from({ length: NUM_PIXELS }).map((_, i) => (
          <div
            key={i}
            className="absolute bg-primary"
            style={{
              top: `${Math.random() * position.height}px`,
              left: `${Math.random() * position.width}px`,
              width: '5px',
              height: '5px',
              transform: `translate(${(Math.random() - 0.5) * 500}px, ${(Math.random() - 0.5) * 500}px) rotate(${Math.random() * 360}deg)`,
              transition: 'transform 2s ease-out, opacity 2s ease-out',
              opacity: 0,
              position: 'fixed',
              top: position.top + Math.random() * position.height,
              left: position.left + Math.random() * position.width,
            }}
          />
        ))}
    </div>
  );
}
