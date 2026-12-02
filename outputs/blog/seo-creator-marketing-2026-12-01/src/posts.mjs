const p=(zh,en)=>[zh,en],s=(zh,en,z,e,ids=[])=>[p(zh,en),p(z,e),ids],source=(id,zh,en,url)=>({id,terms:p(zh,en),label:p(zh,en),url});
const pool={
 reputation:source('reputation','Ipsos 品牌认知问题示例','Ipsos brand-perception question examples','https://www.ipsos.com/sites/default/files/ct/news/documents/2024-05/Flaminjoy_Ipsos-TrendScout_0.pdf'),
 tiktok:source('tiktok','TikTok 虚假互动说明','TikTok fake-engagement explanation','https://newsroom.tiktok.com/how-tiktok-counters-deceptive-behaviour'),
 security:source('security','FTC 网络钓鱼指南','FTC phishing guidance','https://consumer.ftc.gov/articles/how-recognize-and-avoid-phishing-scams'),
 ftc:source('ftc','FTC 达人披露指南','FTC influencer disclosure guide','https://www.ftc.gov/business-guidance/resources/disclosures-101-social-media-influencers'),
 favikon:source('favikon','Favikon 官网说明','Favikon product description','https://www.favikon.com/'),
 favhelp:source('favhelp','Favikon 功能帮助页','Favikon feature documentation','https://help.favikon.com/en/articles/11712243-favikon-all-features'),
 afluencer:source('afluencer','Afluencer 社区说明','Afluencer community explanation','https://afluencer.com/about/'),
 aflhelp:source('aflhelp','Afluencer 创作者帮助页','Afluencer creator FAQ','https://afluencer.zendesk.com/hc/en-us/articles/28653804999965-FAQs-for-Influencers'),
 pin:source('pin','Pinterest Analytics 官方说明','Pinterest Analytics documentation','https://help.pinterest.com/en/business/article/pinterest-analytics'),
 pinclaim:source('pinclaim','Pinterest 网站认领说明','Pinterest website-claiming guidance','https://help.pinterest.com/en/business/article/claim-your-website'),
 google:source('google','Google Search Console 成效说明','Google Search Console performance documentation','https://support.google.com/webmasters/answer/7576553?hl=en'),
 semrush:source('semrush','Semrush SEO 声量说明','Semrush SEO share-of-voice explanation','https://www.semrush.com/blog/measure-seo-share-of-voice/'),
 meta:source('meta','Meta Explore 推荐系统说明','Meta Explore recommendation-system explanation','https://engineering.fb.com/2023/08/09/ml-applications/scaling-instagram-explore-recommendations-system/'),
 torres:source('torres','Álvaro Torres 官方介绍','Álvaro Torres official profile','https://www.alvarotorres.com/artist/alvarotorres/'),
 torresmusic:source('torresmusic','Álvaro Torres 官方传记','Álvaro Torres official biography','https://www.alvarotorres.com/biografia/'),
 arevalo:source('arevalo','ATP 对 Marcelo Arévalo 的报道','ATP report on Marcelo Arévalo','https://www.atptour.com/es/news/arevalo-el-salvador-male-athlete-of-the-year-2024'),
 cortez:source('cortez','Beatriz Cortez 作品履历','Beatriz Cortez exhibition record','https://beatrizcortez.com/cv/'),
 museum:source('museum','Anahuacalli 博物馆的艺术家介绍','Anahuacalli Museum artist profile','https://museoanahuacalli.org.mx/artistas/beatriz-cortez/'),
 adidas:source('adidas','adidas 2025 活动说明','adidas 2025 campaign explanation','https://company.adidas.com/en/magazine/behind-the-scenes/behind-the-2025-brand-campaign-we-all-need-someone-to-make-us-believe-you-got-this'),
 gymshark:source('gymshark','Gymshark 合作请求说明','Gymshark partnership-request guidance','https://support.gymshark.com/en/articles/15193093-sponsorship-pr-partnership-requests'),
 lulu:source('lulu','lululemon Collective 说明','lululemon Collective explanation','https://shop.lululemon.com/story/affiliate'),
 ua:source('ua','Under Armour 的 Curry 活动记录','Under Armour Curry campaign record','https://about.underarmour.com/en/stories/2024/02/under-armour-and-curry-brand-are-knocking-down-straight-3-s-for-.html'),
 quickkol:source('quickkol','QuickKOL 产品说明','QuickKOL product explanation','https://www.quickkol.com/')
};
export const decemberFirstDrafts=[];
function add(o){o.sources=o.evidence.map(id=>pool[id]);delete o.evidence;decemberFirstDrafts.push(o);}
export{p,s,add};
