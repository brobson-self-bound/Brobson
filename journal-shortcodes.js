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
  function video(u, clickToLoad) {
    const info = videoInfo(u);
    if (!info) return link(u,'Open video');
    const box = el('div','bj-video'), player = el('div','bj-video-player');
    const fallback = link(u,'Watch on '+info.type+' ↗');
    box.append(player,fallback);
    function load() {
      if (info.twitch && (location.protocol !== 'https:' || box.clientWidth < 400)) {
        player.replaceChildren(el('p','bj-video-note','Open Twitch to watch on this screen.'));
        return;
      }
      const media = el(info.direct?'video':'iframe','bj-video-media');
      media.src=info.src;
      if (info.direct) {media.controls=true;media.preload='metadata';media.playsInline=true;}
      else {media.title=info.type+' journal video';media.loading='lazy';media.allowFullscreen=true;media.allow='fullscreen; encrypted-media; picture-in-picture';media.referrerPolicy='strict-origin-when-cross-origin';}
      if(info.twitch) media.classList.add('bj-twitch');
      player.replaceChildren(media);
    }
    // Twitch is loaded on click so its width can be checked after DOM insertion.
    if(clickToLoad || info.twitch) {
      const b=el('button','bj-video-play','▶  Play '+info.type+' video');b.type='button';b.addEventListener('click',load);player.append(b);
    } else load();
    return box;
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
        const u=safeURL(value);
        if(!u) n=document.createTextNode(m[0]);
        else if(tag==='link') n=link(u);
        else if(tag==='image') {n=el('img','bj-shortcode-image');n.src=u.href;n.alt='Journal illustration';n.loading='lazy';n.addEventListener('error',()=>n.replaceWith(link(u,'Open image')),{once:true});}
        else n=video(u,tag==='clip');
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
    .bj-video-play{display:block;width:100%;min-height:85px;cursor:pointer;color:#ffdfa0;background:#152f50;border:1px solid #9b7236;border-radius:3px;font:inherit;padding:12px}
    .bj-video .bj-shortcode-link{display:block;text-align:center;color:#ffdfa0;font-size:14px;padding:8px 0 2px}
    .bj-video-note{color:#ffdfa0;margin:10px}
    .bj-shortcode-link{color:inherit;text-decoration:underline;text-underline-offset:3px}
    .bj-shortcode-image{display:block;max-width:100%;height:auto;margin:12px auto;border:2px solid #ad7829;border-radius:4px;box-sizing:border-box}
    .bj-shortcode-quote{margin:10px 0;padding:4px 12px;border-left:3px solid #ad7829;font-style:italic}
    .bj-shortcode-divider{margin:14px 0;border:0;border-top:2px solid #ad7829}
    .brp-journal-scroll:has(.bj-video){max-height:650px}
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
  new MutationObserver(upgrade).observe(root,{childList:true,subtree:true});upgrade();
})();
