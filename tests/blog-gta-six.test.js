import test from 'node:test';
import assert from 'node:assert/strict';
import { readFile, access } from 'node:fs/promises';
import { build } from 'esbuild';
import { Window } from 'happy-dom';
import { gtaSixPosts } from '../src/blog-gta-six.js';

const bundle = await build({ entryPoints: ['src/blog-niche-explorer.js'], bundle: true, write: false, format: 'iife', globalName: 'niche', loader: { '.css': 'empty' } });
const script = bundle.outputFiles[0].text;

test('the niche interaction preserves unknown profiles and distinguishes rounded estimates in both languages', async () => {
  for (const locale of ['en', 'zh-CN']) {
    const window = new Window({ settings: { enableJavaScriptEvaluation: true } });
    try {
      window.eval(script);
      window.document.body.innerHTML = window.niche.renderGtaNicheExplorer(locale);
      const figure = window.document.querySelector('[data-niche-explorer]');
      assert.deepEqual([...figure.querySelectorAll('.niche-row-label strong')].map(el => el.textContent), ['78%', '22%']);
      window.niche.selectGtaNicheMode(figure.querySelector('[data-niche-mode="all"]'));
      assert.deepEqual([...figure.querySelectorAll('.niche-row-label strong')].map(el => el.textContent), ['≈53.8%', '≈15.2%', '31%']);
      assert.equal(figure.querySelector('[data-niche-mode="all"]').getAttribute('aria-pressed'), 'true');
      assert.equal(figure.querySelector('[data-niche-mode="known"]').getAttribute('aria-pressed'), 'false');
      assert.match(figure.querySelector('.niche-note').textContent, /69% × 78%/);
      const values = window.niche.gtaNicheShares('all');
      assert.ok(Math.abs(values.reduce((a, b) => a + b, 0) - 100) < 1e-10);
      window.niche.selectGtaNicheMode(figure.querySelector('[data-niche-mode="known"]'));
      assert.equal(figure.querySelectorAll('.niche-bars li').length, 2);
      assert.equal(figure.querySelector('[data-niche-mode="known"]').getAttribute('aria-pressed'), 'true');
    } finally { await window.happyDOM.close(); }
  }
});

test('the bilingual article ships full static content, original research attribution and official media', async () => {
  const post = gtaSixPosts[0];
  const words = [post.answer[1], ...post.sections.map(section => section[1][1])].join(' ').split(/\s+/).length;
  assert.ok(words >= 1500 && words <= 2000, `${words} English body words`);
  for (const [index, prefix, locale] of [[0, '/zh', 'zh-CN'], [1, '', 'en']]) {
    const path = `${prefix}/blog/${post.slug}/`;
    const window = new Window({ url: `https://www.quickkol.com${path}` });
    try {
      window.document.write(await readFile(`dist${path}index.html`, 'utf8'));
      const doc = window.document;
      assert.equal(doc.documentElement.lang, locale);
      assert.equal(doc.querySelector('h1').textContent, post.title[index]);
      assert.equal(doc.querySelector('link[rel="canonical"]').href, `https://www.quickkol.com${path}`);
      assert.ok(doc.querySelectorAll('.blog-article-content a[href="https://influencers.club/research/gta-6/"]').length >= 3);
      assert.ok(doc.querySelector('#deep-dive-1').textContent.includes('GTA 6 launch by the numbers'));
      assert.equal(doc.querySelectorAll('[data-niche-explorer]').length, 1);
      assert.equal(doc.querySelectorAll('[data-research-chart]').length, 2);
      assert.equal(doc.querySelectorAll('.research-chart-data tbody tr').length, 10);
      assert.equal(doc.querySelectorAll('.blog-comparison-figure tbody tr').length, 5);
      assert.ok(doc.querySelector('.blog-cover-credit').textContent.includes('Rockstar Games'));
      assert.ok(doc.querySelector('.blog-inline-figure figcaption').textContent.includes('Rockstar Games'));
      for (const image of doc.querySelectorAll('.blog-article-cover, .blog-inline-figure img')) {
        await access(`dist${new URL(image.src).pathname}`);
        assert.ok(image.getAttribute('srcset'));
      }
      for (const link of post.internalLinks) assert.ok(doc.querySelector(`section p a[href="${prefix}${link.url}"]`), link.url);
      const schema = JSON.parse(doc.querySelector('script[data-blog-structured]').textContent);
      assert.ok(schema.citation.includes('https://influencers.club/research/gta-6/'));
    } finally { await window.happyDOM.close(); }
  }
});
