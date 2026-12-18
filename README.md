# 示例作品集 · 通用网站模板

纯静态作品展示站模板：原生 HTML / CSS / JavaScript，无框架、无构建步骤、无后端、无第三方依赖。作品数据集中在一个文件里，改完刷新即可看到结果；可直接部署到 GitHub Pages、Cloudflare Pages 或任意静态托管服务。

本仓库中的站点名称、文案、链接、封面均为**示例内容**，正式使用前请按 [TEMPLATE.md](TEMPLATE.md) 的占位符清单替换。

## 主要功能

| 功能 | 说明 |
|---|---|
| 作品展示 | 卡片由 `assets/js/data.js` 的 `works` 数组生成，含分类标签、标题、简介、详情链接与封面 |
| 搜索与筛选 | 按名称 / 简介 / 分类实时搜索，按 `tag` 分类筛选，显示命中数量 |
| 多封面预览 | 每张作品最多 8 张封面；点击封面打开预览层，支持左右按钮、方向键、缩略图条、触屏滑动与 Esc 关闭 |
| 简介全文弹窗 | 卡片简介固定 3 行，超出时自动出现「详细介绍↗」，点击弹窗查看全文 |
| 皮肤切换 | 4 套主题（纸白朱砂 / 藏青鎏金 / 墨夜深灰 / 青竹竹青），右下角常驻入口，选择保存在浏览器本地 |
| 联系入口 | 发邮件（`mailto:`）与复制微信号，账号集中在数据文件配置 |
| 本地作品管理器 | 双击 `tools/works-admin.html` 可视化编辑作品，草稿自动存本机，支持写回 / 导出 `data.js`；站点页面不设管理入口 |
| 无障碍 | 语义化结构、键盘可达、弹层焦点陷阱与 `aria-hidden`、支持减少动效偏好 |

## 目录结构

```
site-template/
├── index.html                  主页：导航、Hero、作品区、关于、联系、页脚、弹层
├── README.md                   本说明
├── TEMPLATE.md                 占位符对照表与二次开发清单
├── .gitignore                  忽略工作区元数据与临时文件
├── assets/
│   ├── css/style.css           全站样式，CSS 变量集中定义（含 4 套皮肤）
│   ├── js/data.js              网站数据与文案配置（日常维护只改这里）
│   ├── js/main.js              渲染、搜索、筛选、预览、复制、滚动等交互
│   ├── logo.png                Logo 源图（1024×1024 PNG）
│   ├── logo-small.png          页眉品牌位用图（84×84，按 42px 显示）
│   ├── favicon.png             浏览器图标（64×64）
│   └── covers/                 示例封面目录（sample-01.webp ~ sample-21.webp）
└── tools/
    └── works-admin.html        本地作品管理器（可视化编辑并导出 data.js）
```

> 目录名 `site-template/` 为交付时的通用称呼；实际文件夹可任意重命名，内部相对路径不受影响。

## 快速开始

**本地预览（推荐）**

```bash
# 在项目根目录执行
python -m http.server 8000
# 浏览器打开 http://localhost:8000/
```

也可使用任意静态服务器。直接双击 `index.html` 通常可打开，但部分浏览器会因本地文件协议限制阻止 `data.js` 加载，故推荐上面的方式。

**发布**

本站没有构建步骤，把整个目录上传到静态托管即可：

- GitHub Pages：仓库 `main` 分支根目录发布，或仓库 `docs/` 目录发布
- Cloudflare Pages / Netlify / Vercel：构建命令留空，输出目录设为项目根目录
- 自建服务器：将目录放到 Nginx / Apache 的站点根路径

发布后请把 `index.html` 中的 `og:url`、`og:image`、`canonical` 改为真实域名（占位符 `{{PUBLISH_URL}}`）。

## 数据维护

打开 `assets/js/data.js`，修改 `works` 数组即可增删作品：

```js
{
  tag: "Web应用",
  title: "作品名称",
  desc: "介绍这个作品做了什么、解决什么问题（不限字数）。",
  link: "https://example.com/your-project",
  cover: "assets/covers/sample-01.webp",
  covers: ["assets/covers/sample-01.webp", "assets/covers/sample-02.webp"],
  coverAlt: "作品名称 界面截图"
}
```

| 字段 | 必填 | 说明 |
|---|---|---|
| `tag` | 是 | 分类标签，同时决定程序化封面母题；筛选按钮自动按此字段去重生成 |
| `title` | 是 | 作品名称 |
| `desc` | 是 | 作品简介，不限字数；卡片显示 3 行，超出部分自动出现全文弹窗 |
| `link` | 否 | 详情 / 源码链接；留空或填 `#` 时显示链接文案但不跳转 |
| `cover` | 否 | 兼容旧版单封面，等同 `covers[0]` |
| `covers` | 否 | 多张封面路径数组，第一张为主封面，最多 8 张；支持字符串或 `{ src, alt }` 对象 |
| `coverAlt` | 否 | 封面替代文字（无障碍） |

联系人配置也在同一文件：

```js
contactEmail: "hello@example.com",   // 发邮件按钮
contactWechat: "your-wechat-id",     // 复制微信号按钮
```

页面中的作品数、技术方向数、作品索引与筛选分类均由 `works` 自动统计，不需要手动改数字。

## 封面图片

1. 将图片放入 `assets/covers/`（建议 16:9、单张 ≤150KB，WebP 优先，兼容 PNG / JPG）
2. 在 `data.js` 中填写相对站点根的路径，如 `assets/covers/your-cover.webp`
3. 文件名大小写敏感；建议用英文连字符命名，避免空格与中文

`tools/works-admin.html` 支持拖拽上传新图片，并可「下载新增的图片文件」取回后放进 `assets/covers/`。

## 皮肤与配色

4 套皮肤通过 `<html data-theme="...">` 切换，颜色变量集中在 `assets/css/style.css` 的 `:root` 与各 `[data-theme]` 块中。要改配色，只需调整 `--bg`、`--ink`、`--accent`、`--tech` 等语义变量，组件样式无需改动。

页面还实现了无图片时的程序化封面（M1 浏览器窗 / M2 应用窗 / M3 流程链），断网或封面缺失时仍能正常显示。

资源版本号：CSS / JS 引用后带 `?v=1`，更新静态文件后如果浏览器缓存未刷新，递增该数字即可。

## 验证

- 无 `npm install`、无构建命令；`python -m http.server 8000` 启动后访问首页即为最终效果
- 桌面端建议检查宽度 ≥1200px，移动端检查 375px；导航、搜索筛选、封面预览、皮肤面板、简介弹窗均应可用
- 浏览器控制台不应出现 404 资源或脚本报错

## 技术说明

- 前端：HTML5 语义标签 + 原生 CSS（CSS 变量、Grid、Flexbox、媒体查询）+ 原生 JavaScript（ES5 语法为主）
- 断点：600 / 900 / 1200 / 1600px；版心 1128px；8pt 间距网格
- 数据：`window.SITE_DATA` 全局对象，`works` 数组驱动所有作品相关内容
- 交互：DOM API + `textContent` 渲染，避免文案中的尖括号被当作 HTML 解析
- 本地管理器：纯前端、不联网、无鉴权；草稿存浏览器 `localStorage`，仅用于本机编辑，请勿在公开设备修改
- 皮肤存储键：`portfolio-skin`；管理器草稿键：`portfolio-admin-draft-v1`
