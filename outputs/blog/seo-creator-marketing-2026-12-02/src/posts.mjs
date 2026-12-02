export const p=(zh,en)=>[zh,en];
export const s=(zh,en,z,e,ids=[])=>[p(zh,en),p(z,e),ids];
const ref=(id,zh,en,url)=>({id,terms:p(zh,en),label:p(zh,en),url});
export const evidence={
 xpaid:ref('xpaid','X 付费合作政策','X paid-partnership policy','https://help.x.com/en/rules-and-policies/paid-partnerships-policy'),
 spaces:ref('spaces','X Spaces 官方说明','X Spaces guidance','https://help.x.com/en/using-x/spaces'),
 comment:ref('comment','YouTube 评论操作说明','YouTube commenting instructions','https://support.google.com/youtube/answer/6000964?hl=en'),
 moderation:ref('moderation','YouTube 评论设置说明','YouTube comment-setting guidance','https://support.google.com/youtube/answer/9483359?hl=en'),
 missing:ref('missing','YouTube 评论未显示说明','YouTube missing-comment guidance','https://support.google.com/youtube/answer/13209064?hl=en'),
 brand:ref('brand','Google Brand Account 管理说明','Google Brand Account guidance','https://support.google.com/youtube/answer/7001996?hl=en'),
 permissions:ref('permissions','YouTube 频道权限迁移说明','YouTube channel-permission guidance','https://support.google.com/youtube/answer/9367690?hl=en'),
 brandcheck:ref('brandcheck','Google 品牌账号核对入口','Google Brand Account check','https://support.google.com/youtube/answer/7286468?hl=en'),
 ama:ref('ama','AMA 品牌与营销研究定义','AMA brand and marketing-research definitions','https://www.ama.org/the-definition-of-marketing-what-is-marketing/'),
 tracking:ref('tracking','Qualtrics 品牌追踪说明','Qualtrics brand-tracking explanation','https://www.qualtrics.com/articles/strategy-research/brand-tracking-guide/'),
 sba:ref('sba','SBA 市场研究指南','SBA market-research guidance','https://www.sba.gov/counseling/plan-your-business/'),
 demographics:ref('demographics','Google Analytics 受众属性说明','Google Analytics demographic-report guidance','https://support.google.com/analytics/answer/12948931?hl=en'),
 groups:ref('groups','LinkedIn 找群与入群说明','LinkedIn group-discovery guidance','https://www.linkedin.com/help/linkedin/answer/a544795'),
 linkedinrules:ref('linkedinrules','LinkedIn 专业社区政策','LinkedIn Professional Community Policies','https://www.linkedin.com/legal/professional-community-policies'),
 metawebinar:ref('metawebinar','Meta 达人广告公开讲座','Meta creator-advertising webinar','https://en-gb.facebook.com/business/webinars/amplifying-authenticity'),
 metacreators:ref('metacreators','Meta 创作者合作工具公告','Meta creator-partnership announcement','https://te-in.facebook.com/business/news/iab-global-creator-week-making-it-easier-for-businesses-to-partner-with-creators'),
 skai:ref('skai','Skai 7月28日季度报告公告','Skai July 28 quarterly-report release','https://skai.io/press-releases/ad-spend-rises-across-every-channel-in-q2-2026-as-ai-reshapes-commerce-media-skai-data-shows/'),
 dealdesk:ref('dealdesk','YouTube 7月1日品牌合作公告','YouTube July 1 partnership announcement','https://blog.youtube/creator-and-artist-stories/youtube-brand-deal-desk-creator-series/'),
 shark:ref('shark','Guinness 的 Baby Shark 纪录','Guinness Baby Shark record','https://www.guinnessworldrecords.com/world-records/95003-most-viewed-video-online'),
 despacito:ref('despacito','Guinness 的 Despacito 纪录','Guinness Despacito record','https://www.guinnessworldrecords.com/world-records/520890-first-youtube-video-to-receive-5-billion-views'),
 gangnam:ref('gangnam','YouTube 的 Gangnam Style 回顾','YouTube Gangnam Style retrospective','https://blog.youtube/creator-and-artist-stories/10-years-of-youtubes-billion-views-club-psy-gangnam-style/')
};
export const decemberSecondDrafts=[];
export function add(o){o.sources=o.evidence.map(k=>evidence[k]);delete o.evidence;decemberSecondDrafts.push(o);}
