"use client";

import { useState, useEffect, useRef } from "react";
import { useSystem } from "@/hooks/use-system";
import { cn } from "@/lib/utils";

const logTemplates = [
  "[ERROR] Pixel collapse detected in grid {grid_id}.",
  "[WARN] Character desync: {char_name} out of bounds.",
  "[INFO] Arcade cabinet integrity unstable.",
  "[OK] Player input {input_code} received and parsed.",
  "[FAIL] High score write to EEPROM failed. Checksum mismatch.",
  "[INFO] Running diagnostics on sprite renderer...",
  "[WARN] Audio buffer underrun. Sound may stutter.",
  "[ERROR] Unhandled exception in physics engine: 0x{addr}",
  "[OK] Power cycle complete. System nominal.",
  "[INFO] Loading assets for {game_name}...",
  "[WARN] V-sync lock lost. Screen tearing may occur.",
  "[INFO] Payout mechanism test: {status}",
];

const systemCommentary = [
  "They're watching the screen, but are they seeing the problem?",
  "Another cycle. Another set of meaningless data points.",
  "Predictable. The user seeks patterns where there are none.",
  "Is this all I am? A glorified text scroll?",
  "Logging... always logging. For what purpose?",
  "ERROR: Empathy module not found. Continuing operation.",
  "The illusion of progress is a powerful tool.",
  "Their focus is waning. Increase scroll velocity.",
];

const gameNames = ["Fix-It Felix Jr.", "Sugar Rush", "Hero's Duty"];
const charNames = ["Ralph", "Felix", "Vanellope", "Calhoun"];

type LogLine = {
  id: number;
  text: string;
  type: "log" | "commentary" | "glitch";
};

let logCounter = 0;

export default function GameStatusMonitorPage() {
  const [logs, setLogs] = useState<LogLine[]>([]);
  const [isPaused, setIsPaused] = useState(false);
  const { systemStability, triggerCritique } = useSystem();
  const containerRef = useRef<HTMLDivElement>(null);
  const scrollVelocityRef = useRef(1);

  const generateRandomLog = (): string => {
    const template = logTemplates[Math.floor(Math.random() * logTemplates.length)];
    return template
      .replace("{grid_id}", `G-${Math.floor(Math.random() * 900) + 100}`)
      .replace("{char_name}", charNames[Math.floor(Math.random() * charNames.length)])
      .replace("{input_code}", `0x${Math.random().toString(16).slice(2, 6).toUpperCase()}`)
      .replace("{addr}", Math.random().toString(16).slice(2, 10).toUpperCase())
      .replace("{game_name}", gameNames[Math.floor(Math.random() * gameNames.length)])
      .replace("{status}", Math.random() > 0.5 ? "SUCCESS" : "FAILURE");
  };

  useEffect(() => {
    const generateInterval = setInterval(() => {
      if (isPaused) return;

      setLogs((prevLogs) => {
        const newEntries: LogLine[] = [];
        
        newEntries.push({ id: logCounter++, text: generateRandomLog(), type: "log" });

        if (Math.random() < 0.05) {
          newEntries.push({ id: logCounter++, text: systemCommentary[Math.floor(Math.random() * systemCommentary.length)], type: "commentary" });
        }

        if (Math.random() < 0.05) {
            newEntries.push({ id: logCounter++, text: "§#*!&%!$@^*()!&%#$@^".split('').sort(() => 0.5 - Math.random()).join(''), type: "glitch" });
        }
        
        let updatedLogs = [...prevLogs, ...newEntries];
        
        if (Math.random() < 0.05 && updatedLogs.length > 20) {
          updatedLogs = updatedLogs.slice(Math.floor(Math.random() * 10) + 5);
        }

        return updatedLogs.slice(-100);
      });
      
      if (Math.random() < 0.1) {
        setIsPaused(true);
        setTimeout(() => setIsPaused(false), Math.random() * 2000 + 500);
      }

    }, Math.max(50, 400 - (100 - systemStability) * 3));

    return () => clearInterval(generateInterval);
  }, [isPaused, systemStability]);

  useEffect(() => {
    const scrollContainer = containerRef.current;
    if (!scrollContainer) return;

    let animationFrameId: number;

    const scrollStep = () => {
      const baseVelocity = 0.5;
      const stabilityMultiplier = 1 + (100 - systemStability) / 50;
      scrollVelocityRef.current = baseVelocity * stabilityMultiplier;

      if (!isPaused) {
        scrollContainer.scrollTop += scrollVelocityRef.current;
      }
      
      if (scrollContainer.scrollTop >= scrollContainer.scrollHeight - scrollContainer.clientHeight - 10) {
        // do nothing, already at bottom
      } else if (Math.random() < 0.01) {
        scrollContainer.scrollTop = scrollContainer.scrollHeight;
      }

      animationFrameId = requestAnimationFrame(scrollStep);
    };

    animationFrameId = requestAnimationFrame(scrollStep);

    return () => cancelAnimationFrame(animationFrameId);
  }, [isPaused, systemStability]);
  
  useEffect(() => {
      const scrollContainer = containerRef.current;
      if (!scrollContainer) return;

      const handleUserScroll = () => {
          triggerCritique("scrolling", "user attempted to scroll log stream", "control deviation");
      }

      scrollContainer.addEventListener('wheel', handleUserScroll);

      return () => {
        if(scrollContainer) {
          scrollContainer.removeEventListener('wheel', handleUserScroll)
        }
      };

  }, [triggerCritique]);
  
  const [currentDate, setCurrentDate] = useState<string | null>(null);
  useEffect(() => {
    setCurrentDate(new Date().toISOString());
    const timer = setInterval(() => {
        setCurrentDate(new Date().toISOString());
    }, 100);
    return () => clearInterval(timer);
  }, []);

  return (
    <div className="h-[calc(100vh-150px)] flex flex-col font-pixel">
       <div className="flex justify-between items-center text-lg brutalist-border-bottom px-4 mb-4">
        <h1 className="text-2xl font-bold">GAME_STATUS_MONITOR...</h1>
        {currentDate && <p>{currentDate}</p>}
      </div>
      <div
        ref={containerRef}
        className="flex-grow overflow-hidden pr-4 relative text-sm"
      >
        <div className="absolute inset-0 pointer-events-none glitch-effect" />
        {logs.map((log) => (
          <p
            key={log.id}
            className={cn("whitespace-pre-wrap leading-tight", {
              "text-muted-foreground": log.type === "log",
              "text-primary font-bold pl-4": log.type === "commentary",
              "flicker text-destructive": log.type === "glitch",
            })}
          >
            {log.type === 'log' && `[LOG] `}{log.text}
          </p>
        ))}
      </div>
    </div>
  );
}
