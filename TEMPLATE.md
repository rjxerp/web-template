# 占位符对照表 / 二次开发清单

本模板中所有需要你填写的位置，统一使用 `{{占位符}}` 格式标注，并在源码附近留有 `TEMPLATE` 注释。示例值只是为了演示页面效果，正式上线前请逐项替换。

## 一、必须替换的占位符

| 占位符 | 含义 | 示例值 | 替换位置 | 文件 |
|---|---|---|---|---|
| `{{SITE_NAME}}` | 站点名称 | 示例作品集 | `<title>`、`og:site_name`、`.brand-name`、`.brand` 的 `aria-label`、页脚版权、`tools/works-admin.html` 的 `<title>` / `.tagline` | `index.html`、`tools/works-admin.html` |
| `{{SITE_DESC}}` | 站点简介 | 示例作品集 —— 一个纯静态… | `meta description`、`og:description` | `index.html` |
| `{{PUBLISH_URL}}` | 发布地址 | `https://example.com/` | `og:url`、`og:image`、`canonical` | `index.html` |
| `{{CONTACT_EMAIL}}` | 联系邮箱 | `hello@example.com` | `contactEmail` 字段；`index.html` 的 `mailto:` 兜底值 | `assets/js/data.js`、`index.html` |
| `{{CONTACT_WECHAT}}` | 微信号 | `your-wechat-id` | `contactWechat` 字段；`index.html` 的 `data-wechat` 兜底值 | `assets/js/data.js`、`index.html` |
| `{{PROJECT_TITLE}}` | 作品标题 | 示例项目 · 任务看板 | `works[].title` | `assets/js/data.js` |
| `{{PROJECT_DESC}}` | 作品简介 | 这是一条示例作品数据… | `works[].desc` | `assets/js/data.js` |
| `{{PROJECT_LINK}}` | 作品详情链接 | `https://example.com/...` | `works[].link` | `assets/js/data.js` |
| `{{COVER_PATH}}` | 封面图片路径 | `assets/covers/sample-01.webp` | `works[].cover` / `works[].covers[]` | `assets/js/data.js` |

> 联系邮箱与微信号只需改 `data.js`：页面加载时脚本会用数据文件的值覆盖 HTML 中的示例值。HTML 里的值仅作为脚本未加载时的兜底。

## 二、建议替换的内容

| 项目 | 当前示例 | 位置 |
|---|---|---|
| Hero 眉题 | `Web · 工具 · 效率` | `index.html` → `.eyebrow` |
| Hero 主标题 | `把想法 / 变成能用的东西` | `index.html` → `.hero h1` |
| Hero 描述 | `这里是示例作品集的作品展示页…` | `index.html` → `.hero-desc` |
| 作品区说明 | `从想法到可用产品…` | `index.html` → `#works .section-head p` |
| 关于区四段正文与小标题 | `示例段落：…` | `index.html` → `#about` |
| 联系区文案 | `有想法、有场景…` | `index.html` → `#contact p` |
| Logo / 图标 | 朱砂红圆形波浪线 | `assets/logo.png`、`logo-small.png`、`favicon.png` |
| 封面图片 | `sample-01.webp` ~ `sample-21.webp` | `assets/covers/`，替换为你的截图后同步改数据文件路径 |
| 皮肤配色 | 纸白 / 朱砂红等 4 套 | `assets/css/style.css` → `:root` 与 `[data-theme]` |

## 三、二次开发步骤（按顺序）

1. **改品牌**：替换 `{{SITE_NAME}}`、`{{SITE_DESC}}`、`{{PUBLISH_URL}}`，并替换 3 个 Logo 图片。
2. **改联系方式**：替换 `{{CONTACT_EMAIL}}`、`{{CONTACT_WECHAT}}`。不需要微信功能时，删除 `index.html` 中的 `#wechat-link` 按钮即可，脚本会自动跳过。
3. **改作品**：把 `works` 数组整体替换为你的项目；分类 `tag` 决定筛选按钮，建议 2～6 个字。
4. **换封面**：图片放进 `assets/covers/`，并在数据文件中更新 `{{COVER_PATH}}`。
5. **改文案**：替换 Hero、作品区、关于区、联系区的示例段落。
6. **改配色（可选）**：调整 CSS 变量；新增皮肤需同时在 `index.html` 的 `SKINS` 数组、`data-theme` 样式块、`tools/works-admin.html` 的 `valid` 白名单中添加。
7. **发布**：上传到静态托管；发布后再次确认 `{{PUBLISH_URL}}` 已改为真实域名。

## 四、存储键与缓存

| 项目 | 当前值 | 说明 |
|---|---|---|
| 皮肤存储键 | `portfolio-skin` | 出现在 `index.html`（2 处）与 `tools/works-admin.html`（1 处）；若同域部署多个模板实例，改成各自独立的值避免串味 |
| 管理器草稿键 | `portfolio-admin-draft-v1` | `tools/works-admin.html`；同上 |
| 资源版本号 | `?v=1` | `index.html` 中 CSS / JS 引用；改了静态文件但页面没变化时递增 |

## 五、清理确认

模板交付时已清除原项目的品牌名、真实联系方式、账号链接、业务文案与项目截图；所有图片均为重新生成的通用示例素材。若从旧站点迁移，请自行复查 `assets/js/data.js`、`index.html` 的 meta 区与 `README.md`，确认无遗留的私人信息。
