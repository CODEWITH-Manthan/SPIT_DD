"use client";

import { useState } from "react";
import { Button } from "@/components/ui/button";
import { LogModal } from "@/components/system-logs/log-modal";
import { useSystem } from "@/hooks/use-system";
import { ShatteringButton } from "@/components/features/shattering-button";

type Game = {
  id: string;
  name: string;
  diagnostics: string;
};

const games: Game[] = [
  { id: "fix-it-felix", name: "Fix-It Felix Jr.", diagnostics: "Log corrupted: Asset integrity check failed. Multiple sprites rendering outside of designated grid. Collision detection failing intermittently. High score table overflow error." },
  { id: "sugar-rush", name: "Sugar Rush", diagnostics: "Log corrupted: Kart physics engine desynced from master clock. Power-up distribution algorithm biased towards 'Cherry Bomb'. King Candy's character model loading with Vanellope's texture maps." },
  { id: "heros-duty", name: "Hero's Duty", diagnostics: "Log corrupted: Cy-Bug spawn rate exceeds safe parameters. Player weapon calibration drifting. Difficulty scaling inverted. Beacon light effect rendering as solid black." },
];

export default function GameSelectionPage() {
  const [selectedGame, setSelectedGame] = useState<Game | null>(null);
  const { changeStability } = useSystem();

  const handleGameSelect = (game: Game) => {
    setSelectedGame(game);
    changeStability(-2, `loaded corrupted diagnostics for ${game.name}`);
  };

  const handleCloseModal = () => {
    setSelectedGame(null);
  };

  return (
    <div className="text-center">
      <h1 className="text-5xl font-pixel font-bold mb-8 brutalist-border-bottom pb-4">GAME SELECTION</h1>
      
      <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-12">
        {games.map((game) => (
          <div key={game.id} className="brutalist-border brutalist-shadow p-6 bg-secondary text-secondary-foreground flex flex-col justify-between">
            <h2 className="text-3xl font-pixel font-bold mb-4">{game.name}</h2>
            <Button
              onClick={() => handleGameSelect(game)}
              className="brutalist-button w-full font-pixel text-lg"
            >
              LOAD DIAGNOSTICS
            </Button>
          </div>
        ))}
      </div>
      
      <div className="flex flex-col items-center justify-center gap-4">
        <h2 className="text-2xl font-pixel">INITIATE GAME CYCLE?</h2>
        <ShatteringButton />
      </div>

      <LogModal
        log={selectedGame ? { id: selectedGame.id, content: selectedGame.diagnostics } : null}
        onClose={handleCloseModal}
      />
    </div>
  );
}
