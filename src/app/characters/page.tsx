"use client";
import { useState, useEffect } from 'react';
import { useSystem } from '@/hooks/use-system';
import { cn } from '@/lib/utils';
import Image from 'next/image';

const characters = [
  { name: 'Ralph', game: 'Fix-It Felix Jr.', image: '/ralph.png' },
  { name: 'Felix', game: 'Fix-It Felix Jr.', image: '/felix.png' },
  { name: 'Vanellope', game: 'Sugar Rush', image: '/vanellope.png' },
  { name: 'Calhoun', game: "Hero's Duty", image: '/calhoun.png' },
];

type Stats = {
  integrity: number;
  corruption: number;
  pixelStability: number;
};

export default function CharacterControlPanelPage() {
  const [selectedChar, setSelectedChar] = useState(characters[0]);
  const [stats, setStats] = useState<Stats>({ integrity: 0, corruption: 0, pixelStability: 0 });
  const { changeStability } = useSystem();

  useEffect(() => {
    const generateStats = () => {
      setStats({
        integrity: Math.floor(Math.random() * 40) + 60,
        corruption: Math.floor(Math.random() * 30),
        pixelStability: Math.floor(Math.random() * 20) + 80,
      });
    };
    generateStats();
  }, [selectedChar]);

  useEffect(() => {
    const flickerInterval = setInterval(() => {
      setStats(prev => ({
        integrity: Math.max(0, Math.min(100, prev.integrity + Math.round((Math.random() - 0.5) * 4))),
        corruption: Math.max(0, Math.min(100, prev.corruption + Math.round((Math.random() - 0.5) * 6))),
        pixelStability: Math.max(0, Math.min(100, prev.pixelStability + Math.round((Math.random() - 0.5) * 4))),
      }));
    }, 150);

    return () => clearInterval(flickerInterval);
  }, []);
  
  const handleSelect = (char: typeof characters[0]) => {
    setSelectedChar(char);
    changeStability(-1, `switched character to ${char.name}`);
  }

  return (
    <div className="space-y-8">
      <h1 className="text-5xl font-pixel font-bold mb-8 brutalist-border-bottom pb-4">CHARACTER CONTROL PANEL</h1>
      <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
        <div className="md:col-span-1 space-y-4">
            <div className="brutalist-border p-4 bg-secondary">
                <h2 className='font-pixel text-2xl mb-4 text-secondary-foreground'>SELECT CHARACTER:</h2>
                <div className='flex flex-col gap-2'>
                    {characters.map(char => (
                        <button
                            key={char.name}
                            onClick={() => handleSelect(char)}
                            className={cn(
                                'brutalist-button text-left p-2 font-pixel text-lg w-full',
                                selectedChar.name === char.name
                                    ? 'bg-primary text-primary-foreground'
                                    : 'bg-background text-foreground'
                            )}
                        >
                            {char.name.toUpperCase()}
                        </button>
                    ))}
                </div>
            </div>
        </div>

        <div className="md:col-span-2 brutalist-border brutalist-shadow p-6">
          {selectedChar && (
            <div className="flex flex-col items-center text-center">
              <h2 className="text-6xl font-pixel font-bold rgb-glitch-text">{selectedChar.name.toUpperCase()}</h2>
              <p className="text-xl font-pixel text-muted-foreground">[{selectedChar.game}]</p>
              
              <div className="my-8 w-64 h-64 relative brutalist-border bg-background">
                  {/* Placeholder for character image */}
                  <div className="w-full h-full flex items-center justify-center">
                      <p className="text-muted-foreground font-pixel">IMAGE_CORRUPTED</p>
                  </div>
              </div>

              <div className="w-full max-w-md space-y-4 font-pixel text-2xl">
                <div className="flex justify-between">
                  <span>INTEGRITY:</span>
                  <span className='flicker'>{stats.integrity}%</span>
                </div>
                <div className="flex justify-between">
                  <span>CORRUPTION:</span>
                  <span className='flicker text-destructive'>{stats.corruption}%</span>
                </div>
                <div className="flex justify-between">
                  <span>PIXEL_STABILITY:</span>
                  <span className='flicker'>{stats.pixelStability}%</span>
                </div>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
