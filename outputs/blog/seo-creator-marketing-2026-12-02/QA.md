# 2026-12-02 最新验收：五张文字封面改为摄影场景

用户指出本批9篇的文字封面过于简单。本轮仅替换其中5张文字封面为5个具体人物/工作场景，保留其他4张封面与2张正文照片。9篇当前封面均为无文字摄影风格，双语共用照片，各自alt本地化。没有重写正文、标题、表格、引用、日期和其他元数据。

| 检查 | 最新结果 | 记录 |
|---|---|---|
| 内容隔离 | 9篇逐字段比较通过，仅cover/coverAlt/coverFiles变化；4封面、2正文照片字节哈希一致 | qa/cover-photo-revision/content-invariance.json |
| 图片 | 当前9封面和2正文JPEG共11张；原5设计的10个文字JPEG及SVG源只作内部归档 | public/assets/blog/、figure-manifest.csv |
| 整页构图 | 五个替换场景分别为咖啡区评论回应、单车店观察、档案取阅、演出拍摄和站立视频工作台；新9张与3张相邻旧稿按实际顺序合看 | qa/covers-zh.png、qa/cover-review/ |
| 静态构建 | Vite与静态页生成通过，共1615入口 | qa/build.log、qa/build-result.json |
| 实际HTML | 18页正文、引用、内链fragment、canonical、hreflang、OG、结构化数据和资源通过 | qa/static.json |
| 浏览器 | 36个语言/设备详情、4个列表检查通过，实际新图src/currentSrc与OG正确，无横向溢出和脚本错误 | qa/browser.json、qa/screens/ |
| 图片预检 | 0fail、40review；11张实际栅格图均人工看过，review不冒充自动视觉通过 | qa/figure-preflight.json、qa/visual-review.json |
| 表格 | 未更改表格；本轮浏览器仍检查4表×2语言×2设备的字号、caption、焦点及手机方向键滚动 | scripts/check-browser.mjs、qa/screens/*-table.png |

第一次本轮浏览器检查在手机进入受众分析页时等待networkidle超时，未记录为成功。重跑改为验证实际H1、图片decode和对应资源就绪，再完成36次检查；截图回到顶部使用即时滚动，避免平滑滚动过程的空白帧。

文章研究、727篇旧英文页精确段落对比与6/6相关测试来自封面修订前，同一正文继续适用；本轮未把它们声称为重新全量运行。当前18页静态及36次浏览器检查均为替换照片后的结果。没有移植整站性能架构，也没有声明全站旧文测试或历史配图修复已通过。

新照片用内置image_gen生成虚构编辑场景，不是实际客户、具名达人、平台界面或本团队研究。完整提示词、源PNG路径和工具模式见research/cover-photo-revision/prompts.json；照片源文件在source-images/cover-photo-revision/。公开图、alt和图注不添加AI制作提示。简单流程图仍为0。

本批独立本地预览已经验收，现按用户明确授权交付GitHub内容分支。未修改正式网站代码、合并或生产部署。后续不要把qa/cover-photo-revision中的旧文字封面归档重新作为当前资源上传。


交付范围说明：本包提供最终文章、11张网页JPEG、来源/提示词和验收摘要。高分辨率源PNG、浏览器逐页截图、构建日志、旧封面和修订前快照仅保留本地归档；上述本地路径不是待部署资源。qa/covers-zh.png与qa/covers-en.png仅供审阅，不作为网页资源。完整本地研究原始输出未重复上传。
