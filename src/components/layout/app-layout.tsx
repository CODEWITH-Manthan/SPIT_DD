"use client";

import { useSystem } from "@/hooks/use-system";
import { cn } from "@/lib/utils";
import { Header } from "./header";
import { SystemStabilityMeter } from "../features/system-stability-meter";
import { CustomCursor } from "./custom-cursor";
import { ChaosWrapper } from "../features/chaos-wrapper";
import { FakeAIAssistant } from "../features/fake-ai-assistant";
import React, { useEffect } from "react";
import { usePathname } from "next/navigation";
import { BootScreen } from "../features/boot-screen";
import { AreYouSureDialog } from "../features/are-you-sure-dialog";
import { MemeBot } from "../features/meme-bot";
import { CriticalGlitchEvent } from "../features/critical-glitch-event";

export function AppLayout({ children }: { children: React.ReactNode }) {
  const { 
    systemStability, 
    font, 
    isLightMode, 
    glitchLevel, 
    isGlitchEventActive,
    isBootComplete,
    completeBootSequence
  } = useSystem();
  
  const pathname = usePathname();

  const fontClass = {
    monospace: 'font-mono',
    serif: 'font-serif',
    pixel: 'font-pixel',
    comic: 'font-comic',
  }[font];
  
  const scanlineOpacity = {
    'NONE': 0,
    'MINIMAL': 0.1,
    'MODERATE': 0.2,
    'SEVERE': 0.4,
    'CRITICAL': 0.6
  }[glitchLevel];

  const stabilityStyle: React.CSSProperties = {
    '--font-size-modifier': 1 - (100 - systemStability) * 0.002,
    '--button-opacity': 1 - (100 - systemStability) * 0.006,
    '--layout-shift': `${(100 - systemStability) * 0.1}px`,
    '--scanline-opacity': scanlineOpacity,
    '--shake-intensity': `${(100 - systemStability) * 0.2}px`,
    filter: `grayscale(${(100 - systemStability) * 0.005}) blur(${(100 - systemStability) * 0.0005}px)`,
  } as React.CSSProperties;

  useEffect(() => {
    if (isLightMode) {
      document.documentElement.classList.remove('dark');
    } else {
      document.documentElement.classList.add('dark');
    }
  }, [isLightMode]);

  if (!isBootComplete) {
    return <BootScreen onComplete={completeBootSequence} />;
  }

  return (
    <>
      <CustomCursor />
      {systemStability === 0 ? (
        <main className="h-screen w-screen overflow-hidden bg-black relative flex flex-col items-center justify-center text-center p-4 font-pixel text-destructive">
          <div className="brutalist-border border-destructive p-8 max-w-2xl w-full space-y-4">
            <h1 className="text-6xl md:text-8xl font-bold rgb-glitch-text animate-pulse">
              GAME OVER
            </h1>
            <p className="text-2xl text-accent">ARCADE://CORE_OS</p>
            <div className="text-left text-lg md:text-xl space-y-2 text-white">
                <p><span className="text-accent">STATUS:</span> CATASTROPHIC_FAILURE</p>
                <p><span className="text-accent">REASON:</span> SYSTEM_STABILITY_ZERO</p>
                <p><span className="text-accent">FINAL_DIAGNOSIS:</span> USER_ERROR</p>
            </div>
             <p className="pt-8 text-3xl text-white animate-pulse">
              INSERT COIN TO REBOOT
            </p>
            <p className="text-sm text-muted-foreground">(FUNCTION_NOT_IMPLEMENTED)</p>
          </div>
        </main>
      ) : (
        <ChaosWrapper>
          <div 
            className={cn(
              'min-h-screen w-full transition-all duration-500 relative scanline-overlay',
              fontClass,
              {'pixelate-anim': isGlitchEventActive}
              )}
            style={stabilityStyle}
          >
            <div className="relative z-10">
              <FakeAIAssistant />
              <Header />
              <SystemStabilityMeter />
              <main className="p-4 md:p-8" style={{padding: `calc(1rem + var(--layout-shift))`}}>
                {children}
              </main>
              <AreYouSureDialog />
              <MemeBot />
            </div>
             {isGlitchEventActive && <CriticalGlitchEvent />}
          </div>
        </ChaosWrapper>
      )}
    </>
  );
}
