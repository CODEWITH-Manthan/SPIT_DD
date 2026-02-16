"use client";

import { useSystem } from "@/hooks/use-system";
import { cn } from "@/lib/utils";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";

const experiments = [
    {
      id: "01",
      title: "INTERFACE_EXPERIMENT_01",
      objective: "Measure hesitation",
      variables: "Cursor velocity, click delay",
      result: "Trust degradation observed",
      typography: "text-vertical h-48",
    },
    {
      id: "02",
      title: "INTERFACE_EXPERIMENT_02",
      objective: "Assess pattern recognition",
      variables: "Command input accuracy, error correction speed",
      result: "User adapts, but slowly",
      typography: "font-pixel text-2xl",
    },
    {
        id: "03",
        title: "INTERFACE_EXPERIMENT_03",
        objective: "Evaluate tolerance for UI instability",
        variables: "Layout shifts, font randomization, action delays",
        result: "Continued engagement despite high cognitive load",
        typography: "font-serif",
    }
];

export default function ExperimentsPage() {
    const { decreaseTrust, triggerCritique } = useSystem();

    const handleWrongClick = () => {
        decreaseTrust(3, "wrong click in experiments");
        triggerCritique("clicking", "clicked non-interactive element");
    }

    return (
        <div className="space-y-12" onClick={handleWrongClick}>
          <h1 className="text-4xl font-bold brutalist-border-bottom">INTERFACE_EXPERIMENTS</h1>
          
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 items-start">
            {experiments.map((exp) => (
                <div key={exp.id} className="p-4 brutalist-border bg-background" onClick={(e) => e.stopPropagation()}>
                    <Card className="brutalist-border bg-background shadow-none border-none">
                        <CardHeader>
                            <CardTitle className={cn("font-bold", exp.typography)}>{exp.title}</CardTitle>
                        </CardHeader>
                        <CardContent className={cn("space-y-4", exp.typography)}>
                            <p><strong>OBJECTIVE:</strong> {exp.objective}</p>
                            <p><strong>VARIABLES:</strong> {exp.variables}</p>
                            <p><strong>RESULT:</strong> {exp.result}</p>
                        </CardContent>
                    </Card>
                </div>
            ))}
          </div>
        </div>
    );
}
