import test from 'node:test';
import assert from 'node:assert/strict';
import {readFile,access} from 'node:fs/promises';
import {Window} from 'happy-dom';
import {decemberFirstPosts as posts} from '../src/blog-december-first.js';
import {decemberFirstPosts as original} from '../outputs/blog/seo-creator-marketing-2026-12-01/src/blog-december-first.js';
import {blogPosts} from '../src/blog-registry.js';
import {articleShareImage} from '../src/seo.js';

test('all nine delivered articles retain their original bilingual content and adapt only site presentation fields',()=>{
 assert.equal(posts.length,9);const offset=blogPosts.findIndex(p=>p.slug===posts[0].slug);assert.ok(offset>=0);assert.deepEqual(blogPosts.slice(offset,offset+9).map(p=>p.slug),posts.map(p=>p.slug));
 for(const p of posts){const before=original.find(x=>x.slug===p.slug);
  for(const key of Object.keys(before).filter(k=>!['readingStyle','figures','table'].includes(k)))assert.deepEqual(p[key],before[key],`${p.slug}: ${key}`);
  assert.equal(p.readingStyle,'v1.1');assert.equal(blogPosts.filter(x=>x.slug===p.slug).length,1);
  if(before.table){const table=p.figures.find(f=>f.kind==='comparison-table');for(const key of ['title','headers','rows','afterSection'])assert.deepEqual(table[key],before.table[key]);assert.deepEqual(table.caption,before.table.note);}
 }
});

test('all eighteen new pages ship complete localized text, citations, responsive pictures and early overview tables',async()=>{
 const sitemap=await readFile('dist/sitemap.xml','utf8');
 for(const p of posts)for(const [i,prefix,locale] of [[0,'/zh','zh-CN'],[1,'','en']]){
  const path=`${prefix}/blog/${p.slug}/`;const win=new Window({url:'https://www.quickkol.com'+path});
  try{win.document.write(await readFile(`dist${path}index.html`,'utf8'));const d=win.document;
   assert.equal(d.documentElement.lang,locale);assert.equal(d.querySelector('h1').textContent,p.title[i]);assert.ok(d.querySelector('article.blog-reading-v11'));assert.ok(sitemap.includes('https://www.quickkol.com'+path));
   assert.equal(d.querySelector('link[rel="canonical"]').href,'https://www.quickkol.com'+path);
   for(const [index,[heading,body]] of p.sections.entries()){const s=d.querySelector('#section-'+(index+1));assert.equal(s.querySelector('h2').textContent,heading[i]);assert.ok(s.textContent.replace(/[↗\s]/g,'').includes(body[i].replace(/\s/g,'')),path);}
   const cover=p.coverFiles?.[locale]||p.cover;assert.equal(d.querySelector('.blog-article-cover').dataset.shareImage,'/assets/blog/'+cover);assert.ok(d.querySelector('.blog-article-cover').getAttribute('srcset'));assert.equal(d.querySelector('meta[property="og:image"]').content,'https://www.quickkol.com'+articleShareImage('/assets/blog/'+cover));await access('dist/assets/blog/'+cover);
   for(const f of p.figures){const section=d.querySelector('#section-'+f.afterSection);
    if(f.file){const img=section.querySelector('.blog-inline-figure img');assert.equal(img.alt,f.alt[i]);assert.equal(img.height,f.height);assert.ok(img.getAttribute('srcset'));await access('dist'+new URL(img.src).pathname);}
    else{const table=section.querySelector('.blog-comparison-figure.is-detailed table');assert.ok(table);assert.deepEqual([...table.querySelectorAll('tbody tr')].map(r=>[...r.children].map(c=>c.textContent)),f.rows.map(r=>r.map(pair=>pair[i])));}
   }
   for(const l of p.internalLinks){const link=d.querySelector(`section p a[href="${prefix}${l.url}"]`);assert.ok(link,`${path}: ${l.url}`);const [target,hash]=l.url.split('#');const tw=new Window();try{tw.document.write(await readFile('dist'+prefix+target+'index.html','utf8'));assert.ok(!hash||tw.document.getElementById(hash));}finally{await tw.happyDOM.close();}}
   const sources=[...d.querySelectorAll('.blog-article-content section p a.is-external')].map(a=>a.href);assert.ok(new Set(sources).size>=2,path);
   const schema=JSON.parse(d.querySelector('script[data-blog-structured]').textContent);assert.equal(schema.inLanguage,locale);assert.equal(schema.datePublished,p.date);
  }finally{await win.happyDOM.close();}
 }
});
