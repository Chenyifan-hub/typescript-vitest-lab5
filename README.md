# 实验五　TypeScript 与 Vitest 练习

[在线演示](https://chenyifan-hub.github.io/typescript-vitest-lab5/) · [练习记录与截图](docs/report.md)

用 Vue 3 和严格模式的 TypeScript 实现电影练习页。首页可以逐次加载三部电影、切换观影状态和删除，刷新后保留本机记录。下方展示三种尺寸的类型化卡片和类型基础练习。电影评分是练习样例值。

## 本地运行

```bash
pnpm install --frozen-lockfile
pnpm dev
```

开发环境使用 Node.js 24、pnpm 11.25.0。如需恢复初始电影列表，可在浏览器开发者工具中删除本项目的存储键 `lab5.movies.v1` 后刷新。

## 检查与构建

```bash
pnpm test
pnpm typecheck
pnpm coverage
pnpm build
pnpm preview
```

共 13 条 Vitest 用例，覆盖组件渲染交互、观影记录持久化、mock 成功与错误重试，以及纯函数和模拟延迟。类型契约由 `vue-tsc` 独立检查。覆盖率 HTML 在 `coverage/index.html`。

GitHub Actions 按安装依赖、测试、类型检查、构建的顺序检查，全部通过后发布到 GitHub Pages。线上构建使用 `/typescript-vitest-lab5/` 作为静态资源前缀。
