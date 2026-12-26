# 通用作品展示网站模板

纯静态作品/项目展示模板，零框架、零外部依赖、无构建步骤、无后端服务。保留原站点的页面结构、视觉风格、四套皮肤与全部核心交互，已清除业务数据、私人信息与项目专属内容，所有需二次开发的位置以统一占位符标注。

| 项目 | 说明 |
|---|---|
| 模板版本 | v1.0.0（`{{PLACEHOLDER:TEMPLATE_VERSION}}`，位于 `index.html` 首屏脚本注释） |
| 技术栈 | 原生 HTML5 / CSS3 / JavaScript（ES5 语法，无打包器、无 npm 依赖） |
| 页面构成 | 主展示页 `index.html` + 本地内容管理器 `tools/works-admin.html` |
| 示例规模 | 6 条示例作品、8 张示例封面（800×450 WebP）、3 张品牌占位图 |
| 皮肤 | 纸白 · 朱砂 / 藏青 · 鎏金 / 墨夜 · 深灰 / 青竹 · 竹青（默认墨夜，选择持久化） |
| 占位符规范 | 源码注释中统一使用 `{{PLACEHOLDER:KEY}}`，详见「占位符总表」 |

## 目录结构

| 路径 | 用途 | 二次开发是否需改 |
|---|---|---|
| `index.html` | 主页：导航、Hero、作品区、关于、联系、三个弹层、皮肤切换 | 替换站点文案与联系信息 |
| `assets/css/style.css` | 全站样式、4 套皮肤语义变量、响应式断点 | 优先改 `:root` 与 `[data-theme]` 变量 |
| `assets/js/data.js` | 站点邮箱与作品数据（日常维护唯一入口） | 必改 |
| `assets/js/main.js` | 渲染、搜索筛选、多图预览、弹窗、复制、滚动动画 | 一般无需改 |
| `assets/images/logo.png` | 品牌 Logo 源图占位（1024×1024 PNG） | 建议替换 |
| `assets/images/logo-small.png` | 页眉品牌位占位（84×84 PNG，2× 适配 42px） | 建议替换 |
| `assets/images/favicon.png` | 浏览器图标占位（64×64 PNG） | 建议替换 |
| `assets/covers/sample-01.webp` ~ `sample-08.webp` | 16:9 示例封面占位图（每张约 9KB） | 建议替换 |
| `tools/works-admin.html` | 本地可视化内容管理器（不联网、无鉴权） | 仅需保持键名与路径一致 |
| `README.md` | 本说明文档 | 按项目改写 |

## 占位符总表

| KEY | 位置 | 当前示例值 | 二次开发说明 |
|---|---|---|---|
| `SITE_TITLE` | `index.html` `<title>` | 示例站点 · 作品展示 | 浏览器标签标题 |
| `SITE_DESCRIPTION` | `index.html` meta description | 示例站点简介 | 搜索结果摘要与 og:description |
| `SITE_NAME` | `index.html` 品牌位/页脚；`tools/works-admin.html` 标题 | 示例站点 | 品牌名、页脚版权主体、工具页标题 |
| `SITE_URL` | `index.html` canonical / og:url | `https://example.com/` | 部署后改为站点绝对地址 |
| `OG_IMAGE` | `index.html` og:image | `https://example.com/assets/images/logo.png` | 社交分享图须用可访问的绝对 URL |
| `BRAND_LOGO` | `index.html` favicon / 品牌 Logo | `assets/images/favicon.png`、`logo-small.png` | 替换图片文件或改路径 |
| `HERO_EYEBROW` / `HERO_TITLE` / `HERO_DESC` | `index.html` Hero 区 | 项目展示 · 作品索引 / 把想法做成能用的作品 / 示例简介 | 首屏文案 |
| `WORKS_SECTION_COPY` | `index.html` 作品区标题与说明 | 作品展示 / 从需求到落地… | 作品区文案 |
| `ABOUT_COPY` | `index.html` 关于区 | 示例段落 | 站点介绍、团队/个人背景 |
| `CONTACT_COPY` | `index.html` 联系区 | 聊聊合作 / 欢迎联系 | 联系区标题与引导语 |
| `CONTACT_EMAIL` | `data.js` → `contactEmail`；`index.html` `#contact-link`；`tools/works-admin.html` `buildDataJs()` | `hello@example.com` | 三处保持一致；点击「发邮件」会复制邮箱并唤起邮件客户端 |
| `WECHAT_ID` | `index.html` `#wechat-link` → `data-wechat` 与 `aria-label` | `example_wechat` | 无需该功能可删除整个按钮 |
| `FOOTER_COPY` | `index.html` 页脚 | 示例站点 | 版权主体（年份自动更新） |
| `SKIN_STORAGE_KEY` | `index.html` 两处；`tools/works-admin.html` 首屏脚本 | `site-template-skin` | 皮肤持久化键名，两页须一致 |
| `ADMIN_DRAFT_KEY` | `tools/works-admin.html` → `DRAFT_KEY` | `site-template-admin-draft-v1` | 管理器本机草稿键名 |
| `MODAL_GLOBAL` | `assets/js/main.js` → `window.siteModal`；`index.html` 皮肤脚本 | `window.siteModal` | 与宿主页面全局变量冲突时一并改名 |
| `ASSET_VERSION` | `index.html` CSS/JS 引用；`tools/works-admin.html` data.js 引用 | `v=1.0.0` | 更新静态文件后改版本号强制刷新缓存 |
| `WORKS_DATA` | `assets/js/data.js` → `works` | 6 条 `示例项目 01~06` | 替换为真实项目 |
| `WORK_01`、`WORK_02`、`WORK_03`、`WORK_04`、`WORK_05`、`WORK_06` | `assets/js/data.js` 每条示例上方注释 | 6 条示例条目 | 逐条替换或删除示例，新增条目可沿用相同对象结构 |
| `COVER_ASSETS` | `assets/covers/`；`tools/works-admin.html` → `COVER_DIR` | `sample-01.webp` ~ `sample-08.webp` | 图片推荐 16:9 WebP、单张 ≤150KB（管理器上传上限 300KB） |
| `THEME_TOKENS` | `assets/css/style.css` → `:root`、`[data-theme="..."]` | 纸白 `#FBFAF7` / 墨黑 `#1A1A1A` / 朱砂 `#C0392B` | 配色、间距、字号、版心 1128px 集中以 CSS 变量调整 |
| `SKIN_LIST` | `index.html` 底部脚本 → `SKINS` | 4 套主题名称 | 增删皮肤需同步在 CSS 中定义 `[data-theme]` 与 `--swatch-c1/2` |

## 快速开始

| 步骤 | 操作 |
|---|---|
| 1. 本地启动 | 在 `template/` 目录执行 `python -m http.server 8000 --bind 127.0.0.1` |
| 2. 浏览主页 | 打开 `http://127.0.0.1:8000/` |
| 3. 打开管理器 | 打开 `http://127.0.0.1:8000/tools/works-admin.html`（也可直接双击本地文件） |
| 4. 构建 | 无构建步骤；所有文件可直接作为静态站点发布 |
| 5. 部署 | 将 `template/` 内全部文件（除本 README 可选）上传至任意静态托管（GitHub Pages / Nginx / OSS 静态网站）根目录 |

> 直接双击 `index.html` 可打开大部分功能，但少数浏览器会限制本地文件协议下的数据加载，推荐使用本地服务器方式。

## 示例数据字段

| 字段 | 必填 | 说明 |
|---|---|---|
| `tag` | 是 | 分类标签，自动汇总生成筛选按钮与「分类方向」统计数，并决定无封面时的程序化图形母题 |
| `title` | 是 | 作品名称 |
| `desc` | 是 | 作品简介，不限字数；卡片显示 3 行，实际截断时显示「详细介绍↗」弹窗 |
| `link` | 否 | 详情/源码链接；留空或填 `#` 时不跳转 |
| `covers` | 否 | 封面数组，首张为主封面，最多 8 张；支持纯路径字符串或 `{ src, alt }` 对象 |
| `cover` | 否 | 兼容旧版单张封面（等同 `covers[0]`） |
| `coverAlt` | 否 | 封面无障碍替代文字 |

## 内容管理器说明

| 操作 | 说明 |
|---|---|
| 编辑 | 打开 `tools/works-admin.html`，左侧选作品或点「＋ 新增」，右侧修改字段；输入即自动存本机浏览器草稿 |
| 封面 | 支持拖拽上传或填写路径；新增图片需点「下载新增的图片文件」并放入 `assets/covers/` |
| 生效 | 点「写回 data.js」直接覆盖本地文件，或「导出 data.js」下载后覆盖 `assets/js/data.js` |
| 撤销 | 点「撤销全部修改」重新读取 `assets/js/data.js` 并清除草稿 |
| 安全边界 | 纯本地工具、不联网、无鉴权，请勿在公开设备上修改数据，也不要将管理工具部署为公开可访问入口 |

## 保留的核心交互

| 交互 | 说明 |
|---|---|
| 搜索与筛选 | 按名称/简介/分类实时搜索，按 `tag` 分类筛选，显示命中数与空状态重置 |
| 多封面预览 | 单击封面打开预览层，支持左右按钮、方向键、缩略图条、触屏滑动、错误兜底 |
| 简介全文弹窗 | 卡片简介 3 行截断时显示「详细介绍↗」，弹窗支持遮罩/Esc 关闭与焦点回退 |
| 皮肤切换 | 右下角常驻入口，4 套皮肤持久化到 localStorage，首屏脚本防闪烁 |
| 联系复制 | 「发邮件」同步复制邮箱并唤起邮件客户端；「发微信」复制账号并弹出提示 |
| 无障碍与适配 | 跳转链接、弹层焦点陷阱与背景 `aria-hidden`、减少动效降级、桌面/平板/手机/横屏响应式 |
