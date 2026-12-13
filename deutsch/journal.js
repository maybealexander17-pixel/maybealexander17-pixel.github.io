'use strict';
// A page is keyed by local calendar day. Older reading logs are projected into pages,
// leaving the source records intact even after a page is edited or deleted.
const $=s=>document.querySelector(s), $$=s=>[...document.querySelectorAll(s)], el=id=>document.getElementById(id);
const esc=s=>String(s??'').replace(/[<>&"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const uid=()=>crypto.randomUUID?.()||Date.now().toString(36)+Math.random().toString(36).slice(2);
const safeURL=x=>{try{const u=new URL(x);return /^https?:$/.test(u.protocol)&&!u.username&&!u.password?u.href:''}catch{return ''}};
const pad=i=>String(i).padStart(2,'0'), local=(d=new Date())=>[d.getFullYear(),pad(d.getMonth()+1),pad(d.getDate())].join('-');
const dt=s=>new Date(s+'T12:00:00'), move=(s,n)=>{let d=dt(s);d.setDate(d.getDate()+n);return local(d)};
const fmt=(s,opts={weekday:'long',day:'numeric',month:'long',year:'numeric'})=>dt(s).toLocaleDateString('de-DE',opts);
const dateShort=s=>fmt(s,{day:'numeric',month:'short',year:'numeric'});
const validDay=s=>typeof s==='string'&&/^[1-9]\d{3}-\d\d-\d\d$/.test(s)&&local(dt(s))===s;
const weekStart=s=>move(s,-((dt(s).getDay()+6)%7));
const count=(n,one,many)=>n.toLocaleString('de-DE')+' '+(n===1?one:many);
const searchKey=s=>String(s).toLocaleLowerCase('de-DE').normalize('NFD').replace(/\p{M}/gu,'').replaceAll('ß','ss');
const sum=(items,key)=>items.reduce((a,x)=>a+(Number(x[key])||0),0);
const duration=n=>n>=60?Math.floor(n/60)+' Std.'+(n%60?' '+n%60+' Min.':''):n+' Min.';
const activities={
 article:{name:'Artikel',hint:'Titel oder Zeitung',glyph:'paper',color:'#a65237'},
 book:{name:'Buch',hint:'Buchtitel',glyph:'book',color:'#2e7057'},
 video:{name:'Video',hint:'Easy German, Doku, Nachrichten …',glyph:'video',color:'#9c5325'},
 listen:{name:'Hören',hint:'Podcast, Hörbuch …',glyph:'listen',color:'#4d688f'},
 talk:{name:'Sprechen',hint:'Gespräch mit ChatGPT, Thema …',glyph:'talk',color:'#3e7177'},
 vocab:{name:'Wortschatz',hint:'Thema oder Quelle',glyph:'cards',color:'#825984'},
 write:{name:'Schreiben',hint:'Was hast du geschrieben?',glyph:'pen',color:'#536c3d'},
 other:{name:'Sonstiges',hint:'Was hast du gemacht?',glyph:'dots',color:'#766049'}
};
const validKind=k=>Object.hasOwn(activities,k);
const fresh=()=>({items:[],note:'',links:[],files:[]});
const storageKey='deutsch:v1', draftKey='deutsch:entwurf:';
let records={},device=uid(),storageProblem=false,cloudHandle,cloud,cloudState='',cloudBusy=false,cloudTimer;
function loadRecords(){
 try{
  const data=JSON.parse(localStorage.getItem(storageKey)||'{}');
  if(!data||typeof data!=='object'||Array.isArray(data))throw Error();
  records=data;
  device=localStorage.getItem('deutsch:device')||device;
  localStorage.setItem('deutsch:device',device);
 }catch{storageProblem=true}
}
loadRecords();
const get=(k,f=null)=>records[k]?.v??f;
const list=p=>Object.entries(records).filter(([k,r])=>k.startsWith(p)&&r?.v!=null).map(([k,r])=>[k.slice(p.length),r.v]);
const validId=s=>typeof s==='string'&&/^[\w-]{1,200}$/.test(s);
const str=s=>typeof s==='string';
function validPage(x){
 return x&&str(x.note)&&Array.isArray(x.items)&&x.items.every(a=>a&&validKind(a.kind)&&str(a.title)&&['mins','pages'].every(k=>Number.isInteger(a[k])&&a[k]>=0&&a[k]<=99999))&&
 Array.isArray(x.files)&&x.files.every(f=>f&&validId(f.id)&&str(f.name)&&str(f.type)&&Number.isFinite(f.size))&&
 Array.isArray(x.links)&&x.links.every(l=>l&&str(l.url)&&safeURL(l.url)&&str(l.name));
}
function validWord(w){return w&&str(w.term)&&w.term.trim()&&[w.meaning,w.example].every(x=>x==null||str(x))&&(w.day==null||validDay(w.day))}
function persist(next){
 if(storageProblem)throw Error('Kein Zugriff auf den Gerätespeicher. Deine bisherigen Daten bleiben erhalten.');
 try{localStorage.setItem(storageKey,JSON.stringify(next))}
 catch{throw Error('Zu wenig Speicherplatz. Bitte sichere dein Tagebuch und prüfe den Gerätespeicher.')}
 records=next;
}
function change(values){
 const next={...records};
 for(const [k,v] of Object.entries(values))next[k]={v,t:Math.max(Date.now(),(records[k]?.t||0)+1)};
 persist(next);
 if(cloudHandle){clearTimeout(cloudTimer);cloudTimer=setTimeout(()=>sync(true),1500)}
}
function merge(input){
 if(!input||input.version!==1||!input.records||typeof input.records!=='object'||Array.isArray(input.records))throw Error('Diese Datei ist keine Deutsch-Sicherung.');
 let next={...records},diff=false;
 for(const [k,obj] of Object.entries(input.records)){
  if(!/^(?:last|sound|start|leseziel|(?:diary|test|inQuiz|mark|word|done|add|talknote|note|master|place|pos|audioPart|log):[\w-]+)$/.test(k)||!Number.isSafeInteger(obj?.t)||obj.t<=(next[k]?.t||0))continue;
  const v=obj.v;
  if(k.startsWith('diary:')&&(!validDay(k.slice(6))||(v!==null&&(!validPage(v)||!v.items.length))))throw Error('Ungültiger Tagebucheintrag.');
  if(v!=null){
   if(k.startsWith('word:')&&(!validWord(v)||!validId(k.slice(5))))continue;
   if(k.startsWith('log:')&&(!validDay(v.day)||!Number.isFinite(v.secs)||!str(v.unit)))continue;
   if(k.startsWith('add:')&&(!str(v.title)||!validId(v.id)||v.id!==k.slice(4)))continue;
   if(k==='leseziel'&&(!Number.isInteger(v)||v<1||v>999))continue;
  }
  next[k]={v,t:obj.t};diff=true;
 }
 if(diff)persist(next);
 return diff
}
function words(){
 return list('word:').filter(([k,w])=>validId(k)&&validWord(w)).map(([id,w])=>({...w,id,t:records['word:'+id].t})).sort((a,b)=>b.t-a.t)
}
function legacyPages(){
 const pages={},groups=new Map();
 for(const [,log] of list('log:')){
  if(!validDay(log.day)||log.day>local()||!str(log.unit)||!log.secs)continue;
  const key=log.day+'_'+log.unit,prev=groups.get(key);
  groups.set(key,{...log,secs:(prev?.secs||0)+log.secs,finished:log.finished||prev?.finished});
 }
 for(const log of groups.values()){
  const {day,unit,title,secs}=log,src=get('add:'+unit)||get('done:'+unit);
  const kind=unit.startsWith('talk-')?'talk':unit.startsWith('task-')?'other':({Video:'video',Buch:'book',Artikel:'article',Hörtext:'listen',Podcast:'listen'})[src?.kind]||
    (['see','abend','koffer'].includes(unit)?'article':['stimme','weg','brief','srf1','srf2','dlf'].includes(unit)?'listen':'other');
  const page=pages[day]??=fresh();
  page.items.push({kind:validKind(kind)?kind:'other',title:String(title||src?.title||'Deutsch'),mins:Math.max(0,Math.round(secs/60)),pages:0});
  const note=get(unit.startsWith('talk-')?'talknote:'+unit.slice(5):'note:'+unit);
  if(str(note)&&note.trim())page.note+='\n'+note;
  if(src?.url&&safeURL(src.url))page.links.push({name:String(src.title||''),url:safeURL(src.url)});
 }
 return pages
}
function allDays(){
 const days=legacyPages();
 for(const [k,r] of Object.entries(records)){
  if(!k.startsWith('diary:'))continue;
  const day=k.slice(6);
  if(!validDay(day)||day>local())continue;
  if(r?.v===null)delete days[day];
  else if(validPage(r?.v)&&r.v.items.length)days[day]=r.v;
 }
 return days
}
function streak(dates,today=local()){
 const set=new Set(dates);
 let n=0,key=set.has(today)?today:move(today,-1),best=0,run=0,last;
 while(set.has(key)){n++;key=move(key,-1)}
 for(const d of [...set].sort()){run=last&&move(last,1)===d?run+1:1;best=Math.max(run,best);last=d}
 return {n,best}
}
function wordString(w){return [w.term,w.meaning,w.example].filter(Boolean).join(' — ')}
function summary(day,page){
 const lines=[fmt(day),...page.items.map(a=>[activities[a.kind].name,a.title,a.pages?count(a.pages,'Seite','Seiten'):'',a.mins?duration(a.mins):''].filter(Boolean).join(' · ')),page.note,
 ...page.links.map(l=>[l.name,l.url].filter(Boolean).join(' ')),...words().filter(w=>w.day===day).map(wordString)];
 return lines.filter(Boolean).join('\n')
}
// Files never enter the static site. The object store is shared with the old app.
let dbHandle;
function db(){
 if(!dbHandle)dbHandle=new Promise((res,rej)=>{
  const req=indexedDB.open('deutsch-medien',1);
  req.onupgradeneeded=()=>req.result.createObjectStore('files');
  req.onsuccess=()=>res(req.result);req.onerror=()=>rej(req.error)
 });
 return dbHandle
}
async function fileOp(mode,id,data){
 const b=await db();
 return new Promise((res,rej)=>{
  const t=b.transaction('files',mode==='get'?'readonly':'readwrite'),o=t.objectStore('files'),r=mode==='put'?o.put(data,id):o[mode](id);
  t.oncomplete=()=>res(r.result);t.onabort=()=>rej(t.error);t.onerror=()=>rej(t.error)
 })
}
function download(name,data,type='text/plain;charset=utf-8'){
 const blob=data instanceof Blob?data:new Blob([data],{type}),a=document.createElement('a');
 a.download=name;a.href=URL.createObjectURL(blob);document.body.appendChild(a);a.click();a.remove();setTimeout(()=>URL.revokeObjectURL(a.href),60000)
}
function fileIds(data){
 const ids=new Set();
 for(const [k,r] of Object.entries(data)){
  if(k.startsWith('diary:')&&validPage(r?.v))for(const f of r.v.files)ids.add(f.id);
  if(k.startsWith('add:')&&r?.v?.file&&validId(r.v.id))ids.add(r.v.id);
 }
 return ids
}
function toBase64(blob){
 return new Promise((res,rej)=>{
  const r=new FileReader();r.onload=()=>res(r.result.split(',')[1]);r.onerror=()=>rej(r.error);r.readAsDataURL(blob)
 })
}
async function backup(){
 const current=records,parts=[JSON.stringify({version:1,records:current}).slice(0,-1)+',"media":['];
 let skipped=0;
 for(const id of fileIds(current)){
  const file=await fileOp('get',id);
  if(!file){skipped++;continue}
  if(parts.length>1)parts.push(',');
  parts.push(JSON.stringify({id,type:file.type,name:file.name||''}).slice(0,-1)+',"data":"');
  for(let i=0;i<file.size;i+=786432)parts.push(await toBase64(file.slice(i,i+786432)));
  parts.push('"}')
 }
 parts.push(']}');
 download('Deutsch-'+local()+'.json',new Blob(parts,{type:'application/json'}));
 return skipped
}
async function restore(file){
 const data=JSON.parse(await file.text());
 if(data?.version!==1||!data.records)throw Error('Ungültige Sicherung.');
 const refs=fileIds(data.records);
 for(const f of data.media||[]){
  if(!refs.has(f?.id)||!str(f.data)||!str(f.type)||await fileOp('get',f.id))continue;
  const parts=[];
  for(let i=0;i<f.data.length;i+=1048576){
   const text=atob(f.data.slice(i,i+1048576)),buf=new Uint8Array(text.length);
   for(let j=0;j<text.length;j++)buf[j]=text.charCodeAt(j);
   parts.push(buf)
  }
  await fileOp('put',f.id,new File(parts,f.name||f.id,{type:f.type}))
 }
 merge(data)
}
const weekdays=['Mo','Di','Mi','Do','Fr','Sa','So'],codes=['MO','TU','WE','TH','FR','SA','SU'];
const baseLink='https://maybealexander17-pixel.github.io/deutsch/';
let schedule={days:[0,1,2,3,4,5,6],time:'21:00',enabled:false,notify:false};
try{Object.assign(schedule,JSON.parse(localStorage.getItem('deutsch:reminder')||'{}'))}catch{}
function calendar(p,today=new Date()){
 let d=new Date(today);d.setHours(+p.time.slice(0,2),+p.time.slice(3),0,0);
 if(!p.days.some(i=>codes[i]))throw Error('Wähle mindestens einen Tag.');
 while(d<=today||!p.days.includes((d.getDay()+6)%7))d.setDate(d.getDate()+1);
 return ['BEGIN:VCALENDAR','VERSION:2.0','PRODID:-//Deutsch//Tagebuch//DE','CALSCALE:GREGORIAN','X-WR-CALNAME:Deutsch','BEGIN:VEVENT','UID:tagebuch-'+p.days.join('')+'-'+p.time.replace(':','')+'@maybealexander17-pixel.github.io','DTSTAMP:'+new Date().toISOString().replace(/[-:]/g,'').split('.')[0]+'Z','DTSTART:'+local(d).replace(/-/g,'')+'T'+p.time.replace(':','')+'00','DURATION:PT10M','RRULE:FREQ=WEEKLY;BYDAY='+p.days.map(i=>codes[i]).join(','),'SUMMARY:Mein Sprachtagebuch','DESCRIPTION:Was hast du heute auf Deutsch gemacht?\\n'+baseLink,'URL:'+baseLink,'BEGIN:VALARM','TRIGGER:-PT0M','ACTION:DISPLAY','DESCRIPTION:Zeit fürs Tagebuch','END:VALARM','END:VEVENT','END:VCALENDAR',''].join('\r\n').replace(/([^\r\n]{72})(?=[^\r\n])/g,'$1\r\n ')
}
function scheduleStore(){localStorage.setItem('deutsch:reminder',JSON.stringify(schedule))}
async function checkSchedule(){
 const d=new Date();
 if(!schedule.enabled||!schedule.days.includes((d.getDay()+6)%7)||schedule.last===local()||pad(d.getHours())+':'+pad(d.getMinutes())!==schedule.time||allDays()[local()])return;
 schedule.last=local();scheduleStore();notice('Zeit für deinen Tagebucheintrag.');
 if(schedule.notify&&window.Notification?.permission==='granted'){
  const opts={body:'Was hast du heute auf Deutsch gemacht?',icon:'./icon-192.png',tag:'deutsch-tagebuch'};
  try{const sw=await navigator.serviceWorker?.getRegistration();if(sw?.active)await sw.showNotification('Deutsch',opts);else new Notification('Deutsch',opts)}catch{}
 }
}
function setCloud(s){cloudState=s;if(el('cloudStatus'))el('cloudStatus').textContent=s}
async function sync(write=false){
 if(!cloudHandle||cloudBusy)return;
 if(!navigator.onLine){setCloud('Offline · Änderungen bleiben gespeichert');return}
 cloudBusy=true;
 try{
  setCloud('Abgleich läuft …');const data=await cloudHandle.getAll('',0);let diff=false;
  for(const a of Object.values(data||{}))if(a?.version===1&&a.records)diff=merge(a)||diff;
  const key=device+'.json';
  if(write||!data?.[key]||diff||JSON.stringify(data[key].records)!==JSON.stringify(records))
   await cloudHandle.storeFile('application/json',key,JSON.stringify({version:1,records}));
  if(diff)refreshExternal();
  setCloud('Abgleich · '+new Date().toLocaleTimeString('de-DE',{hour:'2-digit',minute:'2-digit'}))
 }catch{setCloud('Abgleich nicht möglich. Lokal gespeichert.')}finally{cloudBusy=false}
}
async function setupCloud(address){
 try{
  if(!window.RemoteStorage)await new Promise((ok,no)=>{const s=document.createElement('script');s.src='./rs.js';s.onload=ok;s.onerror=no;document.head.appendChild(s)});
  if(!cloud){
   cloud=new RemoteStorage();cloud.access.claim('deutsch','rw');
   cloud.on('connected',()=>{cloudHandle=cloud.scope('/deutsch/');sync(true);if(el('cloudStatus'))cloudDialog()});
   cloud.on('disconnected',()=>{cloudHandle=null;setCloud('Nicht verbunden')});
   cloud.on('error',()=>setCloud('Verbindung prüfen. Dein Stand bleibt lokal erhalten.'))
  }
  if(address){localStorage.setItem('deutsch:remote','1');setCloud('Speicherkonto wird geöffnet …');await cloud.connect(address)}
 }catch{setCloud('Verbindung fehlgeschlagen. Prüfe deine Speicheradresse.')}
}
