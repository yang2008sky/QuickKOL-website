import test from 'node:test';
import assert from 'node:assert/strict';
import { readFile, access } from 'node:fs/promises';
import { Window } from 'happy-dom';
import { novemberThirtiethPosts as posts } from '../src/blog-november-thirtieth.js';
import { novemberThirtiethPosts as original } from '../outputs/blog/seo-creator-marketing-2026-11-30/original-posts.js';
import { blogPosts } from '../src/blog-registry.js';
import { articleShareImage } from '../src/seo.js';
import { BLOG_PAGE_SIZE, blogPagePath } from '../src/blog-pagination.js';

test('all eight handed-off articles retain their bilingual content and sources', () => {
  assert.equal(posts.length, 8);
  const handedOffSlugs = new Set(posts.map((post) => post.slug));
  assert.deepEqual(blogPosts.filter((post) => handedOffSlugs.has(post.slug)).map((post) => post.slug), posts.map((post) => post.slug));
  for (const post of posts) {
    const before = original.find((item) => item.slug === post.slug);
    for (const key of ['title', 'summary', 'metaDescription', 'answer', 'sections', 'deepDive', 'sources', 'internalLinks', 'date', 'updatedDate']) {
      assert.deepEqual(post[key], before[key], `${post.slug}: ${key}`);
    }
    assert.equal(blogPosts.filter((item) => item.slug === post.slug).length, 1);
  }
});

test('all sixteen new static pages have substantive localized figures, matching covers and useful links', async () => {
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
        const cover = document.querySelector('.blog-article-cover');
        const coverFile = post.coverFiles?.[locale] || post.cover;
        assert.equal(cover.dataset.shareImage, `/assets/blog/${coverFile}`, path);
        assert.ok(cover.getAttribute('srcset').includes(coverFile.replace(/\.[^.]+$/, '')), path);
        assert.equal(document.querySelector('meta[property="og:image"]').content, new URL(articleShareImage(`/assets/blog/${coverFile}`), window.location.href).href, path);
        await access(`dist/assets/blog/${coverFile}`);
        const page = Math.floor(blogPosts.findIndex(item => item.slug === post.slug) / BLOG_PAGE_SIZE) + 1;
        const list = await readFile(`dist${prefix}${blogPagePath(page)}index.html`, 'utf8');
        assert.ok(list.includes(coverFile.replace(/\.[^.]+$/, '')), `${path}: localized list cover`);
        assert.equal(document.querySelector('.is-compact'), null, path);
        assert.equal(document.querySelectorAll('.blog-comparison-figure, .blog-inline-figure').length, post.figures.length, path);
        for (const figure of post.figures) {
          const section = document.getElementById(`section-${figure.afterSection}`);
          if (figure.kind === 'comparison-table') {
            const table = section.querySelector('.blog-comparison-figure.is-detailed table');
            assert.ok(table, path);
            assert.equal(table.querySelectorAll('tbody tr').length, figure.rows.length, path);
            assert.deepEqual([...table.querySelectorAll('thead th')].map((cell) => cell.textContent), figure.headers.map((pair) => pair[index]), path);
            assert.deepEqual([...table.querySelectorAll('tbody tr')].map((row) => [...row.children].map((cell) => cell.textContent)), figure.rows.map((row) => row.map((pair) => pair[index])), path);
          } else {
            const image = section.querySelector('.blog-inline-figure img');
            assert.equal(image.alt, figure.alt[index], path);
            assert.ok(image.getAttribute('srcset'), path);
            await access(`dist${new URL(image.src).pathname}`);
            assert.equal(section.querySelector('figcaption').textContent, figure.caption[index], path);
          }
        }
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
