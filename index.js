const KINDS=['Character profile','Guild milestone','Looking for group','Event'];
const STATUSES=['Pending','Approved','Rejected','Hidden'];
const response=(obj,status=200)=>new Response(JSON.stringify(obj),{status,headers:{'Content-Type':'application/json; charset=utf-8','Cache-Control':'no-store','X-Content-Type-Options':'nosniff'}});
const clean=(x,n)=>String(x??'').trim().slice(0,n);
function normalize(raw){
 const kind=clean(raw.kind,40),name=clean(raw.name,64),story=clean(raw.story,3000),level=raw.level===''||raw.level==null?null:Number(raw.level);
 if(!KINDS.includes(kind)||!name||!story|| (level!==null&&(!Number.isInteger(level)||level<1||level>100)))return null;
 return {kind,name,race:clean(raw.race,40),class_name:clean(raw.class_name,40),level,spec:clean(raw.spec,80),professions:clean(raw.professions,160),story,looking_for:clean(raw.looking_for,240)};
}
import SITE_FIELDS from '../public/content-fields.json' with {type:'json'};
const COOKIE='__Host-brobson-admin';
const hex=bytes=>Array.from(new Uint8Array(bytes),x=>x.toString(16).padStart(2,'0')).join('');
const token=()=>hex(crypto.getRandomValues(new Uint8Array(32)));
const digest=async x=>hex(await crypto.subtle.digest('SHA-256',new TextEncoder().encode(x)));
const cookieValue=req=>(req.headers.get('Cookie')||'').split(';').map(x=>x.trim()).find(x=>x.startsWith(COOKIE+'='))?.slice(COOKIE.length+1)||'';
const validToken=x=>/^[a-f0-9]{64}$/.test(x);
async function admin(req,env){
 const raw=cookieValue(req);if(!validToken(raw))return false;
 const row=await env.DB.prepare("SELECT token_hash FROM guild_admin_tokens WHERE token_hash=? AND purpose='session' AND expires_at>?").bind(await digest(raw),Date.now()).first();
 return !!row;
}
const sessionCookie=(value,age)=>COOKIE+'='+value+'; Path=/; HttpOnly; Secure; SameSite=Strict; Max-Age='+age;
function withCookie(obj,cookie,status=200){return new Response(JSON.stringify(obj),{status,headers:{'Content-Type':'application/json; charset=utf-8','Cache-Control':'no-store','X-Content-Type-Options':'nosniff','Set-Cookie':cookie}})}
function sync(req,env){
 const got=req.headers.get('Authorization')||'',key=env.GUILD_SYNC_KEY||'';
 if(!key||got.length!==key.length+7||!got.startsWith('Bearer '))return false;
 let diff=0;for(let i=0;i<key.length;i++)diff|=got.charCodeAt(i+7)^key.charCodeAt(i);
 return diff===0;
}
function sameOrigin(req){return !req.headers.get('Origin')||req.headers.get('Origin')===new URL(req.url).origin;}
const columns='id,created_at,kind,name,race,class_name,level,spec,professions,story,looking_for,status,source';
function insert(db,id,date,v,status,source){return db.prepare('INSERT INTO guild_entries ('+columns+') VALUES (?,?,?,?,?,?,?,?,?,?,?,?,?)').bind(id,date,v.kind,v.name,v.race,v.class_name,v.level,v.spec,v.professions,v.story,v.looking_for,status,source);}
async function readJSON(req, max=10000){const text=await req.text();if(text.length>max)throw Error('Request too large');return JSON.parse(text);}
const safeUrl=(x,image=false)=>!x||(/^https:\/\/[^\s<>"'\\]+$/i.test(x)||(image&&/^assets\/[\w./-]+$/i.test(x)&&!x.includes('..')));
const textList=(x,max=100)=>Array.isArray(x)?x.slice(0,max).map(v=>clean(v,3000)).filter(Boolean):[];
function normalizeSite(raw){
 if(!raw||typeof raw.fields!=='object'||Array.isArray(raw.fields)||!Array.isArray(raw.characters)||raw.characters.length!==5)throw Error('Expected website fields and exactly five character slots.');
 const fields={};for(const f of SITE_FIELDS){if(!Object.hasOwn(raw.fields,f.key))throw Error('Missing website field: '+f.key);const v=clean(raw.fields[f.key],12000);if((f.type==='url'||f.type==='image')&&!safeUrl(v,f.type==='image'))throw Error('Invalid URL or image path: '+f.label);if(f.type==='status'&&!['Coming soon','Published'].includes(v))throw Error('Choose Coming soon or Published.');fields[f.key]=v;}
 if(fields.guild_info_status==='Published'&&!fields.guild_name.trim())throw Error('Enter the guild name before publishing guild information.');
 const num=(v,max)=>{if(v===null||v==='')return null;const n=Number(v);if(!Number.isInteger(n)||n<0||n>max)throw Error('Invalid character level or profession skill.');return n;};
 const characters=raw.characters.map((c,i)=>{if(c===null)return null;if(!c||!clean(c.name,100))throw Error('A revealed character needs a name.');const portrait=clean(c.portrait,2048);if(!safeUrl(portrait,true))throw Error('Invalid portrait URL.');const level=num(c.level,100),maxLevel=num(c.maxLevel,100);if(level!==null&&level<1)throw Error('Character level must be at least 1.');if(level!==null&&maxLevel!==null&&level>maxLevel)throw Error('Character level exceeds maximum.');return {id:i===0&&c.name==='Bjorbson Bristlebeard'?'bjorbson':'slot-'+(i+1),name:clean(c.name,100),race:clean(c.race,80),class:clean(c.class,80),spec:clean(c.spec,160),level,maxLevel,portrait,portraitStyle:portrait==='assets/Bjorbson.webp'?'bjorbson':'',professions:(Array.isArray(c.professions)?c.professions:[]).slice(0,2).filter(p=>p.name).map(p=>{const value=num(p.value,10000),max=num(p.max,10000);if(value!==null&&max!==null&&value>max)throw Error('Profession skill exceeds cap.');return {name:clean(p.name,100),value,max};}),subtitle:clean(c.subtitle,300),backstory:clean(c.backstory,12000),compass:clean(c.compass,12000),attitude:clean(c.attitude,12000),quotes:textList(c.quotes),gear:textList(c.gear),journal:textList(c.journal)};});
 return {fields,characters};
}
async function api(req,env,url){
 const path=url.pathname, method=req.method;
 if(path==='/api/site/config'&&method==='GET'){
  const row=await env.DB.prepare('SELECT payload FROM site_content WHERE id=1').first();if(!row)return response({config:null});const config=JSON.parse(row.payload); if(config.fields.guild_info_status!=='Published'){for(const k of ['guild_name','guild_realm','guild_faction','guild_leader','guild_description','guild_recruitment','guild_requirements','guild_rules','guild_activities','guild_schedule','guild_join','guild_contact','guild_discord','guild_website'])delete config.fields[k];}return response({config});
 }
 if(path==='/api/site/config'&&method==='POST'){
  if(!sync(req,env))return response({error:'Sync authorization required.'},401);
  let config;try{config=normalizeSite(await readJSON(req,1500000));}catch(e){return response({error:e.message||'Invalid website content.'},400);}
  await env.DB.prepare('INSERT INTO site_content(id,payload,updated_at) VALUES(1,?,?) ON CONFLICT(id) DO UPDATE SET payload=excluded.payload,updated_at=excluded.updated_at').bind(JSON.stringify(config),new Date().toISOString()).run();return response({ok:true});
 }

 if(path==='/api/guild/entries'&&method==='GET'){
  const {results}=await env.DB.prepare("SELECT id,created_at,kind,name,race,class_name,level,spec,professions,story,looking_for FROM guild_entries WHERE status='Approved' ORDER BY created_at DESC LIMIT 200").all();return response({entries:results});
 }
 if(path==='/api/guild/submit'&&method==='POST'){
  if(!sameOrigin(req))return response({error:'Invalid request origin.'},403);
  let raw;try{raw=await readJSON(req);}catch{return response({error:'Invalid or excessive submission.'},400);}
  if(raw.website||raw.consent!==true)return response({error:'Please confirm consent and complete the form.'},400);
  const v=normalize(raw);if(!v)return response({error:'Character name, category, and story are required; level must be 1–100.'},400);
  const date=new Date().toISOString(); const id=crypto.randomUUID();
  const recent=await env.DB.prepare("SELECT COUNT(*) AS n FROM guild_entries WHERE status='Pending' AND name=? AND created_at>?").bind(v.name,new Date(Date.now()-3600000).toISOString()).first();
  if(recent?.n>=3)return response({error:'Too many recent submissions for this character. Please try later.'},429);
  await insert(env.DB,id,date,v,'Pending','Submission').run();return response({ok:true,id},201);
 }
 // The private Sheet is the identity/access boundary; only the server-to-server secret can create a one-time admin link.
 if(path==='/api/guild/admin/link'&&method==='POST'){
  if(!sync(req,env))return response({error:'Sync authorization required.'},401);
  const raw=token(),hash=await digest(raw);await env.DB.prepare('DELETE FROM guild_admin_tokens WHERE expires_at<=?').bind(Date.now()).run();
  await env.DB.prepare("INSERT INTO guild_admin_tokens(token_hash,purpose,expires_at) VALUES(?,'link',?)").bind(hash,Date.now()+120000).run();
  return response({url:url.origin+'/#guild-admin/'+raw,expiresInSeconds:120});
 }
 if(path==='/api/guild/admin/consume'&&method==='POST'){
  if(!sameOrigin(req)||req.headers.get('Origin')!==url.origin)return response({error:'Invalid request origin.'},403);
  let raw;try{raw=(await readJSON(req,2000)).token;}catch{return response({error:'Invalid request.'},400);}
  if(typeof raw!=='string'||!validToken(raw))return response({error:'Invalid sign-in link.'},400);
  const result=await env.DB.prepare("DELETE FROM guild_admin_tokens WHERE token_hash=? AND purpose='link' AND expires_at>? RETURNING token_hash").bind(await digest(raw),Date.now()).first();
  if(!result)return response({error:'This link is expired or has already been used. Open a new link from the private Google Sheet.'},401);
  const previous=cookieValue(req);if(validToken(previous))await env.DB.prepare("DELETE FROM guild_admin_tokens WHERE token_hash=? AND purpose='session'").bind(await digest(previous)).run();
  const next=token();await env.DB.prepare("INSERT INTO guild_admin_tokens(token_hash,purpose,expires_at) VALUES(?,'session',?)").bind(await digest(next),Date.now()+3600000).run();
  return withCookie({ok:true},sessionCookie(next,3600));
 }
 if(path==='/api/guild/admin/logout'&&method==='POST'){
  if(req.headers.get('Origin')!==url.origin)return response({error:'Invalid request origin.'},403);
  const raw=cookieValue(req);if(validToken(raw))await env.DB.prepare("DELETE FROM guild_admin_tokens WHERE token_hash=? AND purpose='session'").bind(await digest(raw)).run();
  return withCookie({ok:true},sessionCookie('',0));
 }
 if(path==='/api/guild/session'&&method==='GET'){const ok=await admin(req,env);return response({admin:ok,signedIn:ok});}
 if(path.startsWith('/api/guild/admin/')||path==='/api/guild/sync'){
  const isAdmin=await admin(req,env), isSync=sync(req,env);if(!isAdmin&&!isSync)return response({error:'Admin authorization required.'},401);
  
  if(path==='/api/guild/admin/import'&&method==='POST'){
   if(!isSync)return response({error:'Sync authorization required.'},401);
   let payload;try{payload=await readJSON(req,1500000);}catch{return response({error:'Invalid data.'},400);}
   if(!Array.isArray(payload.entries)||payload.entries.length>200)return response({error:'Import at most 200 entries at a time.'},400);
   const ops=[];
   for(const row of payload.entries){
    const v=normalize(row),id=clean(row.id,90),date=clean(row.created_at,40);
    if(!v||!id||!STATUSES.includes(row.status)||!['Sheet','Submission'].includes(row.source)||!Number.isFinite(Date.parse(date)))return response({error:'Invalid entry in backup.'},400);
    ops.push(env.DB.prepare('INSERT OR IGNORE INTO guild_entries ('+columns+') VALUES (?,?,?,?,?,?,?,?,?,?,?,?,?)').bind(id,date,v.kind,v.name,v.race,v.class_name,v.level,v.spec,v.professions,v.story,v.looking_for,row.status,row.source));
   }
   for(let i=0;i<ops.length;i+=50)await env.DB.batch(ops.slice(i,i+50));
   return response({ok:true,processed:ops.length});
  }
  if(path==='/api/guild/admin/export'&&method==='GET'){if(!isSync)return response({error:'Sync authorization required.'},401);const {results}=await env.DB.prepare('SELECT '+columns+' FROM guild_entries ORDER BY created_at').all();const row=await env.DB.prepare('SELECT payload,updated_at FROM site_content WHERE id=1').first();return response({entries:results,config:row?JSON.parse(row.payload):null,updatedAt:row?.updated_at||null});}
  if(path==='/api/guild/admin/entries'&&method==='GET'){const {results}=await env.DB.prepare('SELECT '+columns+' FROM guild_entries ORDER BY created_at DESC LIMIT 1000').all();return response({entries:results});}
  if(path==='/api/guild/admin/status'&&method==='POST'){
   if(!isAdmin||req.headers.get('Origin')!==url.origin)return response({error:'Admin sign-in required.'},403);
   let x;try{x=await readJSON(req);}catch{return response({error:'Invalid request.'},400);}
   if(!STATUSES.includes(x.status)||!x.id)return response({error:'Invalid status.'},400);
   await env.DB.prepare('UPDATE guild_entries SET status=? WHERE id=?').bind(x.status,x.id).run();return response({ok:true});
  }
  if(path==='/api/guild/sync'&&method==='POST'){
   if(!isSync)return response({error:'Sync authorization required.'},403);
   let raw;try{raw=await readJSON(req,1000000);}catch{return response({error:'Invalid data.'},400);}
   if(!Array.isArray(raw.rows)||raw.rows.length>300)return response({error:'Invalid or too many rows.'},400);
   const ops=[];
   for(const row of raw.rows){
    const id=clean(row.id,90),status=clean(row.status,20),v=normalize(row);
    if(!id||!v||!STATUSES.includes(status))return response({error:'A row is missing required data or an approved status.'},400);
    if(id.startsWith('sheet-')){
     ops.push(env.DB.prepare('INSERT INTO guild_entries ('+columns+') VALUES (?,?,?,?,?,?,?,?,?,?,?,?,?) ON CONFLICT(id) DO UPDATE SET kind=excluded.kind,name=excluded.name,race=excluded.race,class_name=excluded.class_name,level=excluded.level,spec=excluded.spec,professions=excluded.professions,story=excluded.story,looking_for=excluded.looking_for,status=excluded.status').bind(id,new Date().toISOString(),v.kind,v.name,v.race,v.class_name,v.level,v.spec,v.professions,v.story,v.looking_for,status,'Sheet'));
    }else{
     ops.push(env.DB.prepare("UPDATE guild_entries SET kind=?,name=?,race=?,class_name=?,level=?,spec=?,professions=?,story=?,looking_for=?,status=? WHERE id=? AND source='Submission'").bind(v.kind,v.name,v.race,v.class_name,v.level,v.spec,v.professions,v.story,v.looking_for,status,id));
    }
   }
   for(let i=0;i<ops.length;i+=50)await env.DB.batch(ops.slice(i,i+50));return response({ok:true,updated:ops.length});
  }
 }
 return response({error:'Not found.'},404);
}
export default {async fetch(req,env){
 try{const url=new URL(req.url);if(url.pathname.startsWith('/api/'))return await api(req,env,url);
  return env.ASSETS.fetch(req);
 }catch(err){console.error('Guild site request failed:',err.message);return response({error:'The guild service is temporarily unavailable.'},503);}
}};
