"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { cn } from "@/lib/utils";
import { useSystem } from "@/hooks/use-system";
import { Button } from "../ui/button";
import { useState } from "react";
import { Menu } from "lucide-react";
import { Sheet, SheetContent, SheetTrigger } from "@/components/ui/sheet";

const navLinks = [
  { href: "/dev-console", label: "DEV_CONSOLE" },
  { href: "/system-logs", label: "SYSTEM_LOGS" },
  { href: "/access-request", label: "FEEDBACK" },
];

export function Header() {
  const pathname = usePathname();
  const { triggerAd, switchFont, isLightMode, toggleLightMode } = useSystem();
  const [hovered, setHovered] = useState<string | null>(null);
  const [open, setOpen] = useState(false);

  const handleNavClick = (href: string) => {
    if (href !== pathname) {
      triggerAd();
      switchFont();
    }
    setOpen(false); // Close sheet on navigation
  };

  const NavContent = () => (
    <>
      {navLinks.map(({ href, label }) => {
        const isActive = pathname.startsWith(href);
        const isHovered = hovered === label;
        const rotate = isHovered ? (Math.random() - 0.5) * 25 : 0;
        const translate = isHovered ? (Math.random() - 0.5) * 15 : 0;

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
                transform: `rotate(${rotate}deg) translateX(${translate}px)`,
              }}
            >
              {label}
            </Button>
          </Link>
        );
      })}
    </>
  );

  return (
    <header
      className="sticky top-0 z-40 w-full bg-background brutalist-border-bottom flex items-center justify-between p-4"
      style={{ opacity: "var(--button-opacity)" }}
      onMouseLeave={() => setHovered(null)}
    >
      <Link
        href="/dev-console"
        className="flex flex-col items-center justify-center"
      >
        <h1 className="text-2xl font-bold tracking-widest uppercase">
          HackerDesk
        </h1>
      </Link>

      {/* Desktop Navigation */}
      <nav className="hidden md:flex items-center gap-4">
        <NavContent />
        <Button onClick={toggleLightMode} className="brutalist-button" size="sm">
            {isLightMode ? "LGT" : "DRK"}
        </Button>
      </nav>

      {/* Mobile Navigation */}
      <div className="md:hidden">
        <Sheet open={open} onOpenChange={setOpen}>
          <SheetTrigger asChild>
            <Button variant="ghost" size="icon">
              <Menu className="h-6 w-6" />
              <span className="sr-only">Open Menu</span>
            </Button>
          </SheetTrigger>
          <SheetContent
            side="left"
            className="brutalist-border-right bg-background p-4 w-64"
          >
            <Link
              href="/dev-console"
              className="flex flex-col items-center justify-center mb-12 mt-4"
              onClick={() => setOpen(false)}
            >
              <h1 className="text-2xl font-bold tracking-widest uppercase">
                HackerDesk
              </h1>
            </Link>
            <nav className="flex flex-col items-stretch gap-4 w-full">
              <NavContent />
              <Button
                onClick={() => {
                  toggleLightMode();
                  setOpen(false);
                }}
                variant="ghost"
                className="brutalist-button w-full justify-center"
              >
                {isLightMode ? "Dark Mode" : "Light Mode"}
              </Button>
            </nav>
          </SheetContent>
        </Sheet>
      </div>
    </header>
  );
}
