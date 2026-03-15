/**
 * Git Quantum Topology - Global State Management with Zustand
 *
 * This module provides global state management for the application:
 * - Git data and parsing status
 * - Selection state (commit, branch)
 * - Simulation controls
 * - UI theme settings
 */

import { create } from 'zustand';
import type { GitData } from '@core/types';

// Theme types
export type Theme = 'quantum-blue' | 'classic-gray';
export type PlaybackState = 'playing' | 'paused' | 'stopped';

// Git data state
export interface GitState {
  data: GitData | null;
  loading: boolean;
  error: string | null;
  mainBranch: string | null;
}

// Selection state
export interface SelectionState {
  selectedCommit: string | null;
  selectedBranch: string | null;
}

// Simulation state
export interface SimulationState {
  playbackState: PlaybackState;
  speed: number;
  timeEvolution: number;
}

// UI state
export interface UIState {
  theme: Theme;
  sidebarVisible: boolean;
  statsVisible: boolean;
  showQuantumParticles: boolean;
}

// Stats state
export interface StatsState {
  commitsViewed: number;
  branchesExplored: number;
  mergesPerformed: number;
  rebasesPerformed: number;
  timeSpent: number;
  totalQuantumEnergy: number;
  uniqueBranchesViewed: Set<string>;
}

// Full state interface
export interface AppState {
  // Git data
  git: GitState;
  // Selection
  selection: SelectionState;
  // Simulation
  simulation: SimulationState;
  // UI
  ui: UIState;
  // Stats
  stats: StatsState;
}

// Action types
type GitActions = {
  setGitData: (data: GitData) => void;
  setLoading: (loading: boolean) => void;
  setError: (error: string | null) => void;
  resetGit: () => void;
};

type SelectionActions = {
  selectCommit: (sha: string | null) => void;
  selectBranch: (branchName: string | null) => void;
};

type SimulationActions = {
  setPlaybackState: (state: PlaybackState) => void;
  togglePlayback: () => void;
  setSpeed: (speed: number) => void;
  incrementTime: (dt: number) => void;
  resetSimulation: () => void;
};

type UIActions = {
  setTheme: (theme: Theme) => void;
  toggleSidebar: () => void;
  setSidebarVisible: (visible: boolean) => void;
  toggleStats: () => void;
  setShowQuantumParticles: (show: boolean) => void;
};

type StatsActions = {
  incrementCommitsViewed: () => void;
  addBranchExplored: (branchName: string) => void;
  incrementMerges: () => void;
  incrementRebases: () => void;
  addTimeSpent: (seconds: number) => void;
  addQuantumEnergy: (energy: number) => void;
  resetStats: () => void;
};

// Combined store slice types
type AppStateStore = AppState &
  GitActions &
  SelectionActions &
  SimulationActions &
  UIActions &
  StatsActions;

// Default state
const defaultGitState: GitState = {
  data: null,
  loading: false,
  error: null,
  mainBranch: null,
};

const defaultSelectionState: SelectionState = {
  selectedCommit: null,
  selectedBranch: null,
};

const defaultSimulationState: SimulationState = {
  playbackState: 'playing',
  speed: 1,
  timeEvolution: 0,
};

const defaultUIState: UIState = {
  theme: 'quantum-blue',
  sidebarVisible: true,
  statsVisible: true,
  showQuantumParticles: true,
};

const defaultStatsState: StatsState = {
  commitsViewed: 0,
  branchesExplored: 0,
  mergesPerformed: 0,
  rebasesPerformed: 0,
  timeSpent: 0,
  totalQuantumEnergy: 0,
  uniqueBranchesViewed: new Set(),
};

// Create the store
export const useAppStore = create<AppStateStore>((set) => ({
  // State slices
  git: defaultGitState,
  selection: defaultSelectionState,
  simulation: defaultSimulationState,
  ui: defaultUIState,
  stats: defaultStatsState,

  // Git actions
  setGitData: (data) =>
    set((state) => ({
      git: {
        ...state.git,
        data,
        loading: false,
        error: null,
        mainBranch: data.mainBranch,
      },
    })),
  setLoading: (loading) =>
    set((state) => ({
      git: { ...state.git, loading },
    })),
  setError: (error) =>
    set((state) => ({
      git: { ...state.git, error },
    })),
  resetGit: () =>
    set({
      git: defaultGitState,
      selection: defaultSelectionState,
    }),

  // Selection actions
  selectCommit: (sha) =>
    set((state) => ({
      selection: { ...state.selection, selectedCommit: sha },
    })),
  selectBranch: (branchName) =>
    set((state) => ({
      selection: { ...state.selection, selectedBranch: branchName },
    })),

  // Simulation actions
  setPlaybackState: (state) =>
    set((s) => ({
      simulation: { ...s.simulation, playbackState: state },
    })),
  togglePlayback: () =>
    set((state) => ({
      simulation: {
        ...state.simulation,
        playbackState:
          state.simulation.playbackState === 'playing'
            ? 'paused'
            : 'playing',
      },
    })),
  setSpeed: (speed) =>
    set((state) => ({
      simulation: { ...state.simulation, speed },
    })),
  incrementTime: (dt) =>
    set((state) => ({
      simulation: {
        ...state.simulation,
        timeEvolution: state.simulation.timeEvolution + dt,
      },
    })),
  resetSimulation: () =>
    set({
      simulation: defaultSimulationState,
    }),

  // UI actions
  setTheme: (theme) =>
    set((state) => ({
      ui: { ...state.ui, theme },
    })),
  toggleSidebar: () =>
    set((state) => ({
      ui: { ...state.ui, sidebarVisible: !state.ui.sidebarVisible },
    })),
  setSidebarVisible: (visible) =>
    set((state) => ({
      ui: { ...state.ui, sidebarVisible: visible },
    })),
  toggleStats: () =>
    set((state) => ({
      ui: { ...state.ui, statsVisible: !state.ui.statsVisible },
    })),
  setShowQuantumParticles: (show) =>
    set((state) => ({
      ui: { ...state.ui, showQuantumParticles: show },
    })),

  // Stats actions
  incrementCommitsViewed: () =>
    set((state) => ({
      stats: { ...state.stats, commitsViewed: state.stats.commitsViewed + 1 },
    })),
  addBranchExplored: (branchName) =>
    set((state) => {
      const newSet = new Set(state.stats.uniqueBranchesViewed);
      newSet.add(branchName);
      return {
        stats: {
          ...state.stats,
          uniqueBranchesViewed: newSet,
          branchesExplored: newSet.size,
        },
      };
    }),
  incrementMerges: () =>
    set((state) => ({
      stats: { ...state.stats, mergesPerformed: state.stats.mergesPerformed + 1 },
    })),
  incrementRebases: () =>
    set((state) => ({
      stats: { ...state.stats, rebasesPerformed: state.stats.rebasesPerformed + 1 },
    })),
  addTimeSpent: (seconds) =>
    set((state) => ({
      stats: { ...state.stats, timeSpent: state.stats.timeSpent + seconds },
    })),
  addQuantumEnergy: (energy) =>
    set((state) => ({
      stats: { ...state.stats, totalQuantumEnergy: state.stats.totalQuantumEnergy + energy },
    })),
  resetStats: () =>
    set({
      stats: defaultStatsState,
    }),
}));

// Selectors for convenience
export const useGitData = () => useAppStore((state) => state.git.data);
export const useGitLoading = () => useAppStore((state) => state.git.loading);
export const useSelectedCommit = () => useAppStore((state) => state.selection.selectedCommit);
export const useSelectedBranch = () => useAppStore((state) => state.selection.selectedBranch);
export const usePlaybackState = () => useAppStore((state) => state.simulation.playbackState);
export const useTheme = () => useAppStore((state) => state.ui.theme);
export const useSidebarVisible = () => useAppStore((state) => state.ui.sidebarVisible);
export const useStats = () => useAppStore((state) => state.stats);
