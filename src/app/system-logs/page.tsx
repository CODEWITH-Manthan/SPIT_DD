"use client";

import { useState } from "react";
import { LogModal } from "@/components/system-logs/log-modal";
import { useSystem } from "@/hooks/use-system";

const logs = [
  { id: "LOG_01", name: "LOG_01.sys", description: "User session data from Q2." },
  { id: "LOG_02", name: "LOG_02.exe", description: "Cognitive response analysis." },
  { id: "LOG_03", name: "LOG_03.dat", description: "Heuristic evaluation protocols." },
  { id: "ARCHIVE_LOCKED", name: "ARCHIVE_LOCKED", description: "ACCESS DENIED." },
];

export default function SystemLogsPage() {
  const [selectedLog, setSelectedLog] = useState<string | null>(null);
  const { decreaseTrust, triggerCritique, switchFont, triggerAd } = useSystem();

  const handleLogClick = (logId: string) => {
    triggerAd();
    switchFont();
    if (logId === 'ARCHIVE_LOCKED') {
      decreaseTrust(15, 'attempted to access locked archive');
      triggerCritique('access control', 'attempted unauthorized access');
      setSelectedLog('ARCHIVE_LOCKED');
    } else {
      setSelectedLog(logId);
    }
  };
  
  return (
    <div className="p-4">
      <h1 className="text-4xl font-bold mb-8 brutalist-border-bottom">SYSTEM_LOGS/</h1>
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        {logs.map((log) => (
          <div
            key={log.id}
            onClick={() => handleLogClick(log.id)}
            className="p-6 brutalist-border brutalist-shadow bg-secondary text-secondary-foreground cursor-pointer hover:bg-primary hover:text-primary-foreground transition-colors"
          >
            <h2 className="text-2xl font-bold">{log.name}</h2>
            <p className="mt-2">{log.description}</p>
          </div>
        ))}
      </div>

      <LogModal logId={selectedLog} onClose={() => setSelectedLog(null)} />
    </div>
  );
}
