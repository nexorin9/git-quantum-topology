/**
 * Git Quantum Topology - Main Application Component
 *
 * This is the main entry point for the React application.
 * It provides:
 * - React Router routing setup
 * - Global state management via Zustand
 * - Theme management (Quantum Blue / Classic Gray)
 * - Layout structure with Sidebar, Scene, and Stats
 */

import { useState, useCallback, useEffect, useMemo } from 'react';
import { GitParser } from '@core/git-parser';
import { QuantumModel } from '@core/quantum-model';
import Scene from '@ui/components/Scene';
import Sidebar from '@ui/components/Sidebar';
import Stats from '@ui/components/Stats';
import { useAppStore } from './state/store';

// App routes
type AppRoute = '/home' | '/docs' | '/about';

/**
 * Sidebar with state from global store
 */
function SidebarContainer() {
  const gitData = useAppStore((state) => state.git.data);
  const selectedCommit = useAppStore((state) => state.selection.selectedCommit);
  const selectCommit = useAppStore((state) => state.selectCommit);
  const selectBranch = useAppStore((state) => state.selectBranch);

  // Get commits and branches from git data
  const _commits = useMemo(() => {
    return gitData ? Array.from(gitData.commits.values()) : [];
  }, [gitData]);

  const _branches = useMemo(() => {
    return gitData ? gitData.branches : [];
  }, [gitData]);

  // Handle commit selection
  const _handleCommitSelect = useCallback(
    (sha: string | null) => {
      selectCommit(sha);
      if (sha && gitData) {
        // Update stats
        useAppStore.getState().incrementCommitsViewed();
      }
    },
    [selectCommit, gitData]
  );

  // Handle branch exploration
  const handleBranchExplore = useCallback(
    (branchName: string) => {
      selectBranch(branchName);
      useAppStore.getState().addBranchExplored(branchName);
    },
    [selectBranch]
  );

  return (
    <Sidebar
      branches={_branches}
      commits={_commits}
      selectedCommit={selectedCommit}
      onCommitSelect={_handleCommitSelect}
      onBranchExplore={handleBranchExplore}
    />
  );
}

/**
 * Main application component with routing
 */
function AppContent() {
  const theme = useAppStore((state) => state.ui.theme);
  const sidebarVisible = useAppStore((state) => state.ui.sidebarVisible);
  const statsVisible = useAppStore((state) => state.ui.statsVisible);
  const setGitData = useAppStore((state) => state.setGitData);

  // Initialize sample data on mount
  useEffect(() => {
    const InitializeData = async () => {
      try {
        useAppStore.getState().setLoading(true);
        const gitData = GitParser.createSampleData();
        setGitData(gitData);

        // Initialize quantum model
        const _quantumModel = new QuantumModel();
        _quantumModel.loadGitData(gitData);
      } catch (error) {
        useAppStore.getState().setError(
          error instanceof Error ? error.message : 'Failed to initialize'
        );
      } finally {
        useAppStore.getState().setLoading(false);
      }
    };

    InitializeData();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [setGitData]);

  // Get git data for calculation
  const _gitData = useAppStore((state) => state.git.data);
  const selectedCommit = useAppStore((state) => state.selection.selectedCommit);

  const _commits = useMemo(() => {
    return _gitData ? Array.from(_gitData.commits.values()) : [];
  }, [_gitData]);

  const _branches = useMemo(() => {
    return _gitData ? _gitData.branches : [];
  }, [_gitData]);

  // Update stats when commits are selected
  const handleCommitSelect = useCallback(
    (sha: string | null) => {
      useAppStore.getState().selectCommit(sha);
      if (sha) {
        useAppStore.getState().incrementCommitsViewed();
      }
    },
    []
  );

  // Handle branch explore
  const _handleBranchExplore = useCallback(
    (branchName: string) => {
      useAppStore.getState().addBranchExplored(branchName);
    },
    []
  );

  // Handle merge operation
  const _handleMerge = useCallback(() => {
    useAppStore.getState().incrementMerges();
  }, []);

  // Handle rebase operation
  const _handleRebase = useCallback(() => {
    useAppStore.getState().incrementRebases();
  }, []);

  // Theme styles
  const themeStyles = useMemo(() => {
    return {
      'quantum-blue': {
        primary: '#3366ff',
        secondary: '#66ccff',
        accent: '#ff66ff',
        background: '#0a0a1a',
        text: '#e0e0e0',
      },
      'classic-gray': {
        primary: '#666666',
        secondary: '#999999',
        accent: '#ff9900',
        background: '#1a1a1a',
        text: '#e0e0e0',
      },
    }[theme];
  }, [theme]);

  const containerStyle: React.CSSProperties = {
    display: 'flex',
    width: '100vw',
    height: '100vh',
    margin: 0,
    padding: 0,
    backgroundColor: themeStyles.background,
    overflow: 'hidden',
  };

  const sidebarStyle: React.CSSProperties = {
    width: sidebarVisible ? '320px' : '0',
    transition: 'width 0.3s ease',
    flexShrink: 0,
  };

  const mainContentStyle: React.CSSProperties = {
    flex: 1,
    display: 'flex',
    flexDirection: 'column',
    position: 'relative',
    overflow: 'hidden',
  };

  return (
    <div style={containerStyle}>
      {/* Sidebar */}
      <div style={sidebarStyle}>
        <SidebarContainer />
      </div>

      {/* Main Content */}
      <div style={mainContentStyle}>
        {/* Scene / 3D Visualization */}
        <div
          style={{
            flex: 1,
            position: 'relative',
            overflow: 'hidden',
          }}
        >
          <Scene
            commits={_commits}
            selectedCommit={selectedCommit}
            onSelectCommit={handleCommitSelect}
          />
        </div>

        {/* Stats Panel (floating) */}
        {statsVisible && (
          <div
            style={{
              position: 'absolute',
              top: '10px',
              right: '10px',
              width: '280px',
              zIndex: 100,
            }}
          >
            <Stats
              stats={{
                commitsViewed: 0,
                branchesExplored: 0,
                mergesPerformed: 0,
                rebasesPerformed: 0,
                timeSpent: 0,
                firstCommitSeen: false,
                uniqueBranchesViewed: new Set(),
                totalQuantumEnergy: 0,
              }}
            />
          </div>
        )}
      </div>

      {/* Theme Toggle Button */}
      <button
        style={{
          position: 'absolute',
          bottom: '20px',
          left: '20px',
          padding: '10px 20px',
          backgroundColor: 'rgba(255, 255, 255, 0.1)',
          color: themeStyles.text,
          border: `1px solid ${themeStyles.primary}`,
          borderRadius: '8px',
          cursor: 'pointer',
          zIndex: 1000,
          backdropFilter: 'blur(10px)',
        }}
        onClick={() => {
          const newTheme = theme === 'quantum-blue' ? 'classic-gray' : 'quantum-blue';
          useAppStore.getState().setTheme(newTheme);
        }}
      >
        Theme: {theme === 'quantum-blue' ? 'Quantum Blue' : 'Classic Gray'}
      </button>

      {/* Loading Overlay */}
      {useAppStore((state) => state.git.loading) && (
        <div
          style={{
            position: 'absolute',
            top: 0,
            left: 0,
            right: 0,
            bottom: 0,
            backgroundColor: 'rgba(0, 0, 0, 0.8)',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            zIndex: 2000,
          }}
        >
          <div style={{ color: themeStyles.text, textAlign: 'center' }}>
            <div style={{ fontSize: '24px', marginBottom: '20px' }}>
              Initializing Quantum System...
            </div>
            <div style={{ animation: 'spin 1s linear infinite' }}>⚛️</div>
            <style>{`
              @keyframes spin {
                from { transform: rotate(0deg); }
                to { transform: rotate(360deg); }
              }
            `}</style>
          </div>
        </div>
      )}
    </div>
  );
}

/**
 * Home route component
 */
function HomeRoute() {
  return (
    <div style={{ padding: '20px' }}>
      <h1>Git Quantum Topology</h1>
      <p>Welcome to the quantum visualization of Git repositories.</p>
    </div>
  );
}

/**
 * Docs route component
 */
function DocsRoute() {
  return (
    <div style={{ padding: '20px' }}>
      <h1>Documentation</h1>
      <p>Documentation coming soon...</p>
    </div>
  );
}

/**
 * About route component
 */
function AboutRoute() {
  return (
    <div style={{ padding: '20px' }}>
      <h1>About</h1>
      <p>Git Quantum Topology v1.0.0</p>
      <p>A quantum physics-inspired visualization of Git repository structures.</p>
    </div>
  );
}

/**
 * Main App component with routing
 */
function App() {
  const [currentRoute, setCurrentRoute] = useState<AppRoute>('/home');

  // Route navigation handlers
  const navigate = useCallback((route: AppRoute) => {
    setCurrentRoute(route);
  }, []);

  return (
    <>
      <AppContent />
      <nav
        style={{
          position: 'fixed',
          bottom: 0,
          left: 0,
          right: 0,
          backgroundColor: 'rgba(0, 0, 0, 0.8)',
          padding: '10px 20px',
          display: 'flex',
          justifyContent: 'center',
          gap: '20px',
          zIndex: 1000,
          backdropFilter: 'blur(10px)',
        }}
      >
        <button
          onClick={() => navigate('/home')}
          style={{
            padding: '8px 16px',
            backgroundColor: currentRoute === '/home' ? '#3366ff' : 'transparent',
            color: '#e0e0e0',
            border: 'none',
            borderRadius: '4px',
            cursor: 'pointer',
          }}
        >
          Home
        </button>
        <button
          onClick={() => navigate('/docs')}
          style={{
            padding: '8px 16px',
            backgroundColor: currentRoute === '/docs' ? '#3366ff' : 'transparent',
            color: '#e0e0e0',
            border: 'none',
            borderRadius: '4px',
            cursor: 'pointer',
          }}
        >
          Docs
        </button>
        <button
          onClick={() => navigate('/about')}
          style={{
            padding: '8px 16px',
            backgroundColor: currentRoute === '/about' ? '#3366ff' : 'transparent',
            color: '#e0e0e0',
            border: 'none',
            borderRadius: '4px',
            cursor: 'pointer',
          }}
        >
          About
        </button>
      </nav>
    </>
  );
}

export default App;
