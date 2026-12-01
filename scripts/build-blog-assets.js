import { createHash } from 'node:crypto';
import { access, mkdir, readFile, readdir, unlink, writeFile } from 'node:fs/promises';
import { basename, extname } from 'node:path';
import { fileURLToPath } from 'node:url';
import sharp from 'sharp';
import { blogPosts, blogTopics } from '../src/blog-registry.js';
import { blogLanguages, localizedBlogArticles } from '../src/blog-localization-manifest.js';

const publicRoot = new URL('../public/', import.meta.url);
const dataRoot = new URL('assets/blog-data/', publicRoot);
const imageRoot = new URL('assets/blog/optimized/', publicRoot);
const generatedRoot = new URL('../src/generated/', import.meta.url);
const digest = (value) => createHash('sha256').update(value).digest('hex').slice(0, 12);

export async function generateBlogAssets() {
  await Promise.all([dataRoot, imageRoot, generatedRoot].map((directory) => mkdir(directory, { recursive: true })));
  const images = new Map();
  const imageFiles = new Set();
  const dataFiles = new Set();
  const files = [...new Set(blogPosts.flatMap((post) => [post.cover, ...Object.values(post.coverFiles || {}), ...(post.figures || []).flatMap((figure) => [figure.file, ...Object.values(figure.files || {})])]).filter((file) => file && /\.(jpe?g|png|webp)$/i.test(file)))];
  // Bound image work; reuse content-addressed outputs on subsequent builds.
  const pending = [...files];
  await Promise.all(Array.from({ length: 4 }, async () => {
    while (pending.length) {
      const file = pending.shift();
      const source = await readFile(new URL(`assets/blog/${file}`, publicRoot));
      const metadata = await sharp(source).metadata();
      const hash = digest(Buffer.concat([Buffer.from('webp-q82-v1'), source]));
      const widths = [...new Set([480, 768, 1280].map((width) => Math.min(width, metadata.width)))];
      const variants = [];
      for (const width of widths) {
        const name = `${basename(file, extname(file))}-${hash}-${width}.webp`;
        const target = new URL(name, imageRoot);
        try { await access(target); }
        catch { await sharp(source).resize({ width }).webp({ quality: 82 }).toFile(fileURLToPath(target)); }
        imageFiles.add(name);
        variants.push({ src: `/assets/blog/optimized/${name}`, width });
      }
      images.set(file, variants);
    }
  }));

  const writeData = async (name, value) => {
    const json = JSON.stringify(value);
    const filename = `${name}-${digest(json)}.json`;
    await writeFile(new URL(filename, dataRoot), json);
    dataFiles.add(filename);
    return `/assets/blog-data/${filename}`;
  };
  const textBody = (post, text) => [
    text(post.summary), text(post.answer),
    ...post.sections.flatMap(([heading, body]) => [text(heading), text(body)]),
    ...(post.deepDive || []).flatMap(({ heading, body }) => [text(heading), text(body)]),
    ...(post.table?.rows || []).flatMap((row) => row.map(text)),
  ].join(' ');
  const index = [];
  for (const post of blogPosts) {
    const readingTimes = Object.fromEntries(['en', 'zh-CN'].map((locale) => {
      const body = textBody(post, (pair) => pair[locale === 'zh-CN' ? 0 : 1]);
      return [locale, Math.max(1, Math.ceil(locale === 'zh-CN' ? body.length / 300 : body.split(/\s+/).length / 200))];
    }));
    const coverVariants = images.get(post.cover);
    const localizedCoverVariants = post.coverFiles ? Object.fromEntries(Object.entries(post.coverFiles).map(([locale, file]) => [locale, images.get(file)])) : undefined;
    const article = { ...post, readingTimes, coverVariants, localizedCoverVariants, figures: post.figures?.map((figure) => ({
      ...figure,
      variants: Object.fromEntries([figure.file, ...Object.values(figure.files || {})].filter((file) => images.has(file)).map((file) => [file, images.get(file)])),
    })) };
    const contentUrl = await writeData(post.slug, article);
    const { slug, title, summary, topic, tags, cover, coverAlt, coverFiles, date } = post;
    index.push({ slug, title, summary, topic, tags, cover, coverAlt, coverFiles, date, readingTimes, coverVariants, localizedCoverVariants, contentUrl });
  }

  const searchUrls = {};
  const translated = new Set(localizedBlogArticles.map(({ slug }) => slug));
  for (const language of ['en', 'zh-CN', ...blogLanguages]) {
    const catalog = blogLanguages.includes(language) ? JSON.parse(await readFile(new URL(`../src/locales/${language}.json`, import.meta.url), 'utf8')) : {};
    const posts = blogLanguages.includes(language) ? blogPosts.filter(({ slug }) => translated.has(slug)) : blogPosts;
    const text = (pair) => language === 'zh-CN' ? pair[0] : catalog[pair[1]] || pair[1];
    // Preserve the existing full-text search, including the original bilingual fields.
    const search = Object.fromEntries(posts.map((post) => [post.slug, (JSON.stringify(post) + ' ' + [text(post.title), text(post.summary), ...post.sections.flatMap(([heading, body]) => [text(heading), text(body)])].join(' ')).toLocaleLowerCase()]));
    searchUrls[language] = await writeData(`search-${language}`, search);
  }
  await writeFile(new URL('blog-index.json', generatedRoot), JSON.stringify({ blogPosts: index, blogTopics, searchUrls }));
  for (const [directory, keep] of [[dataRoot, dataFiles], [imageRoot, imageFiles]]) {
    for (const name of await readdir(directory)) if (!keep.has(name)) await unlink(new URL(name, directory));
  }
  console.log(`Generated ${index.length} individual articles, ${Object.keys(searchUrls).length} search indexes and ${imageFiles.size} responsive images.`);
}
