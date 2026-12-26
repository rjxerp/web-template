/* 通用作品展示模板 · 站点数据
   维护方式：只改本文件；刷新页面即可看到更新。
   统一占位符规范：{{PLACEHOLDER:KEY}} 注释标注二次开发需替换的位置，详见 README.md。
 */
window.SITE_DATA = {
  /* {{PLACEHOLDER:CONTACT_EMAIL}} 联系邮箱：与 index.html 的 #contact-link 保持一致 */
  contactEmail: "hello@example.com",

  /* {{PLACEHOLDER:WORKS_DATA}} 作品列表：替换为真实项目数据
     字段说明：
       tag      —— 分类标签，同时决定程序化封面的母题样式
       title    —— 作品名称
       desc     —— 作品简介（不限字数；卡片显示 3 行，超出部分点「详细介绍↗」看全文）
       link     —— 详情链接；没有就填 "#"
       covers   —— 多张封面路径数组，第一张为主封面，最多 8 张
       cover    —— 兼容旧版的主封面（等同 covers[0]，可保留）
       coverAlt —— 封面图片的替代文字（无障碍）

     模板：
     {
       tag: "分类名称",
       title: "作品名称",
       desc: "介绍这个作品做了什么、解决什么问题（不限字数）。",
       link: "https://example.com/project",
       covers: [
         { src: "assets/covers/sample-01.webp", alt: "主界面示例" },
         "assets/covers/sample-02.webp"
       ],
       coverAlt: "作品名称 界面截图"
     }
   */
  works: [

    /* {{PLACEHOLDER:WORK_01}} 示例条目 01：多封面预览 */
    {
      tag: "Web应用",
      title: "示例项目 01 · Web 应用",
      desc: "示例简介：说明这个项目解决了什么具体问题、面向哪些使用者，以及核心功能是什么。卡片默认显示 3 行，超出部分可点击「详细介绍↗」查看完整内容；封面支持点击放大与多张切换。",
      link: "https://example.com/projects/sample-01",
      cover: "assets/covers/sample-01.webp",
      covers: [
        { src: "assets/covers/sample-01.webp", alt: "示例项目 01 主界面示意图" },
        "assets/covers/sample-02.webp"
      ],
      coverAlt: "示例项目 01 主界面示意图"
    },

    /* {{PLACEHOLDER:WORK_02}} 示例条目 02：单封面 + 长简介（用于演示全文弹窗） */
    {
      tag: "内容创作",
      title: "示例项目 02 · 内容工作流",
      desc: "示例简介：这是一段用于演示「详细介绍↗」弹窗的长文本。二次开发时请替换为真实项目说明，可包含背景、目标、实现思路与使用方式。卡片列表只展示前 3 行，完整文本在弹窗内独立滚动显示，标题与关闭按钮始终可见；弹窗支持右上角关闭按钮、点击遮罩与 Esc 键关闭，并且会把焦点还给触发按钮。",
      link: "https://example.com/projects/sample-02",
      covers: [
        { src: "assets/covers/sample-03.webp", alt: "示例项目 02 流程示意图" }
      ],
      coverAlt: "示例项目 02 流程示意图"
    },

    /* {{PLACEHOLDER:WORK_03}} 示例条目 03：三张封面，演示缩略图条与左右切换 */
    {
      tag: "桌面工具",
      title: "示例项目 03 · 桌面工具",
      desc: "示例简介：替换为本机工具或客户端项目的介绍。可说明运行环境、数据存放方式与主要操作路径，便于读者快速判断是否适用。",
      link: "https://example.com/projects/sample-03",
      covers: [
        { src: "assets/covers/sample-04.webp", alt: "示例项目 03 主界面示意图" },
        "assets/covers/sample-05.webp",
        "assets/covers/sample-06.webp"
      ],
      coverAlt: "示例项目 03 主界面示意图"
    },

    /* {{PLACEHOLDER:WORK_04}} 示例条目 04 */
    {
      tag: "效率脚本",
      title: "示例项目 04 · 自动化脚本",
      desc: "示例简介：替换为脚本、宏或自动化流程的说明，包括输入材料、处理步骤与输出结果。",
      link: "https://example.com/projects/sample-04",
      covers: [
        { src: "assets/covers/sample-07.webp", alt: "示例项目 04 示意图" }
      ],
      coverAlt: "示例项目 04 示意图"
    },

    /* {{PLACEHOLDER:WORK_05}} 示例条目 05：无封面，演示程序化占位封面 */
    {
      tag: "Web应用",
      title: "示例项目 05 · 无封面演示",
      desc: "示例简介：本条目未配置封面图，卡片会自动使用 CSS 程序化生成的几何占位图形，零图片也能正常展示；点击封面会提示「该作品暂无封面图」。如需图片，请在 covers 数组中填入路径。",
      link: "#"
    },

    /* {{PLACEHOLDER:WORK_06}} 示例条目 06 */
    {
      tag: "桌面工具",
      title: "示例项目 06 · 数据整理工具",
      desc: "示例简介：替换为真实项目介绍。分类标签会自动汇总到筛选工具条与关于区「分类方向」统计中，无需修改页面代码。",
      link: "https://example.com/projects/sample-06",
      covers: [
        { src: "assets/covers/sample-08.webp", alt: "示例项目 06 示意图" }
      ],
      coverAlt: "示例项目 06 示意图"
    }

  ]
};
