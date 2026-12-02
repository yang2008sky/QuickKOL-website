import test from 'node:test';
import assert from 'node:assert/strict';
import {readFile, access} from 'node:fs/promises';
import {build} from 'esbuild';
import {Window} from 'happy-dom';
import {gtaSixPosts} from '../src/blog-gta-six.js';
import {blogLanguages} from '../src/blog-localization-manifest.js';
import {articleSourceKeys} from '../scripts/localization-data.js';
import {localizedPath} from '../src/localized-paths.js';
const post=gtaSixPosts[0];
const bundle=await build({stdin:{contents:"export {setPageLocale,loadLocale} from './src/i18n.js'; export {renderResearchChart,selectResearchMetric} from './src/blog-research-chart.js';export {renderGtaNicheExplorer,selectGtaNicheMode} from './src/blog-niche-explorer.js';",resolveDir:process.cwd()},bundle:true,write:false,format:'iife',globalName:'charts',loader:{'.css':'empty'}});

test('the GTA 6 article has complete translated text, reciprocal SEO and contextual citations in all twelve languages',async()=>{
 for(const locale of ['en','zh-CN',...blogLanguages]){
  const path=localizedPath(`/blog/${post.slug}/`,locale);
  const catalog=blogLanguages.includes(locale)?JSON.parse(await readFile(`src/locales/${locale}.json`,'utf8')):{};
  const text=pair=>locale==='zh-CN'?pair[0]:catalog[pair[1]]||pair[1];
  if(blogLanguages.includes(locale))for(const key of articleSourceKeys(post))assert.ok(catalog[key],`${locale}: ${key.slice(0,70)}`);
  const win=new Window();
  try{
   win.document.write(await readFile(`dist${path}index.html`,'utf8'));const doc=win.document;
   assert.equal(doc.documentElement.lang,locale);
   assert.equal(doc.querySelector('h1').textContent,text(post.title));
   assert.equal(doc.querySelector('meta[name="description"]').content,text(post.metaDescription));
   assert.equal(doc.querySelector('link[rel="canonical"]').href,'https://www.quickkol.com'+path);
   assert.equal(doc.querySelectorAll('link[hreflang]').length,13);
   for(const [index,[heading,body]] of post.sections.entries()){
    const section=doc.querySelector(`#section-${index+1}`);
    assert.equal(section.querySelector('h2').textContent,text(heading));
    for(const paragraph of text(body).split('\n\n'))assert.ok(section.textContent.replace(/[↗\s]/g,'').includes(paragraph.replace(/\s/g,'')),`${locale}: missing translated paragraph`);
   }
   for(const link of post.internalLinks){const href=localizedPath(link.url,locale);assert.ok(doc.querySelector(`section p a[href="${href}"]`),`${locale}: missing context link ${href}`);await access(`dist${href.split('#')[0]}index.html`);}
   assert.ok(doc.querySelectorAll('.blog-article-content a[href="https://influencers.club/research/gta-6/"]').length>=8,locale);
   assert.equal(doc.querySelectorAll('[data-research-chart]').length,2);
   assert.equal(doc.querySelectorAll('.research-chart-data tbody tr').length,10);
   const schema=JSON.parse(doc.querySelector('script[data-blog-structured]').textContent);assert.equal(schema.inLanguage,locale);
  }finally{await win.happyDOM.close();}
 }
});

test('localized chart controls retain their language after metric and denominator changes',async()=>{
 for(const locale of blogLanguages){
  const catalog=JSON.parse(await readFile(`src/locales/${locale}.json`,'utf8'));
  const win=new Window({settings:{enableJavaScriptEvaluation:true}});
  try{
   win.__quickkolLoadLocale=async()=>({strings:catalog});win.eval(bundle.outputFiles[0].text);
   await win.charts.loadLocale(locale);win.charts.setPageLocale(locale);
   win.document.body.innerHTML=win.charts.renderGtaNicheExplorer(locale)+win.charts.renderResearchChart(post.figures.find(f=>f.kind==='research-chart'),locale);
   const niche=win.document.querySelector('[data-niche-explorer]');assert.equal(niche.dataset.locale,locale);
   win.charts.selectGtaNicheMode(niche.querySelector('[data-niche-mode="all"]'));
   assert.ok(niche.textContent.includes(catalog['Known non-gaming']),locale);
   assert.ok(niche.textContent.includes('31%'));
   const chart=win.document.querySelector('[data-research-chart]');const button=chart.querySelector('[data-research-metric="creators"]');
   win.charts.selectResearchMetric(button);
   assert.equal(chart.querySelector('[data-research-scope]').textContent,catalog['Creators']);
   assert.ok(!chart.querySelector('[data-research-output]').textContent.includes('≥'));
   assert.equal(chart.querySelector('summary').textContent,catalog['View data table']);
  }finally{await win.happyDOM.close();}
 }
});
