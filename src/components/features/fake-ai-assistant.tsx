"use client";

import { useSystem } from "@/hooks/use-system";
import { usePathname } from "next/navigation";
import { useEffect, useRef } from "react";

export function FakeAIAssistant() {
    const { triggerCritique } = useSystem();
    const pathname = usePathname();
    const hesitationTimer = useRef<NodeJS.Timeout | null>(null);

    useEffect(() => {
        const resetTimer = () => {
            if (hesitationTimer.current) {
                clearTimeout(hesitationTimer.current);
            }
            hesitationTimer.current = setTimeout(() => {
                triggerCritique('navigation', 'hesitated on page', `Currently on ${pathname}`);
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
