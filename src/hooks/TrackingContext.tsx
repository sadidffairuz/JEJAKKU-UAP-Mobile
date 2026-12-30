import { createContext, useContext, type ReactNode } from 'react';
import { useJourneyTracking } from './useJourneyTracking';

// Satu sesi GPS untuk seluruh app, jadi tidak berhenti saat pindah halaman.
const Context = createContext<ReturnType<typeof useJourneyTracking> | null>(null);
export function TrackingProvider({ children }: { children: ReactNode }) {
  return <Context.Provider value={useJourneyTracking()}>{children}</Context.Provider>;
}
export const useTracking = () => useContext(Context)!;
