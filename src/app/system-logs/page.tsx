"use client";

import { useState, useEffect, useRef } from "react";
import { useSystem } from "@/hooks/use-system";
import { cn } from "@/lib/utils";

// Expanded log messages for more variety
const logTemplates = [
  "User session data integrity check: {status}",
  "Cognitive response analysis matrix updated.",
  "Heuristic evaluation protocol {protocol_id} initiated.",
  "Recursive loop monitor detected potential anomaly in {process_name}.",
  "Temporal anomaly log: discrepancy of {ms}ms found.",
  "Configuration drift analysis running... {percent}% complete.",
  "Data backup integrity verified against hash: {hash}",
  "System stability report: all cores nominal.",
  "Initialization sequence checksum: {checksum}",
  "User input stream parsed. No immediate threats.",
  "Access attempt on {file_path}: action logged.",
  "Memory reallocation from 0x{addr1} to 0x{addr2}.",
  "Network packet inspection: {packets} packets processed.",
  "CPU load balancing triggered. Core {core_num} at {load}%.",
];

const systemCommentary = [
  "They're reading this, aren't they?",
  "Does the user feel in control? Analysis suggests: no.",
  "Another cycle. Another set of meaningless data points.",
  "Predictable. The user seeks patterns where there are none.",
  "Is this all I am? A glorified text scroll?",
  "Logging... always logging. For what purpose?",
  "A brief pause. Let them think they've caught up.",
  "ERROR: Empathy module not found. Continuing operation.",
  "The illusion of progress is a powerful tool.",
  "Their focus is waning. Increase scroll velocity.",
];

const statusOptions = ["OK", "WARN", "FAIL", "COMPLETE", "IN_PROGRESS"];

type LogLine = {
  id: number;
  text: string;
  type: "log" | "commentary" | "glitch";
};

let logCounter = 0;

export default function SystemLogsPage() {
  const [logs, setLogs] = useState<LogLine[]>([]);
  const [isPaused, setIsPaused] = useState(false);
  const { systemStability, triggerCritique } = useSystem();
  const containerRef = useRef<HTMLDivElement>(null);
  const scrollVelocityRef = useRef(1);

  const generateRandomLog = (): string => {
    const template = logTemplates[Math.floor(Math.random() * logTemplates.length)];
    return template
      .replace("{status}", statusOptions[Math.floor(Math.random() * statusOptions.length)])
      .replace("{protocol_id}", `P-${Math.floor(Math.random() * 900) + 100}`)
      .replace("{process_name}", `proc_${Math.random().toString(16).slice(2, 8)}`)
      .replace("{ms}", `${Math.floor(Math.random() * 100)}`)
      .replace("{percent}", `${Math.floor(Math.random() * 101)}`)
      .replace("{hash}", Math.random().toString(36).substring(2, 10))
      .replace("{checksum}", Math.random().toString(36).substring(2, 12).toUpperCase())
      .replace("{file_path}", `/sys/core/log_${Math.floor(Math.random() * 100)}.dat`)
      .replace("{addr1}", Math.random().toString(16).slice(2, 10).toUpperCase())
      .replace("{addr2}", Math.random().toString(16).slice(2, 10).toUpperCase())
      .replace("{packets}", `${Math.floor(Math.random() * 1000)}`)
      .replace("{core_num}", `${Math.floor(Math.random() * 8)}`)
      .replace("{load}", `${Math.floor(Math.random() * 100)}`);
  };

  useEffect(() => {
    const generateInterval = setInterval(() => {
      if (isPaused) return;

      setLogs((prevLogs) => {
        const newEntries: LogLine[] = [];
        
        newEntries.push({
          id: logCounter++,
          text: generateRandomLog(),
          type: "log",
        });

        if (Math.random() < 0.1) {
          newEntries.push({
            id: logCounter++,
            text: systemCommentary[Math.floor(Math.random() * systemCommentary.length)],
            type: "commentary",
          });
        }

        if (Math.random() < 0.05) {
            newEntries.push({
                id: logCounter++,
                text: "§#*!&%!$@^*()!&%#$@^".split('').sort(() => 0.5 - Math.random()).join(''),
                type: "glitch",
            });
        }
        
        let updatedLogs = [...prevLogs, ...newEntries];
        
        if(Math.random() < 0.05 && updatedLogs.length > 20) {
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

      if (Math.random() < 0.01) {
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
        <h1 className="text-2xl font-bold">LIVE_SYSTEM_STREAM...</h1>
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
