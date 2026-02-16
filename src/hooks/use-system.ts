import { useContext } from 'react';
import { SystemContext } from '@/contexts/system-context';

export function useSystem() {
  const context = useContext(SystemContext);
  if (context === undefined) {
    throw new Error('useSystem must be used within a SystemProvider');
  }
  return context;
}
