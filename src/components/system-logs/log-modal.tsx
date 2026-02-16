"use client";

import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogDescription } from "@/components/ui/dialog";
import { useSystem } from "@/hooks/use-system";
import { useEffect, useState } from "react";
import { Win95 } from "./log-styles/win95";
import { AIGlass } from "./log-styles/ai-glass";
import { Brutalist } from "./log-styles/brutalist";
import { Skeuomorphic } from "./log-styles/skeuomorphic";

type Era = 'win95' | 'aiGlass' | 'brutalist' | 'skeuomorphic';
const ERAS: Era[] = ['win95', 'aiGlass', 'brutalist', 'skeuomorphic'];

export function LogModal({ logId, onClose }: { logId: string | null; onClose: () => void; }) {
  const [era, setEra] = useState<Era>('brutalist');

  useEffect(() => {
    if (logId && logId !== 'ARCHIVE_LOCKED') {
      const randomEra = ERAS[Math.floor(Math.random() * ERAS.length)];
      setEra(randomEra);
    }
  }, [logId]);

  const isOpen = logId !== null;

  const renderContent = () => {
    if(logId === 'ARCHIVE_LOCKED') {
      return (
        <div className="p-8 bg-destructive text-destructive-foreground text-center">
          <h2 className="text-4xl font-bold">ACCESS DENIED</h2>
          <p className="mt-4 text-lg">Your trust score is insufficient. Further attempts will be logged.</p>
        </div>
      );
    }

    switch (era) {
      case 'win95': return <Win95 logId={logId} />;
      case 'aiGlass': return <AIGlass logId={logId} />;
      case 'brutalist': return <Brutalist logId={logId} />;
      case 'skeuomorphic': return <Skeuomorphic logId={logId} />;
      default: return <p>Loading log data...</p>;
    }
  };

  const breadcrumb = `ROOT/USER/${Math.random().toString(36).substring(7).toUpperCase()}/.../${logId}.log`;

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
