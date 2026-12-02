import test from 'node:test';
import assert from 'node:assert/strict';
import { build } from 'esbuild';
import { Window } from 'happy-dom';
import { gtaSixPosts } from '../src/blog-gta-six.js';

const bundle = await build({ entryPoints: ['src/blog-research-chart.js'], bundle: true, write: false, format: 'iife', globalName: 'researchChart', loader: { '.css': 'empty' } });
const charts = gtaSixPosts[0].figures.filter(figure => figure.kind === 'research-chart');

test('platform metric switching keeps the Instagram lower bound specific to views and retains all raw counts', async () => {
  for (const locale of ['en', 'zh-CN']) {
    const window = new Window({ settings: { enableJavaScriptEvaluation: true } });
    try {
      window.eval(bundle.outputFiles[0].text);
      window.document.body.innerHTML = window.researchChart.renderResearchChart(charts[0], locale);
      const figure = window.document.querySelector('[data-research-chart]');
      const values = () => [...figure.querySelectorAll('[data-research-value]')].map(el => el.textContent);
      assert.equal(values()[2], locale === 'en' ? '≥7.5B' : '≥75 亿');
      assert.equal(values()[3], locale === 'en' ? '72.9M' : '7290 万');
      window.researchChart.selectResearchMetric(figure.querySelector('[data-research-metric="posts"]'));
      assert.equal(values()[2], locale === 'en' ? '593.1K' : '59.31 万');
      assert.ok(values().every(value => !value.includes('≥')));
      window.researchChart.selectResearchMetric(figure.querySelector('[data-research-metric="creators"]'));
      assert.equal(values()[2], locale === 'en' ? '238.2K' : '23.82 万');
      assert.equal(figure.querySelector('[data-research-metric="creators"]').getAttribute('aria-pressed'), 'true');
      assert.equal(figure.querySelector('[data-research-metric="posts"]').getAttribute('aria-pressed'), 'false');
      assert.equal(figure.querySelectorAll('tbody td').length, 12);
      assert.ok(figure.querySelector('details').textContent.includes('≥'));
    } finally { await window.happyDOM.close(); }
  }
});

test('creator-size bars preserve reported rounded shares on a 100-percent scale', async () => {
  const window = new Window({ settings: { enableJavaScriptEvaluation: true } });
  try {
    window.eval(bundle.outputFiles[0].text);
    window.document.body.innerHTML = window.researchChart.renderResearchChart(charts[1], 'en');
    const values = [...window.document.querySelectorAll('[data-research-value]')].map(el => el.textContent);
    assert.deepEqual(values, ['27.7%', '25.2%', '21.6%', '14.2%', '8%', '3.4%']);
    assert.equal(window.document.querySelector('[data-research-bar]').style.width, '27.7%');
    assert.equal(charts[1].rows.reduce((sum, row) => sum + row.values.share, 0).toFixed(1), '100.1');
    assert.ok(window.document.querySelector('figcaption').textContent.includes('100.1%'));
  } finally { await window.happyDOM.close(); }
});
