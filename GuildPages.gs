// Website backend for GitHub Pages. Install in the private spreadsheet ONLY.
const FIELDS=[{"key":"site_title","type":"text","tab":"Site Settings"},{"key":"header_image","type":"image","tab":"Site Settings"},{"key":"header_alt","type":"text","tab":"Site Settings"},{"key":"squad_image","type":"image","tab":"Site Settings"},{"key":"dossier_image","type":"image","tab":"Site Settings"},{"key":"nav_squad","type":"text","tab":"Site Settings"},{"key":"nav_overview","type":"text","tab":"Site Settings"},{"key":"nav_rp","type":"text","tab":"Site Settings"},{"key":"nav_guild","type":"text","tab":"Site Settings"},{"key":"nav_resources","type":"text","tab":"Site Settings"},{"key":"footer","type":"text","tab":"Site Settings"},{"key":"twitch_label","type":"text","tab":"Site Settings"},{"key":"twitch_url","type":"url","tab":"Site Settings"},{"key":"youtube_label","type":"text","tab":"Site Settings"},{"key":"youtube_url","type":"url","tab":"Site Settings"},{"key":"overview_art","type":"image","tab":"Series Overview"},{"key":"overview_title","type":"text","tab":"Series Overview"},{"key":"overview_subtitle","type":"text","tab":"Series Overview"},{"key":"overview_intro","type":"text","tab":"Series Overview"},{"key":"challenge_title","type":"text","tab":"Series Overview"},{"key":"challenge_items","type":"lines","tab":"Series Overview"},{"key":"inspiration_title","type":"text","tab":"Series Overview"},{"key":"inspiration_body","type":"lines","tab":"Series Overview"},{"key":"rules_title","type":"text","tab":"Series Overview"},{"key":"rule_1_title","type":"text","tab":"Series Overview"},{"key":"rule_1_body","type":"text","tab":"Series Overview"},{"key":"rule_2_title","type":"text","tab":"Series Overview"},{"key":"rule_2_body","type":"text","tab":"Series Overview"},{"key":"rule_3_title","type":"text","tab":"Series Overview"},{"key":"rule_3_body","type":"text","tab":"Series Overview"},{"key":"rule_4_title","type":"text","tab":"Series Overview"},{"key":"rule_4_body","type":"text","tab":"Series Overview"},{"key":"rp_title","type":"text","tab":"Why RP"},{"key":"rp_art","type":"image","tab":"Why RP"},{"key":"rp_1_title","type":"text","tab":"Why RP"},{"key":"rp_1_body","type":"text","tab":"Why RP"},{"key":"rp_2_title","type":"text","tab":"Why RP"},{"key":"rp_2_body","type":"text","tab":"Why RP"},{"key":"rp_3_title","type":"text","tab":"Why RP"},{"key":"rp_3_body","type":"text","tab":"Why RP"},{"key":"resource_art","type":"image","tab":"Resources"},{"key":"resource_title","type":"text","tab":"Resources"},{"key":"resource_intro","type":"text","tab":"Resources"},{"key":"resource_tracker_title","type":"text","tab":"Resources"},{"key":"resource_tracker_body","type":"text","tab":"Resources"},{"key":"resource_roster_label","type":"text","tab":"Resources"},{"key":"resource_starter_label","type":"text","tab":"Resources"},{"key":"resource_disclaimer","type":"text","tab":"Resources"},{"key":"res_1_title","type":"text","tab":"Resources"},{"key":"res_1_steps","type":"lines","tab":"Resources"},{"key":"res_1_note","type":"text","tab":"Resources"},{"key":"res_1_link_label","type":"text","tab":"Resources"},{"key":"res_1_link_url","type":"url","tab":"Resources"},{"key":"res_2_title","type":"text","tab":"Resources"},{"key":"res_2_steps","type":"lines","tab":"Resources"},{"key":"res_2_note","type":"text","tab":"Resources"},{"key":"res_2_link_label","type":"text","tab":"Resources"},{"key":"res_2_link_url","type":"url","tab":"Resources"},{"key":"res_3_title","type":"text","tab":"Resources"},{"key":"res_3_steps","type":"lines","tab":"Resources"},{"key":"res_3_note","type":"text","tab":"Resources"},{"key":"res_3_link_label","type":"text","tab":"Resources"},{"key":"res_3_link_url","type":"url","tab":"Resources"},{"key":"res_4_title","type":"text","tab":"Resources"},{"key":"res_4_steps","type":"lines","tab":"Resources"},{"key":"res_4_note","type":"text","tab":"Resources"},{"key":"res_4_link_label","type":"text","tab":"Resources"},{"key":"res_4_link_url","type":"url","tab":"Resources"},{"key":"sheets_url","type":"url","tab":"Resources"},{"key":"github_url","type":"url","tab":"Resources"},{"key":"editor_label","type":"text","tab":"Resources"},{"key":"editor_url","type":"url","tab":"Resources"},{"key":"official_heading","type":"text","tab":"Resources"},{"key":"official_label","type":"text","tab":"Resources"},{"key":"official_desc","type":"text","tab":"Resources"},{"key":"official_url","type":"url","tab":"Resources"},{"key":"wowhead_label","type":"text","tab":"Resources"},{"key":"wowhead_desc","type":"text","tab":"Resources"},{"key":"wowhead_url","type":"url","tab":"Resources"},{"key":"follow_heading","type":"text","tab":"Resources"},{"key":"twitch_desc","type":"text","tab":"Resources"},{"key":"youtube_desc","type":"text","tab":"Resources"},{"key":"guild_art","type":"image","tab":"Guild Info"},{"key":"guild_title","type":"text","tab":"Guild Info"},{"key":"guild_tagline","type":"text","tab":"Guild Info"},{"key":"guild_intro","type":"text","tab":"Guild Info"},{"key":"guild_info_status","type":"status","tab":"Guild Info"},{"key":"guild_soon_art","type":"image","tab":"Guild Info"},{"key":"guild_soon_title","type":"text","tab":"Guild Info"},{"key":"guild_soon_body","type":"text","tab":"Guild Info"},{"key":"guild_name","type":"text","tab":"Guild Info"},{"key":"guild_realm","type":"text","tab":"Guild Info"},{"key":"guild_faction","type":"text","tab":"Guild Info"},{"key":"guild_leader","type":"text","tab":"Guild Info"},{"key":"guild_description","type":"text","tab":"Guild Info"},{"key":"guild_recruitment","type":"text","tab":"Guild Info"},{"key":"guild_requirements","type":"text","tab":"Guild Info"},{"key":"guild_rules","type":"lines","tab":"Guild Info"},{"key":"guild_activities","type":"text","tab":"Guild Info"},{"key":"guild_schedule","type":"text","tab":"Guild Info"},{"key":"guild_join","type":"text","tab":"Guild Info"},{"key":"guild_contact","type":"text","tab":"Guild Info"},{"key":"guild_discord","type":"url","tab":"Guild Info"},{"key":"guild_website","type":"url","tab":"Guild Info"},{"key":"guild_board_title","type":"text","tab":"Guild Info"},{"key":"guild_board_intro","type":"text","tab":"Guild Info"},{"key":"guild_form_title","type":"text","tab":"Guild Info"},{"key":"guild_form_intro","type":"text","tab":"Guild Info"},{"key":"rule_5_title","type":"text","tab":"Series Overview"},{"key":"rule_5_body","type":"text","tab":"Series Overview"},{"key":"featured_title","type":"text","tab":"Guild Info"},{"key":"featured_intro","type":"text","tab":"Guild Info"},{"key":"featured_empty","type":"text","tab":"Guild Info"},{"key":"community_cta_title","type":"text","tab":"Guild Info"},{"key":"community_cta_text","type":"text","tab":"Guild Info"},{"key":"community_cta_label","type":"text","tab":"Guild Info"},{"key":"community_cta_url","type":"url","tab":"Guild Info"}];
const KINDS=['Character profile','Guild milestone','Looking for group','Event'];
const STATUSES=['Pending','Approved','Rejected','Hidden'];
const START=6, COL=2, WIDTH=19, SNAPSHOT='__Website Published';
const PRIVATE_GUILD=['guild_name','guild_realm','guild_faction','guild_leader','guild_description','guild_recruitment','guild_requirements','guild_rules','guild_activities','guild_schedule','guild_join','guild_contact','guild_discord','guild_website'];
function onOpen(){
 SpreadsheetApp.getUi().createMenu('Website control')
  .addItem('Install community and analytics upgrade','installUpgrade_')
  .addItem('Connect this private workbook','connectWorkbook_')
  .addItem('Publish website content and roster','publishWebsiteContent_')
  .addItem('Publish guild changes','publishGuildRows_')
  .addItem('Publish website and guild changes','publishEverything_')
  .addItem('Freeze headers and protect keys','protectControlStructure_').addToUi();
}
// All administrative and workbook-access functions end in "_" so Apps Script's public HTML client cannot invoke them.
function activeBook_(){const b=SpreadsheetApp.getActiveSpreadsheet();if(!b)throw Error('Open the private workbook to use this menu.');return b;}
function book_(){const id=PropertiesService.getScriptProperties().getProperty('PAGES_WORKBOOK_ID');if(!id)throw Error('Website is not connected.');return SpreadsheetApp.openById(id);}
function locked_(fn){const lock=LockService.getScriptLock();lock.waitLock(20000);try{return fn()}finally{lock.releaseLock()}}
function clean_(v,n){return String(v==null?'':v).trim().slice(0,n)}
function literal_(v){return typeof v==='string'&&/^[=+\-@]/.test(v)?"'"+v:v}
function safeUrl_(v,image){return !v||/^https:\/\/[^\s<>"'\\]+$/i.test(v)||(image&&/^assets\/[\w./-]+$/.test(v)&&!v.includes('..'))}
function lines_(x){return String(x||'').split(/\r?\n/).map(v=>clean_(v,3000)).filter(Boolean).slice(0,100)}
function number_(x,max,min){if(x===''||x==null)return null;const v=Number(x);if(!Number.isInteger(v)||v<(min||0)||v>max)throw Error('Invalid level or profession skill.');return v}
function normalizeEntry_(raw){
 const kind=clean_(raw.kind,40),name=clean_(raw.name,64),story=clean_(raw.story,3000);
 if(!KINDS.includes(kind)||!name||!story)throw Error('A category, character name and story are required.');
 return {kind,name,race:clean_(raw.race,40),class_name:clean_(raw.class_name,40),level:number_(raw.level,100,1),spec:clean_(raw.spec,80),professions:clean_(raw.professions,160),story,looking_for:clean_(raw.looking_for,240)};
}
function sheetRows_(sh){const last=sh.getLastRow();return last>=START?sh.getRange(START,COL,last-START+1,WIDTH).getValues():[]}
function rowEntry_(row){const v=normalizeEntry_({kind:row[2],name:row[3],race:row[4],class_name:row[5],level:row[6],spec:row[7],professions:row[8],story:row[9],looking_for:row[10]});return {...v,armory:armory_(row[14]),summary:clean_(row[15],500),featured:String(row[16]).toLowerCase()==='yes',portrait:safeUrl_(clean_(row[17],2048),true)?clean_(row[17],2048):'',gear:clean_(row[18],3000)};}
function armory_(x){const s=clean_(x,2048);return /^https:\/\/worldofwarcraft\.blizzard\.com\/[a-z]{2}-[a-z]{2}\/forever\/(us|eu|kr|tw)\/armory\/character\/[A-Za-z0-9%_-]+\/?$/i.test(s)?s:'';}
function profileName_(url){return decodeURIComponent(url.replace(/\/$/,'').split('/').pop()).split('-').filter(Boolean).map(x=>x[0].toUpperCase()+x.slice(1)).join(' ').slice(0,64);}

function readConfig_(b){
 const values={};const tabs=[...new Set(FIELDS.map(x=>x.tab))];
 tabs.forEach(tab=>{
  const sh=b.getSheetByName(tab);if(!sh)throw Error('Missing control tab: '+tab);
  const last=sh.getLastRow();if(last<START)throw Error('No website fields in '+tab);
  sh.getRange(START,2,last-START+1,4).getValues().forEach(r=>{if(!r[0])return;const key=String(r[0]);if(Object.prototype.hasOwnProperty.call(values,key))throw Error('Duplicate key: '+key);values[key]=r[2]});
 });
 const fields={};FIELDS.forEach(f=>{
  if(!Object.prototype.hasOwnProperty.call(values,f.key))throw Error('Missing field: '+f.key);
  const v=clean_(values[f.key],12000);
  if((f.type==='url'||f.type==='image')&&!safeUrl_(v,f.type==='image'))throw Error('Invalid URL: '+f.key);
  if(f.type==='status'&&!['Coming soon','Published'].includes(v))throw Error('Choose Coming soon or Published.');
  fields[f.key]=v;
 });
 if(fields.guild_info_status==='Published'&&!fields.guild_name)throw Error('Enter a guild name before publishing.');
 if(fields.guild_info_status!=='Published')PRIVATE_GUILD.forEach(k=>delete fields[k]);
 const sh=b.getSheetByName('Roster');if(!sh)throw Error('Missing Roster tab.');
 const characters=sh.getRange(START,2,5,21).getValues().map((r,i)=>{
  if(Number(r[0])!==i+1)throw Error('Keep the five roster slot numbers in order.');
  const name=clean_(r[1],100);if(!name)return null;
  const portrait=clean_(r[13],2048);if(!safeUrl_(portrait,true))throw Error('Invalid portrait URL for '+name);
  const level=number_(r[4],100,1),max=number_(r[5],100,1);if(level!==null&&max!==null&&level>max)throw Error('Level above cap.');
  const professions=[{name:clean_(r[7],100),value:number_(r[8],10000,0),max:number_(r[9],10000,0)},{name:clean_(r[10],100),value:number_(r[11],10000,0),max:number_(r[12],10000,0)}].filter(p=>p.name);
  professions.forEach(p=>{if(p.value!==null&&p.max!==null&&p.value>p.max)throw Error('Profession above cap.');});
  return {id:i===0&&name==='Bjorbson Bristlebeard'?'bjorbson':'slot-'+(i+1),name,race:clean_(r[2],80),class:clean_(r[3],80),level,maxLevel:max,spec:clean_(r[6],160),professions,portrait,portraitStyle:portrait==='assets/Bjorbson.webp'?'bjorbson':'',subtitle:clean_(r[14],300),backstory:clean_(r[15],12000),compass:clean_(r[16],12000),attitude:clean_(r[17],12000),quotes:lines_(r[18]),gear:lines_(r[19]),journal:lines_(r[20])};
 });
 return {fields,characters};
}
function readApproved_(b){
 const entries=[],seen=new Set();
 ['Guild','Guild Submissions'].forEach(tab=>{
  const sh=b.getSheetByName(tab);if(!sh)throw Error('Missing '+tab);
  sheetRows_(sh).forEach((r,i)=>{
   if(!r[3]&&!r[9])return;
   const status=clean_(r[11],20)||'Pending';
   if(!STATUSES.includes(status))throw Error(tab+' row '+(START+i)+': choose a valid approval status.');
   if(status!=='Approved')return; // Only approved content is copied into the public snapshot.
   const entry=rowEntry_(r);
   let id=clean_(r[0],90);if(!id){id='sheet-'+Utilities.getUuid();sh.getRange(START+i,COL).setValue(id)}
   if(seen.has(id))return;seen.add(id);
   let d=r[1] instanceof Date?r[1]:new Date(r[1]);if(!Number.isFinite(d.getTime()))d=new Date();
   entries.push({id,created_at:d.toISOString(),...entry}); // no admin notes, status, or source
  });
 });
 return entries.sort((a,b)=>b.created_at.localeCompare(a.created_at)).slice(0,200);
}
function chunks_(s){const chars=Array.from(s),out=[];for(let i=0;i<chars.length;i+=15000)out.push(chars.slice(i,i+15000).join(''));return out}
function snapshot_(b){
 const s=b.getSheetByName(SNAPSHOT);if(!s||s.getLastRow()<1)return {config:null,entries:[]};
 const json=s.getRange(1,1,s.getLastRow(),1).getValues().flat().join('');return JSON.parse(json);
}
function writeSnapshot_(b,data){
 let s=b.getSheetByName(SNAPSHOT);if(!s){s=b.insertSheet(SNAPSHOT);s.hideSheet()}
 const rows=chunks_(JSON.stringify(data)).map(x=>[literal_(x)]);
 if(rows.length>s.getMaxRows())s.insertRowsAfter(s.getMaxRows(),rows.length-s.getMaxRows());
 s.clearContents();s.getRange(1,1,rows.length,1).setNumberFormat('@').setValues(rows);
 CacheService.getScriptCache().remove('pages-public-v1');
}
function connectWorkbook_(){
 const b=activeBook_();const cfg=readConfig_(b);
 locked_(()=>{PropertiesService.getScriptProperties().setProperty('PAGES_WORKBOOK_ID',b.getId());writeSnapshot_(b,{config:cfg,entries:readApproved_(b)});});
 // Prior hosted-site polling trigger is no longer needed.
 ScriptApp.getProjectTriggers().filter(t=>t.getHandlerFunction()==='pullGuildSubmissions').forEach(t=>ScriptApp.deleteTrigger(t));
 b.toast('Connected. Publish from Website control whenever you make changes.');
}
function publishWebsiteContent_(){const b=activeBook_();locked_(()=>{const old=snapshot_(b);writeSnapshot_(b,{config:readConfig_(b),entries:old.entries||[]});});b.toast('Website content and roster published.')}
function publishGuildRows_(){const b=activeBook_();locked_(()=>{const old=snapshot_(b);writeSnapshot_(b,{config:old.config,entries:readApproved_(b)});});b.toast('Approved guild entries published.')}
function publishEverything_(){const b=activeBook_();locked_(()=>writeSnapshot_(b,{config:readConfig_(b),entries:readApproved_(b)}));b.toast('Website and guild updates published.')}
function protectControlStructure_(){
 const b=activeBook_();
 [...new Set(FIELDS.map(x=>x.tab).concat(['Roster','Guild','Guild Submissions']))].forEach(tab=>{
  const sh=b.getSheetByName(tab);if(!sh)return;sh.setFrozenRows(5);
  const isFields=FIELDS.some(x=>x.tab===tab);
  const ranges=[[sh.getRange(5,2,1,isFields?4:tab==='Roster'?21:19),'Website column headings']];
  if(isFields)ranges.push([sh.getRange(START,2,Math.max(1,sh.getLastRow()-START+1),2),'Website field identifiers']);
  if(tab==='Roster')ranges.push([sh.getRange('B6:B10'),'Roster slot identifiers']);
  ranges.forEach(([r,d])=>{if(!sh.getProtections(SpreadsheetApp.ProtectionType.RANGE).some(p=>p.getDescription()===d))r.protect().setDescription(d).setWarningOnly(true)});
 });b.toast('Headers frozen; key changes show a warning.');
}
// PUBLIC READ: only the published snapshot. No private tabs, credentials, names of admins or pending records.
function doGet(e){
 const p=e&&e.parameter||{};
 const cb=String(p.callback||'');
 if(p.action!=='public'||(cb&&!/^brobsonPublic_[a-z0-9]{1,40}$/.test(cb)))return ContentService.createTextOutput('Public website endpoint.').setMimeType(ContentService.MimeType.TEXT);
 let result;
 try{
  const cache=CacheService.getScriptCache();let text=cache.get('pages-public-v1');
  if(!text){const d=locked_(()=>snapshot_(book_()));text=JSON.stringify({ok:true,config:d.config,entries:d.entries||[]});if(text.length<20000)cache.put('pages-public-v1',text,30)}
  result=JSON.parse(text);
 }catch(err){result={ok:false,error:'Published website data is not available.'};}
 const json=JSON.stringify(result).replace(/</g,'\\u003c').replace(/\u2028/g,'\\u2028').replace(/\u2029/g,'\\u2029');
 return ContentService.createTextOutput(cb?cb+'('+json+');':json).setMimeType(cb?ContentService.MimeType.JAVASCRIPT:ContentService.MimeType.JSON);
}
// PUBLIC WRITE: native form POST, accepts only validated and consented submissions into Pending.
function doPost(e){
 try{
  if(e&&e.postData&&e.postData.length>16000)throw Error('Submission is too long.');
  const p=e&&e.parameter||{};
  if(p.action==='analytics'){if(p.metric!=='submission_received')analytics_(p.metric);return ContentService.createTextOutput('OK');}
  if(p.website||p.consent!=='on')throw Error('Please complete the consent checkbox.');
  const isV2=p.profile_v2==='1'; const armory=isV2?armory_(p.armory):'', summary=isV2?clean_(p.summary,500):'';
  if(isV2&&(!armory||!summary))throw Error('Official Armory link and summary are required.');
  const v=normalizeEntry_(isV2?{kind:'Character profile',name:profileName_(armory),story:p.story}:p);
  locked_(()=>{
   const b=book_(),sh=b.getSheetByName('Guild Submissions');if(!sh)throw Error('Submission queue unavailable.');
   const props=PropertiesService.getScriptProperties(),hour=Math.floor(Date.now()/3600000),prev=String(props.getProperty('PUBLIC_INTAKE_RATE')||'').split(':');
   const n=Number(prev[0])===hour?Number(prev[1])||0:0;
   if(n>=100)throw Error('The guild hall has received many submissions. Please try again later.');
   const last=sh.getLastRow(),count=Math.min(200,Math.max(0,last-START+1));
   if(count){const recent=sh.getRange(last-count+1,COL,count,WIDTH).getValues().filter(r=>String(r[3]).toLowerCase()===v.name.toLowerCase()&&Date.now()-new Date(r[1]).getTime()<3600000).length;if(recent>=3)throw Error('Too many recent submissions for this character. Please try later.')}
   const row=['web-'+Utilities.getUuid(),new Date().toISOString(),v.kind,v.name,v.race,v.class_name,v.level==null?'':v.level,v.spec,v.professions,v.story,v.looking_for,'Pending','Submission','',armory,summary,'No','',''].map(literal_);
   const next=Math.max(START,last+1);if(next>sh.getMaxRows())sh.insertRowsAfter(sh.getMaxRows(),next-sh.getMaxRows());
   sh.getRange(next,COL,1,WIDTH).setValues([row]);props.setProperty('PUBLIC_INTAKE_RATE',hour+':'+(n+1));
  });
  try{analytics_('submission_received')}catch(ignore){}
  return receipt_(true,'Submission received! Your story will be reviewed before it appears on the public guild page.');
 }catch(err){return receipt_(false,'Your submission was not saved. Check the required fields and try again later.');}
}
function receipt_(ok,msg){
 // Static text only; never interpolate user-supplied information into the response.
 const heading=ok?'Welcome, adventurer!':'The guild hall could not accept this submission';
 return HtmlService.createHtmlOutput('<!doctype html><html><head><meta name="viewport" content="width=device-width, initial-scale=1"><style>body{background:#101b29;color:#f4e5c7;font:18px Georgia,serif;padding:2rem}main{max-width:640px;margin:2rem auto;padding:2rem;border:3px double #d7a84b;background:#172b49;border-radius:8px}h1{color:#ffda89}p{line-height:1.5}</style></head><body><main><h1>'+heading+'</h1><p>'+msg+'</p><p>You can close this tab and return to the website.</p></main></body></html>').setTitle(heading);
}

const UPGRADE_FIELDS=[{"tab":"Series Overview","key":"overview_title","old":"Series Overview","value":"Self-found, but not solo"},{"tab":"Series Overview","key":"overview_subtitle","old":"Self-found, but not solo.","value":"The challenge"},{"tab":"Series Overview","key":"overview_intro","old":"Progress Alliance characters on the WoW Forever RPPvE server through farming, crafting, exploration and real progression.","value":"Follow Brobson’s Alliance warband on WoW Forever’s RPPvE server: gather, craft and earn every upgrade."},{"tab":"Series Overview","key":"challenge_items","old":"Grouping for dungeons, raids and other content is welcome.\nNo player trading or Auction House usage.\nEach character is locked to two primary professions and contributes to raid and dungeon preparation.\nFollow the journey live on Twitch and through YouTube progress recaps.","value":"Group up for dungeons, raids and other content.\nBuild a warband that works together to earn gear.\nFollow the journey on Twitch and YouTube."},{"tab":"Series Overview","key":"inspiration_body","old":"The ironman and self-found style strips back the usual MMO loop: gathering materials, crafting equipment and earning each upgrade through progression.\nInstead of focusing on market profit, this is a slower, more rewarding journey toward personally earned gear.\nThe goal is also to build a community: guilds, dungeon and battleground groups, and eventually a raid team. Everyone is welcome, even if they do not play self-found.","value":"I’ve always loved the Ironman style: farm the materials, craft the gear and earn each upgrade.\nIt’s a slower, more rewarding adventure, with a community for guilds, groups and raids. Everyone is welcome."},{"tab":"Series Overview","key":"rule_1_body","old":"No player trades or Auction House use. Gear, consumables, enchants and materials must be farmed and crafted by Brobson’s own characters.","value":"No player trading or Auction House. Farm and craft your own gear, consumables, enchants and materials."},{"tab":"Series Overview","key":"rule_2_body","old":"Legacy Points earned prior to this series on the PvE server may be used from the start.","value":"Legacy Points earned before the series on the PvE server can be used from the start."},{"tab":"Series Overview","key":"rule_3_body","old":"Max-level players should not trivialize content. Group with discretion to preserve the self-found spirit.","value":"Group with discretion; max-level players should not trivialize content."},{"tab":"Series Overview","key":"rule_4_body","old":"Unexpected situations will come up; the rules can be clarified or updated together as needed.","value":"Clarify or update the rules together when unexpected situations arise."},{"tab":"Resources","key":"resource_roster_label","old":"Download blank roster template","value":"Download decorated warband tracker (.xlsx)"},{"tab":"Resources","key":"resource_tracker_body","old":"You do not need to be a programmer to start a self-found journey. Record your progress privately, share only what you choose, and build a public journal when you are ready.","value":"Track your own characters, professions, gear and adventures in a decorated workbook. No website or coding required."},{"tab":"Resources","key":"resource_disclaimer","old":"Both downloads are blank community templates, not Brobson’s private spreadsheet or website administration.","value":"The downloads are independent community templates, not Brobson’s private control panel."},{"tab":"Resources","key":"res_1_steps","old":"Download the blank roster CSV above.\nOpen Google Sheets and create a spreadsheet.\nChoose File → Import → Upload. Select the CSV and insert it as a new sheet.\nRename the tab Roster. Add your character names, levels, gear and journal entries as you play.\nKeep sharing set to Restricted. Invite only people you want to edit or view your tracker.","value":"Download the decorated XLSX tracker.\nUpload it to Google Drive and open with Google Sheets.\nChoose File → Save as Google Sheets to make a native editable copy.\nAdd your characters, professions, gear and adventures.\nKeep sharing Restricted unless you want to share your personal tracker."},{"tab":"Resources","key":"res_3_steps","old":"Keep your master Google Sheet private.\nMake a separate tab containing only character information you want visitors to see, with the same headers as the template.\nDownload that tab as CSV. Rename the exported file roster.csv.\nReplace roster.csv in your website’s GitHub repository and commit the change. Your published roster will display those updates.","value":"Keep your master Google Sheet private.\nUse the separate website-starter CSV for the public roster; preserve its headers.\nExport only the public roster tab as CSV and name it roster.csv.\nReplace roster.csv in your GitHub repository and commit the change."},{"tab":"Guild Info","key":"guild_form_title","old":"Add to the guild hall","value":"Share your character"},{"tab":"Guild Info","key":"guild_form_intro","old":"Submit a character, backstory, milestone, group invitation or event for Brobson to review.","value":"Introduce your character to the community. Brobson reviews submissions before they appear here."},{"tab":"Guild Info","key":"guild_board_title","old":"Meet the guild","value":"Community characters & guild posts"},{"tab":"Guild Info","key":"guild_board_intro","old":"Member profiles, milestones, group invitations and events.","value":"Discover approved stories from fellow adventurers."},{"tab":"Series Overview","key":"rule_5_title","value":"Two primary professions"},{"tab":"Series Overview","key":"rule_5_body","value":"Each character is locked to two primary professions. The warband works together to cover materials, crafts and raid preparation."},{"tab":"Guild Info","key":"featured_title","value":"Featured community member"},{"tab":"Guild Info","key":"featured_intro","value":"Every adventurer has a story. Meet a member of our self-found community."},{"tab":"Guild Info","key":"featured_empty","value":"Our first featured adventurer is coming soon. Want to be next? Share your story below."},{"tab":"Guild Info","key":"community_cta_title","value":"Your adventure starts here"},{"tab":"Guild Info","key":"community_cta_text","value":"Interested in making a self-found character and joining our community?"},{"tab":"Guild Info","key":"community_cta_label","value":"Start today"},{"tab":"Guild Info","key":"community_cta_url","value":"https://worldofwarcraft.blizzard.com/en-us/forever"}];

const METRICS=['view_rules','view_squad','view_why_rp','view_guild','view_resources','view_character','click_character','click_twitch','click_youtube','click_armory','click_start','click_submit','click_featured','download_tracker','download_csv','download_starter','print_resources','submission_received'];
function installUpgrade_(){
 const b=activeBook_();locked_(()=>{
  ['Guild','Guild Submissions'].forEach(tab=>{
   const sh=b.getSheetByName(tab);if(!sh)throw Error('Missing '+tab);
   if(sh.getMaxColumns()<20)sh.insertColumnsAfter(sh.getMaxColumns(),20-sh.getMaxColumns());
   const names=['Armory URL','Short introduction','Featured?','Approved portrait URL','Gear notes'];
   const head=sh.getRange(5,16,1,5),existing=head.getValues()[0];
   if(existing.some((x,i)=>x&&x!==names[i]))throw Error('Existing columns P:T in '+tab+' need review before installing.');
   head.setValues([names]).setBackground('#203652').setFontColor('#ffe0a0').setFontWeight('bold').setWrap(true);
   sh.getRange(6,16,sh.getMaxRows()-5,5).setBackground('#f3e4bf').setWrap(true).setFontColor('#332416');
   sh.setColumnWidths(16,5,210);
   sh.getRange(6,18,sh.getMaxRows()-5,1).setDataValidation(SpreadsheetApp.newDataValidation().requireValueInList(['Yes','No'],true).setAllowInvalid(false).build());
  });
  UPGRADE_FIELDS.forEach(f=>{
   const sh=b.getSheetByName(f.tab),last=sh.getLastRow(),rows=sh.getRange(6,2,Math.max(1,last-5),4).getValues(),idx=rows.findIndex(r=>r[0]===f.key);
   if(idx>=0){if(Object.prototype.hasOwnProperty.call(f,'old')&&String(rows[idx][2])===f.old)sh.getRange(6+idx,4).setValue(f.value);return;}
   const next=Math.max(6,last+1);if(next>sh.getMaxRows())sh.insertRowsAfter(sh.getMaxRows(),1);
   sh.getRange(next,2,1,4).setValues([[f.key,f.key.replace(/_/g,' '),f.value,'Public website text or link']]).setBackground('#f3e4bf').setWrap(true).setFontColor('#332416');
  });
  let a=b.getSheetByName('Analytics');if(!a){a=b.insertSheet('Analytics');if(a.getMaxColumns()<METRICS.length+1)a.insertColumnsAfter(a.getMaxColumns(),METRICS.length+1-a.getMaxColumns());
   a.getRange('A1:S1').merge().setValue('THE WAR BANNER • WEBSITE ANALYTICS').setBackground('#101b29').setFontColor('#ffda89').setFontSize(18).setFontWeight('bold');
   a.getRange('A2:S2').merge().setValue('Private • Daily UTC totals, not unique visitors. Public events are best-effort and may include bots.').setBackground('#213959').setFontColor('#ffffff').setWrap(true);
   a.getRange(3,1,1,METRICS.length+1).setValues([['UTC date',...METRICS]]).setBackground('#4b371e').setFontColor('#ffda89').setFontWeight('bold').setWrap(true);a.setFrozenRows(3);a.setColumnWidths(1,METRICS.length+1,130);a.setRowHeight(2,32);a.setRowHeight(3,42);a.setTabColor('#d4a84c');
  }
  PropertiesService.getScriptProperties().setProperty('PAGES_WORKBOOK_ID',b.getId());
  writeSnapshot_(b,{config:readConfig_(b),entries:readApproved_(b)});
 });b.toast('Community fields and private analytics installed. New content published.');
}
function analytics_(metric){
 const index=METRICS.indexOf(String(metric||''));if(index<0)return;
 const l=LockService.getScriptLock();if(!l.tryLock(1000))return;
 try{
  const a=book_().getSheetByName('Analytics');if(!a)return;
  const day=Utilities.formatDate(new Date(),'UTC','yyyy-MM-dd'),last=a.getLastRow();
  let r=last>=4?last:4;const prior=last>=4?String(a.getRange(last,1).getDisplayValue()):'';
  if(prior!==day){r=last+1;if(r<4)r=4;if(r>a.getMaxRows())a.insertRowsAfter(a.getMaxRows(),1);a.getRange(r,1).setNumberFormat('@');a.getRange(r,1,1,METRICS.length+1).setValues([[day,...METRICS.map(()=>0)]]).setBackground(r%2?'#f4e4bd':'#e0cfa7');a.getRange(r,1).setNumberFormat('@');}
  const values=a.getRange(r,2,1,METRICS.length).getValues()[0].map(Number);
  if(values.reduce((a,b)=>a+b,0)>=5000)return;
  a.getRange(r,index+2).setValue((values[index]||0)+1);
 }finally{l.releaseLock();}
}
