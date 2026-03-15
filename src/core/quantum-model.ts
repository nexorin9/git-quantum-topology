/**
 * Git Quantum Topology - Quantum Model Module
 *
 * This module implements the quantum physical model that maps Git operations
 * to quantum physics concepts:
 * - Git branches → Quantum superposition states
 * - Merge operations → Wave function collapse
 * - Rebase operations → Quantum transitions
 */

import type { Commit, Branch, GitData } from './types';

/**
 * Quantum state types
 */
type QuantumState = 'superposition' | 'collapsed' | 'excited' | 'ground';

/**
 * Quantum particle properties
 */
export interface QuantumParticle {
  id: string;
  state: QuantumState;
  energy: number;
  position: [number, number, number];
  velocity: [number, number, number];
  wavelength: number;
}

/**
 * Quantum observation that causes wave function collapse
 */
export interface Observation {
  type: 'merge' | 'checkout' | 'commit' | 'branch';
  timestamp: Date;
  impact: number;
}

/**
 * Quantum transition data for rebase operations
 */
export interface QuantumTransition {
  fromState: QuantumState;
  toState: QuantumState;
  energyChange: number;
  path: string[];
}

/**
 * Quantum state configuration
 */
export interface QuantumConfig {
  superpositionDecayRate: number;
  collapseThreshold: number;
  transitionEnergyBase: number;
  particleCountPerCommit: number;
}

/**
 * Default quantum configuration
 */
export const DEFAULT_QUANTUM_CONFIG: QuantumConfig = {
  superpositionDecayRate: 0.01,
  collapseThreshold: 0.8,
  transitionEnergyBase: 100,
  particleCountPerCommit: 5,
};

/**
 * Calculate the superposition energy of a branch head
 * Higher energy = more "uncertain" state = broader superposition
 */
export function calculateSuperpositionEnergy(
  commit: Commit,
  branchDepth: number
): number {
  // Energy increases with:
  // - Distance from main branch (branch depth)
  // - Number of children (more potential collapse paths)
  // - Time since last modification (older commits may have higher energy)

  const getTime = commit.getDate ?? (() => commit.date);
  const timeFactor = Math.min(
    (Date.now() - getTime().getTime()) / (1000 * 60 * 60 * 24), // Days since commit
    30
  );

  const branchFactor = Math.log(branchDepth + 1);

  // Base energy from commit complexity
  const commitFactor = Math.min(commit.message.length / 100, 2);

  return (
    10 + // Base energy
    timeFactor * 0.5 +
    branchFactor * 2 +
    commitFactor * 5
  );
}

/**
 * Simulate wave function collapse during a merge observation
 */
export class MergeObservation {
  private collapseTimestamp: Date;
  private collapsedStates: string[] = [];

  /**
   * Create a new merge observation
   */
  constructor(
    public mergedBranch: string,
    public targetBranch: string,
    public commitsMerged: Commit[]
  ) {
    this.collapseTimestamp = new Date();
  }

  /**
   * Calculate energy released during collapse
   */
  calculateEnergy(): number {
    // Energy is proportional to the number of merged commits
    // and their individual energies
    return (
      this.commitsMerged.length * 10 +
      this.commitsMerged.reduce((sum, commit) => {
        return sum + calculateSuperpositionEnergy(commit, 1);
      }, 0)
    );
  }

  /**
   * Record a collapsed state
   */
  recordCollapse(commitSha: string): void {
    this.collapsedStates.push(commitSha);
  }

  /**
   * Get the collapse report
   */
  getReport(): {
    timestamp: Date;
    mergedBranch: string;
    targetBranch: string;
    collapsedCount: number;
    energyReleased: number;
  } {
    return {
      timestamp: this.collapseTimestamp,
      mergedBranch: this.mergedBranch,
      targetBranch: this.targetBranch,
      collapsedCount: this.collapsedStates.length,
      energyReleased: this.calculateEnergy(),
    };
  }
}

/**
 * Simulate quantum transition during a rebase operation
 */
export class RebaseTransition {
  private transitionPath: string[] = [];
  private energyLevels: number[] = [];

  /**
   * Create a new rebase transition
   */
  constructor(
    public sourceBranch: string,
    public targetBranch: string,
    public baseCommit: string
  ) {}

  /**
   * Add a transition step
   */
  addTransitionStep(commitSha: string, energyLevel: number | undefined): void {
    this.transitionPath.push(commitSha);
    this.energyLevels.push(energyLevel ?? 0);
  }

  /**
   * Get the total energy change of the transition
   */
  getTotalEnergyChange(): number {
    if (this.energyLevels.length < 2) return 0;
    const last = this.energyLevels[this.energyLevels.length - 1];
    const first = this.energyLevels[0];
    return (last ?? 0) - (first ?? 0);
  }

  /**
   * Get the transition report
   */
  getReport(): QuantumTransition {
    const fromState: QuantumState = 'superposition';
    const toState: QuantumState = 'collapsed';

    return {
      fromState,
      toState,
      energyChange: this.getTotalEnergyChange(),
      path: this.transitionPath,
    };
  }
}

/**
 * Represent a branch head in superposition state
 */
export class BranchSuperposition {
  private particles: QuantumParticle[] = [];
  private superpositionHistory: { timestamp: Date; state: QuantumState }[] = [];

  /**
   * Create a new branch superposition
   */
  constructor(
    public branch: Branch,
    public headCommit: Commit,
    private config: QuantumConfig = DEFAULT_QUANTUM_CONFIG
  ) {
    this.initializeParticles();
    this.superpositionHistory.push({
      timestamp: new Date(),
      state: 'superposition',
    });
  }

  /**
   * Initialize quantum particles for this branch
   */
  private initializeParticles(): void {
    const energy = calculateSuperpositionEnergy(
      this.headCommit,
      this.branch.name === 'main' ? 0 : 2
    );

    for (let i = 0; i < this.config.particleCountPerCommit; i++) {
      this.particles.push({
        id: `${this.branch.head}-${i}`,
        state: 'superposition',
        energy: energy + (Math.random() - 0.5) * 2,
        position: [
          (Math.random() - 0.5) * 10,
          (Math.random() - 0.5) * 10,
          (Math.random() - 0.5) * 10,
        ],
        velocity: [
          (Math.random() - 0.5) * 0.1,
          (Math.random() - 0.5) * 0.1,
          (Math.random() - 0.5) * 0.1,
        ],
        wavelength: 50 + Math.random() * 100,
      });
    }
  }

  /**
   * Get current superposition state
   */
  getState(): 'superposition' | 'collapsed' {
    // Check if collapse threshold is exceeded
    const recentCollapses = this.superpositionHistory.filter(
      (h) =>
        h.state === 'collapsed' &&
        Date.now() - h.timestamp.getTime() < 1000 * 60 * 60 // Last hour
    ).length;

    if (recentCollapses > 3) {
      return 'collapsed';
    }

    return 'superposition';
  }

  /**
   * Apply decay to superposition
   */
  decay(dt: number = 1): void {
    for (const particle of this.particles) {
      // Simulate quantum decay
      particle.energy *= Math.exp(-this.config.superpositionDecayRate * dt);

      // Update position based on velocity
      particle.position = [
        particle.position[0] + particle.velocity[0] * dt,
        particle.position[1] + particle.velocity[1] * dt,
        particle.position[2] + particle.velocity[2] * dt,
      ];
    }
  }

  /**
   * Observe (collapse) the superposition
   */
  observe(): Observation {
    const observation: Observation = {
      type: 'branch',
      timestamp: new Date(),
      impact: this.particles.reduce((sum, p) => sum + p.energy, 0) / this.particles.length,
    };

    this.superpositionHistory.push({
      timestamp: observation.timestamp,
      state: 'collapsed',
    });

    // Update particle states
    for (const particle of this.particles) {
      particle.state = 'ground';
      particle.velocity = [0, 0, 0];
    }

    return observation;
  }

  /**
   * Get particles for rendering
   */
  getParticles(): QuantumParticle[] {
    return this.particles;
  }

  /**
   * Check if the superposition has decayed significantly
   */
  hasDecayed(threshold: number = 0.5): boolean {
    const avgEnergy = this.particles.reduce((sum, p) => sum + p.energy, 0) / this.particles.length;
    const initialEnergy = calculateSuperpositionEnergy(this.headCommit, 0);
    return avgEnergy / initialEnergy < threshold;
  }
}

/**
 * Main quantum model class that manages all quantum states
 */
export class QuantumModel {
  private branchSuperpositions: Map<string, BranchSuperposition> = new Map();
  private quantumConfig: QuantumConfig;
  private timeEvolution: number = 0;

  /**
   * Create a new quantum model
   */
  constructor(config: Partial<QuantumConfig> = {}) {
    this.quantumConfig = { ...DEFAULT_QUANTUM_CONFIG, ...config };
  }

  /**
   * Load Git data into quantum model
   */
  loadGitData(gitData: GitData): void {
    for (const branch of gitData.branches) {
      const commit = gitData.commits.get(branch.head);
      if (commit) {
        this.branchSuperpositions.set(branch.name, new BranchSuperposition(
          branch,
          commit,
          this.quantumConfig
        ));
      }
    }
  }

  /**
   * Get superposition for a branch
   */
  getBranchSuperposition(branchName: string): BranchSuperposition | undefined {
    return this.branchSuperpositions.get(branchName);
  }

  /**
   * Simulate time evolution of quantum states
   */
  evolve(timestamp: number = 16.67): void {
    this.timeEvolution += timestamp;

    for (const superposition of this.branchSuperpositions.values()) {
      superposition.decay(timestamp / 1000);
    }
  }

  /**
   * Record a merge observation
   */
  recordMerge(
    mergedBranch: string,
    targetBranch: string,
    commits: Commit[]
  ): MergeObservation {
    const observation = new MergeObservation(mergedBranch, targetBranch, commits);

    // Update superpositions
    const targetSuperposition = this.branchSuperpositions.get(targetBranch);
    if (targetSuperposition) {
      targetSuperposition.observe();
    }

    return observation;
  }

  /**
   * Record a rebase transition
   */
  recordRebase(
    sourceBranch: string,
    targetBranch: string,
    baseCommit: string
  ): RebaseTransition {
    const transition = new RebaseTransition(sourceBranch, targetBranch, baseCommit);

    const sourceSuperposition = this.branchSuperpositions.get(sourceBranch);
    if (sourceSuperposition) {
      transition.addTransitionStep(
        sourceSuperposition.headCommit.sha,
        calculateSuperpositionEnergy(sourceSuperposition.headCommit, 0)
      );
    }

    return transition;
  }

  /**
   * Get all quantum particles for rendering
   */
  getAllParticles(): QuantumParticle[] {
    const particles: QuantumParticle[] = [];
    for (const superposition of this.branchSuperpositions.values()) {
      particles.push(...superposition.getParticles());
    }
    return particles;
  }

  /**
   * Calculate the total quantum energy of the system
   */
  getTotalEnergy(): number {
    let total = 0;
    for (const superposition of this.branchSuperpositions.values()) {
      total += superposition.getParticles().reduce((sum, p) => sum + p.energy, 0);
    }
    return total;
  }

  /**
   * Get quantum system statistics
   */
  getStatistics(): {
    branchCount: number;
    totalParticles: number;
    totalEnergy: number;
    avgSuperpositionEnergy: number;
  } {
    const branchCount = this.branchSuperpositions.size;
    const particles = this.getAllParticles();
    const totalEnergy = this.getTotalEnergy();

    return {
      branchCount,
      totalParticles: particles.length,
      totalEnergy,
      avgSuperpositionEnergy: branchCount > 0 ? totalEnergy / branchCount : 0,
    };
  }
}

// Export types for use in UI components
