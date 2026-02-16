export function Brutalist({ logId, content }: { logId: string | null; content: string }) {
  return (
    <div className="p-8 bg-background text-foreground">
      <h1 className="text-6xl font-extrabold uppercase break-all">LOG_{logId}</h1>
      <p className="mt-8 text-xl">
        {content.toUpperCase()}
      </p>
    </div>
  );
}
