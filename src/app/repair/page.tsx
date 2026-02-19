"use client";

import { Button } from "@/components/ui/button";
import { useSystem } from "@/hooks/use-system";
import { useState, useEffect } from "react";
import { cn } from "@/lib/utils";

export default function GlitchRepairPage() {
  const { fixGlitch, systemStability, triggerCritique } = useSystem();
  const [isRepairing, setIsRepairing] = useState(false);
  const [showEffect, setShowEffect] = useState(false);

  const handleFixGlitch = () => {
    setIsRepairing(true);
    setShowEffect(true);
    
    setTimeout(() => {
      fixGlitch();
      setIsRepairing(false);
    }, 1000);

    setTimeout(() => {
      setShowEffect(false);
    }, 500);
  };
  
  useEffect(() => {
    let timeout: NodeJS.Timeout;
    if (systemStability < 50) {
      timeout = setTimeout(() => {
        triggerCritique('inaction', 'has not attempted repair', `System stability is critical at ${systemStability}%`);
      }, 15000);
    }
    
    return () => clearTimeout(timeout);
  }, [systemStability, triggerCritique])

  return (
    <div className="text-center">
      <h1 className="text-5xl font-pixel font-bold mb-8 brutalist-border-bottom pb-4">GLITCH REPAIR SYSTEM</h1>

      <div className={cn(
        "relative mx-auto max-w-2xl brutalist-border brutalist-shadow p-8 bg-secondary transition-all",
        {"flicker": showEffect}
      )}>
        <p className="text-secondary-foreground font-mono mb-6">
          System integrity is compromised. Manual intervention required. Pressing the button will attempt to realign pixel matrices and purge corrupted data streams. Success is not guaranteed.
        </p>

        <Button 
          onClick={handleFixGlitch}
          disabled={isRepairing}
          className="brutalist-button w-full h-24 font-pixel text-4xl"
          variant="destructive"
        >
          {isRepairing ? "REPAIRING..." : "FIX GLITCH"}
        </Button>
      </div>

       <div className="mt-12 max-w-3xl mx-auto font-mono text-muted-foreground space-y-4 brutalist-border p-4">
        <h3 className="text-lg text-foreground font-bold font-pixel">SYSTEM_NOTICE</h3>
        <p>[//] This is your main function as technician. Monitor system stability and repair glitches as they arise.</p>
        <p>[//] Failure to maintain stability will result in total system collapse.</p>
        <p>[//] Your performance is being logged and evaluated.</p>
      </div>

    </div>
  );
}
