/* Living Skill Bars — adapted from Brobson-Animation-Lab.html. */
(()=>{'use strict';

const W=720,H=132, TAU=Math.PI*2;
const themes=[
 {id:'mining',title:'Mining',type:'Primary profession',a:'#405a79',b:'#84b4c8',c:'#d7f4ff',dark:'#26394e'},
 {id:'fishing',title:'Fishing',type:'Secondary profession',value:55,max:300,a:'#126c95',b:'#16c8e8',c:'#b7fcff',dark:'#1e4c5f'},
 {id:'cooking',title:'Cooking',type:'Secondary profession',value:148,max:300,a:'#a52a16',b:'#ff9c22',c:'#fff1a1',dark:'#753c1f'},
 {id:'first-aid',title:'First Aid',type:'Secondary profession',value:76,max:300,a:'#365f53',b:'#63d8ad',c:'#dafff0',dark:'#2b574a'},
 {id:'paladin',title:'Paladin',type:'Character level',value:37,max:60,a:'#9a6317',b:'#f7cf56',c:'#fff8be',dark:'#705c29'},
 {id:'herbalism',title:'Herbalism',type:'Primary profession',value:196,max:300,a:'#285c2c',b:'#8bcc55',c:'#e3ffae',dark:'#384f2f'},
 {id:'blacksmithing',title:'Blacksmithing',type:'Primary profession',value:112,max:300,a:'#73535a',b:'#d79960',c:'#ffdab0',dark:'#5c4037'}
];
function grad(c,x,y,x2,y2,stops){const g=c.createLinearGradient(x,y,x2,y2);stops.forEach(([v,col])=>g.addColorStop(v,col));return g}
function rr(c,x,y,w,h,r){c.beginPath();c.roundRect(x,y,w,h,Math.min(r,w/2,h/2));}
function shape(c,p,fill,stroke,lw=1){c.beginPath();p.forEach((q,i)=>i?c.lineTo(...q):c.moveTo(...q));c.closePath();if(fill){c.fillStyle=fill;c.fill()}if(stroke){c.strokeStyle=stroke;c.lineWidth=lw;c.stroke()}}
function line(c,pts,col,w=1){c.beginPath();pts.forEach((q,i)=>i?c.lineTo(...q):c.moveTo(...q));c.strokeStyle=col;c.lineWidth=w;c.lineCap='round';c.lineJoin='round';c.stroke()}
function circle(c,x,y,r,col){c.beginPath();c.arc(x,y,r,0,TAU);c.fillStyle=col;c.fill()}
function star(c,x,y,r,col){shape(c,[[x,y-r],[x+r*.22,y-r*.24],[x+r,y],[x+r*.22,y+r*.24],[x,y+r],[x-r*.22,y+r*.24],[x-r,y],[x-r*.22,y-r*.24]],col)}
function diamond(c,x,y,r,col,stroke){shape(c,[[x,y-r],[x+r*.66,y],[x,y+r],[x-r*.66,y]],col,stroke)}
function icon(c,k,x,y,t,center){c.save();c.translate(x,y);const gold='#f0d28e',dark='#332522';c.lineJoin='round';c.lineCap='round';
 if(k==='fishing'){c.rotate(-.10);line(c,[[-19,17],[-12,1],[5,-22],[15,-23]],gold,4);c.beginPath();c.moveTo(15,-23);c.quadraticCurveTo(29,-2,5,17);c.strokeStyle='#b3eaff';c.lineWidth=1.6;c.stroke();c.beginPath();c.moveTo(5,17);c.quadraticCurveTo(4,28,13,24);c.strokeStyle='#e8f9fe';c.lineWidth=2.4;c.stroke();shape(c,[[-23,12],[-14,7],[-4,12],[-14,18],[-23,12],[-28,19],[-28,6]],'#7ccfe0','#d6fbff',1);circle(c,-7,12,1.9,'#20313b')}
 else if(k==='cooking'){c.beginPath();c.moveTo(-18,2);c.quadraticCurveTo(-8,5,-11,-11);c.quadraticCurveTo(2,-5,7,-25);c.quadraticCurveTo(28,-3,16,10);c.quadraticCurveTo(1,25,-18,2);c.fillStyle=grad(c,0,-21,0,17,[[0,'#ffed9b'],[.5,'#ff9a29'],[1,'#a33414']]);c.fill();c.beginPath();c.moveTo(-10,8);c.quadraticCurveTo(-1,-1,4,10);c.quadraticCurveTo(10,21,-1,20);c.fillStyle='#fff2a4';c.fill();line(c,[[-22,22],[21,22]],gold,4)}
 else if(k==='first-aid'){c.rotate(-.57);rr(c,-11,-26,22,52,9);c.fillStyle=grad(c,-11,0,11,0,[[0,'#9e7757'],[.5,'#f4d9a3'],[1,'#c39b72']]);c.fill();c.strokeStyle='#ffe7b0';c.lineWidth=1.4;c.stroke();rr(c,-9,-9,18,18,3);c.fillStyle='#e6cda5';c.fill();line(c,[[-5,0],[5,0]],'#a03238',3.5);line(c,[[0,-5],[0,5]],'#a03238',3.5);for(let j of [-17,17]){line(c,[[-7,j],[7,j]],'#826a52',1.2);line(c,[[-7,j+3],[7,j+3]],'#9c8061',1)}}
 else if(k==='paladin'){c.rotate(-.46);rr(c,-4,-6,8,31,3);c.fillStyle='#9c5a37';c.fill();c.strokeStyle=gold;c.lineWidth=1.6;c.stroke();shape(c,[[-19,-19],[-12,-25],[12,-25],[19,-19],[19,-7],[12,-2],[-12,-2],[-19,-7]],grad(c,-20,-22,20,0,[[0,'#8c632a'],[.5,'#fff3b1'],[1,'#9d6d34']]),gold,1.3);diamond(c,0,-13,8,'#fff8c0','#c28d32');line(c,[[-4,9],[4,11]],gold,2);line(c,[[-4,15],[4,17]],gold,2)}
 else if(k==='mining'){c.rotate(-.50);line(c,[[0,-15],[0,27]],'#c39a68',6);line(c,[[0,-15],[0,27]],'#f0d3a3',1.5);c.beginPath();c.moveTo(-25,-9);c.quadraticCurveTo(0,-33,25,-9);c.quadraticCurveTo(1,-17,-25,-9);c.fillStyle=grad(c,-25,-24,25,-9,[[0,'#5a7182'],[.5,'#e1f0fa'],[1,'#405463']]);c.fill();c.strokeStyle='#c5e0ed';c.lineWidth=1.2;c.stroke()}
 else if(k==='herbalism'){line(c,[[-4,26],[-2,9],[0,-5],[2,-25]],'#d0bd70',3);for(let j=0;j<3;j++){let yy=15-j*13;for(let s of [-1,1]){c.beginPath();c.moveTo(0,yy);c.quadraticCurveTo(s*11,yy-16,s*23,yy-11);c.quadraticCurveTo(s*19,yy+5,0,yy);c.fillStyle=grad(c,0,yy,s*23,yy-11,[[0,'#3c773e'],[1,'#a3d46a']]);c.fill();c.strokeStyle='#e2e8a0';c.lineWidth=.8;c.stroke();line(c,[[0,yy],[s*17,yy-8]],'#dce88e',.8)}}}
 else{shape(c,[[-24,-11],[22,-11],[18,-4],[9,2],[8,10],[18,15],[18,19],[-18,19],[-18,15],[-9,10],[-9,2],[-24,-4]],grad(c,0,-12,0,20,[[0,'#cbc4ba'],[.42,'#8e8580'],[1,'#454445']]),'#e6bf86',1.4);line(c,[[-20,-8],[18,-8]],'#fff1cc',1.8);star(c,13,-19,7,'#ffd395');}
 c.restore();}
function render(c,th,value,t){
 c.clearRect(0,0,W,H);
 const pct=Math.max(0,Math.min(1,value/th.max)), x=110,y=65,w=575,h=38, end=x+w*pct;
 // Forged stone backing, ornamented silver-bronze in a distinct tapered shape
 const outer=[[12,32],[28,14],[80,10],[99,22],[696,22],[712,36],[712,112],[697,122],[98,122],[82,119],[29,119],[12,101]];
 shape(c,outer,grad(c,0,12,0,122,[[0,'#6e6650'],[.16,'#252b2e'],[.66,'#151d24'],[1,'#293238']]),'#967743',2);
 line(c,[[100,25],[690,25],[708,39]],'#b19a6b',1.1);line(c,[[99,119],[694,119],[709,108]],'#4f4532',2);
 // slanted legibility area and corner rivets
 for(const [dx,dy] of [[105,31],[700,39],[700,105],[104,111]]){circle(c,dx,dy,2.8,'#594b35');circle(c,dx-.6,dy-.7,1.4,'#c3a974')}
 c.font='bold 24px Georgia';c.fillStyle='#f3dfb9';c.fillText(th.title,113,51,405);
 c.textAlign='right';c.font='bold 21px Georgia';c.fillStyle=th.c;c.fillText(value+' / '+th.max,682,51);c.textAlign='left';
 // inset trough
 rr(c,x-4,y-4,w+8,h+8,9);c.fillStyle=grad(c,0,y-4,0,y+h+4,[[0,'#d1ac6c'],[.18,'#786141'],[.56,'#3b342a'],[1,'#97784b']]);c.fill();
 rr(c,x,y,w,h,6);c.fillStyle=grad(c,0,y,0,y+h,[[0,'#070c11'],[.52,'#111a20'],[1,'#1b2428']]);c.fill();
 // empty bar engraving
 c.save();rr(c,x,y,w,h,6);c.clip();for(let xx=x+5;xx<x+w;xx+=16){line(c,[[xx,y+h],[xx+17,y]],'#ffffff08',1)}c.restore();
 // A moving glint along the metal rim keeps low-level bars visibly alive.
 // This is separate from the filled area and never changes the actual progress.
 const rimX=x+((t+.17)%1)*w, rim=grad(c,rimX-45,0,rimX+45,0,[[0,'#ffffff00'],[.5,th.c+'bd'],[1,'#ffffff00']]);
 c.save();rr(c,x-4,y-4,w+8,h+8,9);c.clip();c.fillStyle=rim;c.fillRect(rimX-45,y-4,90,3);c.fillRect(rimX-45,y+h+1,90,3);c.restore();
 // progress is clipped at actual value
 if(pct>0){c.save();rr(c,x,y,w,h,6);c.clip();c.beginPath();c.rect(x,y,w*pct,h);c.clip();
 c.fillStyle=grad(c,0,y,0,y+h,[[0,th.dark],[.18,th.a],[.52,th.b],[1,th.dark]]);c.fillRect(x,y,w*pct,h);
 if(th.id==='fishing'){
  for(let layer=0;layer<3;layer++){c.beginPath();c.moveTo(x,y+h);for(let xx=x;xx<=end+4;xx+=3){const yy=y+10+layer*8+Math.sin((xx-x)/17+t*TAU*(layer===1?-1:1)+layer*2)*3.8+Math.sin((xx-x)/8-t*TAU)*1.4;c.lineTo(xx,yy)}c.lineTo(end+4,y+h);c.closePath();c.fillStyle=['#57ccea8c','#1288bac9','#0a5e91a9'][layer];c.fill();c.strokeStyle=['#a7faffaa','#7fe9ff90','#32b7e077'][layer];c.lineWidth=1.2;c.stroke()}
  for(let j=0;j<8;j++){let q=(t+j*.12)%1,xx=end-3-18*q,yy=y+18-13*Math.sin(q*Math.PI);circle(c,xx,yy,1.5+(1-q)*1.6,'#e5fdffb0')}
 }else if(th.id==='cooking'){
 for(let j=0;j<Math.ceil(w*pct/12)+1;j++){let xx=x+j*12,amp=8+6*Math.sin(j*1.5+t*TAU);c.beginPath();c.moveTo(xx-10,y+h);c.quadraticCurveTo(xx-11,y+17,xx+Math.sin(t*TAU+j)*5,y+h-amp-12);c.quadraticCurveTo(xx+13,y+18,xx+11,y+h);c.closePath();c.fillStyle=j%3===0?'#ffe681ba':'#ff8b1ab3';c.fill()}
 }else if(th.id==='first-aid'){
  for(let j=0;j<7;j++){let q=(t+j/7)%1,xx=x+q*w*pct,yy=y+19+Math.sin(j*2+t*TAU)*7;line(c,[[xx-4,yy],[xx+4,yy]],'#dbfff0aa',2);line(c,[[xx,yy-4],[xx,yy+4]],'#dbfff0aa',2)}
  c.beginPath();for(let xx=x;xx<end;xx+=2){let q=((xx-x)/38-t*2+100)%1;let yy=y+22+(q<.15?(-12*Math.sin(q/.15*Math.PI)):0);if(xx===x)c.moveTo(xx,yy);else c.lineTo(xx,yy)}c.strokeStyle='#e6ffda9c';c.lineWidth=1.8;c.stroke()
 }else if(th.id==='paladin'){
  for(let j=0;j<8;j++){let xx=x+((j*.137+t)%1)*w*pct;let q=.5+.5*Math.sin(t*TAU+j*2);star(c,xx,y+8+(j%3)*10,3+q*4,'#fff8c1b9')}
  const gx=x+((t*2)%1)*w*pct;let g=grad(c,gx-30,0,gx+30,0,[[0,'#fff5ba00'],[.5,'#fff9bfb0'],[1,'#fff5ba00']]);c.fillStyle=g;c.fillRect(gx-30,y,60,h)
 }else if(th.id==='herbalism'){
  for(let j=0;j<Math.ceil(w*pct/23)+1;j++){let xx=x+j*23+3*Math.sin(t*TAU+j);c.beginPath();c.moveTo(xx,y+h);c.quadraticCurveTo(xx-13,y+6,xx+11,y+7);c.quadraticCurveTo(xx+17,y+24,xx,y+h);c.fillStyle=j%2?'#a9ed7d99':'#61b75fa0';c.fill();line(c,[[xx,y+h],[xx+7,y+13]],'#ecffb788',1)}
 }else{
  for(let j=0;j<9;j++){let q=(t+j/9)%1,xx=x+((j*.137+q*.11)%1)*w*pct,yy=y+h-4-q*34;line(c,[[xx,yy],[xx+2,yy+4]],'#ffd2a5bf',1.5);circle(c,xx,yy,1.2,'#fff2c6')}
  for(let j=0;j<Math.ceil(w*pct/20);j++){let xx=x+j*20;line(c,[[xx,y+h],[xx+8,y+3]],'#ffbe7445',1.3)}
 }
 // glass luster, exact edge and highlight
 c.fillStyle=grad(c,0,y,0,y+h,[[0,'#ffffff45'],[.25,'#ffffff09'],[.7,'#00000000'],[1,'#00000038']]);c.fillRect(x,y,w*pct,h);
 c.restore();let glow=c.createRadialGradient(end,y+h/2,0,end,y+h/2,17);glow.addColorStop(0,th.c+'90');glow.addColorStop(1,th.c+'00');c.save();rr(c,x,y,w,h,6);c.clip();c.beginPath();c.rect(x,y,w*pct,h);c.clip();c.fillStyle=glow;c.fillRect(end-17,y-1,34,h+2);c.restore();
 line(c,[[end-1,y+4],[end-1,y+h-4]],th.c,1.5)
 }
 // forged circular sigil
 let metal=grad(c,15,22,83,114,[[0,'#6d5637'],[.28,'#e7c38a'],[.48,'#9c8051'],[.74,'#493b2a'],[1,'#bb9459']]);
 circle(c,55,65,45,'#0b1115');circle(c,55,65,43,metal);circle(c,55,65,38,'#211b17');circle(c,55,65,36,grad(c,0,29,0,101,[[0,th.dark],[1,'#11191e']]));
 c.beginPath();c.arc(55,65,36,0,TAU);c.strokeStyle=th.b+'aa';c.lineWidth=1.4;c.stroke();
 let gl=c.createRadialGradient(55,63,2,55,63,34);gl.addColorStop(0,th.a+'70');gl.addColorStop(1,th.a+'00');circle(c,55,65,35,gl);
 icon(c,th.id,55,65,t);
 for(let i=0;i<4;i++){let a=Math.PI/4+i*Math.PI/2;diamond(c,55+41*Math.cos(a),65+41*Math.sin(a),3.3,'#f6d38a','#6c5133')}
}

// Adapter for live values. Existing numeric data is never replaced by demo defaults.
const media = window.matchMedia('(prefers-reduced-motion: reduce)');
let frameId=0, active=[], lastTime=-Infinity;
const work=document.createElement('canvas');work.width=W;work.height=H;
const workCtx=work.getContext('2d');
function themeFor(label,kind){
 const key=String(kind||label).toLowerCase().trim().replace(/\s+/g,'-');
 return themes.find(t=>t.id===key)||{id:'generic',a:'#526c89',b:'#b4c9df',c:'#e8f2ff',dark:'#263649'};
}
function drawEntry(entry,t){
 const {ctx,canvas,th,value,compact}=entry;
 if(compact){
  render(workCtx,th,value,t);
  ctx.clearRect(0,0,canvas.width,canvas.height);
  ctx.drawImage(work,106,61,583,46,0,0,canvas.width,canvas.height);
 }else render(ctx,th,value,t);
}
function paint(t,visibleOnly=false){
 for(const item of active){if(!visibleOnly||item.canvas.getClientRects().length)drawEntry(item,item.still?0:t);}
}
function loop(now){
 if(now-lastTime>=42){lastTime=now;paint((now/2500)%1,true);}
 frameId=requestAnimationFrame(loop);
}
function stop(){if(frameId)cancelAnimationFrame(frameId);frameId=0;}
function resume(){
 stop();if(!active.length)return;
 paint(0);if(!media.matches&&!document.hidden&&active.some(x=>!x.still)){lastTime=-Infinity;frameId=requestAnimationFrame(loop);}
}
function mount(root){
 stop();active=[];
 if(!workCtx)return;
 root.querySelectorAll('[data-living-progress]').forEach(el=>{
  const value=Number(el.dataset.value),max=Number(el.dataset.max);
  if(!Number.isFinite(value)||!Number.isFinite(max)||max<=0)return;
  const canvas=el.querySelector('canvas'),ctx=canvas&&canvas.getContext('2d');
  if(!ctx)return;
  const th={...themeFor(el.dataset.label,el.dataset.theme),title:el.dataset.label,max};
  const entry={ctx,canvas,th,value:Math.max(0,Math.min(value,max)),compact:el.classList.contains('compact-progress'),still:el.dataset.static==='true'};
  try {drawEntry(entry,0);el.classList.add('living-ready');active.push(entry);}catch(err){console.warn('Progress effect unavailable',err);}
 });
 resume();
}
media.addEventListener?.('change',resume);
document.addEventListener('visibilitychange',resume);
window.LivingBars={mount};

})();
