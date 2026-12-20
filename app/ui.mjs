import {tools,categories,execute} from './tools.mjs';
import {publisher,policyPages,policyDate,preferenceKey,optionalKeys,normalizeChoice,preferenceAllowed} from './policies.mjs';
const $=id=>document.getElementById(id);
const el=(tag,cls,txt)=>{const e=document.createElement(tag);if(cls)e.className=cls;if(txt!==undefined)e.textContent=txt;return e};
const icons={
home:'<rect x="3" y="3" width="7" height="7" rx="1"/><rect x="14" y="3" width="7" height="7" rx="1"/><rect x="3" y="14" width="7" height="7" rx="1"/><rect x="14" y="14" width="7" height="7" rx="1"/>',
star:'<path d="m12 3 2.7 5.5 6.1.9-4.4 4.3 1 6.1-5.4-2.9-5.4 2.9 1-6.1-4.4-4.3 6.1-.9z"/>',
clock:'<circle cx="12" cy="12" r="9"/><path d="M12 7v5l3 2"/>',
braces:'<path d="M8 3H6a2 2 0 0 0-2 2v3c0 2-1 3-3 4 2 1 3 2 3 4v3a2 2 0 0 0 2 2h2m8-18h2a2 2 0 0 1 2 2v3c0 2 1 3 3 4-2 1-3 2-3 4v3a2 2 0 0 1-2 2h-2"/>',
binary:'<path d="M4 4h2v6H4m10 4h2v6m-12 0h2m10 0h2"/><rect x="12" y="3" width="5" height="7" rx="1"/><rect x="4" y="13" width="5" height="7" rx="1"/>',
text:'<path d="M4 5h16M4 10h10M4 15h16M4 20h10"/>',
shield:'<path d="m12 3 8 3v6c0 4-3 7-8 9-5-2-8-5-8-9V6z"/><path d="m9 12 2 2 4-4"/>',
globe:'<circle cx="12" cy="12" r="9"/><path d="M3 12h18M12 3c5 5 5 13 0 18-5-5-5-13 0-18"/>',
palette:'<path d="M12 3a9 9 0 0 0 0 18h2a2 2 0 0 0 1.5-3.4c-.8-.9-.2-2.6 1-2.6H18a3 3 0 0 0 3-3c0-5-4-9-9-9z"/><path d="M7 11h.01M10 7h.01M15 7h.01M18 11h.01" stroke-width="3"/>',
swap:'<path d="M4 7h16m0 0-4-4m4 4-4 4M20 17H4m0 0 4-4m-4 4 4 4"/>',
search:'<circle cx="10.5" cy="10.5" r="6.5"/><path d="m16 16 4 4"/>',
moon:'<path d="M20 15.5A9 9 0 0 1 8.5 4 9 9 0 1 0 20 15.5z"/>',
sun:'<circle cx="12" cy="12" r="4"/><path d="M12 2v2m0 16v2M2 12h2m16 0h2M5 5l1.5 1.5m11 11L19 19M5 19l1.5-1.5m11-11L19 5"/>',
copy:'<rect x="8" y="8" width="12" height="12" rx="2"/><path d="M16 8V6a2 2 0 0 0-2-2H6a2 2 0 0 0-2 2v8a2 2 0 0 0 2 2h2"/>',
download:'<path d="M12 3v12m-5-5 5 5 5-5M4 16v4h16v-4"/>',
play:'<path d="m8 5 12 7-12 7z"/>',
menu:'<path d="M4 6h16M4 12h16M4 18h16"/>',
tag:'<path d="M4 4h8l8 8-8 8-8-8z"/><path d="M8 8h.01" stroke-width="3"/>',
check:'<path d="m5 12 4 4 10-10"/>'
};
const toolIcons={'json-format':'braces','json-minify':'braces','json-check':'check','csv-json':'swap','json-csv':'swap','json-keys':'braces','regex':'search','uuid':'tag','hash':'shield','password':'shield','jwt':'shield'};
const icon=name=>{const s=document.createElementNS('http://www.w3.org/2000/svg','svg');s.setAttribute('viewBox','0 0 24 24');s.setAttribute('aria-hidden','true');s.innerHTML=icons[name]||icons.braces;return s};
const cat=id=>categories.find(c=>c.id===id);
const iconFor=t=>toolIcons[t.id]||cat(t.category).icon;
const makeBtn=(label,cls,handler,ico)=>{const b=el('button',cls);b.type='button';if(ico)b.append(icon(ico));if(label)b.append(document.createTextNode(label));b.addEventListener('click',handler);return b};
const setIcon=(id,name)=>$(id).replaceChildren(icon(name));
function rawStored(key,fallback){try{return JSON.parse(localStorage.getItem(key))??fallback}catch{return fallback}}
let privacyChoice=normalizeChoice(rawStored(preferenceKey,null));
function removeOptional(){for(const key of optionalKeys){try{localStorage.removeItem(key)}catch{}}}
if(!preferenceAllowed(privacyChoice))removeOptional();
function getStored(key,fallback){return preferenceAllowed(privacyChoice)?rawStored(key,fallback):fallback}
function store(key,value){if(preferenceAllowed(privacyChoice)){try{localStorage.setItem(key,JSON.stringify(value))}catch{}}}
function setPrivacyChoice(choice){privacyChoice=normalizeChoice(choice);try{localStorage.setItem(preferenceKey,JSON.stringify(privacyChoice))}catch{}if(!preferenceAllowed(privacyChoice))removeOptional();else{store('devkit-theme',theme);store('devkit-favorites',[...favorites]);store('devkit-recent',recent)}if($('privacy-dialog').open)$('privacy-dialog').close();if(route==='preferences')render();toast(choice==='allow'?'Optional preferences allowed':'Optional preferences declined')}
function clearPreferences(){removeOptional();favorites=new Set();recent=[];theme='dark';applyTheme();removeOptional();render();toast('Saved preferences cleared')}
function showPrivacyDialog(){const d=$('privacy-dialog');if(!d.open)d.showModal()}

const validIds=new Set(tools.map(t=>t.id));
const readIds=key=>{const l=getStored(key,[]);return Array.isArray(l)?l.filter(x=>validIds.has(x)):[]};
let favorites=new Set(readIds('devkit-favorites')),recent=readIds('devkit-recent').slice(0,12);
let route='home',selected=null,filter='',theme=getStored('devkit-theme','dark')==='light'?'light':'dark',toastTimer,generation=0;
function applyTheme(){document.documentElement.classList.toggle('light',theme==='light');store('devkit-theme',theme);setIcon('theme-top',theme==='light'?'moon':'sun');$('theme-btn').replaceChildren(icon(theme==='light'?'moon':'sun'),document.createTextNode(theme==='light'?'Dark mode':'Light mode'))}
function toggleTheme(){theme=theme==='light'?'dark':'light';applyTheme()}
function toast(msg){const t=$('toast');t.textContent=msg;t.hidden=false;clearTimeout(toastTimer);toastTimer=setTimeout(()=>t.hidden=true,2500)}
function toggleFavorite(t){if(favorites.has(t.id)){favorites.delete(t.id);toast('Removed from favorites')}else{favorites.add(t.id);toast('Added to favorites')}store('devkit-favorites',[...favorites]);renderNav();if(route==='tool'){const f=$('tool-favorite');if(f)syncFav(f,t)}else if(route==='favorites'){render()}else{document.querySelectorAll('[data-fav]').forEach(f=>{const item=tools.find(x=>x.id===f.dataset.fav);if(item)syncFav(f,item)})}}
function syncFav(button,t){const on=favorites.has(t.id);button.classList.toggle('on',on);button.setAttribute('aria-pressed',String(on));button.title=on?'Remove from favorites':'Add to favorites';button.setAttribute('aria-label',button.title)}
function go(next,id=null){generation++;route=next;selected=id;filter='';$('search-dialog').open&&$('search-dialog').close();document.querySelector('.sidebar').classList.remove('open');if(next==='tool'&&id){recent=[id,...recent.filter(x=>x!==id)].slice(0,12);store('devkit-recent',recent)}render();window.scrollTo({top:0,behavior:'instant'});$('content').focus({preventScroll:true})}
function renderNav(){const nav=$('main-nav'),cnav=$('category-nav');nav.replaceChildren();cnav.replaceChildren();for(const [key,name,ico,count] of [['home','Overview','home'],['all','All tools','braces',tools.length],['favorites','Favorites','star',favorites.size],['recent','Recently used','clock',recent.length]]){const b=makeBtn('', 'nav-button'+(route===key?' active':''),()=>go(key),ico);b.append(el('span','',name));if(count!==undefined)b.append(el('span','nav-count',String(count)));nav.append(b)}
for(const c of categories){const active=route===c.id||route==='tool'&&tools.find(t=>t.id===selected)?.category===c.id;const b=makeBtn('', 'nav-button'+(active?' active':''),()=>go(c.id),c.icon);b.append(el('span','',c.name),el('span','nav-count',String(tools.filter(t=>t.category===c.id).length)));cnav.append(b)}}
const cardIcon=(name)=>{const d=el('div','card-icon');d.append(icon(name));return d};
function card(t){const item=el('div','tool-item');const b=makeBtn('','tool-card',()=>go('tool',t.id));b.append(cardIcon(iconFor(t)),el('div','card-name',t.name),el('div','card-desc',t.description));const f=makeBtn('','favorite',()=>toggleFavorite(t),'star');f.dataset.fav=t.id;syncFav(f,t);item.append(b,f);return item}
function grid(list){if(!list.length){const empty=el('div','empty-state');empty.append(el('strong','','Nothing here yet'),el('div','','Try another search or add tools to your favorites.'));return empty}const g=el('div','tools-grid');g.append(...list.map(card));return g}
function section(title,desc,action){const h=el('div','section-head'),inner=el('div');inner.append(el('h2','',title));if(desc)inner.append(el('p','',desc));h.append(inner);if(action)h.append(makeBtn('View all','text-button',action));return h}
function heading(name,description){const h=el('div','page-head');h.append(el('h1','',name),el('p','',description));return h}
function searchTools(query,list=tools){const words=query.toLowerCase().trim().split(/\s+/).filter(Boolean);return list.filter(t=>words.every(w=>(t.name+' '+t.description+' '+cat(t.category).name).toLowerCase().includes(w)))}
function render(){
 renderNav();const c=$('content');c.replaceChildren();
 if(Object.hasOwn(policyPages,route)){renderPolicy(route,c);return}
 if(route==='preferences'){renderPreferences(c);return}
 if(route==='home'){
 $('crumb-current').textContent='Overview';
 const hero=el('div','hero'),copy=el('div'),badge=el('div','hero-note');badge.append(icon('shield'),document.createTextNode('LOCAL DEVELOPMENT WORKSPACE'));const h=el('h1');h.append(document.createTextNode('Build better. '),el('span','','Work faster.'));copy.append(badge,h,el('p','','Your everyday developer tools, in one offline desktop app. Format, convert, inspect and generate without leaving your workspace.'));
 const art=el('div','hero-art');art.setAttribute('aria-hidden','true');art.append(el('div','glyph','{ / }'));hero.append(copy,art);c.append(hero);
 const featured=['json-format','base64','regex','jwt','uuid','hash','color','timestamp'].map(id=>tools.find(t=>t.id===id));c.append(section('Essential tools','Common tasks, instantly accessible.',()=>go('all')),grid(featured));
 if(recent.length)c.append(section('Recently used','Pick up where you left off.',()=>go('recent')),grid(recent.slice(0,4).map(id=>tools.find(t=>t.id===id))));
 c.append(section('Explore collections',tools.length+' built-in tools, with no API keys required.'));
 const pills=el('div','category-stats');categories.forEach(x=>pills.append(makeBtn(x.name+' · '+tools.filter(t=>t.category===x.id).length,'pill',()=>go(x.id))));c.append(pills);return;
 }
 if(route==='tool'){const t=tools.find(t=>t.id===selected);if(!t){go('home');return}renderTool(t,c);return}
 const list=route==='favorites'?tools.filter(t=>favorites.has(t.id)):route==='recent'?recent.map(id=>tools.find(t=>t.id===id)):route==='all'?tools:tools.filter(t=>t.category===route);
 const name=route==='all'?'All tools':route==='favorites'?'Favorites':route==='recent'?'Recently used':cat(route)?.name||'Tools';
 $('crumb-current').textContent=name;
 c.append(heading(name,list.length+' '+(list.length===1?'tool':'tools')+' in this collection.'));
 const bar=el('div','filterbar'),input=el('input','filter-input');input.type='search';input.placeholder='Filter tools';input.setAttribute('aria-label','Filter tools');input.value=filter;const holder=el('div');const update=()=>{filter=input.value;holder.replaceChildren(grid(searchTools(filter,list)))};input.addEventListener('input',update);bar.append(input);c.append(bar,holder);update()
}
function publisherContact(){
 const box=el('section','policy-box');
 box.append(el('h2','','Business and grievance contact'),el('p','',publisher.name),el('p','',publisher.address||'Public business address: not yet verified.'),el('p','',publisher.grievanceOfficer?'Grievance officer: '+publisher.grievanceOfficer:'Named grievance officer: not yet verified.'),el('p','','Support and privacy requests: '+publisher.email));
 if(publisher.phone)box.append(el('p','','Phone: '+publisher.phone));
 else box.append(el('p','','Grievance phone: not yet provided.'));
 box.append(makeBtn('Copy support email','small-button',async()=>{try{if(window.devkit)await window.devkit.copy(publisher.email);else await navigator.clipboard.writeText(publisher.email);toast('Email copied')}catch{toast('Clipboard unavailable')}},'copy'));
 return box;
}
function renderPolicy(key,c){
 const page=policyPages[key];$('crumb-current').textContent=page.title;
 c.append(heading(page.title,page.intro),el('p','policy-date','Updated '+policyDate));
 const article=el('article','policy-content');
 for(const [title,body] of page.sections){const section=el('section','policy-box');section.append(el('h2','',title),el('p','',body));article.append(section)}
 article.append(publisherContact());c.append(article);
}
function renderPreferences(c){
 $('crumb-current').textContent='Privacy preferences';
 c.append(heading('Privacy preferences','Control the optional information DevKit remembers on this device.'));
 const panel=el('section','policy-box');
 panel.append(el('h2','','Local storage'),el('p','',privacyChoice==='allow'?'Optional preferences are allowed.':privacyChoice==='decline'?'Optional preferences are declined.':'No preference selected. Optional storage is off.'),el('p','','DevKit uses no tracking cookies or analytics. Optional storage is limited to your theme, favourite tools and recent tool IDs.'));
 const actions=el('div','privacy-actions');
 actions.append(makeBtn('Change privacy choice','primary',showPrivacyDialog),makeBtn('Clear saved preferences','small-button',clearPreferences));
 panel.append(actions);c.append(panel,publisherContact());
 const links=el('div','privacy-actions');for(const key of Object.keys(policyPages))links.append(makeBtn(policyPages[key].title,'small-button',()=>go(key)));c.append(links);

}
function renderTool(t,c){
 $('crumb-current').textContent=t.name;
 const head=el('div','tool-heading'),title=el('div');title.append(el('h1','',t.name),el('p','',t.description));const fav=makeBtn('','icon-button favorite-tool',()=>toggleFavorite(t),'star');fav.id='tool-favorite';syncFav(fav,t);head.append(cardIcon(iconFor(t)),title,fav);c.append(head);
 const bench=el('div','workbench'),inputPane=el('section','pane'),outPane=el('section','pane');const inputHead=el('div','pane-head'),inputActions=el('div','pane-actions');inputHead.append(el('strong','','Input'),inputActions);
 const outHead=el('div','pane-head'),outActions=el('div','pane-actions');outHead.append(el('strong','','Output'),outActions);
 const fields=el('div','fields'),inputs={};for(const f of t.fields){
  const wrap=el('div','field'),label=el('label','',f.label);label.htmlFor='field-'+f.id;
  const inp=el(f.type==='textarea'?'textarea':f.type==='select'?'select':'input');inp.id='field-'+f.id;inp.spellcheck=false;if(inp.tagName==='INPUT')inp.type=f.type==='number'?'number':'text';
  if(f.type==='select')for(const v of f.options){const op=el('option','',v);op.value=v;inp.append(op)}inp.value=f.value;inputs[f.id]=inp;wrap.append(label,inp);fields.append(wrap)
 }
 const output=el('pre','output empty','Run the tool to see your result here.');output.setAttribute('aria-live','polite');output.id='tool-output';
 const status=el('div','status','Ready');status.setAttribute('role','status');const runBar=el('div','run-bar');let last='',hasResult=false,busy=false;const current=generation;
 const copyBtn=makeBtn('Copy','small-button',async()=>{if(!hasResult)return;try{if(window.devkit)await window.devkit.copy(last);else await navigator.clipboard.writeText(last);toast('Copied to clipboard')}catch{toast('Clipboard unavailable')}},'copy');
 const saveBtn=makeBtn('Save','small-button',async()=>{if(!hasResult)return;try{if(window.devkit){if(await window.devkit.save(last,t.id+'.'+t.ext))toast('File saved')}else{const a=el('a');a.href=URL.createObjectURL(new Blob([last],{type:'text/plain'}));a.download=t.id+'.'+t.ext;a.click();setTimeout(()=>URL.revokeObjectURL(a.href),500)}}catch(e){toast('Unable to save file: '+e.message)}},'download');
 copyBtn.disabled=saveBtn.disabled=true;
 const reset=()=>{last='';hasResult=false;copyBtn.disabled=saveBtn.disabled=true;output.className='output empty';output.textContent='Run the tool to see your result here.';status.className='status';status.textContent='Ready'};
 const run=async()=>{if(busy||!consent.checked)return;busy=true;consent.disabled=true;runBtn.disabled=true;runBtn.textContent='Running…';status.className='status';status.textContent='Processing…';const start=performance.now();try{const vals=Object.fromEntries(Object.entries(inputs).map(([k,e])=>[k,e.value]));const result=await execute(t.id,vals);if(current!==generation)return;last=result;hasResult=true;output.textContent=result||'(empty result)';output.className='output';status.className='status ok';status.textContent='Completed · '+Math.round(performance.now()-start)+' ms · '+new TextEncoder().encode(last).length.toLocaleString()+' bytes';copyBtn.disabled=saveBtn.disabled=false}catch(e){if(current!==generation)return;last='';hasResult=false;output.className='output error';output.textContent=e.message||'The input could not be processed.';status.className='status error';status.textContent='Check your input';copyBtn.disabled=saveBtn.disabled=true}finally{busy=false;consent.disabled=false;runBtn.disabled=!consent.checked;runBtn.replaceChildren(icon('play'),document.createTextNode('Run tool'))}};
 const consent=el('input');consent.type='checkbox';consent.id='local-processing-consent';consent.required=true;
 const consentLabel=el('label','processing-consent');consentLabel.append(consent,el('span','','I agree to process these inputs locally on this device.'));
 const runBtn=makeBtn('Run tool','primary',run,'play');runBtn.id='run-tool';runBtn.disabled=true;
 consent.addEventListener('change',()=>{runBtn.disabled=busy||!consent.checked;if(!consent.checked&&!busy)reset()});
 inputActions.append(makeBtn('Example','small-button',()=>{if(busy)return;for(const f of t.fields)inputs[f.id].value=f.value;reset()}),makeBtn('Clear','small-button',()=>{if(busy)return;for(const f of t.fields){inputs[f.id].value=f.type==='select'?f.value:''}reset()}));
 outActions.append(copyBtn,saveBtn);runBar.append(runBtn,el('span','run-note','Ctrl / ⌘ + Enter'));inputPane.append(inputHead,fields,consentLabel,runBar);outPane.append(outHead,output,status);bench.append(inputPane,outPane);c.append(bench);if(t.note)c.append(el('div','note',t.note));
 for(const i of Object.values(inputs))i.addEventListener('input',()=>{if(!busy)reset()});
}
function openSearch(){if($('privacy-dialog').open)return;const dialog=$('search-dialog');if(!dialog.open)dialog.showModal();$('global-search').value='';renderSearch();$('global-search').focus()}
function renderSearch(){const query=$('global-search').value;const holder=$('search-results');holder.replaceChildren();const results=searchTools(query);if(!results.length)holder.append(el('div','empty-state','No matching tools.'));for(const t of results){const b=makeBtn('','search-result',()=>go('tool',t.id));const detail=el('div');detail.append(el('strong','',t.name),el('small','',cat(t.category).name));b.append(cardIcon(iconFor(t)),detail);holder.append(b)}}
$('theme-btn').addEventListener('click',toggleTheme);$('theme-top').addEventListener('click',toggleTheme);$('search-trigger').addEventListener('click',openSearch);$('dialog-close').addEventListener('click',()=>$('search-dialog').close());$('global-search').addEventListener('input',renderSearch);
$('global-search').addEventListener('keydown',e=>{if(e.key==='Enter'){e.preventDefault();$('search-results').querySelector('button')?.click()}else if(e.key==='ArrowDown'){$('search-results').querySelector('button')?.focus()}});
$('nav-toggle').append(icon('menu'));$('nav-toggle').addEventListener('click',()=>document.querySelector('.sidebar').classList.toggle('open'));
document.addEventListener('keydown',e=>{if((e.ctrlKey||e.metaKey)&&e.key.toLowerCase()==='k'){e.preventDefault();openSearch()}if((e.ctrlKey||e.metaKey)&&e.key==='Enter'&&route==='tool'&&!$('search-dialog').open){e.preventDefault();$('run-tool')?.click()}});
for(const [key,label] of [['privacy','Privacy Policy'],['terms','Terms & Conditions'],['refunds','Refund & Cancellation'],['preferences','Privacy preferences']]){
 const b=makeBtn(label,'text-button legal-link',()=>go(key));b.dataset.legal=key;$('legal-nav').append(b);
}
$('footer-business').textContent=publisher.name;$('footer-address').textContent=publisher.address||'Business address not yet verified';
$('privacy-settings').prepend(icon('shield'));$('privacy-settings').addEventListener('click',()=>go('preferences'));
$('allow-preferences').addEventListener('click',()=>setPrivacyChoice('allow'));
$('decline-preferences').addEventListener('click',()=>setPrivacyChoice('decline'));
$('privacy-dialog').addEventListener('cancel',e=>{if(privacyChoice===null){e.preventDefault();setPrivacyChoice('decline')}});
setIcon('search-icon','search');setIcon('dialog-icon','search');if(window.devkit?.platform==='darwin')$('shortcut').textContent='⌘ K';applyTheme();render();if(privacyChoice===null)showPrivacyDialog();
