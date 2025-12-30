# Big Feet Server

一个基于 Node.js + TypeScript + Fastify 的高性能后端服务。

## 技术栈

- **运行时**: Node.js >= 18
- **语言**: TypeScript 5.7
- **框架**: Fastify 5.x
- **开发工具**: tsx (热重载)

## 快速开始

### 安装依赖

```bash
npm install
```

### 开发模式

```bash
npm run dev
```

服务将在 `http://localhost:3000` 启动，支持热重载。

### 构建生产版本

```bash
npm run build
```

### 启动生产版本

```bash
npm start
```

## API 端点

| 方法 | 路径 | 描述 |
|------|------|------|
| GET | `/` | 欢迎信息 |
| GET | `/health` | 健康检查 |

## 项目结构

```
big-feet-server/
├── src/
│   └── index.ts        # 入口文件
├── dist/               # 编译输出 (git ignored)
├── package.json
├── tsconfig.json
├── eslint.config.mjs
└── README.md
```

## 脚本命令

- `npm run dev` - 开发模式（热重载）
- `npm run build` - 构建 TypeScript
- `npm start` - 启动生产服务
- `npm run lint` - 代码检查
- `npm run lint:fix` - 自动修复代码问题

## 为什么选择 Fastify？

- ⚡ **高性能** - 比 Express 快 2-3 倍
- 📦 **内置 TypeScript 支持** - 无需额外类型定义
- 🔌 **插件架构** - 强大的生态系统
- 📝 **Schema 验证** - 内置 JSON Schema 支持
- 📊 **日志集成** - 内置 Pino 高性能日志
