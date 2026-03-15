/**
 * Git Quantum Topology - Stats Component
 *
 * This component provides a game statistics panel with:
 * - Exploration badges system
 * - Operation rewards
 * - Quantum score calculation
 * - Achievement unlocking notifications
 */

import { useState, useEffect, useCallback } from 'react';

/**
 * Styles
 */
const styles = {
  container: {
    display: 'flex',
    flexDirection: 'column',
    gap: '16px',
  } as React.CSSProperties,
  scoreCard: {
    backgroundColor: 'rgba(51, 102, 255, 0.1)',
    borderRadius: '12px',
    padding: '20px',
    textAlign: 'center',
    border: '1px solid rgba(51, 102, 255, 0.3)',
  } as React.CSSProperties,
  scoreValue: {
    fontSize: '48px',
    fontWeight: '700',
    background: 'linear-gradient(135deg, #66ccff, #3366ff)',
    WebkitBackgroundClip: 'text',
    WebkitTextFillColor: 'transparent',
    margin: '8px 0',
  } as React.CSSProperties,
  scoreLabel: {
    fontSize: '14px',
    color: '#999',
    textTransform: 'uppercase',
    letterSpacing: '1px',
  } as React.CSSProperties,
  badgesGrid: {
    display: 'grid',
    gridTemplateColumns: 'repeat(auto-fill, minmax(140px, 1fr))',
    gap: '12px',
  } as React.CSSProperties,
  badgeItem: {
    display: 'flex',
    alignItems: 'center',
    gap: '10px',
    padding: '12px',
    backgroundColor: 'rgba(255, 255, 255, 0.05)',
    borderRadius: '8px',
    transition: 'all 0.3s ease',
  } as React.CSSProperties,
  badgeIcon: {
    fontSize: '24px',
  } as React.CSSProperties,
  badgeInfo: {
    flex: 1,
    display: 'flex',
    flexDirection: 'column',
    gap: '2px',
  } as React.CSSProperties,
  badgeTitle: {
    fontSize: '14px',
    fontWeight: '600',
    color: '#e0e0e0',
  } as React.CSSProperties,
  badgeDesc: {
    fontSize: '11px',
    color: '#999',
  } as React.CSSProperties,
  badgeUnlockBadge: {
    fontSize: '16px',
    color: '#33cc33',
  } as React.CSSProperties,
  achievementsList: {
    display: 'flex',
    flexDirection: 'column',
    gap: '12px',
  } as React.CSSProperties,
  achievementItem: {
    padding: '12px',
    backgroundColor: 'rgba(255, 255, 255, 0.05)',
    borderRadius: '8px',
    transition: 'all 0.3s ease',
  } as React.CSSProperties,
  achievementHeader: {
    display: 'flex',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: '8px',
  } as React.CSSProperties,
  achievementTitle: {
    fontSize: '14px',
    fontWeight: '600',
    color: '#e0e0e0',
  } as React.CSSProperties,
  achievementReward: {
    fontSize: '12px',
    color: '#ffcc00',
  } as React.CSSProperties,
  achievementDesc: {
    fontSize: '12px',
    color: '#999',
    marginBottom: '8px',
  } as React.CSSProperties,
  progressContainer: {
    height: '6px',
    backgroundColor: 'rgba(255, 255, 255, 0.1)',
    borderRadius: '3px',
    overflow: 'hidden',
  } as React.CSSProperties,
  progressBar: {
    height: '100%',
    backgroundColor: '#3366ff',
    borderRadius: '3px',
    transition: 'width 0.5s ease',
  } as React.CSSProperties,
  notificationContainer: {
    position: 'fixed',
    top: '20px',
    right: '20px',
    display: 'flex',
    flexDirection: 'column',
    gap: '8px',
    zIndex: 1000,
  } as React.CSSProperties,
  notification: {
    padding: '12px 16px',
    borderRadius: '8px',
    color: '#ffffff',
    fontSize: '14px',
    fontWeight: '500',
    minWidth: '250px',
    boxShadow: '0 4px 12px rgba(0, 0, 0, 0.3)',
    animation: 'slideIn 0.3s ease',
  } as React.CSSProperties,
  notificationBadge: {
    background: 'linear-gradient(135deg, #ffcc00, #ff9900)',
  } as React.CSSProperties,
  notificationAchievement: {
    background: 'linear-gradient(135deg, #33cc33, #2db32b)',
  } as React.CSSProperties,
  header: {
    margin: '0 0 15px 0',
    fontSize: '14px',
    fontWeight: '600',
    color: '#cccccc',
    textTransform: 'uppercase',
    letterSpacing: '1px',
    borderBottom: '1px solid rgba(255, 255, 255, 0.1)',
    paddingBottom: '10px',
  } as React.CSSProperties,
  section: {
    marginBottom: '12px',
  } as React.CSSProperties,
  sectionTitle: {
    margin: '0 0 8px 0',
    fontSize: '12px',
    fontWeight: '600',
    color: '#cccccc',
    textTransform: 'uppercase',
    letterSpacing: '0.5px',
  } as React.CSSProperties,
  statsGrid: {
    display: 'grid',
    gridTemplateColumns: 'repeat(3, 1fr)',
    gap: '8px',
    marginBottom: '15px',
  } as React.CSSProperties,
  statItem: {
    backgroundColor: 'rgba(255, 255, 255, 0.05)',
    borderRadius: '6px',
    padding: '8px',
    textAlign: 'center',
  } as React.CSSProperties,
  statIcon: {
    fontSize: '16px',
    marginBottom: '4px',
  } as React.CSSProperties,
  statValue: {
    fontSize: '16px',
    fontWeight: '600',
    color: '#ffffff',
  } as React.CSSProperties,
  statLabel: {
    fontSize: '10px',
    color: '#888888',
    textTransform: 'uppercase',
  } as React.CSSProperties,
  notifications: {
    position: 'fixed',
    bottom: '20px',
    right: '20px',
    display: 'flex',
    flexDirection: 'column',
    gap: '8px',
    zIndex: 1000,
  } as React.CSSProperties,
  testingControls: {
    display: 'flex',
    flexDirection: 'column',
    gap: '6px',
    marginTop: '15px',
    paddingTop: '15px',
    borderTop: '1px solid rgba(255, 255, 255, 0.1)',
  } as React.CSSProperties,
  testButton: {
    padding: '6px 10px',
    backgroundColor: 'rgba(51, 102, 255, 0.3)',
    color: '#66ccff',
    border: '1px solid rgba(51, 102, 255, 0.5)',
    borderRadius: '4px',
    fontSize: '10px',
    cursor: 'pointer',
    transition: 'all 0.2s',
  } as React.CSSProperties,
  levelContainer: {
    backgroundColor: 'rgba(51, 102, 255, 0.1)',
    borderRadius: '8px',
    padding: '12px',
    marginBottom: '15px',
    textAlign: 'center',
  } as React.CSSProperties,
  levelLabel: {
    fontSize: '10px',
    color: '#888888',
    textTransform: 'uppercase',
    letterSpacing: '1px',
    marginBottom: '5px',
  } as React.CSSProperties,
  levelValue: {
    fontSize: '32px',
    fontWeight: '700',
    color: '#ffffff',
    marginBottom: '8px',
  } as React.CSSProperties,
  xpBarContainer: {
    height: '6px',
    backgroundColor: 'rgba(255, 255, 255, 0.1)',
    borderRadius: '3px',
    overflow: 'hidden',
    marginBottom: '4px',
  } as React.CSSProperties,
  xpBar: {
    height: '100%',
    background: 'linear-gradient(90deg, #ff9900, #ffcc00)',
    borderRadius: '3px',
    transition: 'width 0.5s ease',
  } as React.CSSProperties,
  xpText: {
    fontSize: '10px',
    color: '#aaaaaa',
  } as React.CSSProperties,
  scoreSubtext: {
    fontSize: '11px',
    color: '#666666',
  } as React.CSSProperties,
  progressText: {
    fontSize: '10px',
    color: '#888888',
    textAlign: 'right',
    marginTop: '4px',
  } as React.CSSProperties,
};

/**
 * Badge type for exploration achievements
 */
export type BadgeType = 'first-commit' | 'branch-explorer' | 'merge-master' | 'rebase-ranger' | 'quantum-master';

/**
 * Badge interface
 */
export interface Badge {
  id: BadgeType;
  title: string;
  description: string;
  icon: string;
  unlocked: boolean;
  unlockCondition: (stats: StatsData) => boolean;
}

/**
 * Achievement type for操作 rewards
 */
export type AchievementType = 'merge-streak' | 'commit-marathon' | 'branch-hopper' | 'quantum-enthusiast';

/**
 * Achievement interface
 */
export interface Achievement {
  id: AchievementType;
  title: string;
  description: string;
  threshold: number;
  current: number;
  unlocked: boolean;
  reward: string;
}

/**
 * Statistics data interface
 */
export interface StatsData {
  commitsViewed: number;
  branchesExplored: number;
  mergesPerformed: number;
  rebasesPerformed: number;
  timeSpent: number; // in seconds
  firstCommitSeen: boolean;
  uniqueBranchesViewed: Set<string>;
  totalQuantumEnergy: number;
}

/**
 * Default stats data
 */
export const DEFAULT_STATS: StatsData = {
  commitsViewed: 0,
  branchesExplored: 0,
  mergesPerformed: 0,
  rebasesPerformed: 0,
  timeSpent: 0,
  firstCommitSeen: false,
  uniqueBranchesViewed: new Set(),
  totalQuantumEnergy: 0,
};

/**
 * Badge definitions
 */
export const BADGE_DEFS: Record<BadgeType, Badge> = {
  'first-commit': {
    id: 'first-commit',
    title: 'First Touch',
    description: 'View your first commit',
    icon: ' atom',
    unlocked: false,
    unlockCondition: (stats) => stats.firstCommitSeen,
  },
  'branch-explorer': {
    id: 'branch-explorer',
    title: 'Branch Explorer',
    description: 'Visit 3 unique branches',
    icon: '🌿',
    unlocked: false,
    unlockCondition: (stats) => stats.uniqueBranchesViewed.size >= 3,
  },
  'merge-master': {
    id: 'merge-master',
    title: 'Merge Master',
    description: 'Perform 5 merges',
    icon: ' ➕',
    unlocked: false,
    unlockCondition: (stats) => stats.mergesPerformed >= 5,
  },
  'rebase-ranger': {
    id: 'rebase-ranger',
    title: 'Rebase Ranger',
    description: 'Perform 3 rebases',
    icon: '➡️',
    unlocked: false,
    unlockCondition: (stats) => stats.rebasesPerformed >= 3,
  },
  'quantum-master': {
    id: 'quantum-master',
    title: 'Quantum Master',
    description: 'Reach 1000 quantum energy',
    icon: '⚛️',
    unlocked: false,
    unlockCondition: (stats) => stats.totalQuantumEnergy >= 1000,
  },
};

/**
 * Achievement definitions
 */
export const ACHIEVEMENT_DEFS: Record<AchievementType, Achievement> = {
  'merge-streak': {
    id: 'merge-streak',
    title: 'Merge Streak',
    description: 'Complete consecutive merges',
    threshold: 5,
    current: 0,
    unlocked: false,
    reward: '100 Quantum Points',
  },
  'commit-marathon': {
    id: 'commit-marathon',
    title: 'Commit Marathon',
    description: 'View 10 commits in a row',
    threshold: 10,
    current: 0,
    unlocked: false,
    reward: '50 Quantum Points',
  },
  'branch-hopper': {
    id: 'branch-hopper',
    title: 'Branch Hopper',
    description: 'Switch between 5 branches',
    threshold: 5,
    current: 0,
    unlocked: false,
    reward: '75 Quantum Points',
  },
  'quantum-enthusiast': {
    id: 'quantum-enthusiast',
    title: 'Quantum Enthusiast',
    description: 'Spend 5 minutes exploring',
    threshold: 300, // 5 minutes in seconds
    current: 0,
    unlocked: false,
    reward: '200 Quantum Points',
  },
};

/**
 * Calculate quantum score based on statistics
 */
export function calculateQuantumScore(stats: StatsData): number {
  // Base score from commits
  const commitScore = stats.commitsViewed * 10;

  // Bonus for branch exploration
  const branchScore = stats.uniqueBranchesViewed.size * 50;

  // Bonus for operations
  const mergeScore = stats.mergesPerformed * 100;
  const rebaseScore = stats.rebasesPerformed * 75;

  // Time bonus (capped)
  const timeScore = Math.min(stats.timeSpent / 60, 500);

  // Quantum energy bonus
  const energyScore = Math.sqrt(stats.totalQuantumEnergy);

  return Math.floor(
    commitScore + branchScore + mergeScore + rebaseScore + timeScore + energyScore
  );
}

/**
 * Stats component props interface
 */
export interface StatsProps {
  stats: StatsData;
  onStatsUpdate?: (newStats: Partial<StatsData>) => void;
}

/**
 * Stats component - displays game statistics and achievements
 */
export function Stats({ stats, onStatsUpdate }: StatsProps) {
  const [unlockedBadges, setUnlockedBadges] = useState<BadgeType[]>([]);
  const [unlockedAchievements, setUnlockedAchievements] = useState<AchievementType[]>([]);
  const [notifications, setNotifications] = useState<
    { id: string; message: string; type: 'badge' | 'achievement' }[]
  >([]);

  // Show notification with auto-dismiss - define before usage
  const showNotification = useCallback((message: string, type: 'badge' | 'achievement') => {
    const id = `notif-${Date.now()}`;
    setNotifications((prev) => [...prev, { id, message, type }]);

    // Auto-dismiss after 3 seconds
    setTimeout(() => {
      setNotifications((prev) => prev.filter((n) => n.id !== id));
    }, 3000);
  }, []);

  // Calculate current quantum score
  const quantumScore = calculateQuantumScore(stats);

  // Check for newly unlocked badges
  // eslint-disable-next-line react-hooks/exhaustive-deps, react-hooks/rules-of-hooks
  useEffect(() => {
    const newlyUnlocked: BadgeType[] = [];

    Object.values(BADGE_DEFS).forEach((badge) => {
      if (!unlockedBadges.includes(badge.id) && badge.unlockCondition(stats)) {
        newlyUnlocked.push(badge.id);
        showNotification(`Badge Unlocked: ${badge.title}`, 'badge');
      }
    });

    if (newlyUnlocked.length > 0) {
      // eslint-disable-next-line react-hooks/exhaustive-deps, react-hooks/rules-of-hooks
      setUnlockedBadges((prev) => [...prev, ...newlyUnlocked]);
    }
  }, [stats, unlockedBadges, showNotification]);

  // Check for newly unlocked achievements
  // eslint-disable-next-line react-hooks/exhaustive-deps, react-hooks/rules-of-hooks
  useEffect(() => {
    const newlyUnlocked: AchievementType[] = [];

    Object.values(ACHIEVEMENT_DEFS).forEach((achievement) => {
      if (
        !unlockedAchievements.includes(achievement.id) &&
        achievement.current >= achievement.threshold
      ) {
        newlyUnlocked.push(achievement.id);
        showNotification(`Achievement: ${achievement.title} Complete!`, 'achievement');
      }
    });

    if (newlyUnlocked.length > 0) {
      // eslint-disable-next-line react-hooks/exhaustive-deps, react-hooks/rules-of-hooks
      setUnlockedAchievements((prev) => [...prev, ...newlyUnlocked]);
    }
  }, [stats, unlockedAchievements, showNotification]);

  // Update stats helper
  const incrementCommitsViewed = useCallback(() => {
    if (onStatsUpdate) {
      onStatsUpdate({ commitsViewed: stats.commitsViewed + 1 });
    }
  }, [stats.commitsViewed, onStatsUpdate]);

  const addBranchViewed = useCallback((branchName: string) => {
    if (onStatsUpdate) {
      const newSet = new Set(stats.uniqueBranchesViewed);
      newSet.add(branchName);
      onStatsUpdate({ uniqueBranchesViewed: newSet, branchesExplored: newSet.size });
    }
  }, [stats.uniqueBranchesViewed, onStatsUpdate]);

  const incrementMerges = useCallback(() => {
    if (onStatsUpdate) {
      onStatsUpdate({ mergesPerformed: stats.mergesPerformed + 1 });
    }
  }, [stats.mergesPerformed, onStatsUpdate]);

  const _incrementRebases = useCallback(() => {
    if (onStatsUpdate) {
      onStatsUpdate({ rebasesPerformed: stats.rebasesPerformed + 1 });
    }
  }, [stats.rebasesPerformed, onStatsUpdate]);

  const addQuantumEnergy = useCallback((energy: number) => {
    if (onStatsUpdate) {
      onStatsUpdate({ totalQuantumEnergy: stats.totalQuantumEnergy + energy });
    }
  }, [stats.totalQuantumEnergy, onStatsUpdate]);

  // Render badge item
  const renderBadge = (badge: Badge) => {
    const isUnlocked = unlockedBadges.includes(badge.id);

    return (
      <div
        key={badge.id}
        style={{
          ...styles.badgeItem,
          opacity: isUnlocked ? 1 : 0.5,
          border: isUnlocked ? '2px solid gold' : '2px solid #555',
        }}
      >
        <div style={styles.badgeIcon}>{badge.icon}</div>
        <div style={styles.badgeInfo}>
          <div style={styles.badgeTitle}>{badge.title}</div>
          <div style={styles.badgeDesc}>{badge.description}</div>
        </div>
        {isUnlocked && <div style={styles.badgeUnlockBadge}>✓</div>}
      </div>
    );
  };

  // Render achievement item
  const renderAchievement = (achievement: Achievement) => {
    const isUnlocked = unlockedAchievements.includes(achievement.id);
    const progress = Math.min((achievement.current / achievement.threshold) * 100, 100);

    return (
      <div
        key={achievement.id}
        style={{
          ...styles.achievementItem,
          opacity: isUnlocked ? 1 : 0.7,
          border: isUnlocked ? '2px solid #33cc33' : '2px solid #555',
        }}
      >
        <div style={styles.achievementHeader}>
          <span style={styles.achievementTitle}>{achievement.title}</span>
          {isUnlocked && <span style={styles.achievementReward}>{achievement.reward}</span>}
        </div>
        <div style={styles.achievementDesc}>{achievement.description}</div>
        {!isUnlocked && (
          <div style={styles.progressContainer}>
            <div style={{ ...styles.progressBar, width: `${progress}%` }} />
          </div>
        )}
        {!isUnlocked && (
          <div style={styles.progressText}>
            {achievement.current} / {achievement.threshold}
          </div>
        )}
      </div>
    );
  };

  return (
    <div className="stats-panel" style={styles.container}>
      {/* Header */}
      <h3 style={styles.header}>Quantum Stats</h3>

      {/* Quantum Score Card */}
      <div style={styles.scoreCard}>
        <div style={styles.scoreLabel}>Quantum Score</div>
        <div style={styles.scoreValue}>{quantumScore.toLocaleString()}</div>
        <div style={styles.scoreSubtext}>
          Total Energy: {stats.totalQuantumEnergy.toFixed(1)}
        </div>
      </div>

      {/* Quick Stats */}
      <div style={styles.statsGrid}>
        <StatItem label="Commits" value={stats.commitsViewed} icon="_COMMIT_" />
        <StatItem label="Branches" value={stats.branchesExplored} icon="🌿" />
        <StatItem label="Merges" value={stats.mergesPerformed} icon=" ➕" />
        <StatItem label="Rebases" value={stats.rebasesPerformed} icon="➡️" />
        <StatItem
          label="Time Spent"
          value={`${Math.floor(stats.timeSpent / 60)}m ${stats.timeSpent % 60}s`}
          icon="⏱️"
        />
        <StatItem
          label="Badges"
          value={unlockedBadges.length}
          icon="🏅"
        />
      </div>

      {/* Badges Section */}
      <div style={styles.section}>
        <h4 style={styles.sectionTitle}>Achievements</h4>
        {Object.values(BADGE_DEFS).map(renderBadge)}
      </div>

      {/* Progress Achievements */}
      <div style={styles.section}>
        <h4 style={styles.sectionTitle}>Progress Achievements</h4>
        {Object.values(ACHIEVEMENT_DEFS).map(renderAchievement)}
      </div>

      {/* Notifications */}
      <div style={styles.notifications}>
        {notifications.map((notif) => (
          <div key={notif.id} style={styles.notification}>
            {notif.type === 'badge' && '🏅 '}
            {notif.type === 'achievement' && '🎉 '}
            {notif.message}
          </div>
        ))}
      </div>

      {/* Action handlers for testing */}
      <div style={styles.testingControls}>
        <button
          onClick={() => incrementCommitsViewed()}
          style={styles.testButton}
        >
          + View Commit
        </button>
        <button
          onClick={() => addBranchViewed('test-branch')}
          style={styles.testButton}
        >
          + Explore Branch
        </button>
        <button
          onClick={() => incrementMerges()}
          style={styles.testButton}
        >
          + Perform Merge
        </button>
        <button
          onClick={() => addQuantumEnergy(100)}
          style={styles.testButton}
        >
          + Add Energy
        </button>
      </div>
    </div>
  );
}

/**
 * Individual stat item component
 */
function StatItem({ label, value, icon }: { label: string; value: number | string; icon: string }) {
  return (
    <div style={styles.statItem}>
      <div style={styles.statIcon}>{icon}</div>
      <div style={styles.statValue}>{value}</div>
      <div style={styles.statLabel}>{label}</div>
    </div>
  );
}

/**
 * Stats component with XP bar for additional game feel
 */
export function StatsWithXP({ stats, onStatsUpdate }: StatsProps) {
  const score = calculateQuantumScore(stats);
  const nextLevel = Math.floor(score / 1000) * 1000 + 1000;
  const levelProgress = ((score % 1000) / 1000) * 100;

  return (
    <div style={styles.container}>
      {/* Level and XP Bar */}
      <div style={styles.levelContainer}>
        <div style={styles.levelLabel}>Quantum Level</div>
        <div style={styles.levelValue}>{Math.floor(score / 1000) + 1}</div>
        <div style={styles.xpBarContainer}>
          <div style={{ ...styles.xpBar, width: `${levelProgress}%` }} />
        </div>
        <div style={styles.xpText}>
          {score.toLocaleString()} / {nextLevel.toLocaleString()} XP
        </div>
      </div>

      {/* Main Stats */}
      <Stats stats={stats} onStatsUpdate={onStatsUpdate} />
    </div>
  );
}

export default Stats;
