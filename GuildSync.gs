// Paste into Extensions > Apps Script in the private Brobson workbook.
// Project Settings > Script Properties: create GUILD_SYNC_KEY using the
// new secret configured in your own Cloudflare Worker. Never place it in a cell.
function siteUrl(){const url=PropertiesService.getScriptProperties().getProperty('SITE_URL');if(!url||!/^https:\/\/[^\s/]+\/?$/.test(url))throw new Error('Set SITE_URL to the new Cloudflare HTTPS website origin (no path).');return url.replace(/\/$/,'');}
const HEADER_ROW=5, START_COL=2, WIDTH=14;
function onOpen(){
 SpreadsheetApp.getUi().createMenu('Website control')
 .addItem('Publish website content and roster','publishWebsiteContent')
 .addItem('Publish website and guild changes','publishEverything')
 .addItem('Freeze headers and protect keys','protectControlStructure')
 .addSeparator()
 .addItem('Pull new submissions','pullGuildSubmissions')
 .addItem('Open private guild admin','openPrivateGuildAdmin')
 .addItem('Import previous site submissions','importPreviousSite')
 .addItem('Publish guild changes','publishGuildRows')
 .addItem('Enable automatic intake (5 minutes)','enableGuildIntake').addToUi();
}
function callGuild(path,method,payload){
 const key=PropertiesService.getScriptProperties().getProperty('GUILD_SYNC_KEY');
 if(!key)throw new Error('Set GUILD_SYNC_KEY in Apps Script > Project Settings > Script Properties.');
 const opt={method:method||'get',headers:{Authorization:'Bearer '+key},muteHttpExceptions:true};
 if(payload){opt.contentType='application/json';opt.payload=JSON.stringify(payload);}
 const r=UrlFetchApp.fetch(siteUrl()+path,opt);
 if(r.getResponseCode()<200||r.getResponseCode()>=300)throw new Error('Guild sync failed ('+r.getResponseCode()+'). Check the key and site.');
 return JSON.parse(r.getContentText());
}
function getBook(){const id=PropertiesService.getScriptProperties().getProperty('GUILD_WORKBOOK_ID');return id?SpreadsheetApp.openById(id):SpreadsheetApp.getActiveSpreadsheet();}
function sheetRows(sh){const last=sh.getLastRow();return last>HEADER_ROW?sh.getRange(HEADER_ROW+1,START_COL,last-HEADER_ROW,WIDTH).getValues():[];}
function literal(v){if(typeof v!=='string')return v; return /^[=+\-@]/.test(v)?("'"+v):v;}
function pullGuildSubmissions(){
 const lock=LockService.getScriptLock();lock.waitLock(20000);
 try{
  const sh=getBook().getSheetByName('Guild Submissions');if(!sh)throw new Error('Missing Guild Submissions tab.');
  const ids=new Set(sheetRows(sh).map(r=>String(r[0])));
  const rows=callGuild('/api/guild/admin/entries').entries.filter(x=>x.source==='Submission'&&!ids.has(x.id)).map(x=>[x.id,x.created_at,x.kind,x.name,x.race,x.class_name,x.level??'',x.spec,x.professions,x.story,x.looking_for,x.status,x.source,''].map(literal));
  if(rows.length){const last=sh.getLastRow();sh.getRange(last+1,START_COL,rows.length,WIDTH).setValues(rows);}
 }finally{lock.releaseLock();}
}
function publishGuildRows(){
 const book=getBook(), rows=[];
 for(const tab of ['Guild','Guild Submissions']){
  const sh=book.getSheetByName(tab);if(!sh)throw new Error('Missing tab: '+tab);
  sheetRows(sh).forEach((r,i)=>{
   if(!r[3]&&!r[9])return;
   if(!r[2]||!r[3]||!r[9])throw new Error(tab+' row '+(i+HEADER_ROW+1)+' needs Type, Character name and Story.');
   let id=String(r[0]||'');
   if(!id&&tab==='Guild'){id='sheet-'+Utilities.getUuid();sh.getRange(i+HEADER_ROW+1,START_COL).setValue(id);}
   if(!id)throw new Error('Pull new submissions before publishing the intake tab.');
   rows.push({id,kind:String(r[2]),name:String(r[3]),race:String(r[4]||''),class_name:String(r[5]||''),level:r[6]||'',spec:String(r[7]||''),professions:String(r[8]||''),story:String(r[9]),looking_for:String(r[10]||''),status:String(r[11]||'Pending')});
  });
 }
 if(rows.length>300)throw new Error('Publish at most 300 rows per run.');
 callGuild('/api/guild/sync','post',{rows});book.toast('Guild changes published. Approved posts are visible on the website.');
}
function enableGuildIntake(){
 const book=SpreadsheetApp.getActiveSpreadsheet();PropertiesService.getScriptProperties().setProperty('GUILD_WORKBOOK_ID',book.getId());
 ScriptApp.getProjectTriggers().filter(t=>t.getHandlerFunction()==='pullGuildSubmissions').forEach(t=>ScriptApp.deleteTrigger(t));
 ScriptApp.newTrigger('pullGuildSubmissions').timeBased().everyMinutes(5).create();pullGuildSubmissions();book.toast('Automatic intake enabled. New submissions are added every five minutes (approximately).');
}

const CONTROL_TABS=['Site Settings','Series Overview','Why RP','Resources','Guild Info'];
function readSiteFields(book){
 const fields={};for(const tab of CONTROL_TABS){
  const sh=book.getSheetByName(tab);if(!sh)throw new Error('Missing control tab: '+tab);
  const last=sh.getLastRow();if(last<6)throw new Error('No fields in '+tab);
  sh.getRange(6,2,last-5,4).getValues().forEach(r=>{const key=String(r[0]||'');if(key){if(Object.hasOwn(fields,key))throw new Error('Duplicate field key '+key);fields[key]=r[2]===null?'':String(r[2]);}});
 }return fields;
}
function readRoster(book){
 const sh=book.getSheetByName('Roster');if(!sh)throw new Error('Missing Roster tab.');
 const rows=sh.getRange(6,2,5,21).getValues();const lines=x=>String(x||'').split(/\r?\n/).map(s=>s.trim()).filter(Boolean);
 const number=x=>x===''||x===null?null:Number(x);
 return rows.map((r,i)=>{if(Number(r[0])!==i+1)throw new Error('Keep roster slot numbers 1–5 in order.');if(!r[1])return null;return {name:String(r[1]),race:String(r[2]),class:String(r[3]),level:number(r[4]),maxLevel:number(r[5]),spec:String(r[6]),professions:[{name:String(r[7]||''),value:number(r[8]),max:number(r[9])},{name:String(r[10]||''),value:number(r[11]),max:number(r[12])}].filter(p=>p.name),portrait:String(r[13]||''),subtitle:String(r[14]||''),backstory:String(r[15]||''),compass:String(r[16]||''),attitude:String(r[17]||''),quotes:lines(r[18]),gear:lines(r[19]),journal:lines(r[20])};});
}
function publishWebsiteContent(){
 const book=getBook();const fields=readSiteFields(book),characters=readRoster(book);
 callGuild('/api/site/config','post',{fields,characters});book.toast('Website content and roster published. Refresh the public website.');
}
function publishEverything(){publishWebsiteContent();publishGuildRows();}
function protectControlStructure(){
 const book=getBook();for(const tab of [...CONTROL_TABS,'Roster','Guild','Guild Submissions']){
  const sh=book.getSheetByName(tab);if(!sh)continue;sh.setFrozenRows(5);if(CONTROL_TABS.includes(tab)){sh.setFrozenColumns(3);}
  const keyRange=CONTROL_TABS.includes(tab)?'B6:C'+sh.getLastRow():tab==='Roster'?'B6:B10':null;
  const header=sh.getRange(5,2,1,CONTROL_TABS.includes(tab)?4:tab==='Roster'?21:14);
  for(const [range,desc] of [[header,'Control panel column headings'],...(keyRange?[[sh.getRange(keyRange),'Control panel field identifiers']]:[])]){
   const exists=sh.getProtections(SpreadsheetApp.ProtectionType.RANGE).some(p=>p.getDescription()===desc);
   if(!exists)range.protect().setDescription(desc).setWarningOnly(true);
  }
 }book.toast('Header rows frozen; editing field keys or headings will show a warning.');
}

function openPrivateGuildAdmin(){
 const x=callGuild('/api/guild/admin/link','post',{});
 const safe=x.url.replace(/&/g,'&amp;').replace(/"/g,'&quot;').replace(/</g,'&lt;');
 const html=HtmlService.createHtmlOutput('<p>Private sign-in link. One use; expires in two minutes.</p><p><a href="'+safe+'" target="_blank" rel="noopener">Open guild admin</a></p>').setWidth(360).setHeight(130);
 SpreadsheetApp.getUi().showModalDialog(html,'Guild administration');
}

function importPreviousSite(){
 const oldKey=PropertiesService.getScriptProperties().getProperty('OLD_GUILD_SYNC_KEY');
 if(!oldKey)throw new Error('For migration only, set OLD_GUILD_SYNC_KEY to the prior site key.');
 const old='https://brobson-self-found-squad.harmoniousflea64.chatgpt.site';
 const r=UrlFetchApp.fetch(old+'/api/guild/admin/entries',{headers:{Authorization:'Bearer '+oldKey},muteHttpExceptions:true});
 if(r.getResponseCode()!==200)throw new Error('Previous site backup failed; check OLD_GUILD_SYNC_KEY.');
 const data=JSON.parse(r.getContentText());const entries=data.entries||[];
 if(entries.length>=1000)throw new Error('The old site returned its 1,000-entry limit. Arrange a complete migration before switching.');
 for(let i=0;i<entries.length;i+=100)callGuild('/api/guild/admin/import','post',{entries:entries.slice(i,i+100)});
 pullGuildSubmissions();
 getBook().toast('Imported '+entries.length+' previous entries. Review the private queue before publishing.');
}
