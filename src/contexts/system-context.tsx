"use client";

import { generateAIAssistantCritique } from "@/ai/flows/fake-ai-assistant-critique";
import { generateMemeBotComment } from "@/ai/flows/meme-bot-flow";
import { useToast } from "@/hooks/use-toast";
import React, { createContext, useState, useEffect, useCallback, ReactNode, useRef } from "react";

type FontType = 'monospace' | 'serif' | 'pixel' | 'comic';
type MemeBotComment = { comment: string; memeStyle: string };

type SystemContextType = {
  trustScore: number;
  decreaseTrust: (amount: number, reason: string) => void;
  font: FontType;
  switchFont: () => void;
  isLightMode: boolean;
  toggleLightMode: () => void;
  showAd: boolean;
  triggerAd: () => void;
  triggerCritique: (action: string, behavior: string, context?: string) => void;
  memeBotComment: MemeBotComment | null;
  triggerMemeBot: (context: string) => void;
  clearMemeBot: () => void;
};

export const SystemContext = createContext<SystemContextType | undefined>(undefined);

const FONT_TYPES: FontType[] = ['monospace', 'serif', 'pixel', 'comic'];

export function SystemProvider({ children }: { children: ReactNode }) {
  const [trustScore, setTrustScore] = useState(100);
  const [font, setFont] = useState<FontType>('monospace');
  const [isLightMode, setIsLightMode] = useState(true);
  const [showAd, setShowAd] = useState(false);
  const [memeBotComment, setMemeBotComment] = useState<MemeBotComment | null>(null);
  const { toast } = useToast();

  const lastClickTime = useRef(0);
  const lastMousePos = useRef({ x: 0, y: 0 });
  const typingTimer = useRef<NodeJS.Timeout | null>(null);

  const decreaseTrust = useCallback((amount: number, reason: string) => {
    setTrustScore(prev => Math.max(0, prev - amount));
    console.log(`Trust decreased by ${amount} due to: ${reason}`);
  }, []);

  const triggerCritique = useCallback(async (action: string, behavior: string, context?: string) => {
    try {
      const { critique } = await generateAIAssistantCritique({ action, behavior, context });
      toast({
        title: "SYSTEM_OBSERVATION",
        description: critique,
        variant: 'destructive',
        duration: 5000,
      });
    } catch (error) {
      console.error("AI critique failed:", error);
    }
  }, [toast]);
  
  const triggerMemeBot = useCallback(async (context: string) => {
    // Prevent new meme if one is already showing
    if (memeBotComment) return;

    try {
      const result = await generateMemeBotComment({ context });
      setMemeBotComment(result);
    } catch (error) {
      console.error("MemeBot generation failed:", error);
    }
  }, [memeBotComment]);

  const clearMemeBot = useCallback(() => {
    setMemeBotComment(null);
  }, []);

  const switchFont = useCallback(() => {
    setFont(prevFont => {
      const currentIndex = FONT_TYPES.indexOf(prevFont);
      const nextIndex = (currentIndex + 1) % FONT_TYPES.length;
      return FONT_TYPES[nextIndex];
    });
  }, []);

  const toggleLightMode = () => {
    setIsLightMode(prev => !prev);
    triggerCritique("interface interaction", "toggled theme", `Switched to ${isLightMode ? 'dark' : 'light'} mode`);
  };
  
  const triggerAd = () => {
    setShowAd(true);
    setTimeout(() => setShowAd(false), 5000);
  };

  useEffect(() => {
    const handleDoubleClick = () => {
      decreaseTrust(5, "double-click");
      triggerCritique("clicking", "erratic double-click detected");
      if (Math.random() < 0.5) {
        triggerMemeBot("erratic clicking behavior");
      }
    };

    const handleClick = (e: MouseEvent) => {
      const currentTime = new Date().getTime();
      if (currentTime - lastClickTime.current < 300) { // Double click threshold
        handleDoubleClick();
      }
      lastClickTime.current = currentTime;
    };
    
    const handleMouseMove = (e: MouseEvent) => {
        const distance = Math.sqrt(
            Math.pow(e.clientX - lastMousePos.current.x, 2) +
            Math.pow(e.clientY - lastMousePos.current.y, 2)
        );
        if (distance > 150) { // Rapid movement threshold
            decreaseTrust(1, "rapid mouse movement");
        }
        lastMousePos.current = { x: e.clientX, y: e.clientY };
    };

    const handleKeyDown = () => {
      if(typingTimer.current) clearTimeout(typingTimer.current);
      typingTimer.current = setTimeout(() => {
        decreaseTrust(2, "typing hesitation");
        triggerCritique("typing", "user hesitated while typing");
      }, 1500);
    }
    
    const handlePopState = () => {
      decreaseTrust(10, "used back button");
      triggerCritique("navigation", "used browser back functionality", "deviation from intended flow");
      if(Math.random() < 0.7) triggerMemeBot("user is trying to escape");
    }

    window.addEventListener("click", handleClick);
    window.addEventListener("mousemove", handleMouseMove);
    window.addEventListener("keydown", handleKeyDown);
    window.addEventListener("popstate", handlePopState);
    
    return () => {
      window.removeEventListener("click", handleClick);
      window.removeEventListener("mousemove", handleMouseMove);
      window.removeEventListener("keydown", handleKeyDown);
      window.removeEventListener("popstate", handlePopState);
      if(typingTimer.current) clearTimeout(typingTimer.current);
    };
  }, [decreaseTrust, triggerCritique, triggerMemeBot]);

  // Randomly trigger MemeBot
  useEffect(() => {
    const memeInterval = setInterval(() => {
        if(Math.random() < 0.1) { // 10% chance every 15s
            triggerMemeBot("general system observation");
        }
    }, 15000);
    return () => clearInterval(memeInterval);
  }, [triggerMemeBot]);

  const value = {
    trustScore,
    decreaseTrust,
    font,
    switchFont,
    isLightMode,
    toggleLightMode,
    showAd,
    triggerAd,
    triggerCritique,
    memeBotComment,
    triggerMemeBot,
    clearMemeBot,
  };

  return (
    <SystemContext.Provider value={value}>
      {children}
      {showAd && <AdOverlay />}
    </SystemContext.Provider>
  );
}

const AdOverlay = () => (
  <div className="fixed inset-0 bg-black bg-opacity-80 z-[200] flex items-center justify-center">
    <div className="bg-secondary text-secondary-foreground p-10 brutalist-border border-4 text-center">
      <h2 className="text-3xl font-bold mb-4">A Message From Our Sponsors</h2>
      <p className="text-lg">Your compliance is appreciated. Please wait.</p>
    </div>
  </div>
)
