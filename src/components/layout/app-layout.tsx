"use client";

import { useSystem } from "@/hooks/use-system";
import { cn } from "@/lib/utils";
import { Header } from "./header";
import { TrustScoreMeter } from "../features/trust-score-meter";
import { CustomCursor } from "./custom-cursor";
import { ChaosWrapper } from "../features/chaos-wrapper";
import { FakeAIAssistant } from "../features/fake-ai-assistant";
import { MemeBot } from "../features/meme-bot";
import React, { useEffect } from "react";
import { usePathname } from "next/navigation";
import { ReloadLoader } from "../features/reload-loader";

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


  if (isBooting) {
    return (
      <main className="h-screen w-screen overflow-hidden bg-black text-accent">
        {children}
        <CustomCursor />
        <MemeBot />
      </main>
    )
  }

  return (
    <ChaosWrapper>
        <div 
          className={cn('min-h-screen w-full transition-all duration-500', fontClass)}
          style={trustStyle}
        >
          <CustomCursor />
          <FakeAIAssistant />
          <MemeBot />
          <Header />
          <TrustScoreMeter />
          <main className="p-4 md:p-8 md:ml-48" style={{padding: `calc(1rem + var(--layout-shift))`}}>
            <ReloadLoader>{children}</ReloadLoader>
          </main>
        </div>
    </ChaosWrapper>
  );
}
