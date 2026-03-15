/**
 * Git Quantum Topology - Core module
 *
 * This module provides Git data parsing and quantum physical modeling
 * for visualizing Git repositories as quantum systems.
 */

// Core types and interfaces
export interface Commit {
  sha: string;
  author: string;
  email: string;
  date: Date;
  message: string;
  parents: string[];
  children: string[];
  /**
   * Get the commit date
   */
  getDate?(): Date;
}

export interface Branch {
  name: string;
  head: string;
  isMain: boolean;
}

export interface GitData {
  commits: Map<string, Commit>;
  branches: Branch[];
  mainBranch: string | null;
}
