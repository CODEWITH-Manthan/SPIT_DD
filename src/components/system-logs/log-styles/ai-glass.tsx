export function AIGlass({ logId }: { logId: string | null }) {
  return (
    <div className="p-8 bg-black/30 backdrop-blur-xl text-white" style={{
      background: 'radial-gradient(circle, rgba(46, 58, 135, 0.5) 0%, rgba(46, 58, 135, 0.1) 70%)',
    }}>
      <h2 className="text-3xl font-light tracking-wider">LOG :: {logId}</h2>
      <div className="mt-6 p-4 border border-white/20 rounded-lg bg-white/5">
        <p className="font-light text-lg leading-relaxed">Behavioral analysis indicates a pattern of hesitation followed by impulsive action. Trust score degradation is within acceptable parameters for initial system exposure. The subject exhibits standard curiosity and suspicion. No immediate intervention required.</p>
      </div>
    </div>
  );
}
