"use client";

import { useSystem } from "@/hooks/use-system";
import { cn } from "@/lib/utils";
import { Header } from "./header";
import { TrustScoreMeter } from "../features/trust-score-meter";
import { CustomCursor } from "./custom-cursor";
import { ChaosWrapper } from "../features/chaos-wrapper";
import { FakeAIAssistant } from "../features/fake-ai-assistant";
import React, { useEffect } from "react";
import { usePathname } from "next/navigation";
import { ReloadLoader } from "../features/reload-loader";
import FaultyTerminal from "../features/faulty-terminal";

export function AppLayout({ children }: { children: React.ReactNode }) {
  const { trustScore, font, isLightMode } = useSystem();
  const pathname = usePathname();

  const isBooting = pathname === '/';

  const fontClass = {
    monospace: 'font-mono',
    serif: 'font-serif',
    pixel: 'font-pixel',
    comic: 'font-comic',
  }[font];

  const trustStyle: React.CSSProperties = {
    '--font-size-modifier': 1 - (100 - trustScore) * 0.002,
    '--button-opacity': 1 - (100 - trustScore) * 0.006,
    '--layout-shift': `${(100 - trustScore) * 0.1}px`,
    filter: `grayscale(${(100 - trustScore) * 0.01})`,
  } as React.CSSProperties;

  useEffect(() => {
    if (isLightMode) {
      document.documentElement.classList.remove('dark');
    } else {
      document.documentElement.classList.add('dark');
    }
  }, [isLightMode]);

  const terminalOverlay = (
    <div className="fixed inset-0 z-0 pointer-events-none" style={{ mixBlendMode: 'screen' }}>
      <FaultyTerminal
        scale={1.5}
        gridMul={[2, 1]}
        digitSize={1.2}
        timeScale={0.5}
        scanlineIntensity={0.1}
        glitchAmount={0}
        flickerAmount={0.1}
        noiseAmp={0.05}
        tint={isLightMode ? "#2E3A87" : "#A7EF9E"}
        mouseReact
        mouseStrength={0.2}
        brightness={isLightMode ? 0.6 : 0.8}
        pageLoadAnimation={isBooting}
      />
    </div>
  );


  if (isBooting) {
    return (
      <main className="h-screen w-screen overflow-hidden bg-black text-foreground relative">
        {terminalOverlay}
        <div className="relative z-10 h-full">
            {children}
        </div>
        <CustomCursor />
      </main>
    )
  }

  return (
    <ChaosWrapper>
        <div 
          className={cn('min-h-screen w-full transition-all duration-500 relative', fontClass)}
          style={trustStyle}
        >
          {terminalOverlay}
          <div className="relative z-10">
            <CustomCursor />
            <FakeAIAssistant />
            <Header />
            <TrustScoreMeter />
            <main className="p-4 md:p-8 md:ml-48" style={{padding: `calc(1rem + var(--layout-shift))`}}>
              <ReloadLoader>{children}</ReloadLoader>
            </main>
          </div>
        </div>
    </ChaosWrapper>
  );
}
