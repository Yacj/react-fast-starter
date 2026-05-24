# DEVELOPMENT

## 安装依赖

```bash
pnpm install
```

如果你使用 npm，也可以执行：

```bash
npm install
```

## 本地启动

```bash
npm run dev
```

本地模式会以 `dev` 运行时环境启动，并兼容读取 `.env.dev`。

## 测试环境启动

```bash
npm run dev:test
```

## 正式环境构建

```bash
npm run build
```

## 测试环境构建

```bash
npm run build:test
```

## 目录说明

- `src/app`：应用装配与路由入口
- `src/layouts`：布局骨架
- `src/pages`：页面
- `src/components`：通用组件
- `src/services`：接口层
- `src/stores`：全局状态
- `src/types`：类型定义
- `src/utils`：环境与存储工具
- `src/assets/svg`：本地 SVG 图标源文件

## 环境变量说明

- `.env.dev`：本地开发配置
- `.env.test`：测试环境配置
- `.env.production`：正式环境配置
- `src/utils/env.ts`：统一导出运行时环境变量

## 新增页面

1. 在 `src/pages/<PageName>/index.tsx` 创建页面。
2. 在 `src/app/router.tsx` 注册路由。
3. 如果需要主布局，挂到 `/` 的子路由下。

## 新增接口

1. 在 `src/types` 或领域文件中定义类型。
2. 在 `src/services/*.ts` 中新增接口函数。
3. 统一复用 `src/services/request.ts`。

## 新增 store

1. 在 `src/stores` 下创建新模块。
2. 如果要持久化，复用 `src/utils/storage.ts`。
3. 页面和 hooks 通过 store selector 消费状态。

## 新增图标

### 本地 SVG

1. 把 SVG 文件放入 `src/assets/svg`。
2. 通过 `SvgIcon` 渲染。

### Iconify

1. 直接传入图标名，例如 `lucide:user`。
2. 通过 `IconifyIcon` 渲染。

## 运行 lint

```bash
npm run lint
```

## 常见问题

### 登录接口为什么可能报错

当前脚手架只提供真实请求通道和示例调用，不内置 mock 服务。如果本地没有后端，会看到统一错误处理结果。

### 为什么不用 UI 组件库

这是项目约束，目的是保持基础脚手架轻量、可控、可扩展。