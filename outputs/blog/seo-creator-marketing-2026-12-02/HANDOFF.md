# QuickKOL 2026-12-02 本地内容交接

采用用户最新目录quickkol-blog 1.5（包内metadata.version1.3.4），完整备份为工作区editorial-reference/quickkol-blog-skill-1.5-2026-12-01/。由主助手逐篇撰写，未启用其他写作助手。

## 词到页面

30个输入词新增9篇双语页面，覆盖11个词；19个词映射已有页面，去向和理由见REVIEW.md与keyword-map.json。不按近义词数量复制旧文，不改旧slug、正文或重定向。how to get of followers on instagram有歧义，同时提供增长与移除入口。“10 free instagram followers”按教育需求指向已有完整指南，不提供领取服务或虚假互动操作。

## 稿件深度与证据

Twitter营销、YouTube评论、品牌审计、受众分析与Facebook视频素材为五篇实质指南，英文正文约1500词。月份复盘、三份历史纪录、LinkedIn群组及Google品牌账号是限定任务短文，约690–790词：不冒充全行业趋势、实时完整排行榜、群组实测或账号迁移教程。中文保留相同事实、步骤、案例及限制，未缩成摘要。

研究由实际搜索结果和一方材料开始，追溯表在research/evidence-map.json，重要事实在相关正文链接。假设案例明确区分，未编造客户研究、亲测、真实账号数据或效果保证。7月材料保留发布日期及Q2测量时期；纪录页保留各自历史日期，官方视频页只核到标题与入口。

## 交付资源

- src/blog-december-second.js为可直接读取的9篇最终导出，export decemberSecondPosts；分题.mjs保留编辑源。
- articles/包含18份Markdown。网站不是Markdown CMS，仅复制这些文件不会自动显示文章。
- public/assets/blog/共11张JPEG：9张摄影场景封面（1672×941 sRGB）和2张正文照片（1200×800），没有当前文字封面。按用户最新意见，5张过于简单的文字封面已经替换。
- 照片使用内置image_gen生成虚构编辑场景，源PNG在source-images/photos/及source-images/cover-photo-revision/；完整提示词与来源在research/image-prompts.json，5张最新替换图详见research/cover-photo-revision/prompts.json。图内、alt与图注不加AI制作提示，内部来源记录保留。
- 其余4张封面、2张正文照片字节一致；正文、标题、表格与引用均不变。旧文字JPEG与SVG只在qa/cover-photo-revision/superseded-text-covers/归档，不作为本次交付资源。
- 4份原生表格有具体比较/检查信息，未把短步骤画成流程图。简单流程图数量0，不强制每文配正文照片。

## 本地与正式接口

仅在QuickKOL-local-preview/接入。该旧副本仍用两个注册入口，且以white-v1.1选择阅读样式。本批正式交付对象使用新版要求的readingStyle:v1.1，integrate.mjs仅在写入旧副本时适配标记。当前封面全部为无文字照片，用默认cover供双语共用；正文图也是无文字单file，两语言alt/图注独立。

新表仅用table.accessible触发本地caption、焦点、滑动提示与小字号分支，旧表回到原渲染分支。独立CSS只作用于该新标记，不修改原主样式。负责人接入正式站时，核对当前表格组件并保留语义caption、thead/th及手机键盘/局部滚动；不要复制整份旧预览渲染器。

当前正式站按新版registry构建接口接入：负责人只在实际registry注册一次本批源模块，复制最终图片，再运行正式项目当前构建与检查。保留构建时拆包、按需正文及自动缩略图机制，不把整个旧预览代码或文章库重新导入浏览器。本地副本没有这些新性能代码，本轮没有冒充已迁移。

## 当前状态与后续权限

本批9篇已接入并验收独立本地预览；用户于2026-12-02明确授权上传，本包用于固定seo-blog内容分支交接。上传基于远端最新提交cb9f8e7f6ec960af865422fe2d17d0e1273ebd2b，保留负责人已上线清理记录。未执行正式网站接入、合并或生产部署。历史11月30日8篇的图片补丁仍是另一份待确认本地修订，不能混入或恢复其已归档正文。

QA.md列明本批已做检查与限制；6/6为相关测试，并非所有全站测试。正式仓库、依赖、锁文件和Vercel配置未修改。

## 最新封面偏好

后续绝大部分封面为真人摄影风格人物/场景，先规划动作、环境、景别与明暗，不机械分配文字图比例。必要文字封面需要更丰富完整的视觉设计，不再默认大字口号加简单色块。当前5张修订及来源说明见qa/cover-photo-revision/README.md。


交付范围说明：本包提供最终文章、11张网页JPEG、来源/提示词和验收摘要。高分辨率源PNG、浏览器逐页截图、构建日志、旧封面和修订前快照仅保留本地归档；上述本地路径不是待部署资源。qa/covers-zh.png与qa/covers-en.png仅供审阅，不作为网页资源。完整本地研究原始输出未重复上传。
