"use client";

import { generateAIAssistantCritique } from "@/ai/flows/fake-ai-assistant-critique";
import { useToast } from "@/hooks/use-toast";
import React, { createContext, useState, useEffect, useCallback, ReactNode, useRef } from "react";
import { AreYouSureDialog } from "@/components/features/are-you-sure-dialog";

type FontType = 'monospace' | 'serif' | 'pixel' | 'comic';
type AccessLevel = 'GUEST' | 'PROVISIONAL' | 'WATCHLIST' | 'INTERNAL';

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
  accessLevel: AccessLevel;
  showConfirmation: boolean;
  setShowConfirmation: React.Dispatch<React.SetStateAction<boolean>>;
};

export const SystemContext = createContext<SystemContextType | undefined>(undefined);

const FONT_TYPES: FontType[] = ['monospace', 'serif', 'pixel', 'comic'];
const DISRUPTION_MESSAGES = [
    "UNAUTHORIZED_ACTION_DETECTED",
    "SYSTEM_INTEGRITY_COMPROMISED",
    "CORRUPTION_IMMINENT",
    "DATA_STREAM_INTERRUPTED",
    "SECURITY_PROTOCOL_BREACHED",
    "USER_ERROR_LOGGED",
    "COMPLIANCE_DEVIATION_NOTED"
];

export function SystemProvider({ children }: { children: ReactNode }) {
  const [trustScore, setTrustScore] = useState(100);
  const [font, setFont] = useState<FontType>('monospace');
  const [isLightMode, setIsLightMode] = useState(false);
  const [showAd, setShowAd] = useState(false);
  const [showConfirmation, setShowConfirmation] = useState(false);
  const { toast } = useToast();
  const alertInterval = useRef<NodeJS.Timeout | null>(null);

  const lastClickTime = useRef(0);
  const lastMousePos = useRef({ x: 0, y: 0 });
  const typingTimer = useRef<NodeJS.Timeout | null>(null);
  const [accessLevel, setAccessLevel] = useState<AccessLevel>('GUEST');

  useEffect(() => {
    if (trustScore > 90) {
      setAccessLevel('GUEST');
    } else if (trustScore > 70) {
      setAccessLevel('PROVISIONAL');
    } else if (trustScore > 50) {
      setAccessLevel('WATCHLIST');
    } else {
      setAccessLevel('INTERNAL');
    }
  }, [trustScore]);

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
    const confirmationInterval = setInterval(() => {
        if (trustScore < 80 && !showConfirmation && Math.random() < 0.1) {
            setShowConfirmation(true);
        }
    }, 15000);

    return () => clearInterval(confirmationInterval);
  }, [trustScore, showConfirmation]);

  useEffect(() => {
    const handleDoubleClick = () => {
      decreaseTrust(5, "double-click");
      triggerCritique("clicking", "erratic double-click detected");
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
  }, [decreaseTrust, triggerCritique]);

  useEffect(() => {
    if (alertInterval.current) {
        clearInterval(alertInterval.current);
        alertInterval.current = null;
    }

    let intervalTime: number;

    if (trustScore < 20) {
        intervalTime = 2000;
    } else if (trustScore < 50) {
        intervalTime = 5000;
    } else if (trustScore < 70) {
        intervalTime = 10000;
    } else {
        return; // No alerts if trust score is high enough
    }

    alertInterval.current = setInterval(() => {
        const message = DISRUPTION_MESSAGES[Math.floor(Math.random() * DISRUPTION_MESSAGES.length)];
        toast({
            title: "SYSTEM_ALERT",
            description: message,
            variant: 'destructive',
            duration: intervalTime - 500,
        });
    }, intervalTime);

    return () => {
        if (alertInterval.current) {
            clearInterval(alertInterval.current);
        }
    };
  }, [trustScore, toast]);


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
    accessLevel,
    showConfirmation,
    setShowConfirmation,
  };

  return (
    <SystemContext.Provider value={value}>
      {children}
      {showAd && <AdOverlay />}
      <AreYouSureDialog />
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
