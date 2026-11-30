# GitHub 文章交付范围

用户已明确授权上传本批新增8篇双语文章。目标仓库 `yang2008sky/QuickKOL-website`，固定分支 `seo-blog`，仅交付 `outputs/blog/seo-creator-marketing-2026-11-30/`。

这是文章交付包；正式站接入、最终审核、合并和部署由负责人处理。目录中的本地预览链接仅在写作电脑上有效。19个已有覆盖词的旧文章、另批 Instagram Live 样稿及暂停的历史插图修复均不在本次上传范围内。

上传包包含稿件、内容模块、最终图片、编辑源图、关键词映射、研究记录、验收结果及技能参考。整站预览、源站代码备份、浏览器自动化和本机接入/构建脚本不包含在上传包。原始本地归档保留完整检查材料。

## 负责人接入提示

1. `src/blog-november-thirtieth.js` 导出 `novemberThirtiethPosts`，共8项。请使用正式站当前 registry 接入，不复制本地双入口脚本。
2. `public/assets/blog/` 中24个资源为8张封面和16张中英文正文图。`figure.file` 为 `[中文, English]`，必须按页面语言选择。`support/blog-figure-localization.js` 提供兼容字符串的选择函数作为参考；正式渲染分支仍需调用它或采用等效逻辑。仅翻译alt无法翻译图中文字。
3. `readingStyle: 'white-v1.1'` 与 `support/blog-reading-v11.css` 关联。样式应限制到对应文章的 `.blog-page[data-reading-style="white-v1.1"]`，不顺带修改旧文章。渲染时给body设置文章的readingStyle，列表清空该值；在原样式之后加载。
4. 内容正文的 `sections` 第三项是来源ID；`sources` 的 `terms` 要在正文中实际匹配，`internalLinks` 也需确认最终页面真实锚点。本批两条内链分布已经适配本地原渲染规则。
5. 配图尺寸720×960，应使用数据里的width/height，不能沿用旧的1200×540默认值强制拉伸。`figure-manifest.csv` 是验收清单，不是新增网站数据接口。

完整 Skill 1.1.0 在 `editorial-skill/`。上传记录于远端成功后写入本地 `github-upload.json`；单纯存在本文件不代表已经部署。
