"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { cn } from "@/lib/utils";
import { useSystem } from "@/hooks/use-system";
import { Button } from "../ui/button";
import { useState } from "react";
import { TerminalSquare } from "lucide-react";

const navLinks = [
  { href: "/dev-console", label: "DEV_CONSOLE" },
  { href: "/system-logs", label: "SYSTEM_LOGS" },
  { href: "/game", label: "GAME" },
  { href: "/access-request", label: "FEEDBACK" },
];

export function Header() {
  const pathname = usePathname();
  const { triggerAd, switchFont } = useSystem();
  const [hovered, setHovered] = useState<string | null>(null);

  const handleNavClick = (href: string) => {
    if(href !== pathname) {
      triggerAd();
      switchFont();
    }
  }

  return (
    <aside 
      className="fixed top-0 left-0 h-screen w-48 bg-background brutalist-border-right flex-col items-center py-8 z-40 hidden md:flex"
      style={{ opacity: 'var(--button-opacity)' }}
      onMouseLeave={() => setHovered(null)}
    >
      <div className="flex flex-col items-center justify-center mb-12">
        <TerminalSquare className="w-16 h-16 text-primary" />
        <h1 
          className="text-2xl font-bold text-center mt-2"
        >
          HackerDesk
        </h1>
      </div>
      <nav className="flex flex-col items-stretch gap-4 w-full px-4">
        {navLinks.map(({ href, label }) => {
          const isActive = pathname.startsWith(href);
          const isHovered = hovered === label;
          const rotate = isHovered ? (Math.random() - 0.5) * 15 : 0;
          const translate = isHovered ? (Math.random() - 0.5) * 10 : 0;

          return (
            <Link key={href} href={href} passHref>
              <Button
                onMouseEnter={() => setHovered(label)}
                onClick={() => handleNavClick(href)}
                variant={isActive ? "secondary" : "ghost"}
                className={cn(
                  "brutalist-button w-full justify-center transition-transform duration-100",
                  isActive && "bg-secondary text-secondary-foreground"
                )}
                style={{
                  transform: `rotate(${rotate}deg) translateX(${translate}px)`
                }}
              >
                {label}
              </Button>
            </Link>
          )
        })}
      </nav>
    </aside>
  );
}
