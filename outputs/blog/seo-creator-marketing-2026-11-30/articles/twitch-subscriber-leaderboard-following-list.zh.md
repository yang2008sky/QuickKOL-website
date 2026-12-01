# Twitch 订阅榜与关注列表怎么用

先找到正确入口，再分清公开订阅榜、个人关注频道与一场赞助直播的实际观众。

要看公开 Twitch 订阅榜，可以从 TwitchTracker 的订阅榜入口开始，并阅读所用服务的方法和日期；要找自己关注的频道，登录 Twitch 后打开 Following，再查看频道列表。关注、付费订阅、榜单订阅数字和同时在线观众不是同一种数据。本篇提供现成入口及读法，不是一个自建实时排行榜，也不提供任意用户的私人关注清单。

## 先确定你要找的是哪张列表

[TwitchTracker 订阅榜入口](https://twitchtracker.com/subscribers)用于查看该服务维护的订阅排行，不等于 Twitch 官方提供了一张完整的全球账本。服务的展示范围、更新和可观察渠道，应在使用当天复核。榜单变化快，本篇不冻结一个“目前第一”的姓名让它随后过时。

如果问题是“我之前关注过谁”，答案在自己的 Twitch Following 页面，而不是排行榜。若问题是“哪些人关注这位主播”，又是另一个方向。先写清主语和动作，可以避免把三份不同的数据导进同一张合作表。

## 打开个人关注频道并保留研究笔记

[Twitch 内容浏览说明](https://help.twitch.tv/s/article/how-to-customize-content?language=en_US)介绍登录用户的 Following 内容，以及直播和离线频道的展示。界面布局可能变化，重点是进入已登录账号的关注频道区域，而不是把首页推荐误认成自己主动关注过的全部账号。

品牌研究人员可以把它作为个人观察池：给频道另记语言、内容主题、最近看过的具体节目和合适的演示形式。关注按钮只代表当前账号的选择，不是团队批准合作，也不能说明主播知道或同意这个项目。

![订阅榜入口，核对数据口径，研究具体节目](../public/assets/blog/twitch-subscriber-leaderboard-following-list.zh.svg)

按顺序保留每一步的依据，再决定下一项动作。原创编辑流程图。

## 把订阅事件与活跃订阅分开

[Streams Charts 方法说明](https://streamscharts.com/methodology)区分观察期内的订阅事件与活跃订阅等口径，并对估算指标解释方法。读榜时记录指标原名、时间窗口、来源和更新时间，不把一个月发生的事件直接写成某一天仍然有效的订阅人数。

假设两个页面分别写本月订阅事件和当前活跃订阅，数字不同并不自动意味着其中一个造假。先检查是否同一频道、同一时间和同一对象。若缺少定义，就把比较暂放一边，保留原始页面，不能靠取平均值消除口径差异。

## 让榜单变成长名单，而不是报价公式

赞助一次游戏讲解需要的是观众能看到并理解那个环节，而不是某个总量足够大。先按节目主题、语言、直播时段和具体作品建立候选，再请求与委托相关的授权数据。[Twitch 赞助时段指南](/zh/blog/twitch-statistics-sponsored-segment-window/#answer)可以帮助把节目整体与购买环节分开。

假设硬件品牌要展示麦克风在多人游戏中的语音表现。高订阅数的聊天节目可能有价值，但适合与否仍要看它能否完成演示。较小频道若持续解释设置和声音问题，也值得研究；这不是“小号一定更有效”的统计结论。

## 列表为空时先排查账号和范围

先确认账号是否正确，自己是看直播筛选还是全部频道，平台是否仍在加载。个人关注清单为空、接口报错和页面无法显示，都不能直接写成某位达人没有受众。

[Twitch 关注频道接口说明](https://dev.twitch.tv/docs/api/reference/channels/#get-followed-channels)把 Get Followed Channels 与 Get Channel Followers 分成不同操作，访问还涉及身份验证和适用权限。不要为了一个品牌研究表把令牌交给不明工具。本篇没有运行账号授权或接口请求，也不承诺公开检索所有人的关注关系。

## 交付一份可以重新打开的候选表

每行保存频道链接、具体节目或片段、观察日期、语言、拟合作形式和需要补充的问题。榜单名次放在带日期的背景字段，关注状态放在研究人员自己的记录里，不把它们写成对主播真实性的认证。

需要更深的数据定义，可接着阅读 [Twitch 频道分析指南](/zh/blog/twitch-channel-analytics-sponsored-retention/#answer)。最终交给负责人的是“为什么这个节目值得谈、还缺什么证据”，而不是只剩一列排行榜位置。后续是否合作，要由内容能力、双方条件和授权数据共同决定。

## 资料核验与适用范围

资料于2026年11月30日核对。例子与流程为编辑说明；未登录测试平台账号、未运行商业投放。产品说明归属于供应商，具体权限、界面、价格和适用市场以当次核实为准。

- [TwitchTracker 订阅榜入口](https://twitchtracker.com/subscribers)
- [Streams Charts 方法说明](https://streamscharts.com/methodology)
- [Twitch 内容浏览说明](https://help.twitch.tv/s/article/how-to-customize-content?language=en_US)
- [Twitch 关注频道接口说明](https://dev.twitch.tv/docs/api/reference/channels/#get-followed-channels)
