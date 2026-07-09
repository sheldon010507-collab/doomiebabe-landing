# Doomiebabe Landing

这是一个基于 Next.js 的单页落地页项目，当前实现内容是对 Il Capo Production 的 `Mosaico` 项目页进行逆向还原。页面展示 Buccellati 的 `Mosaico` / `Bren Heritage Film` 项目，包含全屏视觉 Hero、固定导航、项目菜单遮罩、影片信息遮罩和联系方式页脚。

目标仓库：

- GitHub: https://github.com/sheldon010507-collab/doomiebabe-landing
- 当前页面入口: `/`

## 当前页面包含什么

### 1. 固定导航

- 左侧 `CONTACTS` 邮件链接
- 中间红色 Il Capo 风格 logo
- 右侧 `MENU` 按钮
- logo 会根据页面滚动进度切换精灵图帧，模拟原站滚动动画

### 2. 首屏 Hero

- 全屏 sticky Hero 区域
- 背景海报图：`public/images/mosaico/buccellati-hero.jpg`
- 远程 Vimeo MP4 背景视频
- 中央项目文字：
  - `BUCCELLATI`
  - `MOSAICO`
  - `BREN HERITAGE FILM`
- 移动端显示 `PLAY` 按钮
- `INFO` 按钮可打开项目制作信息

### 3. Info 信息层

点击 `INFO` 后，Hero 上方出现半透明遮罩和制作人员信息：

- Director: Yuri Ancarani
- Production: Dugong Films
- Assistant Director: Virginia Garra
- Compositing: Thomas Pilani
- Color: Augustus Color Srl

### 4. Menu 全屏项目菜单

点击 `MENU` 后打开红底全屏菜单，包含 11 个项目条目和缩略图：

1. Maison Margiela - A Tabi Film
2. Webuild - The Power Of Work
3. Juventus / Artissima - Il Tappeto Verde
4. Valentino - Dans Valentino Le Pavillon Des Folies
5. Saint Laurent - Women's Summer 24
6. Buccellati - Mosaico
7. Gucci - Make The Strange Beautiful
8. Gucci - Maison De L'Amour
9. Gucci - Notes On Gucci
10. The New York Times - The Sounds Of Massimo Bottura's Lasagna
11. Masseto - The Aura Of Masseto

### 5. Footer 联系区

页面向下滚动后出现黑底红字联系方式区：

- `INFO@ILCAPOPRODUCTION.COM`
- Instagram: `@ILCAPO_PRODUCTION`
- copyright / VAT 信息
- credits 链接文案

## 技术栈

- Framework: Next.js 16 App Router
- Runtime: React 19
- Language: TypeScript strict mode
- Styling: Tailwind CSS v4 + 全局 CSS
- UI 基础: shadcn/ui 配置已保留
- Icons: lucide-react 已安装
- Build target: Next.js standalone output
- Package manager: npm
- Node.js: `>=24`

## 目录说明

```text
src/
  app/
    layout.tsx        全局 metadata、favicon、Open Graph 设置
    page.tsx          Mosaico 单页主实现
    globals.css       页面全部视觉样式和响应式规则
  components/
    ui/button.tsx     shadcn/ui Button 基础组件
  lib/
    utils.ts          cn() 工具函数
  hooks/              预留 hooks 目录
  types/              预留类型目录

public/
  images/mosaico/     Hero、logo 精灵图、项目菜单缩略图
  seo/                favicon 和 apple touch icon
  videos/             预留视频目录

docs/
  research/           原站检查、DOM/交互/视觉提取结果
  design-references/  视觉参考图

scripts/
  download-assets.mjs 资源下载脚本
  sync-agent-rules.sh Agent 规则同步脚本
  sync-skills.mjs     clone-website skill 同步脚本
```

## 主要文件

- `src/app/page.tsx`
  - 页面主体
  - 管理 menu/info 开关状态
  - 监听滚动并驱动 logo 帧和 footer reveal
  - 渲染 Hero、Menu overlay、Info overlay、Footer

- `src/app/globals.css`
  - 全局 reset
  - 品牌色变量
  - Hero、导航、菜单、footer 样式
  - 桌面和移动端响应式布局
  - menu curtain、标题淡入、credits 淡入等动画

- `src/app/layout.tsx`
  - 页面 metadata
  - Open Graph 图片
  - favicon 配置

- `docs/research/ilcapoproduction-mosaico/`
  - 原站结构、行为和视觉 QA 的抓取结果
  - 用于追溯页面还原依据

## 本地运行

安装依赖：

```bash
npm install
```

启动开发服务器：

```bash
npm run dev
```

默认访问：

```text
http://localhost:3000
```

## 可用命令

```bash
npm run dev
```

启动 Next.js 开发服务器。

```bash
npm run build
```

生成生产构建。

```bash
npm run start
```

启动生产服务器，需要先执行 `npm run build`。

```bash
npm run lint
```

运行 ESLint。

```bash
npm run typecheck
```

运行 TypeScript 类型检查。

```bash
npm run check
```

依次运行 lint、typecheck 和 build。

## 资源说明

当前静态资源都放在 `public/` 下：

- Hero poster: `public/images/mosaico/buccellati-hero.jpg`
- Logo sprite mask: `public/images/mosaico/logo-anim-new.png`
- Menu thumbnails: `public/images/mosaico/menu-*.jpg`
- SEO icons:
  - `public/seo/favicon-32x32.png`
  - `public/seo/apple-touch-icon.png`

背景视频当前使用远程 Vimeo progressive MP4 链接，定义在 `src/app/page.tsx` 的 `videoSrc` 常量中。这个链接没有提交本地大视频文件，部署时需要确认远程链接仍然可访问。

## 还原依据

本项目保留了逆向检查过程中的文档和数据：

- `docs/research/ilcapoproduction-mosaico/PAGE_TOPOLOGY.md`
- `docs/research/ilcapoproduction-mosaico/BEHAVIORS.md`
- `docs/research/components/mosaico-page.spec.md`
- `docs/research/ilcapoproduction-mosaico/*.json`
- `docs/research/ilcapoproduction-mosaico/source.css`

这些文件记录了原站页面分区、交互行为、移动端/桌面端提取结果、菜单素材和视觉 QA 结果。

## 部署

项目适合部署到 Vercel 或任何支持 Next.js standalone output 的平台。

Vercel 常规设置：

- Install command: `npm install`
- Build command: `npm run build`
- Output: Next.js 自动识别
- Node.js version: 24 或更高

## 注意事项

- 当前根路由 `/` 直接展示 Mosaico 页面，并没有实现 `/project/mosaico/` 路由。
- 自定义字体名已在 CSS 中声明，但仓库没有提交原站字体文件；浏览器会使用 fallback 字体。
- 视频使用远程链接，不在仓库内托管。
- `.next/`、`node_modules/`、`.env*`、`*.tsbuildinfo` 等本地构建/环境文件不会被提交。
