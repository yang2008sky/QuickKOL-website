# 2026-12-01 最新验收：1.5版Skill封面构图优化

本轮按用户提供的最新Skill优化9篇封面，保留全部文章正文、标题、表格、引用、链接及3张正文照片。替换6张雷同桌边构图，保留3张场景与动作明确的现场照片。封面最终为6张人物场景照片、3张不同排版的主题文字图；文字图按中英文分别输出。

| 检查 | 实际结果 | 记录 |
|---|---|---|
| 构图计划与整页视觉 | 逐篇先规划主体、动作、环境、机位；实际列表前12张卡片包含本批9张及上一批相邻3张；照片和文字图分组及混排均已看图 | research/cover-diversity-1.5/plan.json、qa/cover-diversity-1.5/list-boundary-*.png |
| 当前图片 | 12张封面语言JPEG、3张正文JPEG；没有当前正文SVG | public/assets/blog/、figure-manifest.csv |
| 图内语言 | 6个主题文字源SVG检查脚本语言，并实际查看6个JPEG；中文与英文无混排 | qa/cover-diversity-1.5/source-text-check.json、covers-zh.png、covers-en.png |
| 最新构建 | Vite及静态页构建通过，共1,595个条目 | qa/build.log、qa/build-result.json |
| 新稿静态HTML | 18个中英文页面完整正文、引用、内链片段、元数据、sitemap、实际封面与OG语言资源通过 | qa/static.json |
| 最新浏览器 | 36个详情设备/语言检查、4个列表检查；卡片、详情和分享封面语言一致，无脚本错误和页面横向溢出 | qa/browser.json、qa/screens/ |
| 图片预检与人工检查 | 0 fail、42 review；对应15张栅格文件的语言/版位重复项，已经人工看图；预检不冒充自动视觉通过 | qa/figure-preflight.json、qa/visual-review.json |
| 内容隔离 | 9篇逐字段比较通过，仅coverAlt与coverFiles改变，正文图片与所有其他内容保持不变 | qa/cover-diversity-1.5/content-invariance.json |
| 旧稿与正式仓库 | 预览仅补一行coverFiles兼容回退；没有修改旧文章对象、资源或排序，没有修改正式仓库 | qa/cover-diversity-1.5/preview-blog.before.js |

已有正文研究、段落、手机表格检查保留，本轮不重新改写或研究不变的正文。简单步骤不配流程图的用户要求继续执行。本地验收完成后于2026-12-02获用户授权交接seo-blog；未合并或正式部署。

新版提及的blog-performance.test.js在当前独立副本不存在，本轮没有移植整站性能实现，不能声称已完成该性能测试或升级。构建保留原有大chunk及frozen-intrinsics提示。最新运行生成HTML及SEO语言相关测试，2项通过、1项未通过。失败来自旧文/blog/definition-influencer-multilingual-brief-glossary/的英文正文中用“达人/影响者”解释翻译，触发全站禁止CJK断言（tests/seo-localization.test.js:30）；该文及相关正文未在本轮修改，记录在qa/cover-diversity-1.5/tests-result.json，不据此修改旧稿或宣称全站测试通过。当前9篇的18页静态与36次浏览器检查均通过。原先6/6仅为本轮之前另一组测试的结果。
