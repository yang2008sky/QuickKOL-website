import test from 'node:test';
import assert from 'node:assert/strict';
import { Window } from 'happy-dom';
import { createIdentityRecord, normalizeIdentityProfile, identityRecordText, renderIdentityChecker, initIdentityChecker, trackIdentityEvent } from '../src/blog-instagram-identity-checker.js';
import { semrushBatchFourPosts } from '../src/blog-semrush-b4-posts.js';

const candidate = overrides => ({oldUsername:'@old.creator',oldUrl:'https://instagram.com/old.creator/',newUsername:'new.creator',newUrl:'https://www.instagram.com/new.creator/',observationDate:'2026-10-23',discoveryDate:'2026-12-03',evidence:['website','content'],evidenceSources:'https://creator.example/links — observed 2026-12-03',notes:'Official public cross-link; human review required.',status:'confirmed',...overrides});
test('profile validation rejects off-platform, deceptive and non-profile URLs',()=>{
  assert.equal(normalizeIdentityProfile('https://instagram.com/New.Creator/'),'https://www.instagram.com/new.creator/');
  for (const url of ['http://instagram.com/name','https://instagram.com.evil.test/name','https://instagram.com@evil.test/name','https://evil.test@instagram.com/name','javascript:alert(1)','https://www.instagram.com/p/abc/','https://www.instagram.com/reel/abc/','https://instagram.com/name?redirect=evil','https://instagram.com/name#test','https://instagram.com/name//other','https://instagram.com/%6eame','https://instagram.com/name:443','https://instagram.com/.name']) assert.throws(()=>normalizeIdentityProfile(url),url);
});
test('confirmed requires traceable direct evidence and a complete candidate; no inferred status',()=>{
  const result=createIdentityRecord(candidate());assert.ok(result.record);assert.equal(result.record.status,'confirmed');assert.equal(result.record.oldUsername,'old.creator');
  for (const evidence of [[],['similarity'],['content'],['similarity','content']]) assert.ok(createIdentityRecord(candidate({evidence})).errors.evidence);
  assert.ok(createIdentityRecord(candidate({evidenceSources:''})).errors.evidenceSources);
  assert.ok(createIdentityRecord(candidate({newUsername:'',newUrl:''})).errors.newUrl);
  const possible=createIdentityRecord(candidate({status:'possible',evidence:['similarity'],evidenceSources:''}));assert.ok(possible.record);assert.equal(possible.record.status,'possible');
});
test('unresolved statuses allow no candidate and preserve missing values, never fabricate a match',()=>{
  for(const status of ['not-found','awaiting-confirmation']) {
    const {record}=createIdentityRecord(candidate({status,newUsername:'',newUrl:'',evidence:[],evidenceSources:''}));assert.ok(record);assert.equal(record.newUsername,'');assert.equal(record.newUrl,'');
    assert.match(identityRecordText(record,'en'),/Not recorded/);
  }
  assert.ok(createIdentityRecord(candidate({status:'safe'})).errors.status);
});
test('invalid usernames, mismatched URLs, impossible dates and excessive notes are rejected',()=>{
  for(const oldUsername of ['', 'full name', 'x'.repeat(31),'https://instagram.com/name','a..b','a.','<script>']) assert.ok(createIdentityRecord(candidate({oldUsername})).errors.oldUsername);
  assert.ok(createIdentityRecord(candidate({newUrl:'https://instagram.com/different/'})).errors.newUrl);
  assert.ok(createIdentityRecord(candidate({oldUrl:'https://instagram.com/other/'})).errors.oldUrl);
  assert.ok(createIdentityRecord(candidate({discoveryDate:'2026-02-30'})).errors.discoveryDate);
  assert.ok(createIdentityRecord(candidate({notes:'x'.repeat(2001)})).errors.notes);
});
test('date controls follow article language instead of the browser-native date UI',async()=>{
  for(const locale of ['en','zh-CN']){
    const w=new Window();try{
      w.document.body.innerHTML=renderIdentityChecker(locale);
      for(const name of ['observationDate','discoveryDate']){
        const input=w.document.querySelector('[name="'+name+'"]');
        assert.equal(input.type,'text');assert.equal(input.placeholder,locale==='en'?'YYYY-MM-DD':'年-月-日');
      }
    }finally{await w.happyDOM.close();}
  }
  const {record}=createIdentityRecord(candidate({observationDate:'20240229',discoveryDate:'20261203'}));
  assert.equal(record.observationDate,'2024-02-29');assert.equal(record.discoveryDate,'2026-12-03');
  for(const date of ['20260229','2026-02-30','20261301','2026/12/03','abc'])assert.ok(createIdentityRecord(candidate({discoveryDate:date})).errors.discoveryDate);
});
test('analytics constructs a fixed allowlist and discards all free-text inputs',()=>{
  const events=[];const target={gtag:(...args)=>events.push(args)};
  trackIdentityEvent(target,'identity_checker_completed',{locale:'zh-CN',status:'confirmed',oldUsername:'secret',notes:'secret',url:'secret',cta_location:'secret'});
  assert.deepEqual(events,[['event','identity_checker_completed',{article_language:'zh-CN',tool_name:'instagram_account_identity_checker',verification_status:'confirmed'}]]);
  trackIdentityEvent(target,'quickkol_cta_clicked',{locale:'en',status:'secret'});
  assert.deepEqual(events[1][2],{article_language:'en',tool_name:'instagram_account_identity_checker',cta_location:'verified_account_next_step'});
  trackIdentityEvent(target,'unknown_event',{notes:'secret'});assert.equal(events.length,2);
  assert.doesNotThrow(()=>trackIdentityEvent({},'identity_checker_started'));
});
for(const locale of ['en','zh-CN']) test('local worksheet generates, copies, invalidates and resets in '+locale,async()=>{
  const w=new Window({url:'https://www.quickkol.com/blog/lookup-instagram-user-renamed-account/'});
  try {
    w.document.body.innerHTML=renderIdentityChecker(locale);const copied=[],events=[];
    Object.defineProperty(w.navigator,'clipboard',{value:{writeText:async value=>copied.push(value)},configurable:true});
    w.gtag=(...args)=>events.push(args);w.fetch=()=>{throw new Error('Unexpected network request');};w.navigator.sendBeacon=()=>{throw new Error('Unexpected beacon');};
    initIdentityChecker(w.document.body,locale);const root=w.document.querySelector('[data-identity-checker]');
    const fill=(name,value)=>{const el=root.querySelector('[name="'+name+'"]');el.value=value;el.dispatchEvent(new w.Event('input',{bubbles:true}));};
    const click=action=>root.querySelector('[data-identity-action="'+action+'"]').click();
    for(const [name,value]of Object.entries(candidate())) if(name!=='evidence')fill(name,value);
    root.querySelector('[value="website"]').checked=true;root.querySelector('[value="content"]').checked=true;
    fill('notes','<img src=x onerror=alert(1)>');click('generate');
    assert.equal(root.querySelector('#identity-record').hidden,false);assert.equal(root.querySelector('[data-identity-record] img'),null);assert.ok(root.querySelector('[data-identity-record]').textContent.includes('<img src=x onerror=alert(1)>'));
    click('copy');await new Promise(resolve=>setTimeout(resolve,0));assert.equal(copied.length,1);assert.ok(copied[0].includes('@old.creator'));assert.ok(copied[0].includes('@new.creator'));
    assert.equal(events.filter(e=>e[1]==='identity_checker_started').length,1);assert.equal(events.filter(e=>e[1]==='identity_record_copied').length,1);
    assert.ok(events.every(e=>!JSON.stringify(e).includes('old.creator')&&!JSON.stringify(e).includes('<img')));
    fill('newUsername','changed.creator');assert.equal(root.querySelector('#identity-record').hidden,true);
    click('reset');assert.equal(root.querySelector('[name="oldUsername"]').value,'');assert.equal(root.querySelector('[name="status"]').value,'awaiting-confirmation');assert.equal(root.querySelectorAll('input:checked').length,0);assert.equal(root.querySelector('#identity-record').hidden,true);assert.equal(root.querySelector('[data-identity-record]').textContent,'');
  } finally {await w.happyDOM.close();}
});
test('clipboard denial provides a manual-copy fallback without falsely reporting success',async()=>{
  const w=new Window();try {
    w.document.body.innerHTML=renderIdentityChecker('en');Object.defineProperty(w.navigator,'clipboard',{value:{writeText:async()=>{throw new Error('Denied');}}});const events=[];w.gtag=(...args)=>events.push(args);initIdentityChecker(w.document.body,'en');
    for(const [key,value]of Object.entries(candidate())) {const el=w.document.querySelector('[name="'+key+'"]');if(el&&key!=='evidence')el.value=value;}
    w.document.querySelector('[value="website"]').checked=true;w.document.querySelector('[data-identity-action="generate"]').click();w.document.querySelector('[data-identity-action="copy"]').click();await new Promise(resolve=>setTimeout(resolve,0));
    assert.equal(w.document.querySelector('[data-identity-copy-fallback]').hidden,false);assert.match(w.document.querySelector('[data-identity-copy-fallback] textarea').value,/@old.creator/);assert.equal(events.filter(e=>e[1]==='identity_record_copied').length,0);
  } finally {await w.happyDOM.close();}
});
test('the existing article retains identity, publication date and existing links',()=>{
  const post=semrushBatchFourPosts.find(p=>p.slug==='lookup-instagram-user-renamed-account');
  assert.equal(post.date,'2026-10-23');assert.equal(post.primaryKeyword,'lookup instagram user');assert.equal(post.cover,'semrush-b4-08.jpg');assert.equal(post.updatedDate,'2026-12-03');assert.equal(post.deepDive.filter(p=>p.identityPart==='method').length,6);assert.equal(post.deepDive.filter(p=>p.identityPart==='faq').length,6);
  for(const slug of ['influencer-finder-tool-account-identity','instagram-follower-check-minimum-evidence-request','follower-checker-account-output-contract'])assert.ok(post.internalLinks.some(link=>link.url.includes(slug)));
  assert.equal(post.cta.href,'https://app.quickkol.com/');assert.equal(post.tool.kind,'instagram-identity-checker');
});
