"use client";

import { useState } from "react";
import { LogModal } from "@/components/system-logs/log-modal";
import { useSystem } from "@/hooks/use-system";

const logs = [
  { id: "LOG_01", name: "LOG_01.sys", description: "User session data.", content: "[03:14:07] User hesitation detected." },
  { id: "LOG_02", name: "LOG_02.exe", description: "Cognitive response analysis.", content: "[03:14:08] Confidence dropping." },
  { id: "LOG_03", name: "LOG_03.dat", description: "Heuristic evaluation.", content: "[03:14:10] Monitoring increased." },
  { id: "LOG_04", name: "LOG_04.dll", description: "Recursive loop monitor.", content: "[03:15:21] Unrecognized command input." },
  { id: "LOG_05", name: "LOG_05.tmp", description: "Temporal anomaly log.", content: "[03:16:01] Font change initiated. Monitoring user reaction." },
  { id: "LOG_06", name: "LOG_06.cfg", description: "Configuration drift.", content: "[03:18:45] Unauthorized access attempt on ARCHIVE_LOCKED." },
  { id: "LOG_07", name: "LOG_07.bak", description: "Data backup integrity.", content: "[03:20:11] Negative feedback sentiment detected." },
  { id: "LOG_08", name: "LOG_08.sys", description: "System stability report.", content: "[03:22:05] System alert triggered due to low trust." },
  { id: "LOG_09", name: "LOG_09.ini", description: "Initialization sequence.", content: "[03:22:30] UI instability protocol activated." },
  { id: "LOG_10", name: "LOG_10.txt", description: "User input stream.", content: "[03:25:02] Anomalous navigation pattern detected." },
  { id: "ARCHIVE_LOCKED", name: "ARCHIVE_LOCKED", description: "ACCESS DENIED.", content: "ACCESS DENIED" },
];

type Log = typeof logs[0];


export default function SystemLogsPage() {
  const [selectedLog, setSelectedLog] = useState<Log | null>(null);
  const { decreaseTrust, triggerCritique, switchFont, triggerAd } = useSystem();

  const handleLogClick = (log: Log) => {
    triggerAd();
    switchFont();
    if (log.id === 'ARCHIVE_LOCKED') {
      decreaseTrust(15, 'attempted to access locked archive');
      triggerCritique('access control', 'attempted unauthorized access');
      setSelectedLog(log);
    } else {
      setSelectedLog(log);
    }
  };
  
  return (
    <div className="p-4">
      <h1 className="text-4xl font-bold mb-8 brutalist-border-bottom">SYSTEM_LOGS/</h1>
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        {logs.map((log) => (
          <div
            key={log.id}
            onClick={() => handleLogClick(log)}
            className="p-6 brutalist-border brutalist-shadow bg-secondary text-secondary-foreground cursor-pointer hover:bg-primary hover:text-primary-foreground transition-colors"
          >
            <h2 className="text-2xl font-bold">{log.name}</h2>
            <p className="mt-2">{log.description}</p>
          </div>
        ))}
      </div>

      <LogModal log={selectedLog} onClose={() => setSelectedLog(null)} />
    </div>
  );
}
