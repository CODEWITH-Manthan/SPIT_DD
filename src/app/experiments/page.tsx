"use client";

import { DinoGame } from "@/components/features/dino-game";
import { useSystem } from "@/hooks/use-system";

export default function ExperimentsPage() {
    const { decreaseTrust, triggerCritique } = useSystem();

    const handleWrongClick = () => {
        decreaseTrust(3, "wrong click during experiment");
        triggerCritique("clicking", "clicked non-interactive area during experiment");
    }

    return (
        <div className="space-y-12" onClick={handleWrongClick}>
          <h1 className="text-4xl font-bold brutalist-border-bottom">INTERFACE_EXPERIMENTS</h1>
          
          <div onClick={(e) => e.stopPropagation()}>
            <DinoGame />
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8 text-sm text-muted-foreground font-mono">
            <div className="brutalist-border p-4">
                <h2 className="font-bold text-lg text-foreground">EXPERIMENT_ARCHIVE:</h2>
                <p><strong>EXP_01:</strong> Hesitation Measurement. Result: Trust degradation observed.</p>
                <p><strong>EXP_02:</strong> Pattern Recognition Assessment. Result: User adapts, but slowly.</p>
                <p><strong>EXP_03:</strong> UI Instability Tolerance. Result: Continued engagement despite high cognitive load.</p>
            </div>
            <div className="brutalist-border p-4">
                <h2 className="font-bold text-lg text-foreground">CURRENT_EVALUATION: EXP_04</h2>
                <p><strong>OBJECTIVE:</strong> Assess user adaptability to inverted motor control schemes.</p>
                <p><strong>VARIABLES:</strong> Jump (ArrowDown), Duck (ArrowUp), Error Rate (Collisions).</p>
                <p><strong>HYPOTHESIS:</strong> User will exhibit initial confusion, leading to a temporary decrease in trust, followed by adaptation and performance improvement.</p>
            </div>
          </div>
        </div>
    );
}
