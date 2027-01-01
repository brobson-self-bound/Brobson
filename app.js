'use strict';
const root = document.querySelector('main');
const data = window.SQUAD_DATA;
const e = x => String(x ?? '').replace(/[&<>"']/g, m => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[m]));
const percent = (x,max) => max > 0 ? Math.max(0,Math.min(100,100*Number(x)/Number(max))) : 0;
const bar = (value,max) => '<div class="bar" role="progressbar" aria-valuemin="0" aria-valuemax="'+e(max)+'" aria-valuenow="'+e(value)+'"><span style="width:'+percent(value,max)+'%"></span></div>';
const safeImage = s => /^(assets\/[\w./-]+|https:\/\/[^\s"'<>\\]+)$/i.test(s || '') ? s : '';
// Use the original full artwork solely as a CSS face crop; do not show the dossier text in portraits.
const frameTheme = c => /paladin|priest/i.test(c.class||'')?'Holy-Light':/mage|shaman/i.test(c.class||'')?'Frost-Ward':'Forge-Embers';
const portrait = (c,large=false) => {
 const img=safeImage(c.portrait)||(c.id==='bjorbson'?'assets/Bjorbson.webp':'');
 if(!img)return '<div class="living-portrait '+(large?'profile-art':'portrait')+' portrait-placeholder" role="img" aria-label="'+e(c.name)+' portrait unavailable">?</div>';
 const dossier=/\/Bjorbson\.webp(?:[?#].*)?$/i.test(img)||c.portraitStyle==='bjorbson';
 const chosen={'Holy Light':'Holy-Light','Frost Ward':'Frost-Ward','Forge Embers':'Forge-Embers'}[c.frame];
 const theme=chosen||frameTheme(c),standard=c.frame==='Standard';
 const frame=standard?'':(c.animations===false?'<img class="portrait-frame static-frame" src="./'+theme+'-Still.png" alt="" aria-hidden="true">':'<picture class="portrait-frame" aria-hidden="true"><source media="(prefers-reduced-motion: reduce)" srcset="./'+theme+'-Still.png"><img src="./'+theme+'-Transparent.webp" alt="" decoding="async"></picture>');
 return '<div class="living-portrait '+(large?'profile-art':'portrait')+(standard?' standard-frame':'')+'" role="img" aria-label="'+e(c.name)+' portrait"><span class="character-photo'+(dossier?' face-crop':'')+'" style="background-image:url(&quot;'+e(img)+'&quot;)"></span>'+frame+'</div>';
};
function livingProgress(name,value,max,compact=false,theme='',animations=true){
 const known=value!==null&&value!==''&&value!==undefined&&max!==null&&max!==''&&Number.isFinite(Number(value))&&Number.isFinite(Number(max))&&Number(max)>0;
 if(!known)return '<div class="progress-missing '+(compact?'compact-missing':'')+'"><strong>'+e(name)+'</strong><small>'+e(value??'—')+' / '+e(max??'—')+'</small></div>';
 const v=Math.max(0,Math.min(Number(value),Number(max))),m=Number(max);
 const label=e(name),stat=e(v)+' / '+e(m);
 const standard='<div class="progress-fallback"><div class="prof"><strong>'+label+'</strong><span>'+stat+'</span></div><div class="bar" aria-hidden="true"><span style="width:'+percent(v,m)+'%"></span></div></div>';
 return '<div class="living-progress '+(compact?'compact-progress':'full-progress')+'" data-living-progress data-static="'+(animations===false?'true':'false')+'" data-label="'+label+'" data-value="'+e(v)+'" data-max="'+e(m)+'" data-theme="'+e(theme)+'" role="progressbar" aria-label="'+label+'" aria-valuemin="0" aria-valuemax="'+e(m)+'" aria-valuenow="'+e(v)+'" aria-valuetext="'+stat+'"><div class="compact-label" aria-hidden="true"><span>'+label+'</span><span>'+stat+'</span></div>'+standard+'<canvas class="living-canvas" width="'+(compact?583:720)+'" height="'+(compact?46:132)+'" aria-hidden="true"></canvas></div>';
}
function rulesGraphic(){
 const url=cv('rules_graphic');
 return !url||url==='assets/ChallengeGuide.webp'?'./ChallengeGuide.webp':curl('rules_graphic','./ChallengeGuide.webp');
}
// The GitHub web uploader placed frame and rules art in the repository root.
// Try the original directory as a portable fallback, and hide a failed frame.
function bindArtworkFallback(root){
 root.querySelectorAll('.portrait-frame img, img.static-frame, .original-guide img').forEach(img=>{
  function recover(){
   const picture=img.closest('picture'),url=img.currentSrc||img.src;
   if(!img.dataset.fallbackTried){
    img.dataset.fallbackTried='1';
    const filename=url.split('/').pop().split('?')[0];
    if(picture)picture.querySelectorAll('source').forEach(source=>source.remove());
    if(/^(Holy-Light|Frost-Ward|Forge-Embers)-(Still\.png|Transparent\.webp)$/.test(filename)){img.src='assets/frames/'+filename;return;}
    if(filename==='ChallengeGuide.webp'){img.src='assets/ChallengeGuide.webp';return;}
   }
   const portrait=img.closest('.living-portrait');
   if(portrait){portrait.classList.add('standard-frame');(picture||img).hidden=true;}
  }
  img.addEventListener('error',recover);
  if(img.complete&&!img.naturalWidth)recover();
 });
}
const miniProfessions = c => (c.professions||[]).length?'<div class="slot-professions">'+(c.professions||[]).filter(p=>!p.secondary).slice(0,2).map(p=>livingProgress(p.name,p.value,p.max,true,'',c.animations)).join('')+'</div>':'<small>Professions TBD</small>';
function squad(){
 const count=data.characters.filter(Boolean).length;
 const slots=data.characters.map((c,i)=>{
  const label=c?c.name+' — '+(c.class||'')+', level '+(c.level??'—'):'Character '+(i+1)+' — Not yet revealed';
  const orb=c?portrait(c):'<span class="squad-silhouette" aria-hidden="true"></span>';
  return '<a class="squad-roster-card '+(c?'is-revealed':'is-unrevealed')+(c?.animations===false?' no-motion':'')+'" href="#character/'+i+'" aria-label="'+e(label)+'"><div class="squad-avatar-wrap"><div class="squad-avatar-orb">'+orb+'<span class="squad-avatar-rim" aria-hidden="true"></span></div><span class="squad-badge squad-number" aria-hidden="true">'+(i+1)+'</span>'+(c?'<span class="squad-badge squad-faction" title="Alliance series" aria-hidden="true"></span>':'')+'</div><div class="squad-card-info">'+(c?'<strong class="squad-name">'+e(c.name)+'</strong><span class="squad-character-meta">'+e(c.class||'')+' · Level '+e(c.level??'—')+'</span>'+miniProfessions(c):'<strong class="squad-name">Character '+(i+1)+'</strong><span class="squad-character-meta">Not yet revealed</span><div class="squad-empty-skills" aria-hidden="true"><i></i><i></i></div>')+'</div><span class="squad-card-chevron" aria-hidden="true">›</span></a>';
 }).join('');
 const art=curl('squad_image','assets/Squad.webp');
 const cleanArt=art==='assets/Squad.webp'?'./Squad-Blank.png':art;
 return '<section aria-label="The Squad"><div class="art-context"><span>'+count+' of 5 characters revealed</span><span>Select a character to open their profile.</span></div><div class="squad-roster-board" style="--squad-art:url(&quot;assets/Squad.webp&quot;);--squad-clean:url(&quot;'+cleanArt+'&quot;)"><div class="squad-restored-backdrop" aria-hidden="true"><span class="squad-art-top"></span><span class="squad-art-middle"></span><span class="squad-art-bottom"></span></div><h1 class="sr-only">The Squad</h1><div class="squad-roster-parchment"><div class="squad-roster-list">'+slots+'</div></div></div></section>';
}
function communityCTA(){return `<section class="join-community"><div><h2>${ct('community_cta_title')}</h2><p>${ct('community_cta_text')}</p></div><div class="actions"><a class="button primary" data-analytics="click_start" href="${curl('community_cta_url','https://worldofwarcraft.blizzard.com/en-us/forever')}" target="_blank" rel="noopener">${ct('community_cta_label')}</a><a class="button" href="#guild">Meet the community</a></div></section>`;}
function rules(){
 const cards=[1,2,3,5,4].filter(i=>cv('rule_'+i+'_title')).map((i,n)=>`<li><span class="rule-num">${n+1}</span><div><h3>${ct('rule_'+i+'_title')}</h3><p>${ct('rule_'+i+'_body')}</p></div></li>`).join('');
 return `<article class="series-guide refreshed-overview"><section class="overview-hero"><img src="${curl('overview_art','assets/SeriesOverview.webp')}" alt="Adventurers setting out across snowy mountains"><div><h1>${ct('overview_title')}</h1><p>${ct('overview_intro')}</p><a class="button primary" href="#squad">Meet the squad</a></div></section><figure class="original-guide"><img class="artwork" src="${rulesGraphic()}" alt="Illustrated self-found challenge, five rules, and inspiration. The editable text version follows below." width="1536" height="1024"></figure><div class="overview-columns"><section class="panel challenge-card"><h2>${ct('challenge_title')}</h2><ul>${clines('challenge_items').map(x=>'<li>'+x+'</li>').join('')}</ul><div class="actions"><a class="button" href="${curl('twitch_url')}" target="_blank" rel="noopener">Twitch</a><a class="button" href="${curl('youtube_url')}" target="_blank" rel="noopener">YouTube</a></div></section><section class="panel rules-card"><h2>${ct('rules_title')}</h2><ol class="rule-list">${cards}</ol></section><section class="panel inspiration-card"><h2>${ct('inspiration_title')}</h2>${clines('inspiration_body').map(x=>'<p>'+x+'</p>').join('')}</section></div>${communityCTA()}</article>`;
}
function why(){
 return `<article class="themed-guide why-rp-guide"><h1 class="sr-only">${ct('rp_title')}</h1><img class="artwork" src="${curl('rp_art','assets/WhyRP.webp')}" alt="Roleplay illustration"><h2 class="ornate-heading">${ct('rp_title')}</h2><div class="grid three why-rp-cards">${[1,2,3].map(i=>`<section class="panel why-rp-card"><h2 id="why-rp-heading-${i}">${ct('rp_'+i+'_title')}</h2><div class="why-rp-scroll" role="region" aria-labelledby="why-rp-heading-${i}"><p>${ct('rp_'+i+'_body')}</p></div></section>`).join('')}</div></article>`;
}
// Size the three Why RP cards to the shortest complete card, with enough
// space for at least two lines of body copy beneath the tallest heading.
let whyRpResizeObserver=null;
function sizeWhyRpCards(){
 const group=root.querySelector('.why-rp-cards');
 if(!group)return;
 const cards=[...group.querySelectorAll('.why-rp-card')];
 if(!cards.length)return;
 group.style.removeProperty('--why-rp-card-height');
 const natural=cards.map(card=>card.getBoundingClientRect().height);
 const minimum=cards.map(card=>{
  const body=card.querySelector('.why-rp-scroll');
  const line=parseFloat(getComputedStyle(body).lineHeight)||28.8;
  return card.getBoundingClientRect().height-body.getBoundingClientRect().height+2*line;
 });
 // Cap very long cards even if every text entry is lengthy.
 const height=Math.ceil(Math.max(Math.max(...minimum),Math.min(460,...natural)));
 group.style.setProperty('--why-rp-card-height',height+'px');
 for(const card of cards){
  const body=card.querySelector('.why-rp-scroll');
  if(body.scrollHeight>body.clientHeight+1)body.tabIndex=0;
  else body.removeAttribute('tabindex');
 }
}
function watchWhyRpCards(){
 const group=root.querySelector('.why-rp-cards');if(!group)return;
 sizeWhyRpCards();
 if(typeof ResizeObserver==='undefined')return;
 let width=group.getBoundingClientRect().width;
 whyRpResizeObserver=new ResizeObserver(()=>{
  const current=group.getBoundingClientRect().width;
  if(Math.abs(current-width)<.5)return;
  width=current;sizeWhyRpCards();
 });
 whyRpResizeObserver.observe(group);
}
function profileNav(i){
 return '<div class="character-nav"><a href="#squad" class="button">← The Squad</a><div class="character-tabs" aria-label="Switch character">'+data.characters.map((c,n)=>'<a href="#character/'+n+'" '+(n===i?'aria-current="page"':'')+' aria-label="'+e(c?c.name:'Character '+(n+1))+'">'+(n+1)+'</a>').join('')+'</div></div>';
}
function armoryButton(c){
 const url=String(c.armory||'');
 return /^https:\/\/worldofwarcraft\.blizzard\.com\/[a-z]{2}-[a-z]{2}\/forever\/(us|eu|kr|tw)\/armory\/character\/[A-Za-z0-9%_-]+\/?$/i.test(url)?'<div class="actions"><a class="button" data-analytics="click_armory" href="'+e(url)+'" target="_blank" rel="noopener">View Armory ↗</a></div>':'';
}
function professionGroups(c){
 return [false,true].map(secondary=>{const ps=c.professions.filter(p=>Boolean(p.secondary)===secondary);return ps.length?'<h3 class="profession-group">'+(secondary?'Secondary professions':'Primary professions')+'</h3>'+ps.map(p=>livingProgress(p.name,p.value,p.max,false,'',c.animations)).join(''):'';}).join('');
}
function character(i){
 const c=data.characters[i]; if(!c)return profileNav(i)+'<section class="panel unrevealed"><h1>Character '+(i+1)+'</h1><p>Not yet revealed. Check back as the squad grows.</p></section>';
 return profileNav(i)+(c.id==='bjorbson'?'<section class="image-page"><img class="artwork" src="'+curl('dossier_image','assets/Bjorbson.webp')+'" alt="Bjorbson Bristlebeard illustrated character dossier. Original starting stats; current progression follows below."></section><h2 class="live-title">Current character progression</h2>':'')+'<div class="profile-top">'+portrait(c,true)+'<div><div class="eyebrow">'+e(c.race)+' · '+e(c.class)+'</div><h1>'+e(c.name)+'</h1><h2>'+e(c.subtitle||c.spec||'Character profile')+'</h2><div class="stats"><div>Level<strong>'+e(c.level)+(c.maxLevel?' / '+e(c.maxLevel):'')+'</strong></div><div>Specialization<strong>'+e(c.spec||'—')+'</strong></div></div>'+(c.maxLevel?livingProgress('Level',c.level,c.maxLevel,false,c.class==='Paladin'?'paladin':'generic',c.animations):'')+armoryButton(c)+'</div></div><div class="grid"><section class="panel"><h2>Professions</h2>'+((c.professions||[]).length?professionGroups(c):'<p class="muted">Not yet recorded.</p>')+'</section><section class="panel"><h2>Gear</h2>'+((c.gear||[]).length?c.gear.map(x=>'<div class="list-item">'+e(x)+'</div>').join(''):'<p class="muted">Gear updates will appear here when added.</p>')+'</section><section class="panel"><h2>Backstory</h2><p>'+e(c.backstory||'Story to come.')+'</p></section><section class="panel"><h2>Moral compass</h2><p>'+e(c.compass||'Not yet recorded.')+'</p><h3>Signature attitude</h3><p>'+e(c.attitude||'Not yet recorded.')+'</p></section></div><section class="panel" style="margin-top:18px"><h2>Roleplay one-liners</h2>'+((c.quotes||[]).length?c.quotes.map(q=>'<blockquote class="quote">'+e(q)+'</blockquote>').join(''):'<p class="muted">No quotes yet.</p>')+'</section><section class="panel"><h2>Adventure journal</h2>'+((c.journal||[]).length?c.journal.map(x=>'<div class="list-item">'+e(x)+'</div>').join(''):'<p class="muted">No journal entries yet.</p>')+'</section>';
}
function resources(){
 const guide=[1,2,3,4].map(i=>{const p='res_'+i+'_';const tag=i===4?'ul':'ol';return `<section class="panel"><h2>${i}. ${ct(p+'title')}</h2><${tag}>${clines(p+'steps').map(x=>'<li>'+x+'</li>').join('')}</${tag}>${cv(p+'note')?'<p>'+ct(p+'note')+'</p>':''}<div class="actions"><a class="button" href="${curl(p+'link_url')}" target="_blank" rel="noopener">${ct(p+'link_label')}</a>${i===1?`<a class="button" href="${curl('sheets_url')}" target="_blank" rel="noopener">Google Sheets</a>`:i===2?`<a class="button" href="${curl('github_url')}" target="_blank" rel="noopener">GitHub</a>`:i===4?`<a class="button" href="${curl('editor_url')}" target="_blank" rel="noopener">${ct('editor_label')}</a>`:''}</div></section>`;}).join('');
 const link=(label,desc,url)=>`<a href="${curl(url)}" target="_blank" rel="noopener"><strong>${ct(label)}</strong><span>${ct(desc)}</span><small>${ct(url)}</small></a>`;
 return `<article class="resource-guide themed-guide"><a class="resource-contact-banner" href="mailto:Brobsonbusiness@gmail.com"><img src="./Brobson-Contact-Us.webp" width="1774" height="887" alt="Contact Us — questions about the challenge, adventure sheet setup, feedback, site suggestions or sponsorship? Email Brobsonbusiness@gmail.com." decoding="async"></a><section class="illustrated-hero resource-illustration"><img src="${curl('resource_art','assets/ResourceLibrary.webp')}" alt="A candlelit medieval archive desk with maps, books and a quill"><div class="illustrated-copy"><h1>${ct('resource_title')}</h1><p>${ct('resource_intro')}</p><button type="button" id="print-guide" data-analytics="print_resources">Print resource guide</button></div></section><section class="resource-hero panel"><h2>${ct('resource_tracker_title')}</h2><p>${ct('resource_tracker_body')}</p><div class="actions"><a class="button primary" href="./Self-Found-Warband-Tracker.xlsx" download="Self-Found-Warband-Tracker.xlsx" data-analytics="download_tracker">${ct('resource_roster_label')||'Download personal tracker'}${String(cv('resource_roster_label')||'').toLowerCase().includes('.xlsx')?'':' (.xlsx)'}</a><a class="button" href="https://sheets.google.com" target="_blank" rel="noopener">Open Google Sheets ↗</a><a class="button" href="resources/Character-Roster-Template.csv" download data-analytics="download_csv">Website-starter CSV</a><a class="button" href="resources/Warband-Website-Starter.zip" download data-analytics="download_starter">${ct('resource_starter_label')}</a></div><p>For your own Google Sheets copy, download the workbook, upload it to your Google Drive, open it in Google Sheets, then choose <strong>File → Save as Google Sheets</strong>.</p><p class="muted">${ct('resource_disclaimer')}</p></section><div class="grid resource-steps">${guide}</div><h2 class="resource-subhead ornate-heading">${ct('official_heading')}</h2><section class="panel resource-links">${link('official_label','official_desc','official_url')}${link('wowhead_label','wowhead_desc','wowhead_url')}</section><h2 class="resource-subhead ornate-heading">${ct('follow_heading')}</h2><section class="panel resource-links social-resources">${link('twitch_label','twitch_desc','twitch_url')}${link('youtube_label','youtube_desc','youtube_url')}</section></article>`;
}
function applyHeader(){
 const b=document.querySelector('.site-banner');b.src=curl('header_image','assets/SiteBanner.webp');b.alt=cv('header_alt');document.querySelector('.banner-link').setAttribute('aria-label',cv('site_title')+' home');
 const map={'#squad':'nav_squad','#rules':'nav_overview','#why-rp':'nav_rp','#guild':'nav_guild','#resources':'nav_resources'};document.querySelectorAll('nav a').forEach(a=>a.textContent=cv(map[a.getAttribute('href')]));
 document.querySelectorAll('.fantasy-social a').forEach((a,i)=>{const k=i?'youtube':'twitch';a.href=curl(k+'_url');const mark=a.querySelector('span');a.replaceChildren(mark,document.createTextNode(' '+cv(k+'_label')));});document.querySelector('footer span').textContent=cv('footer');
}
function render(scroll=true){
 let route=location.hash.slice(1)||'rules', html;
 if(route==='guild')html=window.Guild.page();
 else if(route==='guild-admin')html=window.Guild.adminPage();
 else if(route==='editor'||route==='resources'){route='resources';html=resources();}
 else if(route==='rules')html=rules();else if(route==='why-rp')html=why();else if(/^character\/[0-4]$/.test(route))html=character(Number(route.split('/')[1]));else if(route==='squad'){html=squad();}else{route='rules';html=rules();}
 if(whyRpResizeObserver){whyRpResizeObserver.disconnect();whyRpResizeObserver=null;}
 root.innerHTML=html; if(route==='why-rp')watchWhyRpCards(); bindArtworkFallback(root); window.LivingBars?.mount(root); if(route!=='guild-admin')window.SiteAPI.track('view_'+(route.startsWith('character/')?'character':route.replace('-','_')));document.querySelectorAll('nav a').forEach(a=>{if(a.getAttribute('href')==='#'+route||(route.startsWith('character/')&&a.getAttribute('href')==='#squad'))a.setAttribute('aria-current','page');else a.removeAttribute('aria-current');});
 document.title=(route.startsWith('character/')?(data.characters[Number(route.split('/')[1])]?.name||'Character'):({'squad':'The Squad','rules':'Series Overview','why-rp':'Why RP?','resources':'Build Your Own Adventure','guild':'Guild Hall','guild-admin':'Guild Administration'}[route]))+' | '+cv('site_title');
 if(route==='resources')document.querySelector('#print-guide').onclick=()=>window.print();
 if(route==='guild')window.Guild.bind();
 if(route==='guild-admin')window.Guild.bindAdmin();
 if(scroll){window.scrollTo(0,0);root.focus({preventScroll:true});}
}
window.addEventListener('hashchange',()=>render());window.SiteAPI.get().then(x=>{if(x?.config){Object.assign(window.CONTENT,x.config.fields);if(Array.isArray(x.config.characters))data.characters=x.config.characters;}}).catch(()=>{}).finally(()=>{applyHeader();render(false);});

document.addEventListener('click',ev=>{const a=ev.target.closest('a,button,summary');if(!a)return;let metric=a.dataset.analytics;const href=a.getAttribute('href')||'';if(!metric){if(href===cv('twitch_url'))metric='click_twitch';else if(href===cv('youtube_url'))metric='click_youtube';else if(href.startsWith('#character/'))metric='click_character';}if(metric)window.SiteAPI.track(metric);});
