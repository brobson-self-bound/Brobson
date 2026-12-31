(() => {
'use strict';
const main=document.querySelector('main'); if(!main)return;
const slots=[['head','Head'],['neck','Neck'],['shoulders','Shoulders'],['back','Back'],['chest','Chest'],['shirt','Shirt'],['tabard','Tabard'],['wrist','Wrists'],['hands','Hands'],['waist','Waist'],['legs','Legs'],['feet','Feet'],['ring1','Ring 1'],['ring2','Ring 2'],['trinket1','Trinket 1'],['trinket2','Trinket 2'],['mainhand','Main hand'],['offhand','Off hand'],['rangedrelic','Ranged / Relic'],['ammo','Ammunition'],['quiver','Quiver / Ammo pouch']];
const el=(tag,cls,txt)=>{const n=document.createElement(tag);if(cls)n.className=cls;if(txt!=null)n.textContent=txt;return n};
const panel=(title,cls)=>{const p=el('section','panel '+cls);p.append(el('h2','',title));return p};
const url=v=>{try{const u=new URL(v);return u.protocol==='https:'&&!u.username&&!u.password?u.href:null}catch{return null}};
function gear(c){
 const p=panel('Gear','brp-gear'); const list=el('div','brp-gear-grid');
 const map=new Map((Array.isArray(c.equipment)?c.equipment:[]).map(g=>[g.slot,g]));
 const filled=slots.filter(([id])=>String(map.get(id)?.name||'').trim()).length;
 p.append(el('p','brp-hint',filled+' / '+slots.length+' slots recorded · Includes class-specific slots'));
 for(const [id,label] of slots){
  const g=map.get(id)||{},name=String(g.name||'').trim(),href=name&&url(g.url);
  const row=el('div','brp-gear-row'+(name?'':' brp-empty'));
  row.append(el('span','brp-slot-mark',label.split(' ').map(x=>x[0]).join('').slice(0,2)),el('span','brp-slot-label',label));
  const value=href?el('a','brp-item',name):el('span','brp-item',name||'Not recorded');
  if(href){value.href=href;value.target='_blank';value.rel='noopener noreferrer';value.title='Open item reference (new tab)';value.append(el('span','brp-external',' ↗'));}
  row.append(value);list.append(row);
 } p.append(list);
 if(Array.isArray(c.gear)&&c.gear.length){const d=el('details','brp-notes');d.append(el('summary','','Previous gear notes'));for(const v of c.gear)d.append(el('p','',v));p.append(d)}
 return p;
}

// Story scenes are configured separately in story-gallery.js.
function storyGallery(c){
 const p=panel('Bjorbson Bristlebeard: Tempered By Betrayal','brp-story-gallery');
 p.setAttribute('aria-label','Illustrated character story');
 const configured=window.BROBSON_STORY_GALLERIES?.[c.id]||[];
 const slides=(Array.isArray(configured)?configured:[]).filter(x=>x&&typeof x.src==='string'&&(/^(?:assets\/|story-images\/)[\w./-]+$/i.test(x.src)||url(x.src)));
 const viewport=el('div','brp-gallery-viewport'),img=el('img','brp-gallery-image'),empty=el('div','brp-gallery-empty');
 empty.append(el('span','brp-gallery-empty-title','Story illustrations coming soon'));
 const caption=el('p','brp-gallery-caption'),controls=el('div','brp-gallery-controls');
 const prev=el('button','brp-gallery-arrow','‹'),next=el('button','brp-gallery-arrow','›'),counter=el('span','brp-gallery-count'),dots=el('div','brp-gallery-dots');
 for(const [button,label] of [[prev,'Previous story illustration'],[next,'Next story illustration']]){button.type='button';button.setAttribute('aria-label',label)}
 caption.setAttribute('aria-live','polite');counter.setAttribute('aria-live','polite');img.decoding='async';
 let current=0;
 viewport.append(img,empty);controls.append(prev,counter,next);p.append(viewport,caption,controls,dots);
 const dotButtons=slides.map((slide,i)=>{const b=el('button','brp-gallery-dot');b.type='button';b.setAttribute('aria-label','Show illustration '+(i+1));b.addEventListener('click',()=>show(i));dots.append(b);return b});
 function show(i){
  if(!slides.length){img.hidden=true;empty.hidden=false;caption.hidden=true;prev.disabled=next.disabled=true;counter.textContent='No illustrations yet';dots.hidden=true;return}
  current=(i+slides.length)%slides.length;const slide=slides[current];
  empty.hidden=true;img.hidden=false;img.alt=slide.alt||slide.title||'Story illustration '+(current+1);caption.textContent=[slide.title,slide.caption].filter(Boolean).join(' — ');caption.hidden=!caption.textContent;
  img.onerror=()=>{img.hidden=true;empty.hidden=false;empty.firstChild.textContent='Illustration unavailable'};
  img.src=slide.src;counter.textContent=(current+1)+' / '+slides.length;prev.disabled=next.disabled=slides.length<2;dots.hidden=slides.length<2;
  dotButtons.forEach((b,j)=>{if(j===current)b.setAttribute('aria-current','true');else b.removeAttribute('aria-current')});
 }
 prev.addEventListener('click',()=>show(current-1));next.addEventListener('click',()=>show(current+1));
 p.addEventListener('keydown',e=>{if(slides.length<2)return;if(e.key==='ArrowLeft'||e.key==='ArrowRight'){e.preventDefault();show(current+(e.key==='ArrowLeft'?-1:1))}});
 show(0);return p;
}
function gearPortrait(c,top){
 const figure=el('figure','brp-gear-portrait');
 const art=top.querySelector('.profile-art');if(art)figure.append(art);
 const banner=el('figcaption','brp-gear-nameplate',c.name);figure.append(banner);return figure;
}

function upgrade(){
 const m=location.hash.match(/^#character\/(\d+)$/),top=main.querySelector('.profile-top');if(!m||!top||main.querySelector('.brp-profile'))return;
 const c=window.SQUAD_DATA?.characters?.[Number(m[1])];if(!c)return;
 const children=[...main.children],oldGrid=children.find(x=>x.classList.contains('grid'));
 const oldPanels=[...(oldGrid?.children||[])];
 const find=(a,title)=>a.find(n=>n.querySelector('h2')?.textContent.trim().toLowerCase()===title.toLowerCase());
 const dossier=children.find(x=>x.classList.contains('image-page'));
 const nav=children.find(x=>x.classList.contains('character-nav'));
 const root=el('article','brp-profile'+(c.animations===false||c.display?.goldMotion===false?' brp-motion-off':'')),upper=el('div','brp-top'),passport=panel(c.name,'brp-passport'),lore=panel('Character story','brp-lore');
 const portrait=el('div','brp-portrait');
 const illustrated=!!dossier;
 const newBjorbsonLayout=c.id==='bjorbson';
 if(newBjorbsonLayout)root.classList.add('brp-bjorbson-layout');
 if(dossier){
  passport.classList.add('brp-illustrated-passport');
  portrait.classList.add('brp-clean-passport');
  // The clean asset contains the unaltered original portrait frame, lettering,
  // nameplate and stat rails. Only the current-level digit was removed.
  dossier.classList.add('brp-portrait-window');
  portrait.append(dossier);
  const values=[c.name,c.race,c.class,c.spec,c.level==null?'—':String(c.level)];
  const baked=['Bjorbson Bristlebeard','Dwarf','Paladin','Protection / Retribution'];
  const rows=el('div','brp-live-art-values');
  const names=['Name','Race','Class','Specialization','Current level'];
  values.forEach((value,i)=>{
   // If unchanged, leave the ORIGINAL hand-lettered row untouched.
   if(i<4&&String(value||'').trim()===baked[i])return;
   const n=el('div','brp-live-art-value row-'+i,value||'—');n.setAttribute('aria-label',names[i]+': '+(value||'—'));
   rows.append(n);
  });
  if(String(c.name||'').trim()!==baked[0])portrait.append(el('div','brp-live-nameplate',c.name||''));
  portrait.append(rows);
 } else {const art=top.querySelector('.profile-art');if(art)portrait.append(art)}
 // The original full dossier is cropped, so the static printed stats and professions are not repeated.
 passport.prepend(portrait);
 if(illustrated){passport.querySelector('h2').classList.add('sr-only');passport.classList.add('brp-original-art');}
 const facts=el('dl','brp-facts');for(const [k,v] of [['Race',c.race],['Class',c.class],['Specialization',c.spec],['Level',c.level==null?'—':c.level+(c.maxLevel?' / '+c.maxLevel:'')]])facts.append(el('dt','',k),el('dd','',v||'—'));
 if(illustrated)facts.classList.add('sr-only');passport.append(facts);
 const level=top.querySelector('[data-living-progress]');if(level)passport.append(level);
 const action=top.querySelector('.actions');if(action)passport.append(action);
 // Quick illustrated story highlights remain separate from the full, editable typed lore.
 const highlights=el('section','brp-highlights'+(illustrated?' brp-dossier-highlights':''));
 const title=el('h3','brp-highlights-title',c.display?.highlightsTitle||c.subtitle||'Character highlights');
 highlights.append(title);
 const summaries=el('div','brp-highlights-list');
 function excerpt(v){const text=String(v||'').trim();if(!text)return '';const first=text.match(/^.+?[.!?](?=\s|$)/s)?.[0]||text;if(first.length<=126)return first;return first.slice(0,122).replace(/\s+\S*$/,'')+'…'}
 const h=c.highlights||{};
 for(const [label,value] of [['Backstory',h.backstory||excerpt(c.backstory)],['Moral compass',h.compass||excerpt(c.compass)],['Signature attitude',h.attitude||excerpt(c.attitude)],['Roleplay',h.quote||c.quotes?.[0]]]){
  if(!value)continue;
  const n=el('div','brp-highlight');
  const heading=el('span','brp-highlight-label',label);
  if(illustrated&&label==='Backstory')heading.textContent='The betrayal';if(label==='Roleplay')heading.textContent='Roleplay one-liners';
  n.append(heading,el('p','',value));summaries.append(n);
 }
 if(summaries.children.length)highlights.append(summaries);
 const storyFrame=el('section','brp-story-frame');
 const requestedHeight=Number(c.display?.storyHeight);if(Number.isFinite(requestedHeight)&&requestedHeight>=420&&requestedHeight<=1000)storyFrame.style.setProperty('--brp-story-height',requestedHeight+'px');
 const fullHeading=el('h3','brp-full-story-title',newBjorbsonLayout?'Character Summary':(c.display?.storyTitle||'Full character story'));storyFrame.append(fullHeading);
 const scroll=el('div','brp-lore-scroll');scroll.tabIndex=0;scroll.setAttribute('role','region');scroll.setAttribute('aria-label',newBjorbsonLayout?'Scrollable character summary':'Scrollable character story');
 function section(title,content){const x=el('section','brp-lore-part');const chapter=el('h3','',title);
 
 x.append(chapter);if(Array.isArray(content)){for(const v of content)x.append(el('blockquote','quote',v));if(!content.length)x.append(el('p','muted','Not yet recorded.'))}else for(const p of String(content||'Not yet recorded.').split(/\n+/))x.append(/^the betrayal$/i.test(p.trim())?el('h4','brp-betrayal-heading',p):el('p','',p));scroll.append(x)}
 if(newBjorbsonLayout){
  section('The Betrayal (TL:DR)',c.profileExtras?.summary||'Exiled for refusing a corrupt order that would sacrifice innocents, Bjorbson forged a new purpose: serving the Light on his own terms.');
  const first=scroll.lastElementChild,more=el('details','brp-full-backstory'),toggle=el('summary','','Read the full RP story');
  const full=el('div','brp-full-backstory-copy');for(const paragraph of String(c.backstory||'Not yet recorded.').split(/\n+/))full.append(el('p','',paragraph));
  more.append(toggle,full);first.append(more);
 }else section('Backstory',c.backstory);section('Moral compass',c.compass);section('Signature attitude',c.attitude);section('Roleplay one-liners',c.quotes||[]);
 storyFrame.append(scroll);const stack=el('div','brp-left-stack');stack.append(passport);if(!newBjorbsonLayout&&summaries.children.length)stack.append(highlights);
 if(newBjorbsonLayout){const storyStack=el('div','brp-right-stack'),gallery=storyGallery(c);gallery.classList.add('brp-motion-frame');storyStack.append(gallery,storyFrame);upper.append(stack,storyStack)}else upper.append(stack,storyFrame);
 const lower=el('div','brp-lower');
 let prof=find(oldPanels,'Professions')||panel('Professions','');prof.classList.add('brp-professions');
 const secondary=['First Aid','Cooking','Fishing'],recorded=(c.professions||[]).map(p=>String(p.name).toLowerCase());
 if(!prof.querySelector('.profession-group:nth-of-type(2)')&&!(c.professions||[]).some(p=>p.secondary))prof.append(el('h3','profession-group','Secondary professions'));
 for(const n of secondary)if(!recorded.includes(n.toLowerCase())){const p=el('div','progress-missing');p.append(el('strong','',n),el('small','','Not recorded'));prof.append(p)}
 if(illustrated){prof.classList.add('brp-original-forge');prof.append(el('div','brp-forge-detail'));}
 const equipment=gear(c);
 const gearWindow=equipment.querySelector('.brp-gear-grid');if(gearWindow){gearWindow.tabIndex=0;gearWindow.setAttribute('role','region');gearWindow.setAttribute('aria-label','Scrollable gear slots');}
 if(newBjorbsonLayout){
  stack.append(prof);
  lower.classList.add('brp-centered-gear');
  lower.append(gearPortrait(c,top),equipment);
 }else lower.append(prof,equipment);
 let journal=find(children,'Adventure journal')||find(children,'Adventure log')||panel('Adventure log','');
 journal.classList.add('brp-journal');journal.querySelector('h2').textContent='Adventure log';
 const journalScroll=el('div','brp-journal-scroll');journalScroll.tabIndex=0;journalScroll.setAttribute('role','region');journalScroll.setAttribute('aria-label','Scrollable adventure log');for(const node of [...journal.children].slice(1))journalScroll.append(node);journal.append(journalScroll);
 root.append(upper,lower);
 const extras=newBjorbsonLayout&&window.BrobsonProfileExtras?.build(c);
 if(extras)root.append(extras);
 root.append(journal);
 // The same gold sweep as the original site; these decorators never replace
 // the existing living-portrait, portrait frames, or progress canvases.
 const frames=[illustrated?portrait:passport,highlights,storyFrame,prof,equipment,journal];
 for(const frame of frames)if(frame?.isConnected||root.contains(frame))frame.classList.add('brp-motion-frame');
 
 main.replaceChildren(...(nav?[nav]:[]),root);
 window.LivingBars?.mount(main);
}
new MutationObserver(upgrade).observe(main,{childList:true,subtree:true});upgrade();
})();
