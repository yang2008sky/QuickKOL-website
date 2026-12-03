// Local evidence worksheet. No network, API, account access or persistence.
export const identityEvidence = [
  {key:'website',label:['创作者的官方网站链接到新主页。', "The creator's official website links to the new profile."],direct:true},
  {key:'social',label:['另一个已建立身份的社交账号链接到新主页。','Another established social account links to the new profile.'],direct:true},
  {key:'confirmation',label:['创作者或已核实的代表确认了账号。','The creator or representative confirmed the account.'],direct:true},
  {key:'content',label:['近期公开内容与已知创作者的作品相符。', "Recent public content matches the known creator's work."],direct:false},
  {key:'business',label:['已有商务沟通支持这项身份关联。','Existing business communication supports the relationship.'],direct:true},
  {key:'similarity',label:['仅头像或显示名称看起来相似（弱证据）。','Only the profile image or display name appears similar (weak evidence).'],direct:false},
];
export const identityStatuses = [
  {key:'confirmed',label:['已确认','Confirmed'],next:['复核并更新相关创作者记录，保留证据来源和修订历史。','Review and update related creator records, retaining the evidence source and correction history.']},
  {key:'possible',label:['可能关联','Possible Relationship'],next:['保持新旧记录分离，取得更强证据后再决定是否关联。','Keep the old and new records separate until stronger evidence is available.']},
  {key:'not-found',label:['未找到','Not Found'],next:['保留旧记录，注明下一次搜索条件或需要补充的公开线索。','Preserve the old record and document the next search condition or missing public clue.']},
  {key:'awaiting-confirmation',label:['等待确认','Awaiting Confirmation'],next:['通过已经建立的公开商务联系路线，请求确认当前账号。','Use an established public business contact route to request confirmation.']},
];
const escape = value => String(value).replace(/[&<>"']/g, ch => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[ch]));
const pick = locale => pair => pair[locale === 'zh-CN' ? 0 : 1];
const clean = value => String(value ?? '').trim();
const validUsername = value => /^(?!\.)(?!.*\.\.)(?!.*\.$)[a-z0-9._]{1,30}$/i.test(value);
export function normalizeIdentityUsername(value) {
  return clean(value).replace(/^@/, '').toLowerCase();
}
export function normalizeIdentityProfile(value) {
  const url = new URL(clean(value));
  const parts = url.pathname.split('/').filter(Boolean);
  const reserved = ['p','reel','reels','tv','stories','explore','accounts','direct','about','legal','privacy','terms','web'];
  if (url.protocol !== 'https:' || !['instagram.com','www.instagram.com'].includes(url.hostname) || url.port || url.username || url.password || url.search || url.hash || parts.length !== 1 || !validUsername(parts[0]) || reserved.includes(parts[0].toLowerCase())) throw new Error('profile');
  return 'https://www.instagram.com/' + parts[0].toLowerCase() + '/';
}
function validDate(value) {
  if (!/^\d{4}-\d{2}-\d{2}$/.test(value)) return false;
  const date = new Date(value + 'T00:00:00Z');
  return Number.isFinite(date.getTime()) && date.toISOString().slice(0,10) === value;
}
function normalizeDate(value) {
  return /^\d{8}$/.test(value) ? value.slice(0,4)+'-'+value.slice(4,6)+'-'+value.slice(6,8) : value;
}
export function validateIdentityInput(input) {
  const data = Object.fromEntries(['oldUsername','oldUrl','observationDate','newUsername','newUrl','discoveryDate','evidenceSources','notes'].map(key => [key,clean(input[key])]));
  data.oldUsername = normalizeIdentityUsername(data.oldUsername);
  data.newUsername = normalizeIdentityUsername(data.newUsername);
  data.status = clean(input.status);
  data.evidence = identityEvidence.filter(item => Array.isArray(input.evidence) && input.evidence.includes(item.key)).map(item => item.key);
  const errors = {};
  if (!validUsername(data.oldUsername)) errors.oldUsername = 'username';
  if (data.newUsername && !validUsername(data.newUsername)) errors.newUsername = 'username';
  if (!identityStatuses.some(item => item.key === data.status)) errors.status = 'status';
  if (['confirmed','possible'].includes(data.status)) {
    if (!data.newUsername) errors.newUsername = 'candidate';
    if (!data.newUrl) errors.newUrl = 'candidate';
  }
  for (const [urlKey,userKey] of [['oldUrl','oldUsername'],['newUrl','newUsername']]) {
    if (!data[urlKey]) continue;
    try {
      data[urlKey] = normalizeIdentityProfile(data[urlKey]);
      if (!data[userKey]) errors[userKey] = 'username';
      else if (new URL(data[urlKey]).pathname.split('/')[1] !== data[userKey]) errors[urlKey] = 'mismatch';
    } catch { errors[urlKey] = 'profile'; }
  }
  for (const key of ['observationDate','discoveryDate']) {
    data[key]=normalizeDate(data[key]);
    if (data[key] && !validDate(data[key])) errors[key] = 'date';
  }
  for (const key of ['evidenceSources','notes']) if (data[key].length > 2000) errors[key] = 'length';
  if (data.status === 'confirmed') {
    if (!identityEvidence.some(item => item.direct && data.evidence.includes(item.key))) errors.evidence = 'strong';
    if (!data.evidenceSources) errors.evidenceSources = 'source';
  }
  return {data,errors};
}
export function createIdentityRecord(input) {
  const {data,errors} = validateIdentityInput(input);
  return {record:Object.keys(errors).length ? null : data, errors};
}
const recordFields = [
  ['oldUsername',['旧用户名','Old Username']],['oldUrl',['旧主页链接','Old Profile URL']],
  ['newUsername',['新用户名','New Username']],['newUrl',['新主页链接','New Profile URL']],
  ['observationDate',['原始观察日期','Observation Date']],['discoveryDate',['发现日期','Discovery Date']],
  ['evidence',['支持证据','Supporting Evidence']],['evidenceSources',['证据来源与观察日期','Evidence Sources and Dates']],
  ['status',['核验状态（由你选择）','Verification Status (selected by you)']],['notes',['补充备注','Additional Notes']],
  ['next',['建议的下一步','Recommended Next Action']],
];
function recordValues(record,locale) {
  const t=pick(locale), missing=t(['未记录','Not recorded']);
  return recordFields.map(([key,label]) => {
    let value=record[key];
    if (key==='status') value=t(identityStatuses.find(item=>item.key===record.status).label);
    if (key==='next') value=t(identityStatuses.find(item=>item.key===record.status).next);
    if (key==='evidence') value=identityEvidence.filter(item=>record.evidence.includes(item.key)).map(item=>t(item.label)).join('\n');
    if ((key==='oldUsername'||key==='newUsername')&&value) value='@'+value;
    return [t(label),value||missing];
  });
}
export function identityRecordText(record,locale) {
  const t=pick(locale);
  return t(['Instagram 账号身份核验记录','Instagram Account Identity Verification Record'])+'\n\n'+recordValues(record,locale).map(([key,value])=>key+': '+value).join('\n\n')+'\n\n'+t(['这是人工整理的证据记录，不是 Instagram 或 QuickKOL 的自动核验结果。','This is a manually prepared evidence record, not an automatic verification by Instagram or QuickKOL.']);
}
const eventNames=new Set(['identity_checker_started','identity_checker_completed','identity_record_copied','quickkol_cta_clicked']);
export function trackIdentityEvent(target,name,context={}) {
  if (!eventNames.has(name)||typeof target.gtag!=='function') return;
  const parameters={article_language:context.locale==='zh-CN'?'zh-CN':'en',tool_name:'instagram_account_identity_checker'};
  if (identityStatuses.some(item=>item.key===context.status)) parameters.verification_status=context.status;
  if (name==='quickkol_cta_clicked') parameters.cta_location='verified_account_next_step';
  // Construct an allowlist; never spread form data or free text into analytics.
  try {target.gtag('event',name,parameters);} catch { /* Analytics must not block the worksheet. */ }
}
export function renderIdentityChecker(locale) {
  const t=pick(locale),c=(zh,en)=>t([zh,en]);
  const field=(key,label,type='text',optional=false)=>{
    const date=type==='date';
    const attributes=date?'maxlength="10" inputmode="numeric" placeholder="'+c('年-月-日','YYYY-MM-DD')+'"':type==='text'?'maxlength="31" spellcheck="false"':'';
    const help=date?'<small id="identity-'+key+'-format">'+c('例如：2026-12-03；也可输入8位数字。','Example: 2026-12-03. Eight digits (20261203) also work.')+'</small>':'';
    return '<label class="identity-field" for="identity-'+key+'"><span>'+escape(t(label))+(optional?' <small>'+c('选填','optional')+'</small>':'')+'</span><input id="identity-'+key+'" name="'+key+'" type="'+(date?'text':type)+'" autocomplete="off" '+attributes+' aria-describedby="'+(date?'identity-'+key+'-format ':'')+'identity-'+key+'-error" />'+help+'<small id="identity-'+key+'-error" data-identity-error="'+key+'"></small></label>';
  };
  const textarea=(key,label,help)=>'<label class="identity-field" for="identity-'+key+'"><span>'+escape(t(label))+'</span><textarea id="identity-'+key+'" name="'+key+'" rows="3" maxlength="2000" aria-describedby="identity-'+key+'-help identity-'+key+'-error"></textarea><small id="identity-'+key+'-help">'+escape(t(help))+'</small><small id="identity-'+key+'-error" data-identity-error="'+key+'"></small></label>';
  return '<section class="blog-tool identity-checker" id="interactive-tool" data-identity-checker aria-labelledby="identity-checker-title"><div class="blog-tool-heading"><p class="blog-kicker">'+c('本地证据记录','LOCAL EVIDENCE WORKSHEET')+'</p><h2 id="identity-checker-title">'+c('Instagram 账号身份核验助手','Instagram Account Identity Checker')+'</h2><p>'+c('本工具仅用于整理公开证据，不会访问 Instagram 账号历史记录，也不会自动验证账号归属。','This tool helps organize publicly available evidence. It does not access Instagram account history or automatically verify account ownership.')+'</p></div><p class="identity-privacy">'+c('无需 Instagram 登录或密码。输入只在本页内存处理，刷新即清除；不自动保存，不上传。请勿填写私人通信、密码或联系方式。','No Instagram login or password is needed. Inputs stay in this page’s memory, are not uploaded or automatically saved, and clear on refresh. Do not enter passwords, private correspondence or contact details.')+'</p><div role="form" aria-label="'+c('账号身份核验表','Account identity verification form')+'"><fieldset><legend>'+c('1 · 原账号信息','1 · Original Account Information')+'</legend><div class="identity-fields">'+field('oldUsername',['旧 Instagram 用户名','Previous Instagram Username'])+field('oldUrl',['旧主页链接','Previous Profile URL'],'url',true)+field('observationDate',['原始观察日期','Original Observation Date'],'date',true)+'</div></fieldset><fieldset><legend>'+c('2 · 新账号线索','2 · New Account Information')+'</legend><div class="identity-fields">'+field('newUsername',['新 Instagram 用户名','New Instagram Username'],'text',true)+field('newUrl',['新主页链接','New Profile URL'],'url',true)+field('discoveryDate',['发现日期','Discovery Date'],'date',true)+'</div><p class="identity-help">'+c('记录“已确认”或“可能关联”时，必须填写新用户名和对应主页 HTTPS 链接。未找到或等待确认时可留空。链接仅接受 instagram.com 或 www.instagram.com 的单个账号主页，不含查询参数。','A new username and its matching HTTPS profile URL are required for Confirmed or Possible Relationship. Leave them blank for Not Found or Awaiting Confirmation when no candidate is available. Use a single-profile URL on instagram.com or www.instagram.com without query parameters.')+'</p></fieldset><fieldset><legend>'+c('3 · 支持证据（可多选）','3 · Evidence Checklist (select all that apply)')+'</legend><div class="identity-evidence">'+identityEvidence.map(item=>'<label><input type="checkbox" name="evidence" value="'+item.key+'" /><span>'+escape(t(item.label))+'</span></label>').join('')+'</div><p class="identity-help">'+c('头像、显示名称相似属于弱证据，不能单独确认；内容相似也只是补充线索。“已确认”需要至少一项直接关联或可信确认，并记录来源。选择证据不代表工具验证了它。','Avatar or display-name similarity is weak evidence and cannot confirm identity on its own. Similar content is supplementary. Confirmed requires a direct relationship or established confirmation plus a source record. Selecting evidence does not mean the tool has verified it.')+'</p><p data-identity-error="evidence" id="identity-evidence-error"></p>'+textarea('evidenceSources',['证据来源与观察日期','Evidence Sources and Observation Dates'],['填写公开来源链接及日期，或仅写已有商务确认的渠道与日期；不填写私人通信原文。','Record public source URLs and observation dates, or only the channel and date of an established confirmation; do not paste private correspondence.'])+'</fieldset><fieldset><legend>'+c('4 · 人工核验状态','4 · Verification Status')+'</legend><label class="identity-field" for="identity-status"><span>'+c('根据你实际核对的证据选择','Choose based on the evidence you reviewed')+'</span><select id="identity-status" name="status" aria-describedby="identity-status-error">'+identityStatuses.map(item=>'<option value="'+item.key+'"'+(item.key==='awaiting-confirmation'?' selected':'')+'>'+escape(t(item.label))+'</option>').join('')+'</select><small id="identity-status-error" data-identity-error="status"></small></label>'+textarea('notes',['补充备注（选填）','Additional Notes (optional)'],['记录疑点、来源限制或下一次复查条件。','Record open questions, source limitations or the condition for a later review.'])+'</fieldset><p class="identity-error-summary" data-identity-errors role="alert" tabindex="-1" hidden></p><div class="identity-actions"><button type="button" class="button button-primary" data-identity-action="generate">'+c('生成核验记录','Generate Verification Record')+'</button><button type="button" class="identity-secondary" data-identity-action="reset">'+c('重置表单','Reset Form')+'</button></div></div><p data-identity-message role="status" aria-live="polite"></p><section id="identity-record" class="identity-record" aria-labelledby="identity-record-title" hidden><h3 id="identity-record-title" tabindex="-1">'+c('本次人工核验记录','Your Manual Verification Record')+'</h3><p>'+c('状态由你选择，工具未查询平台或验证这些证据。分享、复制、下载和打印由你主动执行。','You selected this status; the tool has not queried Instagram or validated the evidence. Copying, downloading, printing or sharing a record is your choice.')+'</p><dl data-identity-record></dl><div class="identity-actions identity-export"><button type="button" class="identity-secondary" data-identity-action="copy">'+c('复制记录','Copy Record')+'</button><button type="button" class="identity-secondary" data-identity-action="download">'+c('下载文本','Download .txt')+'</button><button type="button" class="identity-secondary" data-identity-action="print">'+c('打印记录','Print Record')+'</button></div><label class="identity-field" data-identity-copy-fallback hidden><span>'+c('复制受限，请选中以下文字手动复制','Clipboard unavailable: select this text and copy manually')+'</span><textarea readonly aria-label="'+c('待复制的核验记录','Verification record for manual copying')+'" rows="8"></textarea></label></section></section>';
}
const errorCopy={
  username:['请填写1–30位有效用户名，可用英文字母、数字、下划线和句点；不要粘贴整段链接。','Enter a valid 1–30 character handle using letters, numbers, underscores or periods; do not paste a full URL.'],
  candidate:['此状态需要新用户名和对应主页链接。','This status requires a new username and matching profile URL.'],
  profile:['请填写不含参数的 HTTPS Instagram 账号主页，不能是帖子、短链或其他网站。','Use a single-profile HTTPS Instagram URL without parameters, not a post, short link or another website.'],
  mismatch:['主页链接中的用户名必须与对应用户名字段一致。','The username in the profile URL must match its username field.'],
  date:['请填写有效日期，如2026-12-03或20261203。','Enter a valid date, such as 2026-12-03 or 20261203.'],length:['请控制在2000个字符以内。','Use no more than 2,000 characters.'],
  status:['请选择有效核验状态。','Choose a valid verification status.'],
  strong:['仅相似头像、名称或内容不足以记为已确认。请补充直接关联证据，或改选可能关联／等待确认。','Similarity in an avatar, name or content is insufficient for Confirmed. Add a direct identity relationship, or choose Possible Relationship / Awaiting Confirmation.'],
  source:['记录已确认状态前，请填写可追溯的来源及观察日期。','Before recording Confirmed, document the traceable source and observation date.'],
};
export function initIdentityChecker(container,locale='en') {
  const root=container.querySelector('[data-identity-checker]');
  if (!root) return;
  const t=pick(locale),c=(zh,en)=>t([zh,en]),win=root.ownerDocument.defaultView;
  const message=root.querySelector('[data-identity-message]'),summary=root.querySelector('[data-identity-errors]'),output=root.querySelector('#identity-record'),fallback=root.querySelector('[data-identity-copy-fallback]');
  let record=null, started=false;
  const read=()=>Object.fromEntries([...root.querySelectorAll('input:not([type="checkbox"]),textarea:not([readonly]),select')].map(input=>[input.name,input.value]).concat([['evidence',[...root.querySelectorAll('input[name="evidence"]:checked')].map(input=>input.value)]]));
  function clearErrors() {
    root.querySelectorAll('[data-identity-error]').forEach(el=>el.textContent='');
    root.querySelectorAll('[aria-invalid]').forEach(el=>el.removeAttribute('aria-invalid'));
    summary.hidden=true;summary.textContent='';
  }
  root.addEventListener('input',event=>{
    if (!event.target.matches('input,textarea:not([readonly]),select')) return;
    if (!started) {started=true;trackIdentityEvent(win,'identity_checker_started',{locale});}
    if (record) {record=null;output.hidden=true;message.textContent=c('输入已改变，请重新生成记录。','Inputs changed. Generate a new record.');}
    clearErrors();
  });
  root.addEventListener('click',async event=>{
    const action=event.target.closest('[data-identity-action]')?.dataset.identityAction;
    if (!action) return;
    if (action==='reset') {
      root.querySelectorAll('input,textarea').forEach(el=>{if(el.type==='checkbox')el.checked=false;else el.value='';});
      root.querySelector('select').value='awaiting-confirmation';record=null;output.hidden=true;root.querySelector('[data-identity-record]').replaceChildren();fallback.hidden=true;clearErrors();message.textContent=c('表单和核验记录已清空。','Form and verification record cleared.');root.querySelector('[name="oldUsername"]').focus();return;
    }
    if (action==='generate') {
      clearErrors();const result=createIdentityRecord(read());
      if (!result.record) {
        record=null;output.hidden=true;
        for (const [field,code] of Object.entries(result.errors)) {
          root.querySelector('[data-identity-error="'+field+'"]').textContent=t(errorCopy[code]);
          root.querySelector('[name="'+field+'"]')?.setAttribute('aria-invalid','true');
        }
        summary.hidden=false;summary.textContent=c('请先修正标出的字段。相似性不能替代身份关联证据。','Correct the highlighted fields. Similarity does not replace identity evidence.');summary.focus();return;
      }
      record=result.record;fallback.hidden=true;
      root.querySelector('[data-identity-record]').innerHTML=recordValues(record,locale).map(([key,value])=>'<div><dt>'+escape(key)+'</dt><dd>'+escape(value)+'</dd></div>').join('');
      output.hidden=false;output.querySelector('h3').focus();message.textContent=c('人工核验记录已生成，未查询或验证平台数据。','Manual record generated; no platform data was queried or verified.');trackIdentityEvent(win,'identity_checker_completed',{locale,status:record.status});return;
    }
    if (!record) return;
    if (action==='copy') {
      try {await win.navigator.clipboard.writeText(identityRecordText(record,locale));message.textContent=c('记录已复制。','Record copied.');trackIdentityEvent(win,'identity_record_copied',{locale,status:record.status});}
      catch {fallback.hidden=false;const textarea=fallback.querySelector('textarea');textarea.value=identityRecordText(record,locale);textarea.focus();textarea.select();message.textContent=c('浏览器限制自动复制，请手动复制选中的文字。','Clipboard access is restricted. Copy the selected text manually.');}
    }
    if (action==='download') {
      const url=win.URL.createObjectURL(new win.Blob([identityRecordText(record,locale)],{type:'text/plain;charset=utf-8'}));
      const link=root.ownerDocument.createElement('a');link.href=url;link.download='instagram-identity-record-'+(locale==='zh-CN'?'zh':'en')+'.txt';link.click();win.setTimeout(()=>win.URL.revokeObjectURL(url),1000);
    }
    if (action==='print') win.print();
  });
}
