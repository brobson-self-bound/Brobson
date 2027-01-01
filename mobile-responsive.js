/* Mobile companion copy for image-based pages; reuses existing text and URLs. */
(() => {
  'use strict';
  const main=document.querySelector('main');
  if(!main)return;
  function el(tag,cls,text){
    const node=document.createElement(tag);
    if(cls)node.className=cls;
    if(text)node.textContent=text;
    return node;
  }
  function mount(){
    for(const section of main.querySelectorAll('.bo-section:not(.mobile-copy-ready)')){
      const art=section.querySelector('.bo-graphic,.bo-tile[role=img]');
      const heading=section.getAttribute('aria-label');
      if(!art||!heading)continue;
      const full=art.getAttribute('alt')||art.getAttribute('aria-label')||'';
      if(!full)continue;
      const body=full.startsWith(heading+'.')?full.slice(heading.length+1).trim():full;
      const copy=el('div','mobile-overview-copy');
      copy.append(el('h2','',heading));
      if(section.classList.contains('bo-rules')){
        const first=body.search(/\b1\. /);
        if(first>=0){
          if(first>0)copy.append(el('p','',body.slice(0,first).trim()));
          const list=el('ol');
          for(const text of body.slice(first).split(/\s+(?=\d+\. )/))list.append(el('li','',text.replace(/^\d+\. /,'')));
          copy.append(list);
        }else copy.append(el('p','',body));
      }else copy.append(el('p','',body));
      const links=section.querySelectorAll('.bo-hotspot');
      if(links.length){
        const grid=el('div','mobile-community-links');
        for(const old of links){
          const a=el('a','button',old.getAttribute('aria-label')||old.title);
          a.href=old.getAttribute('href');
          if(old.target){a.target=old.target;a.rel=old.rel;}
          grid.append(a);
        }
        copy.append(grid);
      }
      section.classList.add('mobile-copy-ready');
      section.append(copy);
    }
    const contact=main.querySelector('.resource-contact-banner:not(.mobile-copy-ready)');
    if(contact){
      contact.classList.add('mobile-copy-ready');
      contact.append(el('span','mobile-contact-copy','Contact us: '+contact.getAttribute('href').replace(/^mailto:/i,'')));
    }
    const guild=main.querySelector('.guild-art-hero:not(.mobile-copy-ready)');
    if(guild){
      guild.classList.add('mobile-copy-ready');
      const img=guild.querySelector('img');
      if(img)img.after(el('div','mobile-guild-copy',img.alt));
    }
  }
  const observer=new MutationObserver(mount);
  observer.observe(main,{childList:true,subtree:true});
  mount();
})();
