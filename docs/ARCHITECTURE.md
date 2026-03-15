# Git Quantum Topology - 技术架构文档

## 项目概述

Git Quantum Topology 是一个将 Git 版本控制系统与量子物理概念结合的可视化项目。项目通过 WebGL 技术，将 Git 分支结构映射为量子物理系统：

- **Git 分支** → **量子叠加态**（Superposition）
- **Merge 操作** → **波函数坍缩**（Wave Function Collapse）
- **Rebase 操作** → **量子跃迁**（Quantum Transition）

## 技术栈

### 前端框架
- **React 18** - UI 组件库
- **TypeScript** - 类型安全
- **Vite** - 构建工具

### 3D 渲染
- **Three.js** - WebGL 3D 渲染引擎
- **OrbitControls** - 交互式相机控制

### 状态管理
- **Zustand** - 轻量级状态管理

### 其他依赖
- **/react-router-dom** - 路由管理
- **d3-selection** - 数据绑定

## 项目结构

```
git-quantum-topology/
├── src/
│   ├── core/                # 核心逻辑模块
│   │   ├── git-parser.ts    # Git 数据解析
│   │   ├── quantum-model.ts # 量子物理模型
│   │   └── types.ts         # 类型定义
│   ├── ui/
│   │   └── components/      # UI 组件
│   │       ├── Scene.tsx               # 3D 场景渲染
│   │       ├── Sidebar.tsx             # 侧边栏面板
│   │       ├── Stats.tsx               # 统计/奖励系统
│   │       ├── QuantumParticles.tsx    # 粒子动画系统
│   │       memNode.tsx                 # 提交节点组件
│   │       └── memLink.tsx             # 连接线组件
│   ├── state/
│   │   ├── store.ts         # Zustand 全局状态
│   │   └── context.tsx      # React Context 封装
│   ├── utils/
│   │   └── helpers.ts       # 工具函数
│   ├── App.tsx              # 主应用组件
│   └── index.tsx            # 应用入口
├── public/
│   ├── example-repo/        # 示例仓库数据
│   └── index.html           # HTML 模板
├── dist/                    # 构建输出
├── package.json
├── tsconfig.json
└── vite.config.ts
```

## 核心模块架构

### Git Parser (`@core/git-parser.ts`)

**功能**：解析 Git 数据结构

**主要方法**：
- `readRefs()` - 读取分支引用
- `parseCommit(sha, content)` - 解析提交对象
- `buildCommitGraph(commits)` - 构建提交 DAG
- `createSampleData()` - 创建示例数据

**数据结构**：
```typescript
interface Commit {
  sha: string;
  author: string;
  email: string;
  date: Date;
  message: string;
  parents: string[];
  children: string[];
}
```

### Quantum Model (`@core/quantum-model.ts`)

**功能**：实现量子物理模型

**主要类**：
- `BranchSuperposition` - 分支叠加态（粒子系统）
- `MergeObservation` - Merge 坍缩事件
- `RebaseTransition` - Rebase 跃迁事件
- `QuantumModel` - 全局量子状态管理

**状态类型**：
```typescript
type QuantumState = 'superposition' | 'collapsed' | 'excited' | 'ground';
```

## 渲染系统

### Scene 组件 (`@ui/components/Scene.tsx`)

**功能**：Three.js 场景封装

**组件**：
- `SceneContentWithRef` - 使用 forwardRef 管理 Three.js 对象
- 渲染循环：`requestAnimationFrame`
- 布局算法：层级布局（Hierarchical Layout）

**技术要点**：
- useEffect 中管理 Three.js 对象生命周期
- JSON.stringify(hash) 优化渲染性能
- 资源清理：`geometry.dispose()`, `material.dispose()`

### Particle System (`@ui/components/QuantumParticles.tsx`)

**功能**：量子粒子效果系统

**特效**：
- **叠加态** - 分支头节点的模糊粒子云
- **坍缩动画** - Merge 时的粒子汇聚
- **跃迁动画** - Rebase 时的粒子轨迹

**颜色编码**：
- 蓝色：Main 分支
- 绿色：Feature 分支
- 白色：坍缩状态
- 红色：跃迁状态

## 状态管理架构

### Zustand Store (`@state/store.ts`)

**状态切片**：
- `git` - Git 数据状态
- `selection` - 选中状态
- `simulation` - 模拟控制
- `ui` - UI 状态
- `stats` - 统计数据

**Action 分类**：
- Git Actions: `setGitData`, `setLoading`, `setError`
- Selection Actions: `selectCommit`, `selectBranch`
- Simulation Actions: `setPlaybackState`, `setSpeed`, `incrementTime`
- UI Actions: `setTheme`, `toggleSidebar`, `setTheme`
- Stats Actions: `incrementCommitsViewed`, `addBranchExplored`, `incrementMerges`

### Context Provider (`@state/context.tsx`)

**功能**：React Context 封装

**导出**：
- `AppStateProvider` - 上下文提供者
- `useAppState` - 自定义 hook
- `useAppStore` - Zustand store 访问

## 主题系统

### 主题类型

1. **Quantum Blue** (默认)
   - 主色：`#3366ff` (蓝色)
   - 次色：`#66ccff` (亮蓝)
   - 背景：`#0a0a1a` (深空蓝)

2. **Classic Gray**
   - 主色：`#666666` (灰色)
   - 次色：`#999999` (亮灰)
   - 背景：`#1a1a1a` (深灰)

## 构建配置

### Vite (`vite.config.ts`)

**特性**：
- 代码分割：手动分块 (react, three, d3, zustand)
- 压缩：Terser
- Source Map：开启
- 优化依赖：预构建配置

**输出**：
```
dist/assets/
├── react-xxx.js      (132.77 kB)
├── three-xxx.js      (457.91 kB)
├── d3-xxx.js         (0.04 kB)
├── zustand-xxx.js    (7.21 kB)
└── main-xxx.js       (86.73 kB)
```

## 开发流程

### 开发服务器
```bash
npm run dev
# 启动 http://localhost:3000
```

### 构建生产
```bash
npm run build
# 输出到 dist/
```

### 代码检查
```bash
npm run lint   # ESLint
npm run format # Prettier
```

## 扩展性设计

### 未来扩展方向

1. **真实 Git 解析**
   - 使用 node-git 库
   - 支持直接打开本地仓库
   - Web Worker 支持

2. **更多量子特效**
   - 量子纠缠可视化
   - 观察者效应
   - 量子隧穿

3. **交互增强**
   - 拖拽提交节点
   - 键盘快捷键
   - 书签/历史记录

4. **数据分析**
   - 提交频率分析
   - 分支活跃度
   - 团队协作模式

## 许可证

MIT License
