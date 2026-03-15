# Git Quantum Topology

将 Git 版本控制系统的分支拓扑结构可视化为量子物理系统。

![License](https://img.shields.io/badge/license-MIT-blue.svg)
![TypeScript](https://img.shields.io/badge/TypeScript-5.4+-blue.svg)
![React](https://img.shields.io/badge/React-18.3+-blue.svg)
![Three.js](https://img.shields.io/badge/Three.js-0.164+-blue.svg)

## 项目简介

Git Quantum Topology 是一个创新性的可视化项目，它将 Git 的分支拓扑结构映射为量子物理系统：

- **Git 分支** → **量子叠加态**：未观测的分支处于叠加态
- **Merge/PR 操作** → **波函数坍缩**：合并操作导致量子态坍缩
- **Rebase 操作** → **量子跃迁**：变基操作模拟量子能级跃迁
- **提交历史** → **粒子轨迹**：提交节点显示为量子粒子

通过 WebGL 交互式探索 Git 的"量子行为"，在理解版本控制的同时体验量子物理的奇妙。

## 技术栈

- **前端框架**: React 18.3 + TypeScript
- **3D 渲染**: Three.js 0.164 + WebGL
- **构建工具**: Vite 5.2
- **状态管理**: Zustand
- **数据可视化**: D3-selection

## 安装运行

### 前置要求

- Node.js 18+
- npm 9+

### 安装依赖

```bash
npm install
```

### 启动开发服务器

```bash
npm run dev
```

访问 http://localhost:5173 查看效果。

### 构建生产版本

```bash
npm run build
```

预览构建结果：

```bash
npm run preview
```

### 代码检查和格式化

```bash
# 运行 lint
npm run lint

# 格式化代码
npm run format
```

## 项目结构

```
git-quantum-topology/
├── src/
│   ├── core/          # 核心逻辑：Git 解析、量子模型
│   ├── ui/            # UI 组件：场景、面板、粒子系统
│   └── utils/         # 工具函数
├── public/            # 静态资源
│   └── example-repo/  # 示例 Git 仓库
├── docs/              # 文档
├── index.html
├── package.json
└── vite.config.ts
```

## 量子隐喻说明

| Git 概念 | 量子对应 | 说明 |
|---------|---------|------|
| 分支头 | 叠加态 | 未观测分支处于多重状态 |
| Commit | 粒子 | 时空中的一个事件点 |
| Merge | 坍缩 | 观测导致量子态坍缩 |
| Rebase | 跃迁 | 能级变化导致状态跃迁 |
| Log | 轨迹 | 粒子的历史路径 |

## 开发指南

### 添加新功能

1. 确保本地开发服务器运行正常
2. 在对应模块中添加新功能
3. 运行 `npm run lint` 检查代码质量
4. 运行 `npm run build` 确保构建成功

### Contributions

欢迎提交 Issue 和 Pull Request！

## 量子值 (Quantum Score) 计算示例

项目内置了"量子值"评分系统，根据您的探索行为计算得分：

```
Quantum Score = commitsViewed × 10
              + branchesExplored × 50
              + mergesPerformed × 100
              + rebasesPerformed × 150
              + timeSpent × 0.1
              + quantumEnergy × 5
```

**示例**：
- 查看 10 个提交 + 探索 3 个分支 + 执行 2 次 Merge = **580 分**
- 探索 5 个分支 + 执行 3 次 Rebase = **845 分**
- 深度探索 10 分钟 + 查看 20 提交 + 完成 5 Merge + 3 Rebase = **2,650+ 分**

达到不同分数可解锁徽章：
- **100 分**：First Touch - 初次接触量子 Git
- **500 分**：Branch Explorer - 分支探索者
- **1500 分**：Merge Master - Merge 大师
- **3000 分**：Rebase Ranger - Rebase 骑士
- **5000 分**：Quantum Master - 量子大师

## License

MIT License -详见 [LICENSE](LICENSE) 文件。

---

## 支持作者

如果您觉得这个项目对您有帮助，欢迎打赏支持！

![Buy Me a Coffee](buymeacoffee.png)

**Buy me a coffee (crypto)**

| 币种 | 地址 |
|------|------|
| BTC | `bc1qc0f5tv577z7yt59tw8sqaq3tey98xehy32frzd` |
| ETH / USDT | `0x3b7b6c47491e4778157f0756102f134d05070704` |
| SOL | `6Xuk373zc6x6XWcAAuqvbWW92zabJdCmN3CSwpsVM6sd` |

---

## 问题反馈和讨论

如果您遇到问题或有改进建议，欢迎通过以下方式联系：

- 🐛 **报告问题**：[GitHub Issues](https://github.com/your-username/git-quantum-topology/issues)
- 💡 **提出建议**：[GitHub Discussions](https://github.com/your-username/git-quantum-topology/discussions)
- 📧 **邮件联系**：quantum.git.topology@example.com

**注意**：代码库中的示例仓库数据是模拟数据，用于演示可视化效果。
