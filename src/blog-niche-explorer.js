import './blog-niche-explorer.css';
import { localizeCopy } from './i18n.js';

// Published, rounded inputs from Influencers.Club's GTA 6 study, Nov 12–26, 2026.
export function gtaNicheShares(mode) {
  return mode === 'all' ? [0.69 * 78, 0.69 * 22, 31] : [78, 22];
}

function content(locale, mode) {
  const copy = (zh, en) => locale === 'zh-CN' ? zh : localizeCopy(zh, en);
  const all = mode === 'all';
  const labels = [all ? copy('已知非游戏赛道', 'Known non-gaming') : copy('非游戏赛道', 'Outside gaming'), all ? copy('已知游戏赛道', 'Known gaming') : copy('游戏赛道', 'Gaming'), copy('未知赛道', 'Unknown niche')];
  const heading = all
    ? copy('全部创作者样本：按公开约数推算', 'Whole creator sample: estimated from rounded inputs')
    : copy('仅已知赛道的创作者', 'Creators with a known niche only');
  const rows = gtaNicheShares(mode).map((value, index) => `<li><div class="niche-row-label"><span>${labels[index]}</span><strong>${all && index < 2 ? '≈' : ''}${value.toFixed(all && index < 2 ? 1 : 0)}%</strong></div><div class="niche-track" aria-hidden="true"><span class="niche-bar niche-bar-${index}" style="width:${value}%"></span></div></li>`).join('');
  const note = all
    ? copy('示例计算：69% × 78% ≈ 53.8%。31% 的未知赛道保持独立；这些推算不是底层样本的精确重算。', 'Illustration: 69% × 78% ≈ 53.8%. Keep the 31% unknown separate. These estimates do not reproduce the underlying sample precisely.')
    : copy('分母仅包含已分类的创作者。78% 不能直接表述为全部创作者中的占比。', 'The denominator contains classified creators only. Do not present 78% as a share of all creators.');
  return `<p class="niche-scope"><strong>${heading}</strong></p><ul class="niche-bars">${rows}</ul><p class="niche-note">${note}</p>`;
}

export function renderGtaNicheExplorer(locale) {
  const copy = (zh, en) => locale === 'zh-CN' ? zh : localizeCopy(zh, en);
  return `<figure class="blog-niche-explorer" data-niche-explorer data-locale="${locale}"><h3>${copy('换一个分母，结论怎样变化？', 'What changes when you switch the denominator?')}</h3><p class="niche-intro">${copy('切换两种口径，比较同一组公开比例。数据窗口：2026 年 11 月 12—26 日。', 'Switch between two scopes for the same published proportions. Study window: November 12–26, 2026.')}</p><div class="niche-controls" role="group" aria-label="${copy('选择样本分母', 'Choose the sample denominator')}"><button type="button" data-niche-mode="known" aria-pressed="true">${copy('已知赛道', 'Known niches')}</button><button type="button" data-niche-mode="all" aria-pressed="false">${copy('全部样本（推算）', 'Whole sample (estimate)')}</button></div><div class="niche-output" data-niche-output aria-live="polite" aria-atomic="true">${content(locale, 'known')}</div><figcaption>${copy('数据：', 'Source: ')}<a href="https://influencers.club/research/gta-6/" target="_blank" rel="noopener noreferrer">Influencers.Club</a> · ${copy('QuickKOL 根据公开约数制作的分母演示，非独立调查。', 'A QuickKOL denominator illustration using published rounded inputs, not an independent survey.')}</figcaption></figure>`;
}

export function selectGtaNicheMode(button) {
  const figure = button.closest('[data-niche-explorer]');
  const mode = button.dataset.nicheMode;
  figure.querySelectorAll('[data-niche-mode]').forEach(item => item.setAttribute('aria-pressed', String(item.dataset.nicheMode === mode)));
  figure.querySelector('[data-niche-output]').innerHTML = content(figure.dataset.locale, mode);
}
