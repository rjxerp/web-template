/* ============================================================
   示例作品集 · 网站数据（通用模板）
   ------------------------------------------------------------
   二次开发时，请替换以下统一占位符对应的示例值（详见 TEMPLATE.md）：
     {{SITE_NAME}}       站点名称        → index.html / tools/works-admin.html
     {{SITE_DESC}}       站点简介        → index.html 的 meta description
     {{CONTACT_EMAIL}}   联系邮箱        → 本文件 contactEmail
     {{CONTACT_WECHAT}}  微信号          → 本文件 contactWechat
     {{PROJECT_TITLE}}   作品标题        → 本文件 works[].title
     {{PROJECT_DESC}}    作品简介        → 本文件 works[].desc
     {{PROJECT_LINK}}    作品详情链接    → 本文件 works[].link
     {{COVER_PATH}}      封面图片路径    → 本文件 works[].covers[]，图片放 assets/covers/
     {{PUBLISH_URL}}     发布地址        → index.html 的 og:url / canonical

   维护方式：只改本文件；刷新页面即可看到更新。
   ============================================================ */
window.SITE_DATA = {
  /* TEMPLATE {{SITE_NAME}} / {{SITE_DESC}}：站点名与简介写在 index.html */
  /* TEMPLATE {{CONTACT_EMAIL}}：替换为你的联系邮箱（示例值） */
  contactEmail: "hello@example.com",
  /* TEMPLATE {{CONTACT_WECHAT}}：替换为你的微信号（示例值） */
  contactWechat: "your-wechat-id",

  /* 作品列表（以下 9 条均为示例内容，请整体替换为你的作品）
     字段说明：
       tag      —— 分类标签，如「Web应用」「桌面工具」，同时决定程序化封面母题
       title    —— 作品名称（示例：{{PROJECT_TITLE}}）
       desc     —— 作品简介，不限字数（示例：{{PROJECT_DESC}}）
                    卡片显示 3 行，超出部分点「详细介绍↗」看全文
       link     —— 详情链接，没有就填 "#"（示例：{{PROJECT_LINK}}）
       cover    —— 兼容旧版的主封面，等同 covers[0]，可继续保留
       covers   —— 多张封面路径数组，第一张是主封面（示例：{{COVER_PATH}}）
       coverAlt —— 封面替代文字（无障碍）

     模板：
     {
       tag: "Web应用",
       title: "作品名称",
       desc: "介绍这个作品做了什么、解决什么问题（不限字数）。",
       link: "#",
       cover: "assets/covers/sample-01.webp",
       covers: ["assets/covers/sample-01.webp", "assets/covers/sample-02.webp"],
       coverAlt: "作品名称 界面截图"
     }
  */
  works: [

    {
      tag: "Web应用",
      title: "示例项目 · 任务看板",
      desc: "这是一条示例作品数据，用来演示卡片的完整形态：封面、分类标签、标题、三行简介、详细介绍弹窗与多图预览。实际使用时请替换为你的项目介绍，说明它解决了什么问题、面向谁使用、核心功能是什么。文字可以写长一些——卡片只显示 3 行，超出部分会自动出现「详细介绍↗」按钮，点开可查看全文，页面结构不会因此被撑乱。封面支持多张，点击可放大并用左右按钮、方向键或触屏滑动切换。",
      link: "https://example.com/projects/task-board",
      cover: "assets/covers/sample-01.webp",
      covers: [
        { src: "assets/covers/sample-01.webp", alt: "任务看板示例封面 01" },
        "assets/covers/sample-02.webp",
        "assets/covers/sample-03.webp",
        "assets/covers/sample-04.webp",
        "assets/covers/sample-05.webp",
        "assets/covers/sample-06.webp",
        "assets/covers/sample-07.webp",
        "assets/covers/sample-08.webp"
      ],
      coverAlt: "任务看板示例封面 01"
    },

    {
      tag: "内容创作",
      title: "示例项目 · 内容流水线",
      desc: "示例作品：把选题、资料整理、初稿、润色与审核串成一条可复用的流程。替换为你的真实项目时，可以把流程节点、输入产出、适用场景写清楚。",
      link: "https://example.com/projects/content-pipeline",
      cover: "assets/covers/sample-09.webp",
      covers: [
        { src: "assets/covers/sample-09.webp", alt: "内容流水线示例封面" }
      ],
      coverAlt: "内容流水线示例封面"
    },

    {
      tag: "桌面工具",
      title: "示例项目 · 文件整理助手",
      desc: "示例作品：面向本地文件的批量整理工具，演示「桌面工具」分类下的封面母题。实际使用时替换标题、简介、链接与封面即可，页面会自动按 tag 汇总分类筛选按钮。",
      link: "https://example.com/projects/file-helper",
      cover: "assets/covers/sample-10.webp",
      covers: [
        { src: "assets/covers/sample-10.webp", alt: "文件整理助手示例封面 01" },
        "assets/covers/sample-11.webp",
        "assets/covers/sample-12.webp",
        "assets/covers/sample-13.webp"
      ],
      coverAlt: "文件整理助手示例封面 01"
    },

    {
      tag: "效率脚本",
      title: "示例项目 · 报表生成器",
      desc: "示例作品：用脚本自动生成固定格式的报表。把重复的取数、排版、导出动作固化下来，是模板站常见的作品类型之一。",
      link: "https://example.com/projects/report-generator",
      cover: "assets/covers/sample-14.webp",
      covers: [
        { src: "assets/covers/sample-14.webp", alt: "报表生成器示例封面" }
      ],
      coverAlt: "报表生成器示例封面"
    },

    {
      tag: "Web应用",
      title: "示例项目 · 数据看板",
      desc: "示例作品：把分散的数据汇总到一个可筛选的看板里。这一条配有 2 张封面，用来演示多图角标与缩略图切换；替换为你的截图后，交互逻辑保持不变。",
      link: "https://example.com/projects/dashboard",
      cover: "assets/covers/sample-15.webp",
      covers: [
        { src: "assets/covers/sample-15.webp", alt: "数据看板示例封面 01" },
        "assets/covers/sample-16.webp"
      ],
      coverAlt: "数据看板示例封面 01"
    },

    {
      tag: "Web应用",
      title: "示例项目 · 团队知识库",
      desc: "示例作品：一个轻量的知识库页面，支持按分类浏览与关键词检索。模板本身不依赖后端，你可以把它替换成任意外部项目链接。",
      link: "https://example.com/projects/knowledge-base",
      cover: "assets/covers/sample-17.webp",
      covers: [
        { src: "assets/covers/sample-17.webp", alt: "团队知识库示例封面 01" },
        "assets/covers/sample-18.webp"
      ],
      coverAlt: "团队知识库示例封面 01"
    },

    {
      tag: "桌面工具",
      title: "示例项目 · 快捷启动器",
      desc: "示例作品：把常用操作收进一个入口。实际项目中可替换为你的工具介绍、适用场景与获取方式。",
      link: "https://example.com/projects/quick-launcher",
      cover: "assets/covers/sample-19.webp",
      covers: [
        { src: "assets/covers/sample-19.webp", alt: "快捷启动器示例封面" }
      ],
      coverAlt: "快捷启动器示例封面"
    },

    {
      tag: "效率脚本",
      title: "示例项目 · 批量重命名",
      desc: "示例作品：按规则批量处理文件名。若要下架某条作品，直接从本数组的 works 中删除对应对象，页面统计与索引会自动更新。",
      link: "https://example.com/projects/batch-rename",
      cover: "assets/covers/sample-20.webp",
      covers: [
        { src: "assets/covers/sample-20.webp", alt: "批量重命名示例封面" }
      ],
      coverAlt: "批量重命名示例封面"
    },

    {
      tag: "内容创作",
      title: "示例项目 · 写作模板库",
      desc: "示例作品：把常用写作结构整理成可复用模板。把这条替换成你的最后一个作品，或继续追加新对象即可，卡片数量没有上限。",
      link: "https://example.com/projects/writing-templates",
      cover: "assets/covers/sample-21.webp",
      covers: [
        { src: "assets/covers/sample-21.webp", alt: "写作模板库示例封面" }
      ],
      coverAlt: "写作模板库示例封面"
    }

  ]
};
