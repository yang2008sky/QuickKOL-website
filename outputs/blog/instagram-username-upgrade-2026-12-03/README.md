# Instagram 改名账号核验：中英文旧文升级交接

本包用于固定 seo-blog 内容分支，由负责人审阅后接入 main 并部署。它不是新增文章批次，目标 URL 和 slug 不变：

- English: https://www.quickkol.com/blog/lookup-instagram-user-renamed-account/
- 中文: https://www.quickkol.com/zh/blog/lookup-instagram-user-renamed-account/

用户已明确授权上传这份修订交付包。上传只新增本目录，不在仓库根目录应用代码，不合并 main 或部署。正式页面仍需负责人应用修订并构建发布；把交付目录拉到仓库不会自动更新文章。

## 修改范围

基于 main 提交 e5d14507fcb291a72612849db4c69ae3803fa9ef。七个实际源文件及 SHA256 见 patch-manifest.json，完整说明在 delivery-report.json。

- 原文章入口只对 lookup-instagram-user-renamed-account 加入增强，其他738篇文章数据逐项未变。
- 中英文补充六种查找方法、方法对比、明确虚构的三个候选案例及六个 FAQ。
- 一个共用实现提供本地人工身份核验记录、四种状态、复制/手动复制后备、文本下载、打印与重置。不调用 Instagram API，不获取私有数据，不上传或持久保存表单输入。
- 原 URL、canonical、语言关系、2026-10-23 首发日、Daniel Craig 作者、原封面及有效正文内链保留；实质更新日期为2026-12-03。
- 单一主要 CTA 链接 https://app.quickkol.com/；复用现有 GA4，不重复初始化，仅记录固定枚举元数据，不传表单内容。GA4 后台入库未核实。
- 日期字段已根据用户截图修正：不再依赖浏览器原生 date 控件，英文明确显示 YYYY-MM-DD，中文显示“年-月-日”；支持 ISO 或8位数字，并验证真实日历日期。这样中文浏览器也不会给英文控件补出“年/月/日”。

## 给负责人的接入方式

instagram-username-upgrade.patch 是可审阅的最小修订；patch-files/ 是对应完整文件快照，只供对照。不要用快照中的整份 src/blog.js 或 sitemap 覆盖更新后的主项目文件。

在最新 main 的独立审核分支先运行 git apply --check，再审阅并应用补丁；如主项目已有变更，应合并差异后重新检查。不要重复注册原有文章或复制整个本地预览副本。sitemap 仅涉及两条目标 URL 的 lastmod，建议按项目现有构建重新生成，保留后续其他文章。

应用后按 package.json 执行现有 build 流程，并运行身份工具测试及现有 blog-performance、generated-html、seo-localization 相关测试。保留当前按需正文加载、自动响应式图片、搜索与阅读时间生成流程；本包没有修改依赖、锁文件、构建脚本、路由或 Vercel 配置。

## 验收证据

报告和日志记录：17项相关单元测试、18项既有 SEO/性能测试，生产构建生成3721入口；中英文桌面/手机四组实际浏览器测试，包含验证、四状态、复制、下载、打印、重置、刷新、语言切换、CTA对比度及输入不外传；三条非目标文章回归检查。日期修订额外在中文浏览器语言环境检查英文占位提示和非法日期。

qa/ 和 research/ 是内部交接证据，不应发布成网页正文或资源。截图内测试记录均为假设数据。完整旧原型、原始网页缓存、整个 dist、node_modules 和历史批次未打包。

本地预览端口5175；正式接入、最终审核、合并与部署由负责人完成。没有验证上线后的搜索流量、排名或 GA4后台接收。
