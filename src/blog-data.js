import index from './generated/blog-index.json';

export const { blogPosts, blogTopics } = index;
const requests = new Map();

async function readData(url) {
  if (!requests.has(url)) requests.set(url, (async () => {
    if (typeof globalThis.__quickkolReadBlogData === 'function') return globalThis.__quickkolReadBlogData(url);
    const response = await fetch(url);
    if (!response.ok) throw new Error(`Unable to load blog data: ${response.status}`);
    return response.json();
  })().catch((error) => { requests.delete(url); throw error; }));
  return requests.get(url);
}

export function loadBlogPost(post) {
  return readData(post.contentUrl);
}

export function loadBlogSearch(locale) {
  return readData(index.searchUrls[locale]);
}
