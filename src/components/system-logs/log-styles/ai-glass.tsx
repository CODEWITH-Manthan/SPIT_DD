export function AIGlass({ logId, content }: { logId: string | null; content: string }) {
  return (
    <div className="p-8 bg-black/30 backdrop-blur-xl text-white" style={{
      background: 'radial-gradient(circle, rgba(46, 58, 135, 0.5) 0%, rgba(46, 58, 135, 0.1) 70%)',
    }}>
      <h2 className="text-3xl font-light tracking-wider">LOG :: {logId}</h2>
      <div className="mt-6 p-4 border border-white/20 rounded-lg bg-white/5">
        <p className="font-light text-lg leading-relaxed">{content}</p>
      </div>
    </div>
  );
}
