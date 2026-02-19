"use client";

import { generateAIAssistantCritique } from "@/ai/flows/fake-ai-assistant-critique";
import { useToast } from "@/hooks/use-toast";
import React, { createContext, useState, useEffect, useCallback, ReactNode, useRef } from "react";
import { CriticalGlitchEvent } from "@/components/features/critical-glitch-event";

type FontType = 'monospace' | 'serif' | 'pixel' | 'comic';
type GlitchLevel = 'NONE' | 'MINIMAL' | 'MODERATE' | 'SEVERE' | 'CRITICAL';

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
};

export const SystemContext = createContext<SystemContextType | undefined>(undefined);

const FONT_TYPES: FontType[] = ['pixel', 'monospace', 'serif', 'comic'];

export function SystemProvider({ children }: { children: ReactNode }) {
  const [systemStability, setSystemStability] = useState(100);
  const [font, setFont] = useState<FontType>('pixel');
  const [isLightMode, setIsLightMode] = useState(false);
  const [isGlitchEventActive, setIsGlitchEventActive] = useState(false);
  const { toast } = useToast();
  
  const actionCount = useRef(0);

  const glitchLevel = ((): GlitchLevel => {
    if (systemStability > 90) return 'NONE';
    if (systemStability > 70) return 'MINIMAL';
    if (systemStability > 40) return 'MODERATE';
    if (systemStability > 10) return 'SEVERE';
    return 'CRITICAL';
  })();

  const changeStability = useCallback((amount: number, reason: string) => {
    setSystemStability(prev => Math.max(0, Math.min(100, prev + amount)));
    console.log(`System Stability changed by ${amount} due to: ${reason}`);
  }, []);

  const triggerCritique = useCallback(async (action: string, behavior: string, context?: string) => {
    try {
      const { critique } = await generateAIAssistantCritique({ action, behavior, context });
      toast({
        title: "CORE_OS_OBSERVATION",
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

  const toggleLightMode = () => setIsLightMode(prev => !prev);

  const trackAction = useCallback(() => {
    actionCount.current += 1;
    if (actionCount.current > 2 && Math.random() > 0.5) {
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
    } else {
      changeStability(-10, "failed glitch patch");
      toast({ title: "ERROR: CORRUPTION SPREADING", description: "SYSTEM STABILITY -10%", variant: "destructive", duration: 3000 });
      switchFont(); // Cause some chaos
    }
  }, [changeStability, toast, switchFont, trackAction]);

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
  };

  return (
    <SystemContext.Provider value={value}>
      {children}
      {isGlitchEventActive && <CriticalGlitchEvent />}
    </SystemContext.Provider>
  );
}
