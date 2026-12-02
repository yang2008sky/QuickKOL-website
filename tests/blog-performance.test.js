import assert from 'node:assert/strict';
import test from 'node:test';
import { readFile } from 'node:fs/promises';
import { resolve } from 'node:path';
import { setImmediate } from 'node:timers/promises';
import { build } from 'esbuild';
import { Window } from 'happy-dom';
import { blogPosts } from '../src/blog-registry.js';
import { blogLanguages, localizedBlogArticles } from '../src/blog-localization-manifest.js';
import { localizedPath, routePath } from '../src/localized-paths.js';
import { articleShareImage } from '../src/seo.js';

// Run after npm run build. Exercise the actual browser entry with local asset reads.
const index = JSON.parse(await readFile('src/generated/blog-index.json', 'utf8'));
const bundle = await build({
  entryPoints: ['src/main.js'], bundle: true, write: false, format: 'esm', metafile: true,
  loader: { '.css': 'empty' },
  plugins: [{ name: 'raw-html', setup(builder) {
    builder.onResolve({ filter: /\.html\?raw$/ }, (args) => ({ path: resolve(args.resolveDir, args.path.replace(/\?raw$/, '')), namespace: 'raw-html' }));
    builder.onLoad({ filter: /.*/, namespace: 'raw-html' }, async (args) => ({ contents: await readFile(args.path, 'utf8'), loader: 'text' }));
  } }],
});
const code = `(async () => {${bundle.outputFiles[0].text}\n})()`;
const data = new Map();
async function json(file) {
  if (!data.has(file)) data.set(file, JSON.parse(await readFile(file, 'utf8')));
  return data.get(file);
}

async function withPage(path, check) {
  const window = new Window({ url: `https://www.quickkol.com${path}`, settings: {
    enableJavaScriptEvaluation: true, disableJavaScriptFileLoading: true, disableCSSFileLoading: true,
  } });
  const requests = [];
  window.__quickkolReadBlogData = async (url) => { requests.push(url); return json(`public${url}`); };
  window.__quickkolLoadLocale = async (language, slug) => {
    const core = await json(`public/locales/${language}/core.json`);
    const article = slug ? await json(`public/locales/${language}/articles/${slug}.json`) : {};
    return { strings: { ...core.strings, ...article }, readingTimes: core.readingTimes };
  };
  try {
    const pathname = new URL(window.location.href).pathname;
    window.document.write(await readFile(`dist${pathname}index.html`, 'utf8'));
    await check(window, requests);
  } finally { await window.happyDOM.close(); }
}

test('the browser dependency graph cannot include the full article registry', () => {
  assert.ok(!Object.keys(bundle.metafile.inputs).some((path) => /blog-registry|blog-posts|blog-semrush|blog-november|blog-december|blog-gta-six/.test(path)));
});

test('every generated article preserves its original content and sources', async () => {
  assert.equal(index.blogPosts.length, blogPosts.length);
  for (const post of blogPosts) {
    const item = index.blogPosts.find(({ slug }) => slug === post.slug);
    assert.ok(!('sections' in item) && !('deepDive' in item), post.slug);
    assert.ok(item.readingTimes.en >= 1 && item.readingTimes['zh-CN'] >= 1, post.slug);
    const { readingTimes, coverVariants, localizedCoverVariants, ...article } = await json(`public${item.contentUrl}`);
    if (article.figures) article.figures = article.figures.map(({ variants, ...figure }) => figure);
    assert.deepEqual(article, JSON.parse(JSON.stringify(post)), post.slug);
  }
});

test('all twelve language lists load no article or search payload on first view', async () => {
  for (const language of ['en', 'zh-CN', ...blogLanguages]) {
    await withPage(localizedPath('/blog/', language), async (window, requests) => {
      const grid = window.document.querySelector('[data-blog-grid]');
      await window.eval(code);
      assert.deepEqual(requests, [], language);
      assert.equal(window.document.querySelector('[data-blog-grid]'), grid, language);
      assert.equal(grid.querySelectorAll('.blog-card').length, 12, language);
    });
  }
});

test('all twelve language articles load only their own payload and preserve the static DOM', async () => {
  const slug = localizedBlogArticles[0].slug;
  const item = index.blogPosts.find((post) => post.slug === slug);
  for (const language of ['en', 'zh-CN', ...blogLanguages]) {
    await withPage(localizedPath(`/blog/${slug}/`, language), async (window, requests) => {
      const article = window.document.querySelector('.blog-article-content');
      const before = article.textContent;
      await window.eval(code);
      assert.deepEqual(requests, [item.contentUrl], language);
      assert.equal(window.document.querySelector('.blog-article-content'), article, language);
      assert.equal(article.textContent.replace(/\s+/g, ' '), before.replace(/\s+/g, ' '), language);
      assert.equal(window.document.documentElement.lang, language);
      const cover = window.document.querySelector('.blog-article-cover');
      const shareImage = new URL(articleShareImage(cover.dataset.shareImage), window.location.href).href;
      assert.equal(window.document.querySelector('meta[property="og:image"]').content, shareImage, language);
    });
  }
});

test('preserved calculators remain interactive in every language', async () => {
  for (const language of ['en', 'zh-CN', ...blogLanguages]) {
    await withPage(localizedPath('/blog/read-creator-engagement-data/', language), async (window) => {
      await window.eval(code);
      const tool = window.document.querySelector('[data-blog-tool]');
      const values = { likes: 100, comments: 0, saves: 0, shares: 0, followers: 1000, views: 2000 };
      for (const [name, value] of Object.entries(values)) tool.querySelector(`[name="${name}"]`).value = String(value);
      const input = tool.querySelector('input');
      input.dispatchEvent(new window.Event('input', { bubbles: true }));
      assert.deepEqual([...tool.querySelectorAll('[data-blog-tool-result] strong')].map((element) => element.textContent), ['10.00%', '5.00%'], language);
      input.value = '';
      input.dispatchEvent(new window.Event('input', { bubbles: true }));
      assert.equal(tool.querySelector('[data-blog-tool-result] strong').textContent, '—', language);
    });
  }
});

test('pagination, tag filters, and first-use search work without preloading bodies', async () => {
  await withPage('/blog/', async (window, requests) => {
    await window.eval(code);
    window.document.querySelector('[data-blog-page="2"]').click();
    assert.equal(window.location.pathname, '/blog/page/2/');
    assert.deepEqual(requests, []);
    const tag = window.document.querySelector('[data-blog-tag]');
    tag.click();
    assert.equal(tag.getAttribute('aria-pressed'), 'true');
    tag.click();
    const search = window.document.querySelector('[data-blog-search]');
    const readData = window.__quickkolReadBlogData;
    let loaded;
    const searchLoaded = new Promise((resolve) => { loaded = resolve; });
    window.__quickkolReadBlogData = async (url) => { const result = await readData(url); loaded(); return result; };
    search.value = 'campaign';
    search.dispatchEvent(new window.Event('input', { bubbles: true }));
    await searchLoaded;
    await setImmediate();
    assert.deepEqual(requests, [index.searchUrls.en]);
    assert.equal(window.document.querySelector('.blog-results').hasAttribute('aria-busy'), false);
    const firstCount = window.document.querySelector('[data-blog-count]').textContent;
    search.value = 'zzzz_no_matching_article';
    search.dispatchEvent(new window.Event('input', { bubbles: true }));
    await setImmediate();
    assert.ok(window.document.querySelector('.blog-empty'));
    assert.notEqual(window.document.querySelector('[data-blog-count]').textContent, firstCount);
    assert.deepEqual(requests, [index.searchUrls.en], 'Search index is reused');
  });
});

test('failed article loading leaves the complete static article readable', async () => {
  await withPage(`/blog/${blogPosts[0].slug}/`, async (window) => {
    const article = window.document.querySelector('.blog-article-content');
    window.__quickkolReadBlogData = async () => { throw new Error('offline'); };
    await assert.rejects(window.eval(code), /offline/);
    assert.equal(window.document.querySelector('.blog-article-content'), article);
    assert.ok(article.textContent.length > 1000);
  });
});

test('full-text searches preserve body matches in every supported language', async () => {
  const slug = localizedBlogArticles[0].slug;
  for (const language of ['en', 'zh-CN', ...blogLanguages]) {
    const corpus = await json(`public${index.searchUrls[language]}`);
    const post = blogPosts.find((post) => post.slug === slug);
    const catalog = blogLanguages.includes(language) ? await json(`src/locales/${language}.json`) : {};
    const text = language === 'zh-CN' ? post.sections[0][1][0] : catalog[post.sections[0][1][1]] || post.sections[0][1][1];
    const query = text.split(/\s+/).slice(0, 3).join(' ').slice(0, 60).toLocaleLowerCase();
    const terms = query.split(/\s+/).filter(Boolean);
    const expected = Object.values(corpus).filter((content) => terms.every((term) => content.includes(term))).length;
    assert.ok(expected > 0, language);
    await withPage(`${localizedPath('/blog/', language)}?q=${encodeURIComponent(query)}`, async (window, requests) => {
      await window.eval(code);
      assert.deepEqual(requests, [index.searchUrls[language]], language);
      const links = [...window.document.querySelectorAll('.blog-card')];
      assert.equal(links.length, Math.min(12, expected), language);
      for (const link of links) {
        const target = routePath(new URL(link.href).pathname).split('/')[2];
        assert.ok(terms.every((term) => corpus[target].includes(term)), language);
      }
    });
  }
});
