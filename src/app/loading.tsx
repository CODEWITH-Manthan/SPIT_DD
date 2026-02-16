export default function Loading() {
  return (
    <div className="fixed inset-0 z-[100] flex items-center justify-center bg-black text-accent scanlines">
      <p className="font-pixel text-4xl animate-pulse">LOADING...</p>
    </div>
  );
}
