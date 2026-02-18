"use client";

import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogDescription } from "@/components/ui/dialog";
import { useEffect, useState } from "react";
import { Win95 } from "./log-styles/win95";
import { AIGlass } from "./log-styles/ai-glass";
import { Brutalist } from "./log-styles/brutalist";
import { Skeuomorphic } from "./log-styles/skeuomorphic";

type Era = 'win95' | 'aiGlass' | 'brutalist' | 'skeuomorphic';
const ERAS: Era[] = ['win95', 'aiGlass', 'brutalist', 'skeuomorphic'];

type Log = { id: string; content: string };

export function LogModal({ log, onClose }: { log: Log | null; onClose: () => void; }) {
  const [era, setEra] = useState<Era>('brutalist');
  const [breadcrumb, setBreadcrumb] = useState('');
  const logId = log?.id;

  useEffect(() => {
    if (log) {
      const randomPart = Math.random().toString(36).substring(7).toUpperCase();
      setBreadcrumb(`ROOT/USER/${randomPart}/.../${log.id}.log`);

      if (log.id !== 'ARCHIVE_LOCKED') {
        const randomEra = ERAS[Math.floor(Math.random() * ERAS.length)];
        setEra(randomEra);
      }
    }
  }, [log]);

  const isOpen = log !== null;

  const renderContent = () => {
    if(!log) return null;
    if(log.id === 'ARCHIVE_LOCKED') {
      return (
        <div className="p-8 bg-destructive text-destructive-foreground text-center">
          <h2 className="text-4xl font-bold">ACCESS DENIED</h2>
          <p className="mt-4 text-lg">Your trust score is insufficient. Further attempts will be logged.</p>
        </div>
      );
    }

    const content = log.content || "Log content corrupted. Please reboot.";

    switch (era) {
      case 'win95': return <Win95 logId={logId} content={content} />;
      case 'aiGlass': return <AIGlass logId={logId} content={content} />;
      case 'brutalist': return <Brutalist logId={logId} content={content} />;
      case 'skeuomorphic': return <Skeuomorphic logId={logId} content={content} />;
      default: return <p>Loading log data...</p>;
    }
  };

  return (
    <Dialog open={isOpen} onOpenChange={(open) => !open && onClose()}>
      <DialogContent className="max-w-4xl w-full p-0 border-0 overflow-hidden rounded-none brutalist-border">
        <DialogHeader className="p-4 bg-background border-b-2 border-black">
          <DialogTitle className="font-mono">Reading: {logId}</DialogTitle>
          <DialogDescription className="font-mono">{breadcrumb}</DialogDescription>
        </DialogHeader>
        {renderContent()}
      </DialogContent>
    </Dialog>
  );
}
