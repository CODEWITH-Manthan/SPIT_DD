"use client";

import { useSystem } from "@/hooks/use-system";
import { Button } from "../ui/button";

export function CriticalGlitchEvent() {
  const { resolveGlitchEvent, changeStability } = useSystem();

  const handleStabilize = () => {
    resolveGlitchEvent();
  };
  
  const handleIgnore = () => {
    changeStability(-15, "ignored critical glitch event");
    resolveGlitchEvent();
  }

  return (
    <div className="fixed inset-0 bg-black/90 z-[500] flex flex-col items-center justify-center text-center p-8">
      <h1 className="text-8xl font-pixel text-destructive rgb-glitch-text animate-pulse">
        CRITICAL GLITCH EVENT
      </h1>
      <p className="mt-4 text-2xl text-accent font-pixel">
        Multiple cascading failures detected. System integrity at critical levels.
      </p>
      <div className="mt-12 flex gap-8">
        <Button 
            onClick={handleStabilize}
            className="brutalist-button h-24 px-12 text-4xl font-pixel"
        >
            STABILIZE CORE
        </Button>
        <Button 
            onClick={handleIgnore}
            variant="destructive"
            className="brutalist-button h-24 px-12 text-4xl font-pixel"
        >
            IGNORE
        </Button>
      </div>
    </div>
  );
}
