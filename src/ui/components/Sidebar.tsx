/**
 * Git Quantum Topology - Sidebar Component
 *
 * This component provides an interactive UI panel for:
 * - Viewing branch information and their quantum states
 * - Logging Git operations (Merge, Rebase, Checkout)
 * - Displaying detailed commit information
 * - Controlling simulations
 */

import { useState, useCallback } from 'react';
import type { Commit, Branch } from '@core/types';

/**
 * Styles
 */
const styles = {
  sidebar: {
    width: '320px',
    height: '100%',
    backgroundColor: 'rgba(20, 20, 35, 0.95)',
    borderRight: '1px solid rgba(255, 255, 255, 0.1)',
    overflowY: 'auto',
    padding: '15px',
    boxSizing: 'border-box',
    color: '#ffffff',
    display: 'flex',
    flexDirection: 'column',
    gap: '15px',
    fontFamily: 'system-ui, -apple-system, sans-serif',
  } as React.CSSProperties,
  panel: {
    backgroundColor: 'rgba(255, 255, 255, 0.05)',
    borderRadius: '8px',
    padding: '12px',
    border: '1px solid rgba(255, 255, 255, 0.1)',
  } as React.CSSProperties,
  listContainer: {
    backgroundColor: 'rgba(255, 255, 255, 0.05)',
    borderRadius: '8px',
    padding: '10px',
    border: '1px solid rgba(255, 255, 255, 0.1)',
  } as React.CSSProperties,
  listHeader: {
    margin: '0 0 8px 0',
    fontSize: '14px',
    fontWeight: '600',
    color: '#3366ff',
    textTransform: 'uppercase',
    letterSpacing: '0.5px',
  } as React.CSSProperties,
  list: {
    listStyle: 'none',
    padding: 0,
    margin: 0,
  } as React.CSSProperties,
  listItem: {
    padding: '8px',
    cursor: 'pointer',
    borderRadius: '4px',
    transition: 'background-color 0.2s',
    display: 'flex',
    alignItems: 'center',
    gap: '8px',
  } as React.CSSProperties,
  listItemText: {
    flex: 1,
    fontSize: '14px',
  } as React.CSSProperties,
  logContainer: {
    display: 'flex',
    flexDirection: 'column',
    gap: '8px',
    maxHeight: '200px',
    overflowY: 'auto',
  } as React.CSSProperties,
  logEntry: {
    display: 'flex',
    alignItems: 'center',
    gap: '8px',
    padding: '8px',
    backgroundColor: 'rgba(255, 255, 255, 0.05)',
    borderRadius: '4px',
    fontSize: '12px',
  } as React.CSSProperties,
  logTypeBadge: {
    padding: '2px 6px',
    borderRadius: '3px',
    fontSize: '10px',
    fontWeight: '600',
    textTransform: 'uppercase',
  } as React.CSSProperties,
  logTime: {
    color: '#999',
    fontSize: '11px',
  } as React.CSSProperties,
  logDescription: {
    flex: 1,
    margin: 0,
    color: '#e0e0e0',
  } as React.CSSProperties,
  emptyLog: {
    color: '#999',
    fontStyle: 'italic',
    textAlign: 'center',
    padding: '20px',
  } as React.CSSProperties,
  infoSection: {
    marginBottom: '12px',
  } as React.CSSProperties,
  infoLabel: {
    fontSize: '11px',
    color: '#999',
    textTransform: 'uppercase',
    marginBottom: '4px',
  } as React.CSSProperties,
  infoValue: {
    fontSize: '14px',
    wordBreak: 'break-all',
  } as React.CSSProperties,
  button: {
    padding: '8px 16px',
    borderRadius: '4px',
    border: 'none',
    cursor: 'pointer',
    fontSize: '14px',
    fontWeight: '500',
    transition: 'all 0.2s',
  } as React.CSSProperties,
  buttonPrimary: {
    backgroundColor: '#3366ff',
    color: '#ffffff',
  } as React.CSSProperties,
  buttonSecondary: {
    backgroundColor: 'rgba(255, 255, 255, 0.1)',
    color: '#e0e0e0',
    border: '1px solid rgba(255, 255, 255, 0.2)',
  } as React.CSSProperties,
  input: {
    width: '100%',
    padding: '8px 12px',
    borderRadius: '4px',
    border: '1px solid rgba(255, 255, 255, 0.2)',
    backgroundColor: 'rgba(0, 0, 0, 0.2)',
    color: '#e0e0e0',
    fontSize: '14px',
    boxSizing: 'border-box',
  } as React.CSSProperties,
  select: {
    width: '100%',
    padding: '8px 12px',
    borderRadius: '4px',
    border: '1px solid rgba(255, 255, 255, 0.2)',
    backgroundColor: 'rgba(0, 0, 0, 0.2)',
    color: '#e0e0e0',
    fontSize: '14px',
    boxSizing: 'border-box',
  } as React.CSSProperties,
  controlRow: {
    display: 'flex',
    gap: '8px',
    marginBottom: '12px',
  } as React.CSSProperties,
  sliderContainer: {
    display: 'flex',
    alignItems: 'center',
    gap: '8px',
  } as React.CSSProperties,
  slider: {
    flex: 1,
    height: '4px',
    borderRadius: '2px',
    backgroundColor: 'rgba(255, 255, 255, 0.2)',
    cursor: 'pointer',
    accentColor: '#3366ff',
  } as React.CSSProperties,
  speedLabel: {
    fontSize: '12px',
    minWidth: '40px',
    textAlign: 'center',
  } as React.CSSProperties,
  emptyInfo: {
    color: '#888888',
    fontSize: '13px',
    textAlign: 'center',
    padding: '30px 0',
  } as React.CSSProperties,
  infoContent: {
    display: 'flex',
    flexDirection: 'column',
    gap: '10px',
    fontSize: '12px',
  } as React.CSSProperties,
  infoRow: {
    display: 'flex',
    flexDirection: 'column',
    gap: '4px',
  } as React.CSSProperties,
  controlPanel: {
    backgroundColor: 'rgba(255, 255, 255, 0.05)',
    borderRadius: '8px',
    padding: '12px',
    border: '1px solid rgba(255, 255, 255, 0.1)',
  } as React.CSSProperties,
  controlGroup: {
    display: 'flex',
    gap: '8px',
    marginBottom: '12px',
  } as React.CSSProperties,
  controlButton: {
    flex: 1,
    padding: '8px',
    border: 'none',
    borderRadius: '6px',
    color: '#ffffff',
    fontSize: '12px',
    fontWeight: '600',
    cursor: 'pointer',
    transition: 'transform 0.1s, opacity 0.2s',
  } as React.CSSProperties,
  controlLabel: {
    display: 'flex',
    alignItems: 'center',
    gap: '8px',
    fontSize: '12px',
    color: '#cccccc',
  } as React.CSSProperties,
  deepLinkButton: {
    padding: '6px 12px',
    backgroundColor: '#3366ff',
    color: '#ffffff',
    border: 'none',
    borderRadius: '4px',
    fontSize: '11px',
    cursor: 'pointer',
    marginTop: '8px',
  } as React.CSSProperties,
  actionButtons: {
    display: 'flex',
    flexDirection: 'column',
    gap: '8px',
  } as React.CSSProperties,
  actionButton: {
    padding: '10px',
    border: 'none',
    borderRadius: '6px',
    color: '#ffffff',
    fontSize: '12px',
    fontWeight: '600',
    cursor: 'pointer',
    transition: 'transform 0.1s, opacity 0.2s',
    width: '100%',
  } as React.CSSProperties,
};

/**
 * Operation log entry type
 */
export interface OperationLogEntry {
  id: string;
  type: 'merge' | 'rebase' | 'checkout' | 'commit' | 'branch';
  timestamp: Date;
  description: string;
  details?: Record<string, unknown>;
}

/**
 * Sidebar props interface
 */
export interface SidebarProps {
  branches: Branch[];
  commits: Commit[];
  selectedCommit: string | null;
  onCommitSelect: (sha: string | null) => void;
  onMerge?: (sourceBranch: string, targetBranch: string) => void;
  onRebase?: (sourceBranch: string, targetBranch: string) => void;
  onBranchExplore?: (branchName: string) => void;
}

/**
 * Branch status component showing quantum state indicator
 */
function BranchStatus({ branch, isSelected }: { branch: Branch; isSelected: boolean }) {
  const getStatusColor = () => {
    if (branch.name === 'main') return '#3366ff'; // Blue for main
    if (isSelected) return '#ffff00'; // Yellow for selected
    return '#33cc33'; // Green for feature branches
  };

  return (
    <div
      style={{
        width: '10px',
        height: '10px',
        borderRadius: '50%',
        backgroundColor: getStatusColor(),
        display: 'inline-block',
        marginRight: '8px',
        boxShadow: isSelected ? '0 0 8px rgba(255, 255, 0, 0.6)' : 'none',
      }}
      title={
        branch.name === 'main'
          ? 'Main branch (quantum ground state)'
          : isSelected
            ? 'Selected branch'
            : 'Feature branch (quantum superposition)'
      }
    />
  );
}

/**
 * BranchList component - lists all branches with their status
 */
export function BranchList({
  branches,
  selectedBranch,
  onSelectBranch,
}: {
  branches: Branch[];
  selectedBranch: string | null;
  onSelectBranch: (branchName: string) => void;
}) {
  return (
    <div className="branch-list" style={styles.listContainer}>
      <h4 style={styles.listHeader}>Branches</h4>
      <ul style={styles.list}>
        {branches.map((branch) => (
          <li
            key={branch.name}
            onClick={() => onSelectBranch(branch.name)}
            style={{
              ...styles.listItem,
              backgroundColor:
                selectedBranch === branch.name ? 'rgba(255, 255, 0, 0.1)' : 'transparent',
              borderLeft: `3px solid ${branch.name === 'main' ? '#3366ff' : '#33cc33'}`,
            }}
          >
            <BranchStatus branch={branch} isSelected={selectedBranch === branch.name} />
            <span style={styles.listItemText}>
              {branch.name}
              {branch.isMain && ' (main)'}
            </span>
          </li>
        ))}
      </ul>
    </div>
  );
}

/**
 * OperationLog component - displays operation history
 */
export function OperationLog({ logs }: { logs: OperationLogEntry[] }) {
  const formatTime = (date: Date) => {
    return date.toLocaleTimeString();
  };

  const getTypeColor = (type: OperationLogEntry['type']) => {
    switch (type) {
      case 'merge':
        return '#33cc33'; // Green
      case 'rebase':
        return '#ff6666'; // Red
      case 'checkout':
        return '#3366ff'; // Blue
      case 'commit':
        return '#9966cc'; // Purple
      case 'branch':
        return '#ffcc00'; // Orange
      default:
        return '#ffffff';
    }
  };

  return (
    <div className="operation-log" style={styles.listContainer}>
      <h4 style={styles.listHeader}>Operation Log</h4>
      <div style={styles.logContainer}>
        {logs.length === 0 ? (
          <p style={styles.emptyLog}>No operations yet</p>
        ) : (
          [...logs]
            .sort((a, b) => b.timestamp.getTime() - a.timestamp.getTime())
            .map((log) => (
              <div key={log.id} style={styles.logEntry}>
                <span
                  style={{
                    ...styles.logTypeBadge,
                    backgroundColor: getTypeColor(log.type),
                  }}
                >
                  {log.type.toUpperCase()}
                </span>
                <span style={styles.logTime}>{formatTime(log.timestamp)}</span>
                <p style={styles.logDescription}>{log.description}</p>
              </div>
            ))
        )}
      </div>
    </div>
  );
}

/**
 * InfoPanel component - shows detailed commit information
 */
export function InfoPanel({
  commit,
  onDeepLink,
}: {
  commit: Commit | null;
  onDeepLink?: (commit: Commit) => void;
}) {
  if (!commit) {
    return (
      <div className="info-panel" style={{ ...styles.panel, alignItems: 'center' }}>
        <p style={styles.emptyInfo}>Select a commit to view details</p>
      </div>
    );
  }

  const formatDate = (date: Date) => {
    return new Intl.DateTimeFormat('en-US', {
      year: 'numeric',
      month: 'short',
      day: 'numeric',
      hour: '2-digit',
      minute: '2-digit',
      second: '2-digit',
    }).format(date);
  };

  const formatSha = (sha: string) => {
    return sha.substring(0, 7);
  };

  return (
    <div className="info-panel" style={styles.panel}>
      <h4 style={styles.listHeader}>Commit Info</h4>
      <div style={styles.infoContent}>
        <div style={styles.infoRow}>
          <span style={styles.infoLabel}>SHA:</span>
          <span style={styles.infoValue}>{formatSha(commit.sha)}...</span>
        </div>
        <div style={styles.infoRow}>
          <span style={styles.infoLabel}>Author:</span>
          <span style={styles.infoValue}>{commit.author}</span>
        </div>
        {commit.email && (
          <div style={styles.infoRow}>
            <span style={styles.infoLabel}>Email:</span>
            <span style={styles.infoValue}>{commit.email}</span>
          </div>
        )}
        <div style={styles.infoRow}>
          <span style={styles.infoLabel}>Date:</span>
          <span style={styles.infoValue}>{formatDate(commit.date)}</span>
        </div>
        <div style={styles.infoRow}>
          <span style={styles.infoLabel}>Message:</span>
          <p style={styles.infoValue}>{commit.message}</p>
        </div>
        <div style={styles.infoRow}>
          <span style={styles.infoLabel}>Parents:</span>
          <span style={styles.infoValue}>
            {commit.parents.length > 0
              ? commit.parents.map((p) => formatSha(p)).join(', ')
              : 'None (root commit)'}
          </span>
        </div>
        <div style={styles.infoRow}>
          <span style={styles.infoLabel}>Children:</span>
          <span style={styles.infoValue}>
            {commit.children.length > 0
              ? commit.children.map((c) => formatSha(c)).join(', ')
              : 'None'}
          </span>
        </div>
        {onDeepLink && (
          <button
            onClick={() => onDeepLink(commit)}
            style={styles.deepLinkButton}
          >
            Deep Link
          </button>
        )}
      </div>
    </div>
  );
}

/**
 * SimulationControls component - simulation control panel
 */
export function SimulationControls({
  isPlaying,
  onPlayPause,
  onReset,
  speed,
  onSpeedChange,
}: {
  isPlaying: boolean;
  onPlayPause: () => void;
  onReset: () => void;
  speed: number;
  onSpeedChange: (speed: number) => void;
}) {
  return (
    <div className="simulation-controls" style={styles.controlPanel}>
      <h4 style={styles.listHeader}>Controls</h4>
      <div style={styles.controlGroup}>
        <button
          onClick={onPlayPause}
          style={{
            ...styles.controlButton,
            backgroundColor: isPlaying ? '#ff6666' : '#33cc33',
          }}
        >
          {isPlaying ? 'Pause' : 'Play'}
        </button>
        <button
          onClick={onReset}
          style={styles.controlButton}
        >
          Reset
        </button>
      </div>
      <div style={styles.controlGroup}>
        <label style={styles.controlLabel}>
          Speed: {speed.toFixed(1)}x
          <input
            type="range"
            min="0.5"
            max="3"
            step="0.5"
            value={speed}
            onChange={(e) => onSpeedChange(Number(e.target.value))}
            style={styles.slider}
          />
        </label>
      </div>
    </div>
  );
}

/**
 * Main Sidebar component
 */
export function Sidebar({
  branches,
  commits,
  selectedCommit,
  onCommitSelect,
  onMerge,
  onRebase,
  onBranchExplore,
}: SidebarProps) {
  const [selectedBranch, setSelectedBranch] = useState<string | null>(null);
  const [logs, setLogs] = useState<OperationLogEntry[]>([]);
  const [isPlaying, setIsPlaying] = useState(true);
  const [speed, setSpeed] = useState(1);

  // Find selected commit object
  const selectedCommitObj = commits.find((c) => c.sha === selectedCommit) || null;

  // Get current branch for selected head
  const currentBranch = branches.find((b) => b.head === selectedCommit) || null;

  // Handle commit selection
  const handleCommitSelect = useCallback(
    (sha: string) => {
      onCommitSelect(sha);
      const commit = commits.find((c) => c.sha === sha);
      if (commit) {
        const logEntry: OperationLogEntry = {
          id: `commit-${sha}-${Date.now()}`,
          type: 'commit',
          timestamp: new Date(),
          description: `Selected commit: ${commit.message.substring(0, 40)}...`,
          details: { sha, author: commit.author },
        };
        setLogs((prev) => [...prev.slice(-49), logEntry]); // Keep last 50 logs
      }
    },
    [onCommitSelect, commits]
  );

  // Handle branch selection
  const handleBranchSelect = useCallback(
    (branchName: string) => {
      setSelectedBranch(branchName);
      const branch = branches.find((b) => b.name === branchName);
      if (branch) {
        // Find the commit at this branch head
        const commit = commits.find((c) => c.sha === branch.head);
        if (commit) {
          handleCommitSelect(commit.sha);
        }
        // Notify parent component about branch exploration
        if (onBranchExplore) {
          onBranchExplore(branchName);
        }
      }
    },
    [branches, commits, handleCommitSelect, onBranchExplore]
  );

  // Handle merge operation
  const handleMerge = useCallback(() => {
    if (!selectedBranch || !currentBranch) return;

    if (selectedBranch === currentBranch.name) {
      const logEntry: OperationLogEntry = {
        id: `merge-${Date.now()}`,
        type: 'merge',
        timestamp: new Date(),
        description: `Cannot merge branch into itself: ${selectedBranch}`,
      };
      setLogs((prev) => [...prev.slice(-49), logEntry]);
      return;
    }

    if (onMerge) {
      onMerge(selectedBranch, currentBranch.name);
      const logEntry: OperationLogEntry = {
        id: `merge-${Date.now()}`,
        type: 'merge',
        timestamp: new Date(),
        description: `Merged ${selectedBranch} into ${currentBranch.name}`,
        details: { source: selectedBranch, target: currentBranch.name },
      };
      setLogs((prev) => [...prev.slice(-49), logEntry]);
    } else {
      // Demo mode simulation
      const logEntry: OperationLogEntry = {
        id: `merge-${Date.now()}`,
        type: 'merge',
        timestamp: new Date(),
        description: `Simulated merge: ${selectedBranch} -> ${currentBranch.name}`,
        details: { source: selectedBranch, target: currentBranch.name, simulated: true },
      };
      setLogs((prev) => [...prev.slice(-49), logEntry]);
    }
  }, [selectedBranch, currentBranch, onMerge]);

  // Handle rebase operation
  const handleRebase = useCallback(() => {
    if (!selectedBranch || !currentBranch) return;

    if (selectedBranch === currentBranch.name) {
      const logEntry: OperationLogEntry = {
        id: `rebase-${Date.now()}`,
        type: 'rebase',
        timestamp: new Date(),
        description: `Cannot rebase branch onto itself: ${selectedBranch}`,
      };
      setLogs((prev) => [...prev.slice(-49), logEntry]);
      return;
    }

    if (onRebase) {
      onRebase(selectedBranch, currentBranch.name);
      const logEntry: OperationLogEntry = {
        id: `rebase-${Date.now()}`,
        type: 'rebase',
        timestamp: new Date(),
        description: `Rebased ${selectedBranch} onto ${currentBranch.name}`,
        details: { source: selectedBranch, target: currentBranch.name },
      };
      setLogs((prev) => [...prev.slice(-49), logEntry]);
    } else {
      // Demo mode simulation
      const logEntry: OperationLogEntry = {
        id: `rebase-${Date.now()}`,
        type: 'rebase',
        timestamp: new Date(),
        description: `Simulated rebase: ${selectedBranch} onto ${currentBranch.name}`,
        details: { source: selectedBranch, target: currentBranch.name, simulated: true },
      };
      setLogs((prev) => [...prev.slice(-49), logEntry]);
    }
  }, [selectedBranch, currentBranch, onRebase]);

  return (
    <div className="sidebar" style={styles.sidebar}>
      {/* Branch List */}
      <BranchList
        branches={branches}
        selectedBranch={selectedBranch}
        onSelectBranch={handleBranchSelect}
      />

      {/* Info Panel */}
      <InfoPanel
        commit={selectedCommitObj}
        onDeepLink={selectedCommitObj ? (_c) => {} : undefined}
      />

      {/* Simulation Controls */}
      <SimulationControls
        isPlaying={isPlaying}
        onPlayPause={() => setIsPlaying(!isPlaying)}
        onReset={() => {
          setIsPlaying(false);
          setLogs([]);
          onCommitSelect(null);
        }}
        speed={speed}
        onSpeedChange={setSpeed}
      />

      {/* Operation Log */}
      <OperationLog logs={logs} />

      {/* Action Buttons */}
      <div style={styles.actionButtons}>
        <button
          onClick={handleMerge}
          disabled={!selectedBranch}
          style={{
            ...styles.actionButton,
            backgroundColor: selectedBranch ? '#33cc33' : '#666666',
            opacity: selectedBranch ? 1 : 0.6,
          }}
        >
          Merge {selectedBranch || 'Branch'} → {currentBranch?.name || 'Selected'}
        </button>
        <button
          onClick={handleRebase}
          disabled={!selectedBranch}
          style={{
            ...styles.actionButton,
            backgroundColor: selectedBranch ? '#ff6666' : '#666666',
            opacity: selectedBranch ? 1 : 0.6,
          }}
        >
          Rebase {selectedBranch || 'Branch'} onto {currentBranch?.name || 'Selected'}
        </button>
      </div>
    </div>
  );
}

export default Sidebar;
