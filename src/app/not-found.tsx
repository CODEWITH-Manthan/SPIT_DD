"use client";

import Link from "next/link";
import { Button } from "@/components/ui/button";

export default function NotFound() {
    return (
        <div className="flex flex-col items-center justify-center h-[calc(100vh-200px)] text-center space-y-8">
            <h1 className="text-8xl font-bold text-primary font-pixel rgb-glitch-text">404</h1>
            <h2 className="text-3xl font-bold font-pixel">PATH CORRUPTED :: RESOURCE NOT FOUND</h2>
            <p className="max-w-md">The requested data path has collapsed into a singularity. A full system reset might be required. Your movements have been logged.</p>
            <div>
              <Link href="/" passHref>
                <Button variant="link" className="text-primary text-lg font-pixel">
                  &gt; Return to Game Select
                </Button>
              </Link>
            </div>
        </div>
    );
}
