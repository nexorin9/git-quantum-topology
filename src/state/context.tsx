/**
 * Git Quantum Topology - Global State Context
 *
 * This module provides a React Context provider for global state
 * that wraps the Zustand store for easier access in components.
 */

import { createContext, useContext, useMemo } from 'react';
import {
  useAppStore,
  type AppState,
  type GitState,
  type SelectionState,
  type SimulationState,
  type UIState,
  type StatsState,
} from './store';

// Context type
interface AppStateContextType {
  store: AppState;
  useStore: typeof useAppStore;
}

// Create context
const AppStateContext = createContext<AppStateContextType | undefined>(undefined);

// Context provider props
interface AppStateProviderProps {
  children: React.ReactNode;
}

// Context provider component
export function AppStateProvider({ children }: AppStateProviderProps) {
  // Get the store using Zustand directly
  const store = useAppStore();

  // Memoize the context value
  const contextValue = useMemo<AppStateContextType>(
    () => ({
      store,
      useStore: useAppStore,
    }),
    [store]
  );

  return (
    <AppStateContext.Provider value={contextValue}>
      {children}
    </AppStateContext.Provider>
  );
}

// Custom hook to use the app state context
export function useAppState() {
  const context = useContext(AppStateContext);
  if (!context) {
    throw new Error('useAppState must be used within an AppStateProvider');
  }
  return context;
}

// Re-export store selectors for convenience
export { useAppStore } from './store';
export type { AppState, GitState, SelectionState, SimulationState, UIState, StatsState };
