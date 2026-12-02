# 最新Skill封面优化记录

用户提供目录名quickkol-blog 1.5，包内metadata.version为1.3.4。完整备份在工作区editorial-reference/quickkol-blog-skill-1.5-2026-12-01/。

本轮修订9篇中的6张雷同封面：TikTok机器人、SEO声量、品牌声誉改为三种不同版式的主题文字；Favikon改为单人站立选作品，Afluencer改为海边独立录制，萨尔瓦多公众人物研究改为剧场后排观察。3张原有现场照片保留，分别为玄关拍摄、厨房摆盘、健身房动作演示。所有文章文字和正文照片不变。

9篇最终封面为6张摄影图、3张主题文字图；不是将此比例设为后续固定模板。照片分别采用冷色作品墙、开阔海景、浅色玄关、厨房近景、健身房全身动作和深色剧场。文字图为浅色左对齐、深色居中、珊瑚色右上与浅色底栏，不能只换文字而复用同一布局。

## 实际顺序及上一批交界处

qa/cover-diversity-1.5/list-boundary-zh.png和list-boundary-en.png使用实际列表前12张卡片的currentSrc制作，包含本批9张和上一批相邻3张。标题遮住后，照片动作、主体位置与大块明暗仍有区别。上一批相邻3张矢量图只作边界观察，不属于本轮更改范围。

## 语言及源文件

3张文字图中英文独立输出，共6个JPEG。英文默认cover，中文通过coverFiles[zh-CN]映射；没有混排。源SVG用于可编辑文字排版，并非矢量人物/图标插画，最终页面加载JPEG。3张新照片使用内置image_gen，虚构编辑场景，完整提示词与来源见prompts.json。摄影原图和文字源文件均在source-images/cover-diversity-1.5/。

方案见plan.json；最终文件见public/assets/blog/；本批已获准交接seo-blog，未正式部署。
