/* Brobson living dossiers: attach a muted portrait loop, preserving the existing
   artwork element, animated border, and page router. */
(() => {
  'use strict';
  const main = document.querySelector('main');
  if (!main) return;
  const base = new URL('.', document.currentScript.src);
  const skins = [{
    id:'bjorbson',
    matches:img => /^Bjorbson Bristlebeard illustrated character dossier/i.test(img.alt)
      && /\/Bjorbson\.webp$/i.test(new URL(img.src, location.href).pathname),
    still:'Bjorbson-New-Static-Pose.png', video:'Bjorbson-Cinematic-v4.mp4',
    sheet:[1536,866], crop:[32,54,545,267], encoded:[546,268]
  }];
  const motion = matchMedia('(prefers-reduced-motion: reduce)');
  let current = null;
  function destroy() {
    if (!current) return;
    const s=current; current=null;
    s.resize?.disconnect(); s.video?.pause(); s.video?.removeAttribute('src'); s.video?.load();
    s.overlay?.remove(); s.section.style.position=s.position;
  }
  function allowed(skin) {
    const rows=window.SQUAD_DATA?.characters;
    return !motion.matches && (!Array.isArray(rows) || rows.find(c=>c.id===skin.id)?.animations!==false);
  }
  function mount(img, skin) {
    const section=img.parentElement;
    const s={img,section,skin,position:section.style.position}; current=s;
    const still=new Image();
    still.onload=()=>{
      if(current!==s||!img.isConnected)return;
      img.src=still.src; img.dataset.livingDossier='true';
      if(!allowed(skin))return;
      if(getComputedStyle(section).position==='static')section.style.position='relative';
      const overlay=document.createElement('div');
      overlay.className='living-dossier-viewport'; overlay.setAttribute('aria-hidden','true');
      Object.assign(overlay.style,{position:'absolute',overflow:'hidden',pointerEvents:'none',opacity:'0',zIndex:'1'});
      const video=document.createElement('video');
      video.muted=true;video.defaultMuted=true;video.loop=true;video.autoplay=true;video.playsInline=true;
      video.setAttribute('muted','');video.setAttribute('playsinline','');video.setAttribute('aria-hidden','true');
      video.preload='auto';video.controls=false;
      Object.assign(video.style,{display:'block',position:'absolute',left:'0',top:'0',maxWidth:'none',width:(100*skin.encoded[0]/skin.crop[2])+'%',height:(100*skin.encoded[1]/skin.crop[3])+'%'});
      overlay.append(video);section.append(overlay);s.overlay=overlay;s.video=video;
      const align=()=>{
        if(current!==s||!img.isConnected)return;
        const a=img.getBoundingClientRect(),b=section.getBoundingClientRect(),css=getComputedStyle(img);
        const left=parseFloat(css.borderLeftWidth)||0,right=parseFloat(css.borderRightWidth)||0,top=parseFloat(css.borderTopWidth)||0,bottom=parseFloat(css.borderBottomWidth)||0;
        const w=a.width-left-right,h=a.height-top-bottom;
        const [x,y,cw,ch]=skin.crop;
        if(w<=0||h<=0)return;
        overlay.style.left=(a.left-b.left-section.clientLeft+left+w*x/skin.sheet[0])+'px';
        overlay.style.top=(a.top-b.top-section.clientTop+top+h*y/skin.sheet[1])+'px';
        overlay.style.width=(w*cw/skin.sheet[0])+'px';
        overlay.style.height=(h*ch/skin.sheet[1])+'px';
      };
      s.resize=new ResizeObserver(align);s.resize.observe(img);s.resize.observe(section);
      img.addEventListener('load',align,{once:true});
      align();video.addEventListener('playing',()=>{align();if(current===s&&allowed(skin))overlay.style.opacity='1'});
      video.addEventListener('error',()=>{overlay.style.opacity='0'});
      video.src=new URL(skin.video,base).href;
      video.play().catch(()=>{overlay.style.opacity='0'});
    };
    still.src=new URL(skin.still,base).href;
  }
  function sync() {
    const img=main.querySelector('.image-page > img.artwork');
    if(current?.img===img&&img?.isConnected){
      if(current.video&&!allowed(current.skin)){current.video.pause();current.overlay.style.opacity='0';}
      else if(current.video&&current.video.paused&&allowed(current.skin)&&!document.hidden){current.video.play().catch(()=>{});}
      else if(!current.video&&img.dataset.livingDossier&&allowed(current.skin)){const skin=current.skin;destroy();mount(img,skin);}
      return;
    }
    destroy();if(!img)return;
    const skin=skins.find(s=>s.matches(img));if(skin)mount(img,skin);
  }
  new MutationObserver(sync).observe(main,{childList:true,subtree:true});
  motion.addEventListener('change',sync);
  document.addEventListener('visibilitychange',()=>{if(document.hidden)current?.video?.pause();else sync()});
  sync();
})();
