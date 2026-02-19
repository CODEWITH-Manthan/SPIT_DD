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
      // This logic runs only on the client to avoid hydration errors
      const randomPart = Math.random().toString(36).substring(7).toUpperCase();
      setBreadcrumb(`ROOT/GAMES/${log.id}/${randomPart}/DIAGNOSTICS.log`);

      if (log.id !== 'ARCHIVE_LOCKED') {
        const randomEra = ERAS[Math.floor(Math.random() * ERAS.length)];
        setEra(randomEra);
      }
    }
  }, [log]);

  const isOpen = log !== null;

  const renderContent = () => {
    if(!log) return null;
    const content = log.content || "Log content corrupted. Please reboot.";

    switch (era) {
      case 'win95': return <Win95 logId={logId} content={content} />;
      case 'aiGlass': return <AIGlass logId={logId} content={content} />;
      case 'brutalist': return <Brutalist logId={logId} content={content} />;
      case 'skeuomorphic': return <Skeuomorphic logId={logId} content={content} />;
      default: return <Brutalist logId={logId} content={content} />;
    }
  };

  return (
    <Dialog open={isOpen} onOpenChange={(open) => !open && onClose()}>
      <DialogContent className="max-w-4xl w-full p-0 border-0 overflow-hidden rounded-none brutalist-border">
        <DialogHeader className="p-4 bg-background border-b-2 border-border">
          <DialogTitle className="font-pixel">DIAGNOSTIC LOG: {logId}</DialogTitle>
          <DialogDescription className="font-mono">{breadcrumb}</DialogDescription>
        </DialogHeader>
        {renderContent()}
      </DialogContent>
    </Dialog>
  );
}
