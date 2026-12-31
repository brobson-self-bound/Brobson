/* Original, spreadsheet-driven build diagrams. No game UI artwork or guessed build data. */
(() => {
'use strict';
const el=(tag,cls,txt)=>{const n=document.createElement(tag);if(cls)n.className=cls;if(txt!=null)n.textContent=txt;return n};
const panel=(title,cls)=>{const p=el('section','panel brp-motion-frame '+cls);p.append(el('h2','',title));return p};
const clean=(s,max=160)=>String(s??'').trim().slice(0,max);
const int=(v,min,max)=>{const n=Number(v);return String(v??'').trim()!==''&&Number.isInteger(n)&&n>=min&&n<=max?n:null};
function clipSlug(raw){
 try{
  const u=new URL(raw);if(u.protocol!=='https:'||u.username||u.password||u.port)return null;
  const path=u.pathname.split('/').filter(Boolean);
  const slug=u.hostname==='clips.twitch.tv'?(path[0]==='embed'?u.searchParams.get('clip'):path.length===1?path[0]:null):['www.twitch.tv','twitch.tv'].includes(u.hostname)&&path.length===3&&path[1]==='clip'?path[2]:null;
  return /^[A-Za-z0-9_-]{1,160}$/.test(slug||'')?slug:null;
 }catch{return null}
}
function highlights(c){
 const p=panel('Highlights','brp-stream-highlights'),list=el('div','brp-clip-list');
 const clips=(Array.isArray(c.profileExtras?.clips)?c.profileExtras.clips:[]).filter(x=>x&&clipSlug(x.url)).slice(0,30);
 if(!clips.length){p.append(el('p','brp-extra-empty','Twitch highlights coming soon.'));return p}
 const player=el('div','brp-clip-player');player.hidden=true;
 let current=null;
 for(const clip of clips){
  const slug=clipSlug(clip.url),title=clean(clip.title)||'Twitch highlight';
  const row=el('article','brp-clip-card'),play=el('button','brp-clip-play','▶  '+title),caption=el('p','brp-clip-description',clean(clip.description,500)),link=el('a','brp-clip-link','Watch on Twitch ↗');
  play.type='button';play.setAttribute('aria-expanded','false');link.href='https://clips.twitch.tv/'+encodeURIComponent(slug);link.target='_blank';link.rel='noopener noreferrer';
  play.addEventListener('click',()=>{
   if(location.protocol!=='https:'||!location.hostname||player.clientWidth<400&&p.clientWidth<440){window.open(link.href,'_blank','noopener,noreferrer');return}
   if(current===play){player.replaceChildren();player.hidden=true;play.setAttribute('aria-expanded','false');current=null;return}
   current?.setAttribute('aria-expanded','false');current=play;play.setAttribute('aria-expanded','true');
   const frame=el('iframe','brp-clip-iframe');frame.title=title;frame.allowFullscreen=true;frame.allow='fullscreen';frame.src='https://clips.twitch.tv/embed?'+new URLSearchParams({clip:slug,parent:location.hostname,autoplay:'false'});
   const close=el('button','brp-clip-close','Close player');close.type='button';close.addEventListener('click',()=>{player.replaceChildren();player.hidden=true;play.setAttribute('aria-expanded','false');current=null;play.focus()});
   player.replaceChildren(frame,close);player.hidden=false;player.scrollIntoView({block:'nearest'});
  });
  row.append(play);if(caption.textContent)row.append(caption);row.append(link);list.append(row);
 }
 p.append(player,list);return p;
}
function normalizeNodes(raw){
 const groups=new Map(),seen=new Set(),positions=new Set();
 for(const x of (Array.isArray(raw)?raw:[]).slice(0,300)){
  if(!x)continue;
  const id=clean(x.id,80),name=clean(x.name),group=clean(x.tree,70)||'Build',row=int(x.row,1,40),col=int(x.col,1,12),max=int(x.max,1,100),rank=int(x.rank,0,100);
  if(!id||!name||row===null||col===null||max===null||rank===null||rank>max||seen.has(group+'|'+id)||positions.has(group+'|'+row+'|'+col))continue;
  seen.add(group+'|'+id);positions.add(group+'|'+row+'|'+col);
  const node={id,name,tree:group,row,col,rank,max,description:clean(x.description,1200),requires:clean(x.requires,500).split(',').map(v=>v.trim()).filter(Boolean)};
  if(!groups.has(group))groups.set(group,[]);groups.get(group).push(node);
 }
 return groups;
}
function treePanel(title,raw){
 const p=panel(title,'brp-build-panel'),groups=normalizeNodes(raw);
 if(!groups.size){p.append(el('p','brp-extra-empty',title==='Talents'?'Paladin talent build coming soon.':'Legacy build coming soon.'));return p}
 const all=[...groups.values()].flat(),spent=all.reduce((n,x)=>n+x.rank,0);
 p.append(el('p','brp-build-legend',spent+' points assigned · Gold = selected · Hover, focus or tap a node for details'));
 const tabs=el('div','brp-build-tabs'),container=el('div','brp-build-content'),view=el('div','brp-build-scroller'),info=el('div','brp-build-info','Choose a node to inspect its description.');
 info.setAttribute('role','status');view.tabIndex=0;view.setAttribute('aria-label','Scrollable '+title+' diagram');container.append(view,info);p.append(tabs,container);
 const buttons=[];
 function render(group){
  const nodes=groups.get(group),map=new Map(nodes.map(n=>[n.id,n])),board=el('div','brp-build-board');
  const width=156,height=100,nodeW=138,nodeH=74;
  board.style.width=(Math.max(...nodes.map(n=>n.col))*width)+'px';board.style.height=(Math.max(...nodes.map(n=>n.row))*height)+'px';
  const pos=n=>({x:(n.col-1)*width+width/2,y:(n.row-1)*height+height/2});
  for(const n of nodes)for(const id of n.requires){const parent=map.get(id);if(!parent||parent===n)continue;const a=pos(parent),b=pos(n),line=el('span','brp-build-edge'+(n.rank&&parent.rank?' brp-edge-selected':''));line.style.left=a.x+'px';line.style.top=a.y+'px';line.style.width=Math.hypot(b.x-a.x,b.y-a.y)+'px';line.style.transform='rotate('+Math.atan2(b.y-a.y,b.x-a.x)+'rad)';line.setAttribute('aria-hidden','true');board.append(line)}
  const detail=n=>{info.replaceChildren(el('strong','',n.name+' · '+n.rank+' / '+n.max),el('p','',n.description||'No description recorded.'));if(n.requires.length)info.append(el('small','','Requires: '+n.requires.map(id=>map.get(id)?.name||id).join(', ')))};
  for(const n of nodes){const a=pos(n),button=el('button','brp-build-node'+(n.rank?' brp-node-selected':''));button.type='button';button.style.left=(a.x-nodeW/2)+'px';button.style.top=(a.y-nodeH/2)+'px';button.append(el('span','brp-node-name',n.name),el('span','brp-node-rank',n.rank+' / '+n.max));button.setAttribute('aria-label',n.name+', '+n.rank+' of '+n.max+' points'+(n.description?', '+n.description:''));button.title=n.description||n.name;button.addEventListener('mouseenter',()=>detail(n));button.addEventListener('focus',()=>detail(n));button.addEventListener('click',()=>detail(n));board.append(button)}
  view.replaceChildren(board);view.scrollLeft=0;view.scrollTop=0;info.textContent='Choose a node to inspect its description.';
  buttons.forEach(([name,b])=>b.setAttribute('aria-pressed',String(name===group)));
 }
 for(const group of groups.keys()){const b=el('button','brp-build-tab',group);b.type='button';b.addEventListener('click',()=>render(group));buttons.push([group,b]);tabs.append(b)}
 render(groups.keys().next().value);return p;
}
function build(c){const wrapper=el('div','brp-profile-extras'),trees=el('div','brp-build-pair');trees.append(treePanel('Legacy Points',c.profileExtras?.legacy),treePanel('Talents',c.profileExtras?.talents));wrapper.append(highlights(c),trees);return wrapper}
window.BrobsonProfileExtras={build};
})();
