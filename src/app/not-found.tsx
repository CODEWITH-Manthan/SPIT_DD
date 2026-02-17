"use client";

import { DinoGame } from "@/components/features/dino-game";
import Link from "next/link";
import { Button } from "@/components/ui/button";

export default function NotFound() {
    return (
        <div className="flex flex-col items-center justify-center h-[calc(100vh-200px)] text-center space-y-8 dark scanlines relative">
            <h1 className="text-8xl font-bold text-primary font-pixel animate-pulse">404</h1>
            <h2 className="text-3xl font-bold">ANOMALY DETECTED :: PATH NOT FOUND</h2>
            <p>A deviation in your navigation has been logged. An immediate cognitive reflex test is required to proceed.</p>
            <div className="w-full max-w-4xl">
                <DinoGame />
            </div>
            <div>
              <Link href="/dev-console" passHref>
                <Button variant="link" className="text-accent text-lg">
                  &gt; Return to Console
                </Button>
              </Link>
            </div>
        </div>
    );
}
