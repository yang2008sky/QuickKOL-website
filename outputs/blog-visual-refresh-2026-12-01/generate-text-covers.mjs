import { mkdir, writeFile } from 'node:fs/promises';
import { fileURLToPath } from 'node:url';
import sharp from 'sharp';

const root = new URL('../../', import.meta.url);
const source = new URL('source-images/', import.meta.url);
await mkdir(source, { recursive: true });
const cream = '#f5f0e6', ink = '#191b1d', blue = '#2858e8', coral = '#f17960';
const escape = (value) => value.replace(/[&<>]/g, (char) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;' })[char]);
const text = (x, y, value, size = 40, fill = ink, weight = 700) => `<text x="${x}" y="${y}" font-family="Arial,Hiragino Sans GB,Heiti SC,sans-serif" font-size="${size}" font-weight="${weight}" fill="${fill}">${escape(value)}</text>`;
const rect = (x, y, w, h, fill, radius = 18) => `<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="${radius}" fill="${fill}"/>`;
const records = [];
for (const language of ['en', 'zh']) {
  const zh = language === 'zh';
  const covers = [
    {
      slug: 'twitch-subscriber-leaderboard-following-list', background: ink,
      body: text(86, 92, 'QUICKKOL / TWITCH', 25, cream, 500) +
        text(86, 275, zh ? '订阅榜' : 'SUBSCRIBERS', 112, cream) +
        text(86, 410, zh ? '≠ 关注列表' : '≠ FOLLOWING', 112, '#8faaff') +
        rect(86, 500, 710, 225, '#282b30') + rect(826, 500, 760, 225, blue) +
        text(122, 560, zh ? '频道排行' : 'CHANNEL RANKING', 28, '#b9bdc5', 500) +
        text(122, 646, zh ? '哪些频道获得订阅' : 'Subscriber leaderboard', 43, cream) +
        text(862, 560, zh ? '个人列表' : 'PERSONAL LIST', 28, '#d1dcff', 500) +
        text(862, 646, zh ? '你关注了哪些频道' : 'Channels you follow', 43, cream) +
        text(86, 850, zh ? '先分清你要查看的对象。' : 'Start by choosing what you want to look up.', 34, '#c5c8cf', 500),
    },
    {
      slug: 'traackr-creator-platform-evaluation', background: cream,
      body: text(86, 92, 'QUICKKOL / PLATFORM REVIEW', 25, ink, 500) +
        text(86, 273, 'TRAACKR', 138) +
        text(86, 405, zh ? '先看是否适合' : 'CHECK THE FIT', 108, blue) +
        [zh ? '你的任务' : 'YOUR TASK', zh ? '具体演示' : 'LIVE DEMO', zh ? '待确认事项' : 'OPEN QUESTIONS'].map((label, i) =>
          rect(86 + i * 505, 510, 475, 210, i === 1 ? blue : '#ffffff') +
          text(122 + i * 505, 570, `0${i + 1}`, 30, i === 1 ? '#cbd7ff' : '#6f747d', 500) +
          text(122 + i * 505, 653, label, zh ? 50 : 36, i === 1 ? '#ffffff' : ink)).join('') +
        text(86, 850, zh ? '用实际工作流评估，而不只看功能清单。' : 'Evaluate your workflow, beyond a feature list.', 34, ink, 500),
    },
    {
      slug: 'instagram-followers-youtube-subscribers-brand-comparison', background: cream,
      body: text(86, 92, 'QUICKKOL / CREATOR NOTES', 25, ink, 500) +
        text(86, 275, zh ? '粉丝数' : 'FOLLOWERS', 122) +
        text(86, 410, zh ? '还是订阅数？' : 'OR SUBSCRIBERS?', 108, blue) +
        rect(86, 510, 710, 225, '#ffffff') + rect(826, 510, 760, 225, coral) +
        text(122, 576, 'INSTAGRAM', 39) + text(122, 663, zh ? '粉丝' : 'Followers', 54, '#545a64', 500) +
        text(862, 576, 'YOUTUBE', 39) + text(862, 663, zh ? '订阅' : 'Subscribers', 54, ink, 500) +
        text(86, 850, zh ? '先比较内容任务，再看人数。' : 'Compare the content task, not just the count.', 34, ink, 500),
    },
  ];
  for (const cover of covers) {
    const filename = `${cover.slug}-cover-v2.${language}`;
    const svg = `<svg xmlns="http://www.w3.org/2000/svg" width="1672" height="941" viewBox="0 0 1672 941">${rect(0, 0, 1672, 941, cover.background, 0)}${cover.body}</svg>`;
    await writeFile(new URL(filename + '.svg', source), svg);
    await sharp(Buffer.from(svg)).jpeg({ quality: 87, mozjpeg: true }).toFile(fileURLToPath(new URL(`public/assets/blog/${filename}.jpg`, root)));
    records.push({ slug: cover.slug, language, file: filename + '.jpg', method: 'editable SVG typography, rendered to JPEG' });
  }
}
await writeFile(new URL('text-cover-manifest.json', import.meta.url), JSON.stringify(records, null, 2) + '\n');
console.log(`Generated ${records.length} localized text covers.`);
