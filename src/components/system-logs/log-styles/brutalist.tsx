export function Brutalist({ logId }: { logId: string | null }) {
  return (
    <div className="p-8 bg-background text-foreground">
      <h1 className="text-6xl font-extrabold uppercase break-all">LOG_{logId}</h1>
      <p className="mt-8 text-xl">
        RAW DATA: USER ACTION CLASSIFIED AS SUB-OPTIMAL. CLICK-PATH DEVIATION EXCEEDS 98TH PERCENTILE. MOUSE VELOCITY ERRATIC. INPUT DELAY SIGNIFICANT. CONCLUSION: LOW CONFIDENCE.
      </p>
    </div>
  );
}
