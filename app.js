'use strict';
const root = document.querySelector('main');
const data = window.SQUAD_DATA;
const e = x => String(x ?? '').replace(/[&<>"']/g, m => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[m]));
const percent = (x,max) => max > 0 ? Math.max(0,Math.min(100,100*Number(x)/Number(max))) : 0;
const bar = (value,max) => '<div class="bar" role="progressbar" aria-valuemin="0" aria-valuemax="'+e(max)+'" aria-valuenow="'+e(value)+'"><span style="width:'+percent(value,max)+'%"></span></div>';
const safeImage = s => /^(assets\/[\w./-]+|https:\/\/[^\s"'<>\\]+)$/i.test(s || '') ? s : '';
const portrait = (c,large=false) => '<div class="'+(large?'profile-art':'portrait')+(c.portraitStyle==='bjorbson'?' bjorbson':'')+'" role="img" aria-label="'+e(c.name)+' portrait"'+(safeImage(c.portrait)?' style="background-image:url(&quot;'+e(safeImage(c.portrait))+'&quot;)"':'')+'></div>';
const professionNames = c => (c.professions||[]).map(p=>p.name).filter(Boolean).join(' / ');
function squad(){
  const count = data.characters.filter(Boolean).length;
  const slots = data.characters.map((c,i)=>{
    const isOriginal = i===0 && c && c.id==='bjorbson' && c.name==='Bjorbson Bristlebeard' && c.class==='Paladin' && c.level===1 && professionNames(c)==='Mining / Blacksmithing' && c.portrait==='assets/Bjorbson.webp';
    const replace = (i===0 && !isOriginal) || (i!==0 && c);
    const label = c ? c.name+' — '+c.class+', level '+c.level : 'Character '+(i+1)+' — Not yet revealed';
    return '<a class="squad-hotspot slot-'+(i+1)+(replace?' replacement':'')+(c?' revealed':'')+'" href="#character/'+i+'" aria-label="'+e(label)+'" title="'+e(label)+'">'+(replace ? (c ? portrait(c)+'<span class="slot-details"><strong>'+e(c.name)+'</strong><span class="slot-sub">'+e(c.class)+' · Level '+e(c.level)+'</span><small>'+e(professionNames(c)||'Professions TBD')+'</small></span><span class="slot-arrow" aria-hidden="true">›</span>' : '<span class="slot-details"><strong>Character 1</strong><small>Not yet revealed</small></span>') : '')+'</a>';
  }).join('');
  const accessible = data.characters.map((c,i)=>'<a href="#character/'+i+'" class="roster-text-link"><span>'+e(c?c.name:'Character '+(i+1))+'</span><small>'+e(c?c.class+' · Level '+c.level:'Not yet revealed')+'</small><span aria-hidden="true">›</span></a>').join('');
  return '<section aria-label="The Squad"><div class="art-context"><h1 class="sr-only">The Squad</h1><span>'+count+' of 5 characters revealed</span><span>Select a character to open their profile.</span></div><div class="squad-board"><img src="'+curl('squad_image','assets/Squad.webp')+'" class="squad-art" alt="The Squad illustrated roster, with five clickable character positions">'+slots+'</div><div class="mobile-roster" aria-label="Character links">'+accessible+'</div></section>';
}
function rules(){
 const cards=[1,2,3,4].filter(i=>cv('rule_'+i+'_title')).map(i=>`<section class="panel rule"><span class="rule-num">${i}</span><div><h3>${ct('rule_'+i+'_title')}</h3><p>${ct('rule_'+i+'_body')}</p></div></section>`).join('');
 return `<article class="themed-guide series-guide"><section class="illustrated-hero"><img src="${curl('overview_art','assets/SeriesOverview.webp')}" alt="A band of adventurers setting out across snow-covered mountains"><div class="illustrated-copy"><h1>${ct('overview_title')}</h1><h2>${ct('overview_subtitle')}</h2><p>${ct('overview_intro')}</p></div></section><div class="grid"><section class="panel"><h2>${ct('challenge_title')}</h2><ul>${clines('challenge_items').map(x=>'<li>'+x+'</li>').join('')}</ul><div class="actions"><a class="button" href="${curl('twitch_url')}" target="_blank" rel="noopener">Watch on ${ct('twitch_label')}</a><a class="button" href="${curl('youtube_url')}" target="_blank" rel="noopener">Watch on ${ct('youtube_label')}</a></div></section><section class="panel"><h2>${ct('inspiration_title')}</h2>${clines('inspiration_body').map(x=>'<p>'+x+'</p>').join('')}</section></div><h2 class="ornate-heading">${ct('rules_title')}</h2><div class="grid">${cards}</div></article>`;
}
function why(){
 return `<article class="themed-guide"><h1 class="sr-only">${ct('rp_title')}</h1><img class="artwork" src="${curl('rp_art','assets/WhyRP.webp')}" alt="Roleplay illustration"><h2 class="ornate-heading">${ct('rp_title')}</h2><div class="grid three">${[1,2,3].map(i=>`<section class="panel"><h2>${ct('rp_'+i+'_title')}</h2><p>${ct('rp_'+i+'_body')}</p></section>`).join('')}</div></article>`;
}
function profileNav(i){
 return '<div class="character-nav"><a href="#squad" class="button">← The Squad</a><div class="character-tabs" aria-label="Switch character">'+data.characters.map((c,n)=>'<a href="#character/'+n+'" '+(n===i?'aria-current="page"':'')+' aria-label="'+e(c?c.name:'Character '+(n+1))+'">'+(n+1)+'</a>').join('')+'</div></div>';
}
function character(i){
 const c=data.characters[i]; if(!c)return profileNav(i)+'<section class="panel unrevealed"><h1>Character '+(i+1)+'</h1><p>Not yet revealed. Check back as the squad grows.</p></section>';
 return profileNav(i)+(c.id==='bjorbson'?'<section class="image-page"><img class="artwork" src="'+curl('dossier_image','assets/Bjorbson.webp')+'" alt="Bjorbson Bristlebeard illustrated character dossier. Original starting stats; current progression follows below."></section><h2 class="live-title">Current character progression</h2>':'')+'<div class="profile-top">'+portrait(c,true)+'<div><div class="eyebrow">'+e(c.race)+' · '+e(c.class)+'</div><h1>'+e(c.name)+'</h1><h2>'+e(c.subtitle||c.spec||'Character profile')+'</h2><div class="stats"><div>Level<strong>'+e(c.level)+(c.maxLevel?' / '+e(c.maxLevel):'')+'</strong></div><div>Specialization<strong>'+e(c.spec||'—')+'</strong></div></div>'+(c.maxLevel?bar(c.level,c.maxLevel):'')+'</div></div><div class="grid"><section class="panel"><h2>Professions</h2>'+((c.professions||[]).length?c.professions.map(p=>'<div class="prof"><strong>'+e(p.name)+'</strong><span>'+e(p.value)+' / '+e(p.max)+'</span></div>'+bar(p.value,p.max)).join(''):'<p class="muted">Not yet recorded.</p>')+'</section><section class="panel"><h2>Gear</h2>'+((c.gear||[]).length?c.gear.map(x=>'<div class="list-item">'+e(x)+'</div>').join(''):'<p class="muted">Gear updates will appear here when added.</p>')+'</section><section class="panel"><h2>Backstory</h2><p>'+e(c.backstory||'Story to come.')+'</p></section><section class="panel"><h2>Moral compass</h2><p>'+e(c.compass||'Not yet recorded.')+'</p><h3>Signature attitude</h3><p>'+e(c.attitude||'Not yet recorded.')+'</p></section></div><section class="panel" style="margin-top:18px"><h2>Roleplay one-liners</h2>'+((c.quotes||[]).length?c.quotes.map(q=>'<blockquote class="quote">'+e(q)+'</blockquote>').join(''):'<p class="muted">No quotes yet.</p>')+'</section><section class="panel"><h2>Adventure journal</h2>'+((c.journal||[]).length?c.journal.map(x=>'<div class="list-item">'+e(x)+'</div>').join(''):'<p class="muted">No journal entries yet.</p>')+'</section>';
}
function resources(){
 const guide=[1,2,3,4].map(i=>{const p='res_'+i+'_';const tag=i===4?'ul':'ol';return `<section class="panel"><h2>${i}. ${ct(p+'title')}</h2><${tag}>${clines(p+'steps').map(x=>'<li>'+x+'</li>').join('')}</${tag}>${cv(p+'note')?'<p>'+ct(p+'note')+'</p>':''}<div class="actions"><a class="button" href="${curl(p+'link_url')}" target="_blank" rel="noopener">${ct(p+'link_label')}</a>${i===1?`<a class="button" href="${curl('sheets_url')}" target="_blank" rel="noopener">Google Sheets</a>`:i===2?`<a class="button" href="${curl('github_url')}" target="_blank" rel="noopener">GitHub</a>`:i===4?`<a class="button" href="${curl('editor_url')}" target="_blank" rel="noopener">${ct('editor_label')}</a>`:''}</div></section>`;}).join('');
 const link=(label,desc,url)=>`<a href="${curl(url)}" target="_blank" rel="noopener"><strong>${ct(label)}</strong><span>${ct(desc)}</span><small>${ct(url)}</small></a>`;
 return `<article class="resource-guide themed-guide"><section class="illustrated-hero resource-illustration"><img src="${curl('resource_art','assets/ResourceLibrary.webp')}" alt="A candlelit medieval archive desk with maps, books and a quill"><div class="illustrated-copy"><h1>${ct('resource_title')}</h1><p>${ct('resource_intro')}</p><button type="button" id="print-guide">Print resource guide</button></div></section><section class="resource-hero panel"><h2>${ct('resource_tracker_title')}</h2><p>${ct('resource_tracker_body')}</p><div class="actions"><a class="button primary" href="resources/Character-Roster-Template.csv" download>${ct('resource_roster_label')}</a><a class="button" href="resources/Warband-Website-Starter.zip" download>${ct('resource_starter_label')}</a></div><p class="muted">${ct('resource_disclaimer')}</p></section><div class="grid resource-steps">${guide}</div><h2 class="resource-subhead ornate-heading">${ct('official_heading')}</h2><section class="panel resource-links">${link('official_label','official_desc','official_url')}${link('wowhead_label','wowhead_desc','wowhead_url')}</section><h2 class="resource-subhead ornate-heading">${ct('follow_heading')}</h2><section class="panel resource-links social-resources">${link('twitch_label','twitch_desc','twitch_url')}${link('youtube_label','youtube_desc','youtube_url')}</section></article>`;
}
function applyHeader(){
 const b=document.querySelector('.site-banner');b.src=curl('header_image','assets/SiteBanner.webp');b.alt=cv('header_alt');document.querySelector('.banner-link').setAttribute('aria-label',cv('site_title')+' home');
 const map={'#squad':'nav_squad','#rules':'nav_overview','#why-rp':'nav_rp','#guild':'nav_guild','#resources':'nav_resources'};document.querySelectorAll('nav a').forEach(a=>a.textContent=cv(map[a.getAttribute('href')]));
 document.querySelectorAll('.fantasy-social a').forEach((a,i)=>{const k=i?'youtube':'twitch';a.href=curl(k+'_url');const mark=a.querySelector('span');a.replaceChildren(mark,document.createTextNode(' '+cv(k+'_label')));});document.querySelector('footer span').textContent=cv('footer');
}
function render(scroll=true){
 let route=location.hash.slice(1)||'squad', html;
 if(route==='guild')html=window.Guild.page();
 else if(route==='guild-admin')html=window.Guild.adminPage();
 else if(route==='editor'||route==='resources'){route='resources';html=resources();}
 else if(route==='rules')html=rules();else if(route==='why-rp')html=why();else if(/^character\/[0-4]$/.test(route))html=character(Number(route.split('/')[1]));else{route='squad';html=squad();}
 root.innerHTML=html;document.querySelectorAll('nav a').forEach(a=>{if(a.getAttribute('href')==='#'+route||(route.startsWith('character/')&&a.getAttribute('href')==='#squad'))a.setAttribute('aria-current','page');else a.removeAttribute('aria-current');});
 document.title=(route.startsWith('character/')?(data.characters[Number(route.split('/')[1])]?.name||'Character'):({'squad':'The Squad','rules':'Series Overview','why-rp':'Why RP?','resources':'Build Your Own Adventure','guild':'Guild Hall','guild-admin':'Guild Administration'}[route]))+' | '+cv('site_title');
 if(route==='resources')document.querySelector('#print-guide').onclick=()=>window.print();
 if(route==='guild')window.Guild.bind();
 if(route==='guild-admin')window.Guild.bindAdmin();
 if(scroll){window.scrollTo(0,0);root.focus({preventScroll:true});}
}
window.addEventListener('hashchange',()=>render());window.SiteAPI.get().then(x=>{if(x?.config){Object.assign(window.CONTENT,x.config.fields);if(Array.isArray(x.config.characters))data.characters=x.config.characters;}}).catch(()=>{}).finally(()=>{applyHeader();render(false);});
