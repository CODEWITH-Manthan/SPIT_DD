"use client";

import { useSystem } from "@/hooks/use-system";
import { Progress } from "@/components/ui/progress";
import { Button } from "../ui/button";

export function TrustScoreMeter() {
  const { trustScore, isLightMode, toggleLightMode } = useSystem();

  const getGradientColor = () => {
    const red = [233, 79, 55]; // Punch Red
    const lime = [182, 245, 0]; // Acid Lime
    const percent = trustScore / 100;
    
    const r = Math.round(red[0] + (lime[0] - red[0]) * percent);
    const g = Math.round(red[1] + (lime[1] - red[1]) * percent);
    const b = Math.round(red[2] + (lime[2] - red[2]) * percent);

    return `rgb(${r}, ${g}, ${b})`;
  }

  return (
    <div className="fixed bottom-4 right-4 w-64 z-50 p-2 bg-background brutalist-border brutalist-shadow">
      <div className="flex justify-between items-center mb-1">
        <label htmlFor="trust-score" className="text-sm font-bold">TRUST SCORE:</label>
        <div className="flex items-center gap-2">
            <span className="font-bold">{trustScore}</span>
            <Button onClick={toggleLightMode} className="brutalist-button h-7 px-2 text-xs" size="sm">
                {isLightMode ? "LGT" : "DRK"}
            </Button>
        </div>
      </div>
      <Progress 
        id="trust-score"
        value={trustScore} 
        className="h-6 brutalist-border" 
        style={{
          '--progress-color': getGradientColor()
        } as React.CSSProperties}
      />
    </div>
  );
}
