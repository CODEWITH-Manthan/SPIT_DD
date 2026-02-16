"use client";

import { useSystem } from "@/hooks/use-system";
import { useEffect, useState } from "react";
import { Button } from "../ui/button";
import { X } from "lucide-react";
import { cn } from "@/lib/utils";

const memeStyles = {
  doge: {
      font: "font-comic",
      className: "bg-secondary text-secondary-foreground",
      position: "top-1/4 left-10",
      template: (text: string) => `wow. such ${text}. much funny.`
  },
  "side-eye": {
      font: "font-serif",
      className: "bg-primary text-primary-foreground",
      position: "bottom-1/3 right-10",
      template: (text: string) => `*side eyes in ${text}*`
  },
  "success-kid": {
      font: "font-sans font-bold",
      className: "bg-accent text-accent-foreground",
      position: "top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2",
      template: (text: string) => text.toUpperCase(),
  },
  default: {
      font: "font-pixel",
      className: "bg-primary text-primary-foreground",
      position: "bottom-10 left-10",
      template: (text: string) => text,
  }
};


export function MemeBot() {
  const { memeBotComment, clearMemeBot } = useSystem();
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
      if (memeBotComment) {
          setIsVisible(true);
          const timer = setTimeout(() => {
              clearMemeBot();
          }, 7000); // 7 seconds
          return () => clearTimeout(timer);
      } else {
          setIsVisible(false);
      }
  }, [memeBotComment, clearMemeBot]);

  if (!isVisible || !memeBotComment) {
      return null;
  }

  const styleKey = (memeBotComment.memeStyle.toLowerCase() in memeStyles ? memeBotComment.memeStyle.toLowerCase() : 'default') as keyof typeof memeStyles;
  const style = memeStyles[styleKey];
  const text = style.template(memeBotComment.comment);

  return (
      <div className={cn(
          "fixed z-[250] p-4 backdrop-blur-sm brutalist-border brutalist-shadow text-lg flex flex-col gap-2 animate-in fade-in zoom-in-95",
          style.position,
          style.font,
          style.className
      )}>
          <div className="flex justify-between items-center">
              <p className="font-bold">MEMEBOT_9000</p>
              <Button variant="ghost" size="icon" className="h-6 w-6" onClick={clearMemeBot}>
                  <X className="h-4 w-4" />
              </Button>
          </div>
          <p>{text}</p>
      </div>
  );
}
