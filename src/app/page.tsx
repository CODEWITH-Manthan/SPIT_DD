"use client";

import { useRouter } from "next/navigation";
import { useEffect, useState, useRef } from "react";
import { Progress } from "@/components/ui/progress";
import { useSystem } from "@/hooks/use-system";

const bootLines = [
  "initializing unstable_interface.exe",
  "mounting virtual file system...",
  "allocating memory sectors...",
  "establishing neural link...",
  "scanning user behavior...",
  "calibrating trust matrix...",
  "trust score: 100",
  "access provisional",
  "purge sequence initiated...",
];

export default function BootPage() {
  const [lines, setLines] = useState<string[]>([]);
  const [progress, setProgress] = useState(100);
  const router = useRouter();
  const { triggerMemeBot } = useSystem();
  const memeBotTriggered = useRef(false);

  useEffect(() => {
    const lineInterval = setInterval(() => {
      setLines((prev) => {
        if (prev.length < bootLines.length) {
          return [...prev, bootLines[prev.length]];
        }
        clearInterval(lineInterval);
        return prev;
      });
    }, 300);

    return () => clearInterval(lineInterval);
  }, []);

  useEffect(() => {
    const lastLine = lines[lines.length - 1];
    if (lastLine?.includes("scanning user behavior") && !memeBotTriggered.current) {
      triggerMemeBot("initial user scan");
      memeBotTriggered.current = true;
    }
  }, [lines, triggerMemeBot]);

  useEffect(() => {
    if (lines.length >= bootLines.length) {
      const progressInterval = setInterval(() => {
        setProgress((prev) => {
          if (prev > 0) {
            return prev - 2;
          }
          clearInterval(progressInterval);
          setTimeout(() => router.push("/dev-console"), 500);
          return 0;
        });
      }, 50);
      return () => clearInterval(progressInterval);
    }
  }, [lines.length, router]);


  return (
    <div className="h-full w-full flex flex-col justify-center items-center p-8 scanlines">
      <div className="w-full max-w-4xl font-pixel text-2xl">
        {lines.map((line, i) => (
          <p key={i}>
            <span className="text-accent">&gt; </span>{line}
          </p>
        ))}
        {lines.length >= bootLines.length && (
            <div className="mt-8">
                <Progress value={progress} className="h-6 brutalist-border border-accent bg-transparent" />
                <p className="text-center mt-2">SYSTEM PURGE {progress}% COMPLETE</p>
            </div>
        )}
      </div>
    </div>
  );
}
