"use client";

import { useState, useEffect } from 'react';
import Loading from '@/app/loading';
import { usePathname } from 'next/navigation';

export function ReloadLoader({ children }: { children: React.ReactNode }) {
  const [isLoading, setIsLoading] = useState(false);
  const pathname = usePathname();

  useEffect(() => {
    const navigationEntries = performance.getEntriesByType("navigation");
    if (navigationEntries.length > 0 && (navigationEntries[0] as PerformanceNavigationTiming).type === 'reload') {
      setIsLoading(true);
      const timer = setTimeout(() => {
        setIsLoading(false);
      }, 1500); // Duration for the loading animation

      return () => clearTimeout(timer);
    }
  }, [pathname]); // Rerun on path change to reset for next potential reload

  if (isLoading) {
    return <Loading />;
  }

  return <>{children}</>;
}
