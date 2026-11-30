# 2026-11-30 验收

范围：8篇新增双语文章及其独立预览接入。19个映射已有内容的输入词不算今天新写文章；旧文配图和全站布局未在本批重做。

| 检查 | 结果 | 记录 |
|---|---|---|
| 完整资源处理、Vite、静态页 | 成功生成1,575个页面条目；初次分类错误后修正重建，最终图形文件同步到静态资源 | qa/build.log、qa/build-result.json |
| 相关既有测试 | SEO、语言路由、静态HTML测试6/6通过，未声称全测试套件通过 | qa/tests.json |
| 实际静态HTML | 16页正文完整、来源实际内嵌、两条指定内链及片段、canonical、hreflang、OG、结构化数据、sitemap、资源通过 | qa/static.json |
| 浏览器 | 8篇×2语言×2设备共32个详情检查；4个语言/设备列表检查；无脚本错误和横向溢出 | qa/browser.json、qa/screens/ |
| 图片自动预检 | 16 pass、0 fail、32 review；review为8张JPEG在两种语言封面与分享位置的重复项 | qa/figure-preflight.json |
| 图片人工查看 | 已查看8张无文字封面、16张中文/英文图的页面截图；手机竖版文字可读、没有混合语言；actual currentSrc逐页匹配 | qa/covers.png、qa/figures-en.png、qa/figures-zh.png |
| 阅读样式 | 白底、字号、标题换行、紧凑无编号目录及锚点已检查；手机标题联系表已查看 | qa/headers-en.png、qa/headers-zh.png |
| 重复段落 | 对694篇缓存旧文的正文规范化精确匹配为0；这是精确文本检查，不是语义查重评分 | qa/paragraph-audit.json |
| 正式仓库 | 工作区干净；验收时无本批提交；后续上传不代表合并或生产部署 | QuickKOL-website只读status |

采用1440×1000桌面与390×844手机视口。两张中文/英文图分别选择，不用翻译alt代替图内本地化。封面是无文字原创编辑插画，允许两种语言共享。

没有下载或计算器组件，不虚构相关测试。未登录测试平台账号，也未对外发送、提交申请、领取互动或订购服务。资料可访问性和范围限制见research/NOTES.md；索引摘录与全文阅读有明确区分。

保留项目原有chunk过大与frozen-intrinsics构建提示，未修改依赖、锁文件或Vercel配置。
