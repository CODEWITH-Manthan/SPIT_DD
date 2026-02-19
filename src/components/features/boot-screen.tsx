"use client";

import { useState, useEffect, useRef } from 'react';
import { cn } from '@/lib/utils';

const BOOT_MESSAGES = [
  "ARCADE://CORE_OS BOOTING...",
  "Initializing Game Engine...",
  "Checking Pixel Integrity...",
  "Detecting Corrupted Assets...",
  "System Stability: 64%",
  "GLITCH LEVEL: MODERATE",
];

const FINAL_MESSAGES = [
    "SYSTEM READY.",
    "ENTERING ARCADE CONTROL INTERFACE..."
];

const PARTICLE_COUNT = 50;

const BootParticle = ({ id }: { id: number }) => {
    const duration = Math.random() * 5 + 3;
    const delay = Math.random() * 5;
    const left = Math.random() * 100;
    const size = Math.random() * 3 + 1;
  
    return (
      <div
        className="absolute bottom-0 bg-primary/50"
        style={{
          left: `${left}vw`,
          width: `${size}px`,
          height: `${size}px`,
          animation: `pixel-particles-up ${duration}s linear ${delay}s infinite`,
        }}
      />
    );
};
  

export function BootScreen({ onComplete }: { onComplete: () => void }) {
  const [progress, setProgress] = useState(0);
  const [displayedMessages, setDisplayedMessages] = useState<string[]>([]);
  const [currentMessage, setCurrentMessage] = useState('');
  const [isScrambled, setIsScrambled] = useState(false);
  const [showWarning, setShowWarning] = useState(false);
  const [isFinishing, setIsFinishing] = useState(false);
  const [isComplete, setIsComplete] = useState(false);
  const [isMounted, setIsMounted] = useState(false);

  useEffect(() => {
    setIsMounted(true);
  }, []);

  // Main progress and sequence logic
  useEffect(() => {
    const progressInterval = setInterval(() => {
      setProgress(prev => {
        if (prev >= 100) {
          clearInterval(progressInterval);
          return 100;
        }
        // Glitch backward
        if (Math.random() < 0.1) {
          return Math.max(0, prev - 5);
        }
        return Math.min(100, prev + Math.random() * 3);
      });
    }, 80);

    return () => clearInterval(progressInterval);
  }, []);

  // Typewriter effect logic
  useEffect(() => {
    if (displayedMessages.length <= BOOT_MESSAGES.length) {
      const currentFullMessage = BOOT_MESSAGES[displayedMessages.length - 1];
      if (currentFullMessage && currentMessage !== currentFullMessage) {
        const timer = setTimeout(() => {
          setCurrentMessage(currentFullMessage.substring(0, currentMessage.length + 1));
        }, 30 + Math.random() * 30);
        return () => clearTimeout(timer);
      }
    }
  }, [currentMessage, displayedMessages]);


  // Sequence orchestration
  useEffect(() => {
    if (progress > 15 && displayedMessages.length === 0) setDisplayedMessages(prev => [...prev, '']);
    else if (progress > 30 && displayedMessages.length === 1) setDisplayedMessages(prev => [...prev, '']);
    else if (progress > 45 && displayedMessages.length === 2) setDisplayedMessages(prev => [...prev, '']);
    else if (progress > 60 && displayedMessages.length === 3) setDisplayedMessages(prev => [...prev, '']);
    else if (progress > 75 && displayedMessages.length === 4) {
        setIsScrambled(true);
        setTimeout(() => setIsScrambled(false), 300);
        setDisplayedMessages(prev => [...prev, '']);
    }
    else if (progress > 85 && displayedMessages.length === 5) setDisplayedMessages(prev => [...prev, '']);

    if (progress > 70 && Math.random() < 0.05 && !showWarning) {
        setShowWarning(true);
    }
    
    if(progress >= 100 && !isFinishing) {
        setIsFinishing(true);
        // Display final messages
        setTimeout(() => setDisplayedMessages(FINAL_MESSAGES), 500);
        // Start fade out
        setTimeout(() => {
            setIsComplete(true);
            // Call onComplete after animation
            setTimeout(onComplete, 1500);
        }, 2500);
    }

  }, [progress, displayedMessages, isFinishing, onComplete, showWarning]);

  // Reset typewriter for next line
  useEffect(() => {
    setCurrentMessage('');
  }, [displayedMessages]);


  return (
    <div className={cn(
        "fixed inset-0 bg-black text-lime-400 font-pixel flex flex-col items-center justify-center transition-opacity duration-1000 z-[1000]",
        isComplete && "pixelate-out pointer-events-none"
    )}>
        <div className="absolute inset-0 scanline-overlay opacity-20 pointer-events-none" />
        <div className="absolute inset-0 overflow-hidden pointer-events-none">
            {isMounted && Array.from({ length: PARTICLE_COUNT }).map((_, i) => (
                <BootParticle key={i} id={i} />
            ))}
        </div>

        <div className={cn("w-full max-w-4xl p-8 text-center transition-all", isScrambled && "shake")}>
            <div className="text-left text-2xl md:text-4xl leading-loose">
            {isFinishing ? (
                displayedMessages.map((msg, index) => <p key={index}>{msg}</p>)
            ) : (
                displayedMessages.slice(0, -1).map((_, index) => <p key={index}>{BOOT_MESSAGES[index]}</p>)
            )}
            {currentMessage && !isFinishing && <p className="boot-caret">{currentMessage}</p>}
            </div>

            {showWarning && (
                 <p className="text-destructive text-xl md:text-2xl mt-4 flicker">Warning: Minor Data Corruption Detected.</p>
            )}
        </div>

        <div className="w-full max-w-4xl p-8 mt-8">
            <div className="h-8 brutalist-border bg-gray-800 p-1 flicker">
                <div 
                    className="h-full bg-accent transition-all duration-150"
                    style={{ width: `${progress}%`, background: `repeating-linear-gradient(45deg, hsl(var(--accent)), hsl(var(--accent)) 10px, hsl(var(--primary)) 10px, hsl(var(--primary)) 20px)` }}
                />
            </div>
            <p className="text-right mt-2 text-2xl">{Math.round(progress)}%</p>
        </div>
    </div>
  );
}
