/* Independent Brobson Series Overview release. No changes to the character router,
   roster, living dossier animation, Google Sheets endpoint, or existing styles. */
(() => {
  'use strict';
  const main = document.querySelector('main');
  if(!main) return;
  const base = new URL('.',document.currentScript.src);
  const css = document.createElement('link');
  css.rel='stylesheet';css.href=new URL('overview-rework.css?v=wide-graphics-2',base).href;
  document.head.append(css);
  const panels=[
    ['challenge','Challenge Overview',0,0,1536,329,'Brobson is taking on WoW Forever with a self-imposed Self-Found challenge. Alliance characters form one interconnected warband. Gather and craft resources; no player trading or Auction House.'],
    ['community','Join the Community',0,332,524,522,'Join Discord, apply to the Guild, watch Twitch, and catch up on YouTube.'],
    ['rules','The Rules',527,332,475,522,'No trading or Auction House. Legacy Points earned before the series on the PvE server can be used from the start. No getting carried. Rules may be clarified by the group as needed.'],
    ['philosophy','Self-Found, but Not Solo',1005,332,531,522,'Gather, craft, and earn each upgrade while still grouping for quests, dungeons and raids.']
  ];
  function https(value, fallback) {try{const u=new URL(String(value));return u.protocol==='https:'?u.href:fallback;}catch{return fallback}}
  function make(tag,cls){let e=document.createElement(tag);if(cls)e.className=cls;return e;}
  function light(cls){const s=make('span','bo-light '+cls);s.setAttribute('aria-hidden','true');return s}
  function header(){
    const banner=document.querySelector('.banner-link');if(!banner||banner.querySelector('.bo-banner-fx'))return;
    const img=banner.querySelector('img');if(!img||!/(?:^|\/)SiteBanner\.webp(?:[?#].*)?$/i.test(img.getAttribute('src')||''))return;
    banner.classList.add('bo-banner-scene');const fx=make('span','bo-banner-fx');fx.setAttribute('aria-hidden','true');
    ['bo-forge','bo-door','bo-fire'].forEach(cls=>fx.append(light(cls)));const emb=make('span','bo-embers');
    for(let i=0;i<18;i++){const s=make('span','bo-ember');s.style.cssText='--x:'+(i*37%95)+'%;--y:'+(i*13%29)+'%;--s:'+(1+i%3)+'px;--d:'+(2.5+i%7*.43)+'s;--delay:-'+((i*1.21)%6)+'s;--drift:'+((i%5-2)*7)+'px';emb.append(s)}fx.append(emb);banner.append(fx);
  }
  const graphics={
    challenge:['Brobson-Challenge-Overview.webp','Challenge Overview. Brobson is taking on WoW Forever with a self-imposed Self-Found challenge on the NA RP Ruleset. Every Alliance character will be part of one interconnected warband. Gather and craft our own resources, gear, food, and consumables. No player trading. No Auction House. Use this site to get caught up on content and progress, join the community and submit your character’s story to be featured, check out the in-game guild, and more!'],
    community:['Brobson-Join-the-Community.webp','Join the Community. Be part of the journey, in and out of game! Join the Discord and be part of the community. Apply to the Guild and adventure alongside us. Watch the series live on Twitch. The Story So Far – Catch up on the full series on YouTube.'],
    rules:['Brobson-The-Rules.webp','The Rules. 1. No trading or Auction House usage. All gear, consumables, enchants, ammo, and materials must be gathered and crafted by my own characters. 2. Legacy Points allowed: Legacy Points earned before this series on the PvE server can be used from the start. 3. No getting carried: I won’t have max-level players trivialize content for me. I’ll use discretion when grouping to keep the self-found spirit intact. 4. Flexibility: It’s impossible to plan for everything, so we’ll work together to update and clarify the rules, as well as decide what to do in any fringe/weird use-case scenarios as a group when we get there.'],
    philosophy:['Brobson-Self-Found-Not-Solo.webp','Self-Found, but Not Solo. Self-Found is a more fulfilling way to experience WoW. It brings back the value of gathering, crafting, and preparation, where every upgrade, consumable, and piece of gear is earned through real effort and planning. But Self-Found does NOT mean solo. I’ll still be grouping up with other players to quest, run dungeons, and raid. The goal is to build a stronger, more engaged community while experiencing WoW through a self-sufficient lens.']
  };
  function tile(q){
    const [key,label,x,y,w,h,description]=q;
    const section=make('section','bo-section bo-'+key);
    // Each graphic has its own stage so hit targets remain aligned even when
    // a visitor scrolls the larger artwork horizontally on a narrow phone.
    const stage=make('div','bo-stage bo-wide-art');
    section.setAttribute('aria-label',label);section.append(stage);
    const art=make('div','bo-tile');
    art.setAttribute('role','img');art.setAttribute('aria-label',label+'. '+description);
    art.style.aspectRatio=w+'/'+h;art.style.backgroundSize=(1536/w*100)+'% '+(865/h*100)+'%';
    art.style.backgroundPosition=(w===1536?0:x/(1536-w)*100)+'% '+(y/(865-h)*100)+'%';
    const img=make('img','bo-tile bo-graphic');
    img.width=1774;img.height=887;img.alt=graphics[key][1];img.decoding='async';
    img.onerror=()=>{stage.classList.remove('bo-wide-art');img.replaceWith(art);};
    stage.append(img);
    img.src=new URL(graphics[key][0],base).href;
    if(key==='challenge')stage.append(light('bo-lantern'),light('bo-anvil'));
    if(key==='community'){
      const c=window.CONTENT||{};
      const links=[
        ['discord','Join the Discord',https(c.guild_discord,'https://discord.gg/UnsnEBeaNR')],
        ['guild','Apply to the Guild','#guild'],
        ['twitch','Watch Live on Twitch',https(c.twitch_url,'https://www.twitch.tv/Brobson')],
        ['story','The Story So Far on YouTube',https(c.youtube_url,'https://www.youtube.com/Brobson')]
      ];
      for(const [k,name,url] of links){const a=make('a','bo-hotspot bo-'+k);a.href=url;a.setAttribute('aria-label',name);a.title=name;if(url.startsWith('https:')){a.target='_blank';a.rel='noopener noreferrer'}stage.append(a)}
    }
    return section;
  }
  function mount(){
    header();
    const old=main.querySelector('.series-guide.refreshed-overview');
    if(!old||old.dataset.boMounted==='true')return;
    const route=location.hash.slice(1)||'rules';if(route!=='rules')return;
    old.dataset.boMounted='true';
    const wrap=make('div','bo-layout');
    wrap.style.setProperty('--bo-image','url("'+new URL('Brobson-Overview-Sections.webp',base).href+'")');
    const row=make('div','bo-row');
    panels.slice(1).forEach(q=>row.append(tile(q)));
    wrap.append(tile(panels[0]),row);old.replaceChildren(wrap);
  }
  new MutationObserver(mount).observe(main,{childList:true,subtree:true});
  // Recheck header after settings are received; avoid adding duplicate effects.
  const h=document.querySelector('.site-banner');if(h)new MutationObserver(()=>{const fx=document.querySelector('.bo-banner-fx');if(fx)fx.remove();header()}).observe(h,{attributes:true,attributeFilter:['src']});
  mount();
})();
