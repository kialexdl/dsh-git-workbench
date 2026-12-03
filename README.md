# DSH Git Workbench

面向 DeepSeek Harness (DSH) 的可视化多仓库 Git 工作台插件，同时支持独立 Web 应用模式运行。基于真实本地 Git CLI 与文件系统实时监听构建，提供多仓协同、纯勾选流提交、Hunk 级代码筛选、统一储藏箱、分支拓扑图、交互式变基与三方冲突解决等能力。

## 核心特性

- **多仓工作区与实时同步**
  - 自动识别并跟随当前 DSH 会话工作区，也支持在独立模式下绑定任意本地目录或初始化本地真实 Git 测试工作区。
  - 多仓库总览看板与分支矩阵视图，支持批量拉取（Merge / Rebase / FF-only，可配并发数）、批量切分支与快速 Fetch / Pull / Push。
  - 基于文件系统监听 + SSE 推送的实时状态同步，同时保留可配置周期同步与手动刷新。

- **纯勾选流提交与 Hunk 级控制**
  - 变更列表、目录节点、Changelist 分组与 Diff 视图统一采用三态复选框驱动，减少手动 `git add` 维护成本（右键菜单仍保留手动 `Git Add / 取消暂存` 入口）。
  - 多 Hunk 文件支持在 Diff 视图中按代码块勾选纳入本次提交，单 Hunk 文件自动与文件复选框同步。
  - 智能 Commit 面板：勾选部分文件或代码块时精准编排提交，未勾选时一键「全选并 Commit」，同时支持 `Amend`、`Commit & Push` 与历史提交消息复用。
  - 文件级与 Hunk 级撤销均采用行内二次确认，防止误操作。

- **统一储藏箱（Git Stash + 本地离线补丁）**
  - 将原生 `git stash` 与本地离线补丁整合为统一的「储藏箱」视图与顶部上下文储藏入口（`储藏已选` / `储藏全部`）。
  - 默认使用原生 Git Stash（支持路径限定与 `-u` 包含未追踪文件），可在高级存储选项中按需切换为本地离线补丁（不写入 `git stash` 栈）。
  - 储藏列表统一提供 `保留恢复`、`恢复`、`删除` 与文件 Diff 预览。

- **分支拓扑图、变基与冲突解决**
  - 可视化 Commit DAG 拓扑图，支持分支检出 / 创建 / 删除、Merge、Rebase、Cherry-Pick、Reset（soft / mixed / hard）、Revert、Tag 创建、修改历史提交信息（Reword）以及交互式 Rebase（Pick / Reword / Squash / Fixup / Drop）。
  - 遇到合并或变基冲突时自动切入三方冲突解决器，支持逐冲突块选择采用本地、采用远程、两者保留或手动编辑结果并继续/中止流程。

- **DSH 深度集成**
  - 注册至 DSH 右侧边栏标签页，并支持自适应窄屏（5 标签页）与宽屏分栏拖拽布局。
  - 支持在 DSH 文件树右键菜单中定位工作区变更文件，并在 Diff 视图直接跳转至 DSH 源文件查看器对应行号。

## 环境要求

- **Node.js**: `>= 22`
- **Git**: 本地已安装并可在 `PATH` 中调用 `git`
- **DSH 插件宿主**: `dsh >= 0.2.0 < 0.3.0`（仅插件模式需要）

## 快速开始

### 1. 安装依赖

```bash
npm install
```

### 2. 本地独立模式运行

```bash
npm run dev
```

服务默认监听 `http://localhost:3000`（可通过环境变量 `PORT` 覆盖）。

### 3. 构建产物（含 DSH 插件包）

```bash
# 同时构建 Web 前端产物 (dist/) 与 DSH 插件产物 (lib/index.js, lib/client.js)
npm run build

# 仅重新打包 DSH 插件产物
npm run build:dsh

# TypeScript 类型检查
npm run lint
```

> **重要提示**：DSH 加载插件时实际读取的是预编译产物 `lib/index.js`（Host 端）与 `lib/client.js`（Web 客户端）。每次修改 `src/` 或 `server/` 源码后，请务必执行 `npm run build` 或 `npm run build:dsh` 重新生成 `lib/`，再在 DSH 中重新加载插件。

## 在 DSH 中使用

1. 确保仓库根目录已完成构建，且包含 `cordis.patch.yml`、`package.json`、`locale/*.json`、`lib/index.js` 与 `lib/client.js`。
2. 按 DSH 本地扩展包规范将本目录载入 DSH，并在右侧边栏打开「Git 工作台」。
3. 切换会话或工作区后，工作台会自动识别当前会话目录中的 Git 仓库并开始监听状态变化。

## 目录结构

```text
.
├── cordis.patch.yml            # DSH Cordis 插件声明补丁
├── locale/                     # 插件国际化元数据 (zh.json / en.json)
├── lib/                        # DSH 预编译插件产物 (index.js / client.js)
├── scripts/
│   └── build-dsh-bundle.mjs    # DSH Host & Client 打包脚本
├── server.ts                   # 独立模式 Express + Vite 开发/生产服务入口
├── server/                     # 真实 Git CLI 引擎、工作区存储、路由与文件监听
│   ├── gitCli.ts               # Git 命令执行、Diff/Hunk 解析与补丁编排
│   ├── router.ts               # HTTP API 与 SSE 实时推送路由
│   ├── realtimeWatcher.ts      # 仓库文件系统监听器
│   ├── workspaceStore.ts       # 工作区与本地状态持久化
│   └── demoInitializer.ts      # 本地真实 Git 测试工作区初始化工具
└── src/                        # React + TypeScript + Tailwind CSS 前端
    ├── App.tsx                 # 应用主状态与接口编排
    ├── api/gitBridge.ts        # 前端 API 客户端
    ├── dsh/                    # DSH 插件宿主与客户端入口 (host.ts / client.tsx)
    ├── state/                  # 工作台内存状态持久化
    ├── types/                  # Git 领域模型类型定义
    ├── utils/                  # DAG 布局、目录树压缩、行内 Diff 与 URI 工具
    └── components/             # 看板、顶栏、弹窗及工作台核心组件
        └── pycharm/            # Commit 面板、DiffViewer、GitLogTab、交互式 Rebase
```

## 常用脚本

| 命令 | 说明 |
| --- | --- |
| `npm run dev` | 启动独立开发服务器（Express + Vite 中间件，端口 `3000`） |
| `npm run build` | 执行 Vite 生产构建并同步重新打包 DSH 插件产物 |
| `npm run build:dsh` | 单独构建 DSH 插件产物 `lib/index.js` 与 `lib/client.js` |
| `npm run lint` | 运行 `tsc --noEmit` 进行全量 TypeScript 类型检查 |
| `npm run clean` | 清理 `dist/`、`lib/` 等构建产物 |

## 许可证

MIT
