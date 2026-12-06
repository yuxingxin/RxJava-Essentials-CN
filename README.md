# RxJava Essentials 中文翻译版

《RxJava Essentials》（Ivan Morgillo 原著）中文翻译版，系统讲解 RxJava 的响应式编程思想、Observable/Subject 模型、常用操作符、线程调度及 Android 实战。

- 在线阅读：<https://rxjava.yuxingxin.com>
- 姊妹站点（DevOps 实践）：<https://devops.yuxingxin.com>
- 分支说明：
  - `fumadocs`（当前分支）：用于网站构建、本地预览与 Cloudflare Workers 部署
  - [`master`](https://github.com/yuxingxin/RxJava-Essentials-CN/tree/master)：保留原 GitBook 纯 Markdown 电子书结构（`SUMMARY.md` + `chapter1`~`chapter8`）
- 技术栈：[Fumadocs](https://fumadocs.dev) + Next.js（`output: 'export'` 静态导出）+ Cloudflare Workers Static Assets

---

## 目录结构

```text
.
├── app/
│   ├── (home)/page.tsx         # 站点首页（封面展示与第 1~8 章入口卡片）
│   ├── api/search/route.ts     # 静态预渲染搜索索引（Orama/zbsearch 多语言）
│   ├── docs/                   # 章节阅读页与侧边栏布局
│   ├── layout.tsx              # 全局 HTML 与 Metadata 配置
│   └── global.css              # Tailwind CSS + Fumadocs 主题样式
├── components/                 # 搜索弹窗、MDX 组件与 Provider
├── content/
│   └── docs/
│       ├── index.md            # 书籍简介页（/docs）
│       ├── meta.json           # 章节总目录顺序
│       └── chapter1/ ~ chapter8/
│           ├── meta.json       # 各章标题与小节顺序
│           └── *.md            # 各小节正文
├── public/
│   ├── cover.jpg               # 书籍封面图
│   ├── rxjava.jpg              # RxJava 题图
│   └── images/                 # 各章节插图（chapter2_1.png 等）
├── lib/
│   ├── shared.ts               # 站点名称、GitHub 仓库配置与 OG 路由
│   ├── layout.shared.tsx       # 顶部导航栏与外链配置
│   └── source.ts               # Fumadocs 内容源加载
├── next.config.mjs             # Next.js 静态导出配置
└── wrangler.jsonc              # Cloudflare Workers 静态资源与自定义域名配置
```

---

## 本地开发与预览

环境要求：**Node.js >= 20**、**pnpm 11+**、**Wrangler CLI**（用于部署到 Cloudflare）。

```bash
# 1. 安装依赖
pnpm install

# 2. 启动本地开发服务器（支持热更新）
pnpm dev
```

打开 `http://localhost:3000` 即可预览首页与章节内容。

常用检查命令：

```bash
# 类型检查（Next.js route types + TypeScript）
pnpm run types:check

# 构建纯静态产物到 out/
pnpm build

# 模拟 Cloudflare Workers 线上静态资源路由本地预览
wrangler dev
```

---

## 更新与维护网站内容

### 1. 修改现有章节内容

直接编辑 `content/docs/chapterX/` 下对应的 `.md` 文件。

每篇文档顶部需保留 YAML Frontmatter 中的 `title`（决定页面主标题、侧边栏标题以及站内搜索标题）：

```markdown
---
title: "Observable"
---

正文内容……
```

> **提示**：文档中大量包含 Java 泛型语法（如 `Observable<String>`、`Func1<T, R>`），请保持文件为 `.md` 后缀（而非 `.mdx`），Fumadocs 会将其作为标准 Markdown 编译，不会误把 `<T>` 当成 JSX 标签报错。

### 2. 新增小节或新章节

- **在已有章节下新增小节**：
  1. 在对应章节目录（例如 `content/docs/chapter8/`）新建 `.md` 文件，顶部添加 `title` Frontmatter。
  2. 打开该目录的 `meta.json`（如 `content/docs/chapter8/meta.json`），将新文件名（不含 `.md` 后缀，且避免包含单引号等特殊字符）按顺序添加到 `pages` 数组中：
     ```json
     {
       "title": "与REST无缝结合-RxJava和Retrofit",
       "pages": [
         "rest_in_peace_rxjava_and_retrofit",
         "the_project_goal",
         "retrofit",
         "app_structure",
         "creating_activity_class",
         "creating_recyclerview_adapter",
         "summary8"
       ]
     }
     ```
- **新增一整章（例如 `chapter9`）**：
  1. 新建 `content/docs/chapter9/` 目录，放入章节 `.md` 文件与 `chapter9/meta.json`。
  2. 在 `content/docs/meta.json` 的 `pages` 中加入 `"chapter9"`。
  3. 如需在网站首页展示新章节卡片，同步更新 `app/(home)/page.tsx` 中的 `chapters` 数组。

### 3. 添加或替换插图

所有章节插图统一放在 `public/images/` 目录下，在 Markdown 中使用根路径 `/images/...` 引用即可：

```markdown
![示意图](/images/chapter2_1.png)
```

构建时 `remark-image` 会自动读取 `public/` 下的本地图片尺寸并优化展示。

### 4. 修改导航、站点标题或域名

- **站点名称 / GitHub 编辑链接**：修改 `lib/shared.ts` 中的 `appName` 和 `gitConfig`。
- **顶部导航链接**：修改 `lib/layout.shared.tsx` 中的 `links`。
- **域名配置**：修改 `app/layout.tsx` 中的 `metadataBase` 与 `wrangler.jsonc` 中的 `routes`：
  ```jsonc
  "routes": [
    {
      "pattern": "rxjava.yuxingxin.com",
      "custom_domain": true
    }
  ]
  ```

---

## 发布上线与同步 GitHub

### 1. 发布到 Cloudflare Workers

确保本机已登录对应的 Cloudflare 账号（可通过 `wrangler whoami` 确认，未登录可运行 `wrangler login`）：

```bash
pnpm deploy
```

该命令会依次执行：
1. `pnpm build`：重新静态生成全站页面（含搜索索引 `/api/search` 与 `out/` 目录）。
2. `wrangler deploy`：上传静态资源到 Cloudflare Workers（`rxjava-essentials-cn`）并同步 `rxjava.yuxingxin.com` 自定义域。

### 2. 提交并推送源码到 GitHub

请确保当前处于 `fumadocs` 分支；`out/`、`.source/`、`.next/` 和 `.wrangler/` 均已加入 `.gitignore`，无需提交构建产物：

```bash
git status
git add .
git commit -m "docs: update content"
git push origin fumadocs
```

### 3. GitHub Actions 自动部署与同步 `master`

仓库已内置两套 GitHub Actions 工作流（位于 `.github/workflows/`）：

- **`.github/workflows/deploy.yml`**：向 `fumadocs` 分支推送代码时，自动执行 `pnpm run types:check && pnpm build` 并通过 `wrangler deploy` 部署至 Cloudflare Workers。
  - **前置配置**：需在 GitHub 仓库的 **Settings → Secrets and variables → Actions** 中添加两个 Secrets：
    - `CLOUDFLARE_API_TOKEN`（拥有 Workers 编辑及对应 Zone DNS/路由权限的 API Token）
    - `CLOUDFLARE_ACCOUNT_ID`（你的 Cloudflare Account ID）
- **`.github/workflows/sync-master.yml`**：当 `fumadocs` 分支下的 `content/docs/**` 或 `public/images/**` 有更新时，自动通过 `.github/scripts/sync-master.py` 将章节 Markdown、图片及 `SUMMARY.md` 同步提交到 `master` 分支（使用仓库内置 `GITHUB_TOKEN`，无需额外 Secret）。
