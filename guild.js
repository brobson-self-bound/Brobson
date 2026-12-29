(()=> {
 const esc=x=>String(x??'').replace(/[&<>"']/g,m=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[m]));
 const kinds=['Character profile','Guild milestone','Looking for group','Event'];
 const info=()=>{
 if(cv('guild_info_status')!=='Published'||!cv('guild_name'))return `<section class="guild-coming themed-guide"><div class="panel"><h2>${ct('guild_soon_title')}</h2><p>${ct('guild_soon_body')}</p></div><img class="artwork" src="${curl('guild_soon_art','assets/GuildComingSoon.webp')}" alt="Friendly guild adventurers hanging a Coming Soon sign"></section>`;
 const entries=[['guild_realm','Realm'],['guild_faction','Faction'],['guild_leader','Guild leadership'],['guild_description','About the guild'],['guild_recruitment','Recruitment'],['guild_requirements','Membership requirements'],['guild_rules','Guild rules'],['guild_activities','Activities and events'],['guild_schedule','Schedule'],['guild_join','How to join'],['guild_contact','In-game contact']].filter(([key])=>cv(key)).map(([key,label])=>`<section class="panel"><h3>${esc(label)}</h3><p class="guild-story">${ct(key)}</p></section>`).join('');
 return `<article class="themed-guide guild-details"><h2 class="ornate-heading">${ct('guild_name')}</h2><div class="grid">${entries}</div><div class="actions">${cv('guild_discord')?`<a class="button primary" href="${curl('guild_discord')}" target="_blank" rel="noopener">Join our Discord</a>`:''}${cv('guild_website')?`<a class="button" href="${curl('guild_website')}" target="_blank" rel="noopener">Guild website</a>`:''}</div></article>`;
 };
 const page=()=>`<section class="guild-hero"><img src="${curl('guild_art','assets/GuildHall.webp')}" alt="Adventurers sharing stories by candlelight in a medieval guild hall"><div class="guild-hero-copy"><span>${ct('guild_tagline')}</span><h1>${ct('guild_title')}</h1><p>${ct('guild_intro')}</p><button id="guild-cta" class="primary">Submit your story</button></div></section>
 ${info()}
 <section class="guild-board"><div class="section-head"><div><h2>${ct('guild_board_title')}</h2><p>${ct('guild_board_intro')}</p></div><label class="guild-search">Search guild posts<input id="guild-search" type="search" placeholder="Name, class, story…"></label></div><div class="guild-filters" id="guild-filters">${['All',...kinds].map(k=>`<button type="button" data-kind="${esc(k)}" aria-pressed="${k==='All'}">${esc(k)}</button>`).join('')}</div><div id="guild-entries" class="guild-grid" aria-live="polite"><p>Loading guild entries…</p></div></section>
 <section class="panel guild-form" id="guild-form-section"><div class="section-head"><div><h2>${ct('guild_form_title')}</h2><p>${ct('guild_form_intro')}</p></div></div><form id="guild-form"><div class="editor-fields">
 <label>Submission type<select name="kind">${kinds.map(k=>`<option>${k}</option>`).join('')}</select></label><label>In-game character name<input name="name" maxlength="64" required placeholder="Character name only"></label>
 <label>Race<input name="race" maxlength="40" placeholder="e.g. Dwarf"></label><label>Class<input name="class_name" maxlength="40" placeholder="e.g. Paladin"></label>
 <label>Level (optional)<input type="number" name="level" min="1" max="100"></label><label>Specialization<input name="spec" maxlength="80" placeholder="e.g. Protection"></label>
 <label class="wide">Professions<input name="professions" maxlength="160" placeholder="e.g. Mining / Blacksmithing"></label>
 <label class="wide">Backstory or post<textarea name="story" maxlength="3000" required placeholder="Tell us about your character, your adventure, or what you want to share."></textarea></label>
 <label class="wide">Looking for / event details (optional)<input name="looking_for" maxlength="240" placeholder="Dungeon groups, roleplay, date/time, etc."></label>
 <label class="guild-trap" aria-hidden="true">Website<input name="website" tabindex="-1" autocomplete="off"></label>
 <label class="wide guild-consent"><input type="checkbox" name="consent" required> I agree that Brobson may review this submission and publish the character information on this website. I have not included real names, contact details or other private information.</label>
 </div><div class="actions"><button class="primary" type="submit">Send for review</button></div><p id="guild-status" role="status"></p></form></section>`;
 const adminPage=()=>`<section class="panel"><h1>Guild administration</h1><p id="guild-admin-status">Checking your account…</p><div id="guild-admin-content"></div></section>`;
 function bind(){
  const list=document.getElementById('guild-entries'),search=document.getElementById('guild-search'),filters=document.getElementById('guild-filters');let entries=[],kind='All';
  function draw(){if(!list.isConnected)return;const q=search.value.toLowerCase().trim();const matches=entries.filter(x=>(kind==='All'||x.kind===kind)&&[x.name,x.class_name,x.race,x.story,x.looking_for].join(' ').toLowerCase().includes(q));list.innerHTML=matches.length?matches.map(x=>`<article class="panel guild-card"><div class="guild-card-title"><span class="eyebrow">${esc(x.kind)}</span><h3>${esc(x.name)}</h3><small>${esc([x.race,x.class_name,x.level?'Level '+x.level:'',x.spec].filter(Boolean).join(' · '))}</small></div>${x.professions?`<p><strong>Professions:</strong> ${esc(x.professions)}</p>`:''}<p class="guild-story">${esc(x.story)}</p>${x.looking_for?`<p class="guild-looking"><strong>Looking for / details</strong><br>${esc(x.looking_for)}</p>`:''}</article>`).join(''):`<div class="panel guild-empty"><h3>${entries.length?'No matching posts':'The guild hall is open'}</h3><p>${entries.length?'Try a different category or search.':'Be the first to submit your story. Approved community entries will appear here.'}</p></div>`;}
  search.addEventListener('input',draw);filters.addEventListener('click',ev=>{const b=ev.target.closest('[data-kind]');if(!b)return;kind=b.dataset.kind;filters.querySelectorAll('button').forEach(x=>x.setAttribute('aria-pressed',String(x===b)));draw();});
  window.SiteAPI.get().then(x=>{entries=x.entries||[];draw();}).catch(()=>{if(list.isConnected)list.textContent='The guild board is temporarily unavailable.';});
  document.getElementById('guild-cta').onclick=()=>document.getElementById('guild-form-section').scrollIntoView({behavior:'smooth'});
  const f=document.getElementById('guild-form'),status=document.getElementById('guild-status');
  const action=window.SiteAPI.submitUrl();
  if(!action){f.querySelector('button[type=submit]').disabled=true;status.textContent='Guild submissions will open after the website connection is activated.';return;}
  f.action=action;f.method='POST';f.target='_blank';
  f.onsubmit=()=>{status.textContent='A new tab will show whether your submission was received. Your draft remains here until you close or reset the page.';};

 }
 async function bindAdmin(){
  document.getElementById('guild-admin-status').textContent='Guild moderation is private.';
  document.getElementById('guild-admin-content').innerHTML='<p>Authorized editors can review submissions and publish changes from the restricted Google Sheet. Open your private workbook and use the Website control menu. There is no public spreadsheet or admin login link.</p>';
 }

 window.Guild={page,adminPage,bind,bindAdmin};
})();
