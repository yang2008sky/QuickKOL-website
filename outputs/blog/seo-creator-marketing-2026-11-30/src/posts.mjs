const p=(zh,en)=>[zh,en];
const s=(zh,en,bz,be,ids=[])=>[p(zh,en),p(bz,be),ids];
const source=(id,zh,en,url)=>({id,terms:p(zh,en),label:p(zh,en),url});
const pool={
 framework:source('framework','Tilburg 大学关系营销研究中的框架讨论','Tilburg University discussion of relationship-marketing frameworks','https://pure.uvt.nl/ws/portalfiles/portal/1391396/Kakeeto_relationship_NIEUW_01-02-2012.pdf'),
 upload:source('upload','YouTube 上传说明','YouTube upload instructions','https://support.google.com/youtube/answer/57407?hl=en'),
 paid:source('paid','YouTube 付费推广说明','YouTube paid-promotion guidance','https://support.google.com/youtube/answer/154235?hl=en'),
 audience:source('audience','YouTube 受众报告说明','YouTube audience-report documentation','https://support.google.com/youtube/answer/9314416?hl=en'),
 ftc:source('ftc','FTC 达人披露指南','FTC influencer disclosure guide','https://www.ftc.gov/business-guidance/resources/disclosures-101-social-media-influencers'),
 twitch:source('twitch','Twitch 内容浏览说明','Twitch content-browsing guidance','https://help.twitch.tv/s/article/how-to-customize-content?language=en_US'),
 api:source('api','Twitch 关注频道接口说明','Twitch followed-channels documentation','https://dev.twitch.tv/docs/api/reference/channels/#get-followed-channels'),
 charts:source('charts','Streams Charts 方法说明','Streams Charts methodology','https://streamscharts.com/methodology'),
 tracker:source('tracker','TwitchTracker 订阅榜入口','TwitchTracker subscriber leaderboard','https://twitchtracker.com/subscribers'),
 traackr:source('traackr','Traackr 官网介绍','Traackr product description','https://www.traackr.com/'),
 pricing:source('pricing','Traackr 报价入口','Traackr pricing page','https://www.traackr.com/pricing'),
 privacy:source('privacy','Traackr 达人隐私说明','Traackr influencer privacy notice','https://www.traackr.com/legal/influencer-privacy-notice'),
 super:source('super','Superfiliate 官网介绍','Superfiliate product description','https://www.superfiliate.com/'),
 ama:source('ama','AMA 的营销定义说明','AMA marketing definitions','https://www.ama.org/the-definition-of-marketing-what-is-marketing/'),
 college:source('college','College Fashionista 社区介绍','College Fashionista community description','https://www.collegefashionista.com/about-us/'),
 apply:source('apply','College Fashionista 申请页','College Fashionista application page','https://www.collegefashionista.com/apply'),
 tiktok:source('tiktok','TikTok 虚假互动说明','TikTok fake-engagement explanation','https://newsroom.tiktok.com/how-tiktok-counters-deceptive-behaviour'),
 phishing:source('phishing','FTC 网络钓鱼说明','FTC phishing guidance','https://consumer.ftc.gov/articles/how-recognize-and-avoid-phishing-scams'),
 quickkol:source('quickkol','QuickKOL 产品说明','QuickKOL product explanation','https://www.quickkol.com/'),
 explore:source('explore','Meta 的 Explore 推荐系统说明','Meta Explore recommendation-system explanation','https://engineering.fb.com/2023/08/09/ml-applications/scaling-instagram-explore-recommendations-system/')
};
export const novemberThirtyDrafts=[];
function add(o){o.sources=o.evidence.map(id=>pool[id]);delete o.evidence;novemberThirtyDrafts.push(o);}
export {p,s,add};
