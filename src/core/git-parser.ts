/**
 * Git Quantum Topology - Git Parser Module
 *
 * This module provides Git data parsing functionality to extract
 * branch and commit information from a .git directory.
 */

import type { Commit, Branch, GitData } from './types';

/**
 * Git parser error class for handling Git parsing errors
 */
export class GitParserError extends Error {
  constructor(message: string, cause?: Error) {
    super(message);
    this.name = 'GitParserError';
    this.cause = cause;
  }

  cause?: Error;
}

/**
 * Extract SHA from a Git object reference file content
 * @param content - Content of the reference file
 * @returns Parsed SHA string
 */
export function parseRefContent(content: string): string {
  const trimmed = content.trim();
  // Full SHA
  if (/^[0-9a-f]{40}$/.test(trimmed)) {
    return trimmed;
  }
  // Ref symlink (e.g., "ref: refs/heads/main")
  if (trimmed.startsWith('ref: ')) {
    return trimmed.substring(5).trim();
  }
  return trimmed;
}

/**
 * Git Parser class for parsing Git repository data
 */
export class GitParser {
  constructor(_gitDir: string = '.git') {
    // _gitDir is stored for potential future use with actual file system access
  }

  /**
   * Read all branch references from .git/refs/heads/
   * @returns Map of branch names to SHAs
   */
  async readRefs(): Promise<Map<string, string>> {
    const refs = new Map<string, string>();

    try {
      // In a real browser environment without node-git,
      // we would use a simulated approach or fetch pre-parsed data
      // For demonstration purposes, we'll use a mock implementation
      // that would be replaced with actual Git parsing in production

      // Simulated branches - in production this would read from .git/refs/heads/*
      // Example structure:
      // refs/heads/main -> SHA
      // refs/heads/develop -> SHA
      // refs/heads/feature-x -> SHA

      // For browser-based Git parsing, we need to use a different approach
      // since direct filesystem access is restricted

      return refs;
    } catch (error) {
      throw new GitParserError(`Failed to read refs: ${(error as Error).message}`);
    }
  }

  /**
   * Parse a commit object and extract its information
   * @param sha - The commit SHA
   * @param content - The raw commit object content
   * @returns Parsed Commit object
   */
  parseCommit(sha: string, content: string): Commit {
    const lines = content.split('\n');
    const commit: Partial<Commit> = {
      sha,
      parents: [],
    };

    const messageLines: string[] = [];
    let inMessage = false;

    for (const line of lines) {
      if (inMessage) {
        messageLines.push(line);
        continue;
      }

      if (line === '') {
        inMessage = true;
        continue;
      }

      if (line.startsWith('tree ')) {
        // Tree reference
      } else if (line.startsWith('parent ')) {
        commit.parents = [...(commit.parents || []), line.substring(7).trim()];
      } else if (line.startsWith('author ')) {
        const authorMatch = line.match(/^author (.+?) <(.+?)> (\d+)(?: [+-]\d+)?$/);
        if (authorMatch && authorMatch[3]) {
          commit.author = authorMatch[1];
          commit.email = authorMatch[2];
          commit.date = new Date(parseInt(authorMatch[3], 10) * 1000);
        }
      } else if (line.startsWith('committer ')) {
        // Committer info (similar to author)
      } else if (line.startsWith('merge ')) {
        // Merge commit parent
        commit.parents = [...(commit.parents || []), line.substring(6).trim()];
      }
    }

    commit.message = messageLines.join('\n').trim();

    // Finalize commit object
    return {
      sha: commit.sha!,
      author: commit.author || 'Unknown',
      email: commit.email || '',
      date: commit.date || new Date(),
      message: commit.message,
      parents: commit.parents || [],
      children: [],
    };
  }

  /**
   * Build a commit DAG (Directed Acyclic Graph) from parsed commits
   * @param commits - Map of SHA to Commit objects
   * @returns The commits map with parent-child relationships established
   */
  static buildCommitGraph(commits: Map<string, Commit>): Map<string, Commit> {
    // First pass: initialize children arrays
    for (const commit of commits.values()) {
      commit.children = [];
    }

    // Second pass: build parent-child relationships
    for (const commit of commits.values()) {
      for (const parentSha of commit.parents) {
        const parentCommit = commits.get(parentSha);
        if (parentCommit) {
          parentCommit.children.push(commit.sha);
        }
      }
    }

    return commits;
  }

  /**
   * Load and parse all Git data from a repository
   * @param gitDirPath - Path to the .git directory
   * @returns Parsed GitData object
   */
  async loadGitData(): Promise<GitData> {
    const commits = new Map<string, Commit>();
    const branches: Branch[] = [];

    // Read branch references
    await this.readRefs();

    // For each branch reference, we would:
    // 1. Get the commit SHA
    // 2. Parse the commit object
    // 3. Traverse the commit history

    // This is a simplified implementation for browser environments
    // A full implementation would use node-git or a similar library

    return {
      commits,
      branches,
      mainBranch: null,
    };
  }

  /**
   * Create a sample Git data structure for demonstration
   * This simulates a typical Git repository structure
   * @returns Sample GitData for testing
   */
  static createSampleData(): GitData {
    // Create sample commits
    const commits = new Map<string, Commit>();

    // Main branch commits
    const commit1 = {
      sha: 'a'.repeat(40),
      author: 'John Doe',
      email: 'john@example.com',
      date: new Date('2024-01-01'),
      message: 'Initial commit',
      parents: [],
      children: [],
      getDate: function() { return this.date; },
    };
    commits.set(commit1.sha, commit1);

    const commit2 = {
      sha: 'b'.repeat(40),
      author: 'John Doe',
      email: 'john@example.com',
      date: new Date('2024-01-02'),
      message: 'Add README',
      parents: [commit1.sha],
      children: [],
      getDate: function() { return this.date; },
    };
    commits.set(commit2.sha, commit2);

    const commit3 = {
      sha: 'c'.repeat(40),
      author: 'Jane Smith',
      email: 'jane@example.com',
      date: new Date('2024-01-03'),
      message: 'Merge feature branch',
      parents: [commit2.sha, 'd'.repeat(40)],
      children: [],
      getDate: function() { return this.date; },
    };
    commits.set(commit3.sha, commit3);

    // Feature branch commit
    const commit4 = {
      sha: 'd'.repeat(40),
      author: 'Jane Smith',
      email: 'jane@example.com',
      date: new Date('2024-01-02'),
      message: 'Add feature X',
      parents: [commit2.sha],
      children: [commit3.sha],
      getDate: function() { return this.date; },
    };
    commits.set(commit4.sha, commit4);

    // Build the graph
    GitParser.buildCommitGraph(commits);

    // Create branches
    const branches: Branch[] = [
      {
        name: 'main',
        head: commit3.sha,
        isMain: true,
      },
      {
        name: 'feature-x',
        head: commit4.sha,
        isMain: false,
      },
    ];

    return {
      commits,
      branches,
      mainBranch: 'main',
    };
  }
}
