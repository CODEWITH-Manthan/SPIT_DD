"use client";

import { useSystem } from "@/hooks/use-system";
import { usePathname } from "next/navigation";
import { useEffect, useRef } from "react";

export function FakeAIAssistant() {
    const { triggerCritique } = useSystem();
    const pathname = usePathname();
    const hesitationTimer = useRef<NodeJS.Timeout | null>(null);
    const lastActionTime = useRef(Date.now());

    useEffect(() => {
        const resetTimer = () => {
            lastActionTime.current = Date.now();
            if (hesitationTimer.current) {
                clearTimeout(hesitationTimer.current);
            }
            hesitationTimer.current = setTimeout(() => {
                if ((Date.now() - lastActionTime.current) >= 9900) { // Check if it's been idle
                    triggerCritique('inaction', 'user has not interacted with the system', `Idle on ${pathname}`);
                }
            }, 10000); // 10 seconds of inactivity
        };
        
        resetTimer();
        window.addEventListener('mousemove', resetTimer);
        window.addEventListener('click', resetTimer);
        window.addEventListener('keydown', resetTimer);

        return () => {
            if (hesitationTimer.current) {
                clearTimeout(hesitationTimer.current);
            }
            window.removeEventListener('mousemove', resetTimer);
            window.removeEventListener('click', resetTimer);
            window.removeEventListener('keydown', resetTimer);
        };
    }, [pathname, triggerCritique]);

    return null; // This component is for logic, not rendering
}
