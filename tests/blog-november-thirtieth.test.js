import test from 'node:test';
import assert from 'node:assert/strict';
import { readFile, access } from 'node:fs/promises';
import { Window } from 'happy-dom';
import { novemberThirtiethPosts as posts } from '../src/blog-november-thirtieth.js';
import { novemberThirtiethPosts as original } from '../outputs/blog/seo-creator-marketing-2026-11-30/original-posts.js';
import { blogPosts } from '../src/blog-registry.js';

test('all eight handed-off articles retain their bilingual content and sources', () => {
  assert.equal(posts.length, 8);
  assert.equal(blogPosts.length, 720);
  assert.deepEqual(blogPosts.slice(0, 8).map((post) => post.slug), posts.map((post) => post.slug));
  for (const post of posts) {
    const before = original.find((item) => item.slug === post.slug);
    for (const key of ['title', 'summary', 'metaDescription', 'answer', 'sections', 'deepDive', 'sources', 'internalLinks', 'date', 'updatedDate']) {
      assert.deepEqual(post[key], before[key], `${post.slug}: ${key}`);
    }
    assert.equal(blogPosts.filter((item) => item.slug === post.slug).length, 1);
  }
});

test('all sixteen new static pages have localized figures, original share images and useful links', async () => {
  const sitemap = await readFile('dist/sitemap.xml', 'utf8');
  for (const post of posts) {
    for (const [index, prefix, locale] of [[0, '/zh', 'zh-CN'], [1, '', 'en']]) {
      const path = `${prefix}/blog/${post.slug}/`;
      const window = new Window({ url: `https://www.quickkol.com${path}` });
      try {
        window.document.write(await readFile(`dist${path}index.html`, 'utf8'));
        const document = window.document;
        assert.equal(document.querySelector('h1').textContent, post.title[index], path);
        assert.equal(document.documentElement.lang, locale, path);
        assert.ok(document.querySelector('article.blog-reading-v11'), path);
        assert.ok(sitemap.includes(`https://www.quickkol.com${path}`), path);
        assert.equal(document.querySelector('.blog-article-cover').dataset.shareImage, `/assets/blog/${post.cover}`, path);
        assert.ok(document.querySelector('.blog-article-cover').getAttribute('srcset'), path);
        const figure = document.querySelector('.blog-inline-figure img');
        assert.ok(figure.src.endsWith(index === 0 ? '.zh.svg' : '.en.svg'), path);
        assert.equal(figure.height, 960, path);
        await access(`dist${new URL(figure.src).pathname}`);
        const links = [...document.querySelectorAll('.blog-article-content section p a')];
        for (const internal of post.internalLinks) {
          const href = `${prefix}${internal.url}`;
          assert.ok(links.some((link) => link.getAttribute('href') === href), `${path}: ${href}`);
          const target = new URL(href, window.location.href);
          const targetWindow = new Window();
          try {
            targetWindow.document.write(await readFile(`dist${target.pathname}index.html`, 'utf8'));
            assert.ok(!target.hash || targetWindow.document.getElementById(target.hash.slice(1)), `${path}: missing anchor ${href}`);
          } finally { await targetWindow.happyDOM.close(); }
        }
      } finally { await window.happyDOM.close(); }
    }
  }
});
