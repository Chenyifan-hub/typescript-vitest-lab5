# 实验五　TypeScript 与 Vitest 练习记录

[GitHub 仓库](https://github.com/Chenyifan-hub/typescript-vitest-lab5) · [在线练习页](https://chenyifan-hub.github.io/typescript-vitest-lab5/) · [构建与测试记录](https://github.com/Chenyifan-hub/typescript-vitest-lab5/actions)

## 一、TypeScript 四项练习

| 练习 | 实现与核验 |
| --- | --- |
| Lab 1　类型基础 | 显式标注片名、年份、观影状态和标签数组。限定 `PracticeStatus` 的三个值，给 `formatYear` 标注入参和返回类型。泛型 `topN<T>` 默认取前三项。 |
| Lab 2　数据模型 | `MovieDraft` 用 `Omit` 去除 id 与 watched，`MovieSummary` 用 `Pick` 仅保留 title、year。排序复制数组，测试核对原顺序。 |
| Lab 3　类型化组件 | `MovieCard.vue` 使用 `script setup lang="ts"`。`size` 只接受 sm、md、lg，默认 md。用 `defineEmits` 将 toggle 参数约束为数字 id。 |
| Lab 4　电影列表 | 父组件挂载时调用 `fetchMovies(): Promise<Movie[]>`，模拟 300 毫秒延迟。`MovieList` 用 ref 保存显示上限，每次增加三部并限制在总数内。 |

类型练习在本地项目中完成。`contracts.typecheck.ts` 中的错误样例由 `vue-tsc` 验证，例如非法状态、错误的上映年份、缺少 movie、非法卡片尺寸和字符串事件参数。若类型约束被放宽，对应的 `@ts-expect-error` 会失去预期错误，使类型检查失败。

### 随堂找错

| 题目 | 原因与改法 |
| --- | --- |
| C1 | `done` 不在 ref 的联合类型内。按业务需要加到类型定义，或只赋已允许的状态。 |
| C2 | `foo` 接收 number，调用时用 `foo(3)`。 |
| C3 | 对象字段名应为 `title`。 |
| C4 | 脚本中的 ref 用 `list.value.length`；模板会对顶层 ref 解包。 |
| C5 | `getItem` 可能返回 null。判空后把解析结果作为 `unknown`，逐项检查，再交给程序使用。 |

![本地生产包的首屏](preview.png)

## 二、Vitest 练习

| 类别 | 用例 |
| --- | --- |
| T1　组件 | 核对标题、年份、默认尺寸和 props 更新结果。点击时检查事件中的数字 id。检查分页上限和删除事件。 |
| T2　组合式函数 | 验证新增生成唯一 id，已看标记和删除写入本地存储。清空列表后恢复空列表。遇到无效存储时退回初始读取。 |
| T3　接口 mock | 用 `vi.mock` 替换电影接口，覆盖加载中、成功渲染、失败提示及重试恢复。 |
| 补充用例 | 断言年份格式、泛型默认参数、过滤、原数组顺序，以及 300 毫秒模拟延迟和数据拷贝。 |

本地共 **6 个测试文件、13 条用例通过**。对纳入统计的源码，V8 报告为语句 94.56%、分支 82.81%、函数 96.66%、行 97.29%。覆盖率用于定位缺少的断言，不作为部署门禁。测试环境用 jsdom，每条用例开始前清理本地存储。 [Vitest 覆盖率说明](https://vitest.dev/guide/coverage.html)

禁用测试进程的套接字连接后，单独运行 T3，两个用例均通过。另用临时用例把 `formatYear(2025)` 的期望值设为 `2026 年`，Vitest 报告 Expected 为 `2026 年`、Received 为 `2025 年`。临时失败用例已经移除。

## 三、构建、预览和 CI

Vite 将源码构建为 `dist/` 的 HTML、CSS 和 JavaScript。本地生产预览用浏览器实测了 3→6→7 部分页、切换观看状态、删除、刷新恢复、三种卡片尺寸及窄屏布局。

GitHub Pages 使用仓库名作为部署子路径。工作流依次执行 `pnpm install --frozen-lockfile`、`pnpm test`、`pnpm typecheck`、生产构建，然后上传产物并部署。此项目只有一个页面；带 history 子路由的 SPA 另外需要配置服务端回退。 [Vite 静态部署文档](https://vite.dev/guide/static-deploy.html)

## 四、思考题

1. **测试和类型检查**　类型检查在编译时发现参数、字段及事件类型错误。测试执行组件和函数，核对行为是否达到预期。
2. **为什么 mock 接口**　接口异常很难稳定重现。测试可预设第一次失败、第二次成功，再验证错误提示和重试恢复，无需真实服务器。
3. **哪里容易构建出错**　仓库部署在子路径，如果静态资源仍指向域名根目录，页面打开后脚本会 404。我用相同 `base` 配置构建和本地预览，并在上线后再次验证。

使用 Codex 辅助实现、排查和运行验证，截图取自实际本地生产预览。
