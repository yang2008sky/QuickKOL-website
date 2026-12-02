import './blog-research-chart.css';
import { localizeCopy } from './i18n.js';

const escape = value => String(value).replace(/[&<>"']/g, char => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' })[char]);

export function researchNumber(value, unit, locale) {
  if (unit === 'percent') return `${value}%`;
  if (locale === 'zh-CN') {
    if (value >= 1e8) return `${+(value / 1e8).toFixed(3)} 亿`;
    if (value >= 1e4) return `${+(value / 1e4).toFixed(3)} 万`;
    return value.toLocaleString('zh-CN');
  }
  if (locale === 'ja') return value.toLocaleString('ja');
  if (locale !== 'en') return new Intl.NumberFormat(locale, { notation: 'compact', maximumFractionDigits: 3 }).format(value);
  if (value >= 1e9) return `${+(value / 1e9).toFixed(3)}B`;
  if (value >= 1e6) return `${+(value / 1e6).toFixed(3)}M`;
  if (value >= 1e3) return `${+(value / 1e3).toFixed(3)}K`;
  return value.toLocaleString('en');
}

export function renderResearchChart(figure, locale) {
  const copy = (zh, en) => locale === 'zh-CN' ? zh : localizeCopy(zh, en);
  const text = pair => copy(...pair);
  const metric = figure.metrics[0];
  const max = metric.unit === 'percent' ? 100 : Math.max(...figure.rows.map(row => row.values[metric.key]));
  const lower = (row, key) => row.lowerBound?.includes(key) ? '≥' : '';
  const buttons = figure.metrics.length > 1 ? `<div class="research-chart-controls" role="group" aria-label="${escape(text(figure.title))}">${figure.metrics.map((item, i) => `<button type="button" data-research-metric="${escape(item.key)}" data-unit="${escape(item.unit)}" data-label="${escape(text(item.label))}" aria-pressed="${i === 0}">${escape(text(item.label))}</button>`).join('')}</div>` : '';
  const rows = figure.rows.map((row, i) => `<li ${figure.metrics.map(item => `data-${item.key}="${row.values[item.key]}"`).join(' ')} data-lower-bound="${(row.lowerBound || []).join(' ')}"><div class="research-chart-label"><span>${escape(text(row.label))}</span><strong data-research-value>${lower(row, metric.key)}${researchNumber(row.values[metric.key], metric.unit, locale)}</strong></div><div class="research-chart-track" aria-hidden="true"><span class="research-chart-bar research-color-${i % 3}" data-research-bar style="width:${metric.unit === 'percent' ? row.values[metric.key] : row.values[metric.key] / max * 100}%"></span></div></li>`).join('');
  const table = `<details class="research-chart-data"><summary>${copy('查看数据表', 'View data table')}</summary><div class="research-chart-scroll" tabindex="0" role="region" aria-label="${escape(text(figure.title))}"><table><thead><tr><th scope="col">${copy('对象', 'Group')}</th>${figure.metrics.map(item => `<th scope="col">${escape(text(item.label))}</th>`).join('')}</tr></thead><tbody>${figure.rows.map(row => `<tr><th scope="row">${escape(text(row.label))}</th>${figure.metrics.map(item => `<td>${lower(row, item.key)}${researchNumber(row.values[item.key], item.unit, locale)}</td>`).join('')}</tr>`).join('')}</tbody></table></div></details>`;
  return `<figure class="blog-research-chart" data-research-chart data-locale="${locale}"><h3>${escape(text(figure.title))}</h3><p class="research-chart-intro">${escape(text(figure.intro))}</p>${buttons}<div data-research-output aria-live="polite" aria-atomic="true"><p class="research-chart-scope" data-research-scope>${escape(text(metric.label))}</p><ul class="research-chart-bars">${rows}</ul></div>${table}<figcaption><a href="${escape(figure.sourceUrl)}" target="_blank" rel="noopener noreferrer">Influencers.Club</a> · ${escape(text(figure.caption))}</figcaption></figure>`;
}

export function selectResearchMetric(button) {
  const figure = button.closest('[data-research-chart]');
  const metric = button.dataset.researchMetric;
  const rows = [...figure.querySelectorAll('.research-chart-bars > li')];
  const max = Math.max(...rows.map(row => Number(row.dataset[metric])));
  figure.querySelectorAll('[data-research-metric]').forEach(item => item.setAttribute('aria-pressed', String(item === button)));
  figure.querySelector('[data-research-scope]').textContent = button.dataset.label;
  rows.forEach(row => {
    const value = Number(row.dataset[metric]);
    const lower = row.dataset.lowerBound.split(' ').includes(metric) ? '≥' : '';
    row.querySelector('[data-research-value]').textContent = lower + researchNumber(value, button.dataset.unit, figure.dataset.locale);
    row.querySelector('[data-research-bar]').style.width = `${value / max * 100}%`;
  });
}
