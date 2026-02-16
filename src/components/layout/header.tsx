"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { cn } from "@/lib/utils";
import { useSystem } from "@/hooks/use-system";
import { Button } from "../ui/button";

const navLinks = [
  { href: "/dev-console", label: "DEV_CONSOLE" },
  { href: "/system-logs", label: "SYSTEM_LOGS" },
  { href: "/experiments", label: "EXPERIMENTS" },
  { href: "/access-request", label: "ACCESS_REQUEST" },
];

export function Header() {
  const pathname = usePathname();
  const { triggerAd, switchFont, isLightMode, toggleLightMode } = useSystem();
  
  const handleNavClick = (href: string) => {
    if(href !== pathname) {
      triggerAd();
      switchFont();
    }
  }

  return (
    <header className="p-4 brutalist-border-bottom transform -rotate-1 origin-top-left w-[101vw] -ml-1 -mt-1 bg-background" style={{ opacity: 'var(--button-opacity)' }}>
      <nav className="flex items-center justify-between flex-wrap gap-4 w-full">
        <h1 className="text-lg font-bold">SYSTEM://UNSTABLE_INTERFACE</h1>
        <div className="flex items-center gap-2 flex-wrap justify-center">
          {navLinks.map(({ href, label }) => {
            const isActive = pathname.startsWith(href);
            return (
              <Link key={href} href={href} passHref>
                <Button
                  onClick={() => handleNavClick(href)}
                  variant={isActive ? "secondary" : "ghost"}
                  className={cn(
                    "brutalist-button",
                    isActive && "bg-secondary text-secondary-foreground"
                  )}
                >
                  {label}
                </Button>
              </Link>
            )
          })}
        </div>
        <Button onClick={toggleLightMode} className="brutalist-button">
          {isLightMode ? "Light Mode" : "Dark Mode"}
        </Button>
      </nav>
    </header>
  );
}
