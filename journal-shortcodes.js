/* Brobson Adventure Log shortcode add-on. No Apps Script changes needed. */
(() => {
  'use strict';
  const root = document.querySelector('main');
  if (!root) return;
  const el = (tag, cls, text) => {
    const n = document.createElement(tag);
    if (cls) n.className = cls;
    if (text !== undefined) n.textContent = text;
    return n;
  };
  const safeURL = raw => {
    try {
      const u = new URL(raw.trim());
      return u.protocol === 'https:' && !u.username && !u.password && !u.port ? u : null;
    } catch { return null; }
  };
  const slugOK = s => /^[A-Za-z0-9_-]{1,160}$/.test(s || '');
  function videoInfo(u) {
    const parts = u.pathname.split('/').filter(Boolean);
    const host = u.hostname;
    if (host === 'clips.twitch.tv' || ['twitch.tv','www.twitch.tv','m.twitch.tv'].includes(host)) {
      const slug = host === 'clips.twitch.tv' ? (parts[0] === 'embed' ? u.searchParams.get('clip') : parts.length === 1 ? parts[0] : null) : parts.length === 3 && parts[1] === 'clip' ? parts[2] : null;
      const parent = location.hostname;
      if (slugOK(slug)) return {src: 'https://clips.twitch.tv/embed?' + new URLSearchParams({clip:slug,parent,autoplay:'false'}), type:'Twitch', twitch:true};
      if (parts.length === 2 && parts[0] === 'videos' && /^\d+$/.test(parts[1])) return {src:'https://player.twitch.tv/?'+new URLSearchParams({video:'v'+parts[1],parent,autoplay:'false'}),type:'Twitch',twitch:true};
      if (parts.length === 1 && /^[A-Za-z0-9_]{1,25}$/.test(parts[0])) return {src:'https://player.twitch.tv/?'+new URLSearchParams({channel:parts[0],parent,autoplay:'false'}),type:'Twitch',twitch:true};
    }
    if (['youtube.com','www.youtube.com','m.youtube.com','youtu.be','www.youtube-nocookie.com'].includes(host)) {
      const id = host === 'youtu.be' ? parts[0] : parts[0] === 'watch' ? u.searchParams.get('v') : ['shorts','embed','live'].includes(parts[0]) ? parts[1] : null;
      if (/^[A-Za-z0-9_-]{11}$/.test(id || '')) return {src:'https://www.youtube-nocookie.com/embed/'+id+'?autoplay=0',type:'YouTube'};
    }
    if (/\.mp4$/i.test(u.pathname)) return {src:u.href,type:'Video',direct:true};
    if (host === 'drive.google.com' && parts[0] === 'file' && parts[1] === 'd' && slugOK(parts[2])) return {src:'https://drive.google.com/file/d/'+parts[2]+'/preview',type:'Google Drive'};
    return null;
  }
  function link(u, label) {
    const a = el('a','bj-shortcode-link',label || u.href);
    a.href = u.href; a.target = '_blank'; a.rel = 'noopener noreferrer';
    return a;
  }
  // An optional explicit image URL after | supplies a separate real poster.
  function mediaParts(raw) {
    const [url, poster] = String(raw || '').split('|', 2);
    return {url:safeURL(url), poster:poster ? safeURL(poster) : null};
  }
  function video(u, poster, title) {
    const info = videoInfo(u);
    if (!info) return link(u,'Open video');
    const box = el('div','bj-video'), player = el('div','bj-video-player');
    const fallback = link(u,'Watch on '+info.type+' ↗');
    box.append(player,fallback);
    let media = null, mounted = false, wantsPlayer = !poster, observer;
    function showPoster() {
      media = null;
      const action = link(u,'');
      action.className='bj-video-poster';
      action.setAttribute('aria-label','Watch '+(title||info.type+' video'));
      if(poster) {
        const img=el('img','bj-video-poster-image');
        img.src=poster.href;img.loading='lazy';img.alt=title||info.type+' video thumbnail';
        img.addEventListener('error',()=>{img.remove();action.classList.add('bj-no-poster');},{once:true});
        action.append(img);
      } else action.classList.add('bj-no-poster');
      action.append(el('span','bj-video-poster-play','▶'));
      action.addEventListener('click',e=>{
        if(!canEmbed())return;
        e.preventDefault();wantsPlayer=true;load();
      });
      player.replaceChildren(action);
    }
    function canEmbed(){
      return !info.twitch || (location.protocol==='https:' && player.clientWidth>=400);
    }
    function load() {
      if(!canEmbed()){if(media||!player.firstChild)showPoster();return;}
      if(media)return;
      media = el(info.direct?'video':'iframe','bj-video-media');
      media.src=info.src;
      if (info.direct) {media.controls=true;media.preload='metadata';media.playsInline=true;}
      else {media.title=title||info.type+' video';media.loading='lazy';media.allowFullscreen=true;media.allow='fullscreen; encrypted-media; picture-in-picture';media.referrerPolicy='strict-origin-when-cross-origin';}
      if(info.twitch) media.classList.add('bj-twitch');
      player.replaceChildren(media);
    }
    // Wait for layout, then show the paused real embed rather than a text button.
    // Responsive widths under Twitch's minimum use an external link or supplied poster.
    function layout(){
      if(!box.isConnected){if(mounted)observer?.disconnect();return;}
      mounted=true;
      if(wantsPlayer && canEmbed())load();
      else if(media||!player.firstChild)showPoster();
    }
    showPoster();
    requestAnimationFrame(layout);
    if(info.twitch && window.ResizeObserver){
      observer=new ResizeObserver(layout);observer.observe(player);
    }
    return box;
  }
  function videoCard(raw, title, thumbnail){
    const parsed=mediaParts(String(raw||'').trim().replace(/^\[(video|clip)\]([\s\S]*?)\[\/\1\]$/i,'$2'));
    if(!parsed.url)return null;
    return video(parsed.url, safeURL(thumbnail||'')||parsed.poster, title);
  }
  function render(text) {
    const out = document.createDocumentFragment();
    const rx = /\[divider\]|\[(video|clip|image|link|b|i|quote)\]([\s\S]*?)\[\/\1\]/gi;
    let last=0;
    for (const m of text.matchAll(rx)) {
      out.append(document.createTextNode(text.slice(last,m.index)));
      const tag=m[1]?.toLowerCase(), value=m[2] || '';
      let n;
      if(!tag) n=el('hr','bj-shortcode-divider');
      else if(['b','i','quote'].includes(tag)) n=el({b:'strong',i:'em',quote:'blockquote'}[tag],tag==='quote'?'bj-shortcode-quote':'',value);
      else {
        const isVideo = tag==='video' || tag==='clip';
        const parsed = isVideo ? mediaParts(value) : {url:safeURL(value)};
        const u=parsed.url;
        if(!u) n=document.createTextNode(m[0]);
        else if(tag==='link') n=link(u);
        else if(tag==='image') {n=el('img','bj-shortcode-image');n.src=u.href;n.alt='Journal illustration';n.loading='lazy';n.addEventListener('error',()=>n.replaceWith(link(u,'Open image')),{once:true});}
        else n=video(u,parsed.poster);
      }
      out.append(n);last=m.index+m[0].length;
    }
    out.append(document.createTextNode(text.slice(last)));
    return out;
  }
  const style=el('style');style.textContent=`
    .bj-shortcode-entry{white-space:pre-wrap;overflow-wrap:anywhere}
    .bj-video{display:block;box-sizing:border-box;width:min(100%,680px);margin:12px auto;padding:8px;border:2px solid #bd8b32;box-shadow:0 0 0 2px #543419;background:#12263c;color:#ffdfa0;border-radius:5px;white-space:normal}
    .bj-video-player{width:100%;text-align:center}
    .bj-video-media{display:block;width:100%;aspect-ratio:16/9;border:0;background:#0b111b}
    .bj-video-media.bj-twitch{min-height:300px}
    .bj-video-poster{display:grid;position:relative;width:100%;aspect-ratio:16/9;place-items:center;background:#152f50;overflow:hidden;cursor:pointer;color:#ffdfa0}
    .bj-video-poster-image{position:absolute;inset:0;width:100%;height:100%;object-fit:cover}
    .bj-video-poster-play{position:relative;z-index:1;display:grid;place-items:center;width:58px;height:58px;border:2px solid #e2bd65;border-radius:50%;background:#0b1729cc;color:#ffe3a0;font-size:26px}
    .bj-video-poster:focus-visible{outline:3px solid #ffdfa0;outline-offset:3px}
    .bj-video-play{display:block;width:100%;min-height:85px;cursor:pointer;color:#ffdfa0;background:#152f50;border:1px solid #9b7236;border-radius:3px;font:inherit;padding:12px}
    .bj-video .bj-shortcode-link{display:block;text-align:center;color:#ffdfa0;font-size:14px;padding:8px 0 2px}
    .bj-video-note{color:#ffdfa0;margin:10px}
    .bj-shortcode-link{color:inherit;text-decoration:underline;text-underline-offset:3px}
    .bj-shortcode-image{display:block;max-width:100%;height:auto;margin:12px auto;border:2px solid #ad7829;border-radius:4px;box-sizing:border-box}
    .bj-shortcode-quote{margin:10px 0;padding:4px 12px;border-left:3px solid #ad7829;font-style:italic}
    .bj-shortcode-divider{margin:14px 0;border:0;border-top:2px solid #ad7829}
    .brp-journal-scroll:has(.bj-video){max-height:650px}
    .brp-clip-list{grid-template-columns:repeat(auto-fit,minmax(min(100%,460px),1fr))}
    .brp-clip-title{margin:0 0 8px;color:#f6dfa2}
    .brp-clip-card .bj-video{margin:8px 0;width:min(100%,680px)}
    .brp-clip-card .bj-video-poster{white-space:normal}
  `;document.head.append(style);
  function upgrade(){
    for(const p of root.querySelectorAll('.brp-journal, section.panel')) {
      const heading=p.querySelector('h2')?.textContent.trim();
      if(!/^adventure (journal|log)$/i.test(heading||''))continue;
      for(const entry of p.querySelectorAll('.list-item:not([data-bj-shortcodes])')) {
        entry.dataset.bjShortcodes='1';
        const text=entry.textContent;
        if(!/\[(?:video|clip|image|link|b|i|quote|divider)\]/i.test(text))continue;
        entry.replaceChildren(render(text));entry.classList.add('bj-shortcode-entry');
      }
    }
  }
  window.BrobsonJournalMedia={videoCard,render};
  new MutationObserver(upgrade).observe(root,{childList:true,subtree:true});upgrade();
})();
