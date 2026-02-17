"use client";

import { useEffect, useState } from "react";
import { Progress } from "@/components/ui/progress";

const loadingTexts = [
    "RECALIBRATING NEURAL NETS...",
    "DEFRAGMENTING MEMORY...",
    "QUERYING SUB-CONSCIOUS...",
    "PURGING CACHE...",
    "VERIFYING REALITY...",
    "COMPILING EXISTENCE...",
    "LOADING ANOMALIES..."
];

export default function Loading() {
    const [progress, setProgress] = useState(0);
    const [text, setText] = useState(loadingTexts[0]);

    useEffect(() => {
        const textInterval = setInterval(() => {
            setText(loadingTexts[Math.floor(Math.random() * loadingTexts.length)]);
        }, 750);

        const progressInterval = setInterval(() => {
            setProgress(prev => {
                const newProgress = prev + Math.random() * 20;
                if (newProgress >= 100) {
                    return 0; // restart
                }
                return newProgress;
            });
        }, 300);

        return () => {
            clearInterval(textInterval);
            clearInterval(progressInterval);
        };
    }, []);

  return (
    <div className="fixed inset-0 z-[100] flex flex-col items-center justify-center bg-background text-foreground p-8">
        <div className="w-full max-w-lg text-center">
            <p className="font-pixel text-4xl animate-pulse mb-8">{text}</p>
            <Progress value={progress} className="h-6 brutalist-border border-foreground bg-transparent" />
        </div>
    </div>
  );
}
