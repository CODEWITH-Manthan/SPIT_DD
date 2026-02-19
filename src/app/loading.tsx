
export default function Loading() {
  return (
    <div className="flex h-screen w-screen flex-col items-center justify-center bg-background text-center">
      <h1 className="text-6xl font-pixel font-bold text-primary animate-pulse">LOADING...</h1>
      <p className="mt-4 font-mono text-muted-foreground">Re-establishing connection to CORE_OS...</p>
    </div>
  );
}
