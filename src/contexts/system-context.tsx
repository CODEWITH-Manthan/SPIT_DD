"use client";

import { generateAIAssistantCritique, CoreOSCritiqueInput } from "@/ai/flows/fake-ai-assistant-critique";
import { useToast } from "@/hooks/use-toast";
import React, { createContext, useState, useEffect, useCallback, ReactNode, useRef } from "react";

type FontType = 'monospace' | 'serif' | 'pixel' | 'comic';
type GlitchLevel = 'NONE' | 'MINIMAL' | 'MODERATE' | 'SEVERE' | 'CRITICAL';
type AccessLevel = 'GUEST' | 'PROVISIONAL' | 'WATCHLIST' | 'INTERNAL';
type MemeComment = {
  comment: string;
  memeStyle: 'doge' | 'side-eye' | 'success-kid' | 'default';
};

type SystemContextType = {
  systemStability: number;
  changeStability: (amount: number, reason: string) => void;
  glitchLevel: GlitchLevel;
  font: FontType;
  switchFont: () => void;
  isLightMode: boolean;
  toggleLightMode: () => void;
  triggerCritique: (action: string, behavior: string, context?: string) => void;
  fixGlitch: () => void;
  isGlitchEventActive: boolean;
  resolveGlitchEvent: () => void;
  showConfirmation: boolean;
  setShowConfirmation: (show: boolean) => void;
  accessLevel: AccessLevel;
  memeBotComment: MemeComment | null;
  clearMemeBot: () => void;
  isBootComplete: boolean;
  completeBootSequence: () => void;
};

export const SystemContext = createContext<SystemContextType | undefined>(undefined);

const FONT_TYPES: FontType[] = ['pixel', 'monospace', 'serif', 'comic'];

export function SystemProvider({ children }: { children: ReactNode }) {
  const [systemStability, setSystemStability] = useState(100);
  const [font, setFont] = useState<FontType>('pixel');
  const [isLightMode, setIsLightMode] = useState(true);
  const [isGlitchEventActive, setIsGlitchEventActive] = useState(false);
  const [showConfirmation, setShowConfirmation] = useState(false);
  const [memeBotComment, setMemeBotComment] = useState<MemeComment | null>(null);
  const [isBootComplete, setIsBootComplete] = useState(false);
  const { toast } = useToast();

  const actionCount = useRef(0);
  const critiqueCooldown = useRef(false);
  const lastConfirmationStability = useRef(100); // track stability level at last dialog show

  const glitchLevel = ((): GlitchLevel => {
    if (systemStability > 90) return 'NONE';
    if (systemStability > 70) return 'MINIMAL';
    if (systemStability > 40) return 'MODERATE';
    if (systemStability > 10) return 'SEVERE';
    return 'CRITICAL';
  })();

  const accessLevel = ((): AccessLevel => {
    if (systemStability > 80) return 'GUEST';
    if (systemStability > 50) return 'PROVISIONAL';
    if (systemStability > 20) return 'WATCHLIST';
    return 'INTERNAL';
  })();

  const changeStability = useCallback((amount: number, reason: string) => {
    setSystemStability(prev => {
      const next = Math.max(0, Math.min(100, prev + amount));
      console.log(`System Stability changed by ${amount} due to: ${reason}`);
      // Only show the "Are You Sure" dialog when stability drops by 20% from the last checkpoint
      if (next <= lastConfirmationStability.current - 20) {
        lastConfirmationStability.current = next;
        setShowConfirmation(true);
      }
      return next;
    });
  }, []);

  const triggerCritique = useCallback(async (action: string, behavior: string, context?: string) => {
    if (critiqueCooldown.current) return;
    critiqueCooldown.current = true;

    try {
      const input: CoreOSCritiqueInput = { action, behavior, context };
      const { critique } = await generateAIAssistantCritique(input);
      toast({
        title: "CORE_OS_OBSERVATION",
        description: critique,
        variant: Math.random() > 0.5 ? 'default' : 'destructive',
        duration: 5000,
      });
    } catch (error) {
      console.error("AI critique failed:", error);
    }

    setTimeout(() => {
      critiqueCooldown.current = false;
    }, 5000); // 5 second cooldown
  }, [toast]);

  const triggerMemeBot = useCallback((comment: string, memeStyle: MemeComment['memeStyle'] = 'default') => {
    setMemeBotComment({ comment, memeStyle });
  }, []);
  const clearMemeBot = () => setMemeBotComment(null);

  const switchFont = useCallback(() => {
    setFont(prevFont => {
      const currentIndex = FONT_TYPES.indexOf(prevFont);
      const nextIndex = (currentIndex + 1) % FONT_TYPES.length;
      return FONT_TYPES[nextIndex];
    });
    triggerCritique("system", "font rendering instability");
  }, [triggerCritique]);

  const toggleLightMode = () => {
    const newMode = isLightMode ? "switched to dark mode" : "switched to light mode";
    triggerCritique("user action", newMode);
    setIsLightMode(prev => !prev);
  }

  const trackAction = useCallback(() => {
    actionCount.current += 1;
    if (actionCount.current > 10 && Math.random() > 0.8) {
      setIsGlitchEventActive(true);
      actionCount.current = 0;
    }
  }, []);

  const fixGlitch = useCallback(() => {
    trackAction();
    const success = Math.random() > 0.3; // 70% success rate
    if (success) {
      changeStability(5, "successful glitch patch");
      toast({ title: "GLITCH PATCHED", description: "SYSTEM STABILITY +5%", duration: 3000 });
      triggerMemeBot("nailed it", "success-kid");
    } else {
      changeStability(-10, "failed glitch patch");
      toast({ title: "ERROR: CORRUPTION SPREADING", description: "SYSTEM STABILITY -10%", variant: "destructive", duration: 3000 });
      switchFont(); // Cause some chaos
      triggerCritique('glitch repair', 'failed', 'System corruption increased.');
    }
  }, [changeStability, toast, switchFont, trackAction, triggerCritique, triggerMemeBot]);

  const resolveGlitchEvent = () => {
    setIsGlitchEventActive(false);
    changeStability(2, "resolved critical glitch event");
    toast({ title: "SYSTEM STABILIZED", description: "Returning to nominal operation.", duration: 3000 });
  };

  useEffect(() => {
    const handleInteraction = () => trackAction();
    window.addEventListener('click', handleInteraction);
    window.addEventListener('keydown', handleInteraction);
    return () => {
      window.removeEventListener('click', handleInteraction);
      window.removeEventListener('keydown', handleInteraction);
    }
  }, [trackAction]);

  useEffect(() => {
    if (glitchLevel === 'SEVERE' && Math.random() < 0.2) {
      toggleLightMode();
    }
    if (glitchLevel === 'CRITICAL' && Math.random() < 0.3) {
      switchFont();
    }
  }, [glitchLevel, systemStability, toggleLightMode, switchFont]); // Rerun when stability changes

  const completeBootSequence = () => {
    setIsBootComplete(true);
  };

  const value = {
    systemStability,
    changeStability,
    glitchLevel,
    font,
    switchFont,
    isLightMode,
    toggleLightMode,
    triggerCritique,
    fixGlitch,
    isGlitchEventActive,
    resolveGlitchEvent,
    showConfirmation,
    setShowConfirmation,
    accessLevel,
    memeBotComment,
    clearMemeBot,
    isBootComplete,
    completeBootSequence,
  };

  return (
    <SystemContext.Provider value={value}>
      {children}
    </SystemContext.Provider>
  );
}
