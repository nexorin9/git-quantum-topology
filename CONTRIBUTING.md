# 贡献指南

感谢您对 Git Quantum Topology 项目的关注和支持！

## 如何贡献

### 报告 Issue

在报告 Issue 之前，请：

1. 搜索现有 Issue，避免重复
2. 提供详细的环境信息：
   - 操作系统
   - Node.js 版本
   - 浏览器版本
3. 描述问题的复现步骤

### 提交代码

1. Fork 本仓库
2. 创建您的特性分支（`git checkout -b feature/AmazingFeature`）
3. 提交您的修改（`git commit -m 'feat: add some amazing feature'`）
4. 推送到分支（`git push origin feature/AmazingFeature`）
5. 开启一个 Pull Request

### Pull Request 规范

- PR 标题格式：`type: description`
  - `feat`: 新功能
  - `fix`: bug 修复
  - `docs`: 文档更改
  - `style`: 代码格式（不影响代码运行）
  - `refactor`: 重构
  - `perf`: 性能优化
  - `test`: 测试
  - `chore`: 构建过程或辅助工具变动

### 开发设置

```bash
# 安装依赖
npm install

# 启动开发服务器
npm run dev

# 运行 lint 检查
npm run lint

# 运行构建
npm run build
```

## 代码风格

- 使用 TypeScript strict mode
- 遵循 ESLint 和 Prettier 规则
- 关键函数添加 JSDoc 注释
- 新增组件需包含文档注释

## 项目结构约定

```
src/
├── core/    # 核心逻辑（无 UI 依赖）
├── ui/      # UI 组件
└── utils/   # 工具函数
```

## 许可证

本项目采用 MIT 许可证 - 详见 [LICENSE](../LICENSE) 文件。
