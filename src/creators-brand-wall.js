import { localizeCopy as copy } from './i18n.js';

const ntuCases = 'https://www.ntu.edu.sg/docs/librariesprovider127/default-document-library/influencer-marketing-in-china---updated.pdf#page=4';
const ankerCases = 'https://impactorigins.co/case-studies/anker-portfolio';

const campaignRows = [
  [
    ['DJI', 'dji', 'https://www.monetmarketing.com/dji'],
    ['Xiaomi', 'xiaomi', 'https://nei.agency/work/xiaomi-a-gen-z-campaign-made-to-be-iconic/'],
    ['Anker', 'anker', ankerCases],
    ['Roborock', 'roborock', 'https://lotus823.com/case-study-spotlight-roborock-2/'],
    ['EcoFlow', 'ecoflow', 'https://naturality.io/works/ecoflow-power-station-europe-italy-marketing/'],
    ['eufy', 'eufy', ankerCases],
  ],
  [
    ['POP MART', 'pop-mart', 'https://www.rasicandpartners.com/popmartcasestudy'],
    ['SHEIN', 'shein', 'https://anymindgroup.com/news/case-study/12943/'],
    ['ANTA', 'anta', ntuCases],
    ['Li-Ning', 'li-ning', ntuCases],
    ['Florasis', 'florasis', ntuCases],
    ['Ulike', 'ulike', 'https://unrandom.co/campaigns/ulike-douyin-2025-2a6bbff5'],
  ],
  [
    ['Kling AI', 'kling-ai', 'https://www.youtube.com/watch?v=JCikaK9YVEI'],
    ['CapCut', 'capcut', 'https://www.space150.com/work/capcut-social'],
    ['Perplexity', 'perplexity', 'https://divestudios.io/case-study/perplexity'],
    ['HeyGen', 'heygen', 'https://www.launchpointhq.com/case-studies/heygen'],
    ['ElevenLabs', 'elevenlabs', 'https://creatorsdream.in/case-study/elevenlabs'],
    ['Grammarly', 'grammarly', 'https://hireinfluence.com/project/grammarly/'],
  ],
  [
    ['BYD', 'byd', ntuCases],
    ['OPPO', 'oppo', 'https://noiceco.com/case-studies/oppo-reno15-series/'],
    ['vivo', 'vivo', 'https://tong.global/case-study/vivo-using-a-photography-competition-to-unlock-global-reach/'],
    ['Insta360', 'insta360', 'https://neoreach.com/case-studies/pingworth-insta360/'],
    ['soundcore', 'soundcore', ankerCases],
    ['Huawei', 'huawei', 'https://unrandom.co/campaigns/huawei-douyin-2024-6c2ccbf3'],
  ],
  [
    ['Luckin Coffee', 'luckin', ntuCases],
    ['Intel', 'intel', ntuCases],
    ['Notion', 'notion', 'https://theinfluencermarketingfactory.com/wp-content/uploads/2025/05/Ultimate-LinkedIn-Influencer-Guide.pdf#page=56'],
    ['Nike', 'nike', ntuCases],
    ['lululemon', 'lululemon', ntuCases],
    ['Higgsfield AI', 'higgsfield', 'https://www.yocreate.com/cases/higgsfield-ai-influencer-marketing-case-study'],
  ],
];

export function renderCreatorsBrandWall() {
  return `
    <section class="creators-brand-wall" aria-labelledby="creators-brand-wall-title">
      <div class="creators-brand-heading">
        <h2 id="creators-brand-wall-title">${copy('公开达人营销案例中的品牌', 'Brands in public creator campaigns')}</h2>
      </div>
      <div class="creators-brand-rows" aria-hidden="true">
        ${campaignRows.map(row => {
          const logos = row.map(([name, logo]) => `
            <div class="creators-brand-tile">
              <img src="/assets/creator-campaign-brands/${logo}.webp" alt="" width="30" height="30" loading="lazy" decoding="async" />
              <span>${name}</span>
            </div>`).join('');
          return `<div class="creators-brand-row"><div class="creators-brand-track">
            <div>${logos}</div><div>${logos}</div>
          </div></div>`;
        }).join('')}
      </div>
    </section>`;
}
