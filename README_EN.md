# Git Quantum Topology

Visualize Git version control system's branch topology as a quantum physics system.

![License](https://img.shields.io/badge/license-MIT-blue.svg)
![TypeScript](https://img.shields.io/badge/TypeScript-5.4+-blue.svg)
![React](https://img.shields.io/badge/React-18.3+-blue.svg)
![Three.js](https://img.shields.io/badge/Three.js-0.164+-blue.svg)

## Project Introduction

Git Quantum Topology is an innovative visualization project that maps Git's branch topology to quantum physics systems:

- **Git Branches** → **Quantum Superposition States**: Unobserved branches exist in superposition
- **Merge/PR Operations** → **Wave Function Collapse**: Merge operations cause quantum state collapse
- **Rebase Operations** → **Quantum Transitions**: Rebase operations simulate quantum energy level transitions
- **Commit History** → **Particle Trajectories**: Commit nodes are displayed as quantum particles

Explore Git's "quantum behavior" interactively through WebGL, gaining insights into version control while experiencing the wonder of quantum physics.

## Tech Stack

- **Frontend Framework**: React 18.3 + TypeScript
- **3D Rendering**: Three.js 0.164 + WebGL
- **Build Tool**: Vite 5.2
- **State Management**: Zustand
- **Data Visualization**: D3-selection

## Installation and Run

### Prerequisites

- Node.js 18+
- npm 9+

### Install Dependencies

```bash
npm install
```

### Start Development Server

```bash
npm run dev
```

Visit http://localhost:5173 to view the results.

### Build Production Version

```bash
npm run build
```

Preview the build output:

```bash
npm run preview
```

### Linting and Formatting

```bash
# Run linter
npm run lint

# Format code
npm run format
```

## Project Structure

```
git-quantum-topology/
├── src/
│   ├── core/          # Core logic: Git parsing, quantum model
│   ├── ui/            # UI components: scene, panel, particle system
│   └── utils/         # Utility functions
├── public/            # Static assets
│   └── example-repo/  # Example Git repository
├── docs/              # Documentation
├── index.html
├── package.json
└── vite.config.ts
```

## Quantum Metaphor Explanation

| Git Concept | Quantum Correspondence | Description |
|------------|----------------------|-------------|
| Branch Head | Superposition State | Unobserved branches exist in multiple states |
| Commit | Particle | A spacetime event point |
| Merge | Collapse | Observation causes quantum state collapse |
| Rebase | Transition | Energy level change causes state transition |
| Log | Trajectory | Historical path of the particle |

## Development Guide

### Adding New Features

1. Ensure the local development server is running properly
2. Add new features to the corresponding module
3. Run `npm run lint` to check code quality
4. Run `npm run build` to ensure successful build

### Contributions

Issues and Pull Requests are welcome!

## Quantum Score Calculation Example

The project includes a built-in "Quantum Score" system that calculates scores based on your exploration actions:

```
Quantum Score = commitsViewed × 10
              + branchesExplored × 50
              + mergesPerformed × 100
              + rebasesPerformed × 150
              + timeSpent × 0.1
              + quantumEnergy × 5
```

**Examples**:
- View 10 commits + Explore 3 branches + Perform 2 Merge = **580 points**
- Explore 5 branches + Perform 3 Rebase = **845 points**
- Deep exploration for 10 minutes + View 20 commits + Complete 5 Merge + 3 Rebase = **2,650+ points**

Achieve different score thresholds to unlock badges:
- **100 points**: First Touch - First contact with quantum Git
- **500 points**: Branch Explorer - Branch explorer
- **1500 points**: Merge Master - Merge master
- **3000 points**: Rebase Ranger - Rebase knight
- **5000 points**: Quantum Master - Quantum master

## License

MIT License - See [LICENSE](LICENSE) file for details.

---

## Support the Author

If you find this project helpful, welcome to support with a tip!

![Buy Me a Coffee](buymeacoffee.png)

**Buy me a coffee (crypto)**

| Coin | Address |
|------|---------|
| BTC | `bc1qc0f5tv577z7yt59tw8sqaq3tey98xehy32frzd` |
| ETH / USDT | `0x3b7b6c47491e4778157f0756102f134d05070704` |
| SOL | `6Xuk373zc6x6XWcAAuqvbWW92zabJdCmN3CSwpsVM6sd` |

---

## Feedback and Discussions

If you encounter any issues or have improvement suggestions, welcome to contact via:

- 🐛 **Report Issues**: [GitHub Issues](https://github.com/your-username/git-quantum-topology/issues)
- 💡 **Suggest Improvements**: [GitHub Discussions](https://github.com/your-username/git-quantum-topology/discussions)
- 📧 **Email**: quantum.git.topology@example.com

**Note**: The example repository data in the codebase is simulated data for demonstration purposes.
