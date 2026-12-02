# 2026-12-01 本地内容交接

本批由主助手逐篇撰写，未启用其他写作助手。按用户最新的 quickkol-blog 1.5 文件夹优化（包内版本1.3.4），完整备份为 `editorial-reference/quickkol-blog-skill-1.5-2026-12-01/`。本轮按用户指出的构图问题优化封面，保留原有正文。

29个原始输入，新增9篇双语文章覆盖16个词；12个词映射已有页面；1个2025摩托车社交热门话题词暂缓。所有词去向、理由与中英文链接见 `REVIEW.md`、`keyword-map.json`。已有覆盖不算今天新写文章，旧稿没有改写、合并或重定向。

## 新稿与篇幅

实质指南4篇：TikTok机器人教育、SEO声量、Pinterest Analytics、餐饮Instagram内容策略。按约1500–2000英文正文词编辑目标，实际词数由manifest统计answer与sections，不用表格、标题和来源凑数。中文保留对应事实、步骤、假设案例和限制。

Favikon、Afluencer为约500–600词的限定产品概览，回答产品角色、实际筛选或申请含义、演示与商业问题；未声称后台亲测、完整价格比较或全功能评测。两个名单分别给出3个真实品牌、3位真实人物及具体一方材料，按范围解释而非凑成长篇；不冒充性能或粉丝排行榜。品牌声誉是短定义页，补足已有健康追踪文章没有直接回答的概念问题。

## 内容及资源

`src/` 为可编辑分题稿与最终 `blog-december-first.js`，导出 `decemberFirstPosts`，共9项。`articles/` 为18份Markdown。按用户最新Skill要求，封面为6张真人场景摄影图和3张主题文字图自然穿插，文字图分别输出中英文；9张简单三步流程图全部移除，仅在Pinterest、餐饮拍摄、运动服装细节三篇保留有具体说明价值的正文照片。最终public资源共15张JPEG（12张封面语言资源和3张正文照片），没有SVG。

新源图在 `source-images/photos/`，使用内置image_gen生成。内部完整提示词、工具和来源路径在 `research/photo-revision/prompts.json`。人物为编辑场景，不冒充真实客户、特定达人或品牌活动。公开图片、alt与图注不加AI制作提示语；照片没有叠加文字，两语言共用，alt和图注分别本地化；3张文字封面使用coverFiles[zh-CN]选择中文版，英文为默认cover。

原矢量稿仅归档在 `qa/photo-revision/original-vectors/`，不作为交付资源、不应上传。简单步骤不需要配流程图；将来只有确实解释复杂关系、条件或分支且信息充分时才考虑流程图。后续封面按最新Skill规划照片与主题文字图的穿插，避免重复场景与构图；场景照片沿用真人摄影风格。
## 独立预览接入

只在 `QuickKOL-local-preview/` 注册新模块和复制本批资源，沿用已经实现的语言图像选择与 `readingStyle: 'white-v1.1'` scoped阅读样式。新稿排在本地列表前面，不改变发布日期。正式仓库、旧文章和Vercel配置没有修改。

两个名单表格设置 `table.afterSection:1`，目录和正文同序；本次正文照片使用无文字单文件、width1200、height800，两语言共享，alt和图注仍分别本地化。交给负责人时需要按正式站当时的registry和渲染结构接入，不可直接把整个预览副本推送。

2026-12-02用户确认上传，本批交付至固定seo-blog内容分支；正式接入、审核、合并与部署由负责人完成。历史混排图批量修复仍按用户要求暂停。未来用户明确授权上传时，固定使用 `seo-blog`，先同步远端最新状态，只交付本批outputs目录，不重新带回已清理文章。

## 最新封面制作与复现

方案及构图去重记录：research/cover-diversity-1.5/plan.json、REVIEW.md。3张新照片的完整生成提示词与来源见prompts.json；3张中英文文字封面以scripts/prepare-diverse-covers.mjs生成，可编辑源位于source-images/cover-diversity-1.5/。保留玄关、厨房、健身房3张各有具体动作的现场封面，替换其余6张雷同桌边构图。按真实列表顺序连同上一批前3张封面检查，不改变排序。

本地副本旧接口原先不读取coverFiles，本轮只为该字段补一行兼容回退；正式仓库不修改，负责人接入时使用正式站当前已有接口。未移植新版Skill提及的整站性能代码；旧预览结构保持原样，性能机制不得声称已升级。

重新制作全部照片可先运行prepare-photos.mjs，再运行prepare-diverse-covers.mjs，随后compile.mjs和integrate.mjs。最后两个步骤只接入独立预览；不上传整个预览或内部旧图归档。
