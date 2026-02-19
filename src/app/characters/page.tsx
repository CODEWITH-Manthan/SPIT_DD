"use client";
import { useState, useEffect } from 'react';
import { useSystem } from '@/hooks/use-system';
import { cn } from '@/lib/utils';
import Image from 'next/image';

// Local images placed in /public/ (ralph.png, felix.png, vanellope.png, calhoun.png).
// If local file not found, automatically falls back to Wikia CDN.
const characters = [
  {
    name: 'Ralph',
    game: 'Fix-It Felix Jr.',
    image: '/ralph.png',
    fallback: 'https://static.wikia.nocookie.net/wreckitralph/images/5/52/Wreck-it-ralph-ralph-pose.png/revision/latest/scale-to-width-down/350?cb=20190410183913',
    color: 'hsl(22, 90%, 52%)',
  },
  {
    name: 'Felix',
    game: 'Fix-It Felix Jr.',
    image: '/felix.png',
    fallback: 'https://static.wikia.nocookie.net/wreckitralph/images/9/94/Felix_stock_art.png/revision/latest/scale-to-width-down/350?cb=20190419042444',
    color: 'hsl(210, 80%, 52%)',
  },
  {
    name: 'Vanellope',
    game: 'Sugar Rush',
    image: '/vanellope.png',
    fallback: 'https://static.wikia.nocookie.net/wreckitralph/images/7/72/Vanellope_render.png/revision/latest/scale-to-width-down/350?cb=20190410195220',
    color: 'hsl(150, 70%, 42%)',
  },
  {
    name: 'Calhoun',
    game: "Hero's Duty",
    image: '/calhoun.png',
    fallback: 'https://static.wikia.nocookie.net/wreckitralph/images/b/be/Calhoun-render.png/revision/latest/scale-to-width-down/350?cb=20190410204714',
    color: 'hsl(0, 0%, 70%)',
  },
];

type Stats = {
  integrity: number;
  corruption: number;
  pixelStability: number;
};

export default function CharacterControlPanelPage() {
  const [selectedChar, setSelectedChar] = useState(characters[0]);
  const [stats, setStats] = useState<Stats>({ integrity: 0, corruption: 0, pixelStability: 0 });
  const [imgSrc, setImgSrc] = useState(characters[0].image);
  const { changeStability } = useSystem();

  // Reset image src and regenerate stats on character change
  useEffect(() => {
    setImgSrc(selectedChar.image);
    setStats({
      integrity: Math.floor(Math.random() * 40) + 60,
      corruption: Math.floor(Math.random() * 30),
      pixelStability: Math.floor(Math.random() * 20) + 80,
    });
  }, [selectedChar]);

  // Flicker effect for stats
  useEffect(() => {
    const interval = setInterval(() => {
      setStats(prev => ({
        integrity: Math.max(0, Math.min(100, prev.integrity + Math.round((Math.random() - 0.5) * 4))),
        corruption: Math.max(0, Math.min(100, prev.corruption + Math.round((Math.random() - 0.5) * 6))),
        pixelStability: Math.max(0, Math.min(100, prev.pixelStability + Math.round((Math.random() - 0.5) * 4))),
      }));
    }, 150);
    return () => clearInterval(interval);
  }, []);

  const handleSelect = (char: typeof characters[0]) => {
    setSelectedChar(char);
    changeStability(-1, `switched character to ${char.name}`);
  };

  return (
    <div className="space-y-8 min-h-screen">
      <h1 className="text-4xl md:text-5xl font-pixel font-bold brutalist-border-bottom pb-4 tracking-tight">
        CHARACTER CONTROL PANEL
      </h1>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
        {/* Sidebar */}
        <div className="md:col-span-1 space-y-4">
          <div className="brutalist-border p-5 bg-secondary shadow-xl">
            <h2 className="font-pixel text-xl mb-5 text-secondary-foreground border-b-2 border-primary/30 pb-2 uppercase tracking-widest">
              ▶ SELECT_UNIT:
            </h2>
            <div className="flex flex-col gap-3">
              {characters.map((char) => (
                <button
                  key={char.name}
                  onClick={() => handleSelect(char)}
                  style={selectedChar.name === char.name ? { borderColor: char.color } : {}}
                  className={cn(
                    'brutalist-button text-left p-3 font-pixel text-lg w-full transition-all duration-75 active:scale-95 flex items-center gap-3',
                    selectedChar.name === char.name
                      ? 'bg-primary text-primary-foreground translate-x-1 translate-y-1 shadow-none'
                      : 'bg-background text-foreground hover:bg-muted'
                  )}
                >
                  <span className="text-xl">{selectedChar.name === char.name ? '▶' : '○'}</span>
                  {char.name.toUpperCase()}
                </button>
              ))}
            </div>

            {/* Mini terminal */}
            <div className="mt-6 p-3 brutalist-border bg-black text-green-400 font-mono text-xs overflow-hidden h-36 leading-relaxed">
              <p className="opacity-70">$ UNIT_QUERY --active</p>
              <p className="animate-pulse">[SYS]: MONITORING — {selectedChar.name.toUpperCase()}</p>
              <p>[DATA]: INTEGRITY: {stats.integrity}%</p>
              <p>[DATA]: CORRUPTION: {stats.corruption}%</p>
              <p className="text-yellow-400">[WARN]: MEM_LEAK_DETECTED</p>
              <p className="text-green-300">$ █</p>
            </div>
          </div>
        </div>

        {/* Main panel */}
        <div
          className="md:col-span-2 brutalist-border p-6 md:p-8 bg-card relative overflow-hidden group"
          style={{ boxShadow: `4px 4px 0px ${selectedChar.color}` }}
        >
          {/* Scanline overlay */}
          <div
            className="absolute inset-0 pointer-events-none z-10"
            style={{
              background:
                'repeating-linear-gradient(0deg, transparent, transparent 2px, rgba(0,0,0,0.05) 2px, rgba(0,0,0,0.05) 4px)',
            }}
          />

          <div className="relative z-20 flex flex-col items-center text-center">
            {/* Status badge */}
            <div className="mb-4">
              <span className="bg-destructive text-destructive-foreground px-3 py-1 font-pixel text-xs animate-pulse uppercase tracking-widest">
                ◉ CRITICAL_STATUS: ACTIVE
              </span>
            </div>

            {/* Name */}
            <h2 className="text-5xl md:text-7xl font-pixel font-bold rgb-glitch-text mb-1 tracking-widest">
              {selectedChar.name.toUpperCase()}
            </h2>
            <p className="text-lg md:text-xl font-pixel text-muted-foreground mb-8 border border-muted-foreground/30 px-4 py-1 inline-block">
              RESOURCE: {selectedChar.game.toUpperCase()}
            </p>

            {/* Character Image — 280×280 */}
            <div className="mb-10 relative" style={{ width: '280px', height: '280px' }}>
              <div className="w-full h-full brutalist-border bg-black overflow-hidden relative group-hover:scale-[1.02] transition-transform duration-300">
                <Image
                  key={selectedChar.name}
                  src={imgSrc}
                  alt={selectedChar.name}
                  fill
                  className="object-cover object-top"
                  onError={() => setImgSrc(selectedChar.fallback)}
                  unoptimized
                />
                {/* Inner border glitch */}
                <div className="absolute inset-0 pointer-events-none border-2 border-primary/20" />
              </div>
              {/* Pixel corner decorators */}
              <div className="absolute -top-2 -right-2 w-5 h-5 bg-primary" />
              <div className="absolute -bottom-2 -left-2 w-5 h-5 bg-destructive" />
              <div className="absolute -top-2 -left-2 w-3 h-3 bg-muted-foreground/60" />
              <div className="absolute -bottom-2 -right-2 w-3 h-3 bg-muted-foreground/60" />
            </div>

            {/* Stats with progress bars */}
            <div className="w-full max-w-lg space-y-5 font-pixel">
              {/* Integrity */}
              <div>
                <div className="flex justify-between text-xl mb-1">
                  <span>INTEGRITY_INDEX:</span>
                  <span className="flicker tabular-nums">{stats.integrity}%</span>
                </div>
                <div className="w-full h-4 bg-secondary brutalist-border overflow-hidden">
                  <div
                    className="h-full bg-primary transition-all duration-300"
                    style={{ width: `${stats.integrity}%` }}
                  />
                </div>
              </div>

              {/* Corruption */}
              <div>
                <div className="flex justify-between text-xl mb-1">
                  <span>CORRUPTION_LEVEL:</span>
                  <span className="flicker text-destructive tabular-nums">{stats.corruption}%</span>
                </div>
                <div className="w-full h-4 bg-secondary brutalist-border overflow-hidden">
                  <div
                    className="h-full bg-destructive transition-all duration-300"
                    style={{ width: `${stats.corruption}%` }}
                  />
                </div>
              </div>

              {/* Pixel Stability */}
              <div>
                <div className="flex justify-between text-xl mb-1">
                  <span>PIXEL_COHERENCE:</span>
                  <span className="flicker tabular-nums">{stats.pixelStability}%</span>
                </div>
                <div className="w-full h-4 bg-secondary brutalist-border overflow-hidden">
                  <div
                    className="h-full transition-all duration-300"
                    style={{ width: `${stats.pixelStability}%`, backgroundColor: selectedChar.color }}
                  />
                </div>
              </div>
            </div>

            {/* Action buttons */}
            <div className="mt-10 flex flex-wrap gap-4 justify-center">
              <button
                onClick={() => changeStability(-5, `rebooted ${selectedChar.name}`)}
                className="brutalist-button px-6 py-3 bg-destructive text-destructive-foreground font-pixel text-lg hover:bg-destructive/90 active:translate-x-1 active:translate-y-1"
              >
                ✕ REBOOT_CHAR
              </button>
              <button
                onClick={() => changeStability(5, `stabilized ${selectedChar.name}`)}
                className="brutalist-button px-6 py-3 bg-primary text-primary-foreground font-pixel text-lg hover:bg-primary/90 active:translate-x-1 active:translate-y-1"
              >
                ◈ STABILIZE_PIXELS
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
