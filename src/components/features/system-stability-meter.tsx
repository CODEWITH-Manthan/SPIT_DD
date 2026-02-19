"use client";

import { useSystem } from "@/hooks/use-system";
import { Progress } from "@/components/ui/progress";

export function SystemStabilityMeter() {
  const { systemStability, glitchLevel } = useSystem();

  const getGradientColor = () => {
    const red = [233, 79, 55];
    const lime = [182, 245, 0];
    const percent = systemStability / 100;
    
    const r = Math.round(red[0] + (lime[0] - red[0]) * percent);
    const g = Math.round(red[1] + (lime[1] - red[1]) * percent);
    const b = Math.round(red[2] + (lime[2] - red[2]) * percent);

    return `rgb(${r}, ${g}, ${b})`;
  }

  return (
    <div className="fixed bottom-4 right-4 w-72 z-50 p-2 bg-background brutalist-border brutalist-shadow font-pixel">
      <div className="flex justify-between items-center mb-1 text-sm">
        <label htmlFor="system-stability" className="font-bold">SYSTEM STABILITY:</label>
        <span className="font-bold">{systemStability}%</span>
      </div>
      <Progress 
        id="system-stability"
        value={systemStability} 
        className="h-6 brutalist-border" 
        style={{
          '--progress-color': getGradientColor()
        } as React.CSSProperties}
      />
      <div className="flex justify-between items-center mt-1 text-sm">
        <label className="font-bold">GLITCH LEVEL:</label>
        <span className="font-bold">{glitchLevel}</span>
      </div>
    </div>
  );
}
