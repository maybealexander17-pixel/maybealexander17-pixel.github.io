'use strict';
const $=s=>document.querySelector(s), $$=s=>[...document.querySelectorAll(s)], el=id=>document.getElementById(id);
const e=s=>String(s??'').replace(/[<>&"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const str=v=>typeof v==='string' && v.trim().length>0;
const uid=()=>crypto.randomUUID?.()||Date.now().toString(36)+Math.random().toString(36).slice(2);
const safeURL=x=>{try{let u=new URL(x);return /^https?:$/.test(u.protocol)&&!u.username&&!u.password?u.href:''}catch{return ''}};
const pad=i=>String(i).padStart(2,'0'), local=(d=new Date())=>[d.getFullYear(),pad(d.getMonth()+1),pad(d.getDate())].join('-');
const dateKey=()=>local(), dt=s=>new Date(s+'T12:00:00'), moveDay=(d,n)=>new Date(d.getFullYear(),d.getMonth(),d.getDate()+n,12);
const fmt=(d,opts)=>new Intl.DateTimeFormat('de-DE',opts).format(d);
const monday=d=>moveDay(d,-((d.getDay()+6)%7)), clock=n=>Math.floor(n/60)+':'+pad(n%60);
const duration=n=>n<60?(n?n+' Sek.':'0 Min.'):n<3600?Math.floor(n/60)+' Min.':Math.floor(n/3600)+' Std. '+Math.floor(n%3600/60)+' Min.';
const icons={
 home:'M3 10 12 3l9 7v11h-7v-7h-4v7H3z', book:'M12 6C8 3 4 4 2 4v15c3-1 7-1 10 1 4-2 7-2 10-1V4c-3-1-7-1-10 2v14',
 ears:'M3 15v-3a9 9 0 0 1 18 0v3M3 14q0-2 2-2h2v9H5q-2 0-2-2zM21 14q0-2-2-2h-2v9h2q2 0 2-2z',
 pen:'m4 14 11-11q1-1 2 0l3 3q1 1 0 2L9 19l-6 2zM13 5l6 6M13 21h8',chart:'M4 20v-6m5 6V7m6 13V4m5 16v-9',
 mark:'M6 3h12v18l-6-4-6 4z',bell:'M18 9a6 6 0 0 0-12 0c0 6-3 6-3 8h18c0-2-3-2-3-8M10 20q2 3 4 0M12 2V1',
 gear:'M3 6h4m4 0h10M3 12h10m4 0h4M3 18h3m4 0h11M11 6a2 2 0 1 1-4 0 2 2 0 1 1 4 0M17 12a2 2 0 1 1-4 0 2 2 0 1 1 4 0M10 18a2 2 0 1 1-4 0 2 2 0 1 1 4 0',
 back:'m15 5-7 7 7 7',close:'M5 5l14 14M19 5 5 19',check:'m4 12 5 5L20 6',play:'M7 4v16l13-8z',pause:'M8 5v14m8-14v14',plus:'M4 12h16M12 4v16',pin:'M12 22c3-4 8-9 8-13a8 8 0 1 0-16 0c0 4 5 9 8 13zM15 9a3 3 0 1 1-6 0 3 3 0 1 1 6 0',
 time:'M21 12a9 9 0 1 1-18 0 9 9 0 1 1 18 0M12 6v6l4 2',
 chat:'M21 11a9 8 0 1 1-17 4l-1 6 6-3M21 11a9 8 0 0 0-18 0q0 2 1 4M8 10h8m-8 3h5',
 cards:'M6 8h15v12H6zM3 16V4h14M10 12h7m-7 4h4',
 pages:'M4 3h16v18H4zM8 7h8m-8 5h8m-8 5h4',
 wave:'M3 10v4m4-8v12m5-15v18m5-15v12m4-8v4',redo:'M3 11a9 9 0 1 1 2 7M3 4v7h7',
 cal:'M3 5h18v16H3zM3 10h18M8 3v4m8-4v4M8 14h2m4 0h2m-8 3h2',
 cloud:'M6 18a4 4 0 0 1 0-8 6.5 6.5 0 0 1 13 1 3.5 3.5 0 1 1 0 7z',box:'M4 12v9h16v-9M12 16V3m-5 5 5-5 5 5',alert:'M12 8v5m0 4h.1M22 12a10 10 0 1 1-20 0 10 10 0 1 1 20 0'
};
const ic=(k,size=21,fill=false)=>'<svg aria-hidden="true" width="'+size+'" height="'+size+'" viewBox="0 0 24 24" fill="'+(fill?'currentColor':'none')+'" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round"><path d="'+icons[k]+'"/></svg>';
const mountains='<svg class="mountains" viewBox="0 0 84 39" fill="none" stroke="currentColor" stroke-width="2.25" stroke-linejoin="round"><path d="M1 34 19 14l7 6L41 2l16 20 8-8 18 20M14 34 31 16 34 21l7-7 6 6 2-7m0 21 9-12 9 12m-48-9-5 1M9 35h66"/><circle fill="currentColor" stroke="none" cx="60" cy="6" r="4"/></svg>';
const btn=(a,t,c='',extra='')=>'<button type="button" class="'+c+'" data-a="'+e(a)+'" '+extra+'>'+t+'</button>';
const iconbtn=(a,k,title,on=false)=>btn(a,ic(k,22,on),'round'+(on?' active':''),'aria-label="'+e(title)+'" title="'+e(title)+'"');
const link=(url,txt,cls='text')=>safeURL(url)?'<a class="'+cls+'" href="'+e(safeURL(url))+'" target="_blank" rel="noopener noreferrer">'+e(txt)+'</a>':'';
const field=(label,inside)=>'<label>'+label+inside+'</label>';
let state={}, localOK=true,device=uid(),flashTimeout,draftURL,dbHandle,cloud,cloudState='',cloudHandle,cloudTimer,cloudBusy=false;
try{state=JSON.parse(localStorage.getItem('deutsch:v1')||'{}');device=localStorage.getItem('deutsch:device')||device;localStorage.setItem('deutsch:device',device)}catch{localOK=false}
const get=(k,f=null)=>state[k]?.v??f;
function list(prefix){return Object.entries(state).filter(([k,v])=>k.startsWith(prefix)&&v.v!=null).map(([k,r])=>[k.substring(prefix.length),r.v])}
function save(){try{localStorage.setItem('deutsch:v1',JSON.stringify(state));localOK=true}catch{localOK=false;notice('Speicher voll oder gesperrt. Bitte sichere deine Daten.')}if(cloudHandle){clearTimeout(cloudTimer);cloudTimer=setTimeout(()=>sync(true),1800)}}
function set(k,v){state[k]={t:Date.now(),v};save()}
const all=()=>[...list('add:').map(p=>p[1]).reverse(),...lessons,...sources];
const find=id=>all().find(l=>l.id===id);
const done=id=>get('done:'+id);
const studied=()=>list('log:').map(p=>p[1]);
const books=['Artikel','Buch','Video','Podcast','Hörtext'];
const isAudio=l=>['Video','Podcast','Hörtext'].includes(l.kind);
const words=()=>list('word:').map(([id,w])=>({...w,id}));
function week(){
 const start=local(monday(new Date())), totals=new Map(), units=new Set();
 for(const x of studied()){
   if(x.day<start||x.day>dateKey())continue;
   totals.set(x.unit,(totals.get(x.unit)||0)+x.secs);
   if(x.finished||x.manual||totals.get(x.unit)>=300)units.add(x.unit)
 }
 return units.size
}
function finishTime(){if(active){active.finished=true;active.secs=Math.max(1,active.secs);tick(true)}}
let page='home',current='',prev='home',tab='Alle',month=dateKey().slice(0,7),quiz=null,mode='',active=null,readURL='',voice=null,token=0,topicPick='',recap='',pace=1,goal=0,lessonSpeed=1,trackMedia=null,modalMode='',chosenTime=0,toastTimer,scrolls={},news=[],hiddenTime=0,lastDay=dateKey();
const here=()=>find(current);
const tabs=[['home','Heute','home'],['read','Lesen','book'],['listen','Hören','ears'],['practice','Üben','pen'],['progress','Fortschritt','chart']];
function notice(s){el('toast').textContent=s;el('toast').classList.add('show');clearTimeout(toastTimer);toastTimer=setTimeout(()=>el('toast').classList.remove('show'),3500)}
function modal(title,html,which=''){modalMode=which;const d=el('dialog');d.innerHTML='<div class="modalTop"><h2 id="modalHead">'+e(title)+'</h2>'+iconbtn('close','close','Schließen')+'</div><div class="modalbody">'+html+'</div>';if(!d.open)d.showModal();d.scrollTop=0;document.body.classList.add('locked')}
function closeModal(){el('dialog').close();document.body.classList.remove('locked')}
el('dialog').onclose=()=>document.body.classList.remove('locked');
el('dialog').onclick=ev=>{if(ev.target===el('dialog')&&ev.target.getBoundingClientRect().top>ev.clientY)closeModal()};
function ping(){if(!get('sound',true))return;try{const ctx=new AudioContext(),g=ctx.createGain();g.connect(ctx.destination);g.gain.setValueAtTime(.035,ctx.currentTime);g.gain.exponentialRampToValueAtTime(.0001,ctx.currentTime+.52);[523,784].forEach((n,i)=>{const a=ctx.createOscillator();a.type='sine';a.frequency.value=n;a.connect(g);a.start(ctx.currentTime+i*.12);a.stop(ctx.currentTime+.58)});setTimeout(()=>ctx.close(),800)}catch{}}
function db(){if(!dbHandle)dbHandle=new Promise((res,rej)=>{const req=indexedDB.open('deutsch-medien',1);req.onupgradeneeded=()=>req.result.createObjectStore('files');req.onsuccess=()=>res(req.result);req.onerror=()=>rej(req.error)});return dbHandle}
async function fileOp(mode,id,data){const b=await db();return new Promise((res,rej)=>{let t=b.transaction('files',mode==='get'?'readonly':'readwrite'),o=t.objectStore('files'),r=mode==='put'?o.put(data,id):o[mode](id);t.oncomplete=()=>res(r.result);t.onabort=()=>rej(t.error);t.onerror=()=>rej(t.error)})}
function begin(unit,title){if(active?.unit===unit)return;end();active={key:'log:'+uid(),day:dateKey(),unit,title,secs:0,last:Date.now(),paused:false}}
function tick(force=false){if(!active)return;const t=Date.now(),d=Math.floor((t-active.last)/1000);if(d>0){if(!active.paused&&(!document.hidden||trackMedia&&!trackMedia.paused||voice))active.secs+=Math.min(d,d>90&&!trackMedia&&!voice?1:3600);active.last+=d*1000}
if(el('clock'))el('clock').textContent=clock(active.secs);if(active.secs&&(force||d&&active.secs%15===0)){const {day,unit,title,secs}=active;set(active.key,{day,unit,title,secs,finished:!!active.finished})}}
function end(){tick(true);active=null;stopVoice();if(trackMedia){if(Number.isFinite(trackMedia.currentTime))set('pos:'+current,Math.floor(trackMedia.currentTime));trackMedia.pause();trackMedia=null}if(readURL){URL.revokeObjectURL(readURL);readURL=''}}
function timer(){return active?btn('pause',ic(active.paused?'play':'pause',15)+'<span id="clock">'+clock(active.secs)+'</span>','timer','aria-label="'+(active.paused?'Lernzeit fortsetzen':'Lernzeit pausieren')+'"'):''}
function tabPage(){return tabs.some(x=>x[0]===page)?page:prev}
function shell(){let chosen=tabPage();el('mast').innerHTML='<div class="head">'+btn('to/home',mountains+'<span>Deutsch</span>','brand')+'<div class="tools">'+iconbtn('saved','mark','Merkliste')+iconbtn('remind','bell','Erinnerungen')+iconbtn('prefs','gear','Einstellungen')+'</div></div>';el('nav').innerHTML=tabs.map(([id,n,k])=>btn('to/'+id,ic(k,22)+'<span>'+n+'</span>',id===chosen?'on':'',id===chosen?'aria-current="page"':'')).join('')}
function paint(keep=false){let y=window.scrollY;shell();let contents=({home,read:library,listen:library,practice,progress,lesson,exercise:exerciseView,speak:speakView,wordbook,plan,news:newsView})[page]();el('main').innerHTML=(!localOK?'<p class="warn">Speichern nicht möglich. Bitte sichere deinen Stand unter Einstellungen.</p>':'')+contents;window.scrollTo(0,keep?y:0);if(page==='lesson')attach(here());if(page==='news')updateNews();if(!keep)el('main').focus({preventScroll:true})}
function go(p,id='',back=false){if(el('dialog').open)closeModal();if(page==='lesson')savePosition();if(!back&&tabs.some(x=>x[0]===page)){prev=page;scrolls[page]=scrollY}end();current=id;page=p;tab='Alle';quiz=null;if(['lesson','speak','exercise'].includes(page)&&!here())page='home';
if(page==='lesson'){begin(id,here().title);set('last',id)}
if(page==='speak')begin('talk-'+id,'Sprechen · '+here().title);
if(page==='exercise'){begin('task-'+id,here().topic);initQuiz(here())}
if(back&&history.state?.page!==page)history.replaceState({page,id,prev,depth:0},'',location.pathname);if(!back)history.pushState({page,id,prev,depth:(history.state?.depth||0)+1},'',location.pathname+location.search);paint();if(back&&scrolls[p])window.scrollTo(0,scrolls[p])}
function backbar(title='',action='back'){return '<div class="backbar">'+btn(action,ic('back',17)+e(title||'Zurück'),'text inline')+timer()+'</div>'}
function photo(l,cls='',pin=false){let [path,place]=photos[l.img||0]||photos[0],src='https://upload.wikimedia.org/wikipedia/commons/',thumb=src+'thumb/'+path+'/1280px-'+path.split('/').pop(),orig=src+path;
return '<div class="photo '+cls+'"><span class="fallback">'+mountains+'</span><img alt="'+place+' in den Schweizer Alpen" src="'+(l.img===0||l.img===3?orig:thumb)+'" data-more="'+(l.img===0||l.img===3?thumb:orig)+'" '+(pin?'fetchpriority="high"':'loading="lazy"')+'>'+(pin?'<span class="place">'+ic('pin',14)+place+'</span>':'')+'</div>'}
document.addEventListener('error',ev=>{let x=ev.target;if(x.tagName!=='IMG')return;if(x.dataset.more){let url=x.dataset.more;delete x.dataset.more;x.src=url}else{x.hidden=true;x.parentElement.querySelector('.place')?.remove()}},true);
function mark(l){let s=get('mark:'+l.id);return iconbtn('mark/'+l.id,'mark',s?'Aus Merkliste entfernen':'Merken',s)}
const descLine=l=>[l.cat||l.kind,l.mins?l.mins+' Min.':l.kind].filter(Boolean).join('   ·   ');
const row=l=>'<div class="row">'+btn('open/'+l.id,photo(l,'small')+'<span class="rowtxt"><small>'+e(descLine(l))+'</small><strong>'+e(l.title)+'</strong>'+(done(l.id)?'<span class="finished">'+ic('check',13)+'Abgeschlossen</span>':'')+'</span>','item')+mark(l)+'</div>';
const quick=(a,k,n,d='',side='')=>btn(a,'<span class="symbol">'+ic(k,21)+'</span><span class="rowtxt"><b>'+e(n)+'</b>'+(d?'<span class="dim">'+e(d)+'</span>':'')+'</span>'+(side?'<small>'+e(side)+'</small>':''),'quick');
const section=(s,a='',t='')=>'<div class="section"><h2>'+e(s)+'</h2>'+(a?btn(a,e(t),'text'):'')+'</div>';
const empty=s=>'<p class="empty">'+e(s)+'</p>';
function todayTheme(){const zero=dt(get('start',dateKey())),i=Math.max(0,Math.floor((monday(new Date())-monday(zero)+3600000)/604800000));return i%themes.length}
function home(){
let w=themes[todayTheme()],main=find(get('last')),resume=main&&!done(main.id);
let l=resume?main:w.slice(1).map(find).find(x=>!done(x.id))||lessons.find(x=>!done(x.id))||find(w[1]);
let n=week(),t=fmt(new Date(),{weekday:'long',day:'numeric',month:'long'}),slot=chosenTime;
let options=slot===5?[['talk/'+w[1],'chat','Frei sprechen','Eine Erinnerung erzählen','2 Min.'],['open/stimme','ears','Kurz zuhören','Die Stimme im Radio','5 Min.'],['words','cards','Wörter wiederholen',words().length+' vorgemerkt','3 Min.']]:slot===15?[['ex/'+w[1],'pen','Grammatik üben',find(w[1]).topic,'8 Min.'],['open/'+w[2],'ears','Hören & nachsprechen',find(w[2]).title,'10 Min.'],['open/abend','book','Eine Geschichte lesen','Der letzte Film am Freitag','10 Min.']]:slot===30?[['open/'+w[3],'ears','Im Original hören',find(w[3]).title,'15 Min.'],['plan','pages','Thema der Woche',w[0],'30 Min.'],['talk/'+w[2],'chat','Eine Debatte beginnen',find(w[2]).title,'10 Min.']]:
[['open/'+w[2],'ears','Für unterwegs',find(w[2]).title,'5 Min.'],['ex/'+w[1],'pen','Grammatik üben',find(w[1]).topic,'8 Min.'],['talk/'+w[1],'chat','Frei sprechen','Eine eigene Geschichte','3 Min.']];
return '<div class="dateline"><span>'+t+'</span>'+btn('plan','<span class="steps">'+[1,2,3].map(x=>'<i class="'+(n>=x?'hit':'')+'"></i>').join('')+'</span>'+n+' von 3 Einheiten','week')+'</div><div class="front"><article class="feature"><div class="cover">'+btn('open/'+l.id,photo(l,'lead',true),'coverbutton','aria-label="'+e(l.title)+'"')+mark(l)+'</div><div class="intro"><small class="rubric">'+e(resume?'Weiterlernen':l.cat||l.kind)+'<span></span>'+e(l.mins?l.mins+' Min.':l.kind)+'</small><h1>'+btn('open/'+l.id,e(l.title),'headline')+'</h1><p>'+e(l.desc)+'</p>'+btn('open/'+l.id,ic(isAudio(l)?'ears':'book',19)+(resume?'Fortsetzen':isAudio(l)?'Jetzt hören':'Jetzt lesen'),'primary')+'</div></article><aside>'+section('Zeit für Deutsch')+'<div class="choices">'+[[0,'Für dich'],[5,'5 Min.'],[15,'15 Min.'],[30,'30 Min.']].map(([v,n])=>btn('time/'+v,n,slot===v?'sel':'')).join('')+'</div>'+options.map(p=>quick(...p)).join('')+'<div class="wordday">'+todayWord()+'</div></aside></div><div class="more">'+section('Zum Entdecken','to/read','Alle Beiträge')+'<div class="gallery">'+[...new Set(['abend','srf1','koffer','stimme','brief'])].filter(id=>id!==l.id).slice(0,3).map(id=>{let a=find(id);return btn('open/'+a.id,photo(a,'tile')+'<small>'+e(descLine(a))+'</small><h3>'+e(a.title)+'</h3>','tilebutton')}).join('')+'</div>'+quick('news','pages','Was Deutschland bewegt','Nachrichten und Gesprächsstoff')+'</div>'}
function todayWord(){let i=Math.floor(dt(dateKey()).getTime()/86400000)%lessons.length,l=lessons[i],j=Math.floor(dt(dateKey()).getTime()/86400000)%l.words.length,w=l.words[j];return '<small>Ausdruck des Tages</small><h3>'+e(w[1])+'</h3><p>'+e(w[3])+'</p>'+btn('def/'+l.id+'/'+j,'Bedeutung ansehen','text')}
function library(){const read=page==='read',arr=all().filter(l=>isAudio(l)!==read),types=['Alle',...(read?['Artikel','Buch']:['Hörtext','Podcast','Video']),'Eigene'];return '<div class="reading"><div class="titlerow"><h1>'+(read?'Lesen':'Hören')+'</h1>'+btn('add',ic('plus',18)+'Hinzufügen','outlined')+'</div><div class="chips">'+types.map(k=>btn('filter/'+k,k,tab===k?'sel':'')).join('')+'</div>'+(read&&tab==='Alle'?quick('news','pages','Aktuelle Nachrichten','Schlagzeilen und Gesprächsimpulse'):'')+(arr.filter(l=>tab==='Alle'||tab===l.kind||tab==='Eigene'&&l.user).map(row).join('')||empty('Noch keine Einträge. Füge hier dein eigenes Material hinzu.'))+'</div>'}
function plan(){return '<div class="reading">'+backbar()+'<h1>Dein Lernplan</h1><p>Wähle jede Woche drei Einheiten in beliebiger Reihenfolge. Wenn du Zeit hast, ergänze eine Sprechübung und einen Podcast. Nach einer Pause steigst du einfach wieder ein.</p><p class="dim">Eine Einheit zählt, wenn du sie abschließt oder fünf Minuten daran arbeitest. Manuelle Einträge zählen sofort. Jede Aufgabe oder Lektüre zählt einmal pro Woche.</p>'+themes.map(([title,a,b,c],i)=>'<details '+(i===todayTheme()?'open':'')+'><summary>Woche '+(i+1)+' · '+title+'</summary>'+[a,b].map(l=>row(find(l))).join('')+quick('ex/'+a,'pen',find(a).topic,'Übungen zum Text')+'<small>Freiwillig</small>'+quick('talk/'+a,'chat','Frei sprechen',find(a).talk)+row(find(c))+'</details>').join('')+section('Nächste Themen')+'<p>Ab Woche fünf kannst du die Themen vertiefen oder in „Lesen“ eine neue Ausgabe importieren. Der Vierwochenplan beginnt dann wieder von vorn.</p></div>'}


function article(l){let s=l.text||'',parts=[],defs=(l.words||[]).map((w,j)=>({w,j})).sort((a,b)=>b.w[0].length-a.w[0].length);
let matches=[];for(let {w,j} of defs){let idx=s.indexOf(w[0]);if(idx<0)continue;let end=idx+w[0].length;if(!matches.some(m=>m.end>idx&&m.idx<end))matches.push({idx,end,j})}
let pos=0;for(let m of matches.sort((a,b)=>a.idx-b.idx)){parts.push(e(s.slice(pos,m.idx)),btn('def/'+l.id+'/'+m.j,e(s.slice(m.idx,m.end)),'gloss'));pos=m.end}
parts.push(e(s.slice(pos)));return '<div class="prose" id="prose"><p>'+parts.join('').replace(/\n\s*\n/g,'</p><p>').replace(/\n/g,'<br>')+'</p></div>'}
function controls(l){return '<div class="player">'+btn('sound',ic('play',21,true),'play','id="speaker" aria-label="Vorlesen"')+'<span><b>Vorlesen</b><span id="voicestate" class="dim">Deutsche Gerätestimme</span></span>'+btn('speed',String(lessonSpeed).replace('.',',')+'×','rate','id="rate"')+'</div>'}
function lesson(){let l=here(),a=isAudio(l),finished=done(l.id),user=l.user,oldPos=get('place:'+l.id,0);
return '<article class="reading">'+backbar()+'<div class="titlerow"><small class="rubric">'+e(descLine(l))+'</small>'+mark(l)+'</div><h1>'+e(l.title)+'</h1><p class="dek">'+e(l.desc)+'</p>'+(!user?photo(l,'articlePic',true):'')+
(l.audio?'<audio id="media" controls preload="none" src="'+e(safeURL(l.audio))+'"></audio><p class="dim">Originalton von SRF. Falls der Player nicht startet, öffne die Sendung direkt.</p>':'')+
(l.file?'<div id="attached" class="space">Datei wird geladen …</div>':'')+
(l.url?'<div class="space">'+link(l.url,'Quelle öffnen','primary')+'</div>':'')+
(l.text?(l.audio?'':controls(l))+(a?'<details id="transcript"><summary>'+(l.audio?'Zusammenfassung lesen':'Text mitlesen')+'</summary>'+article(l)+'</details>':(oldPos>.02&&!finished?btn('resume','An der letzten Stelle weiterlesen','text space'):'')+article(l)):'')+
((l.tasks||[]).length||l.talk?section('Deine Übung'):'')+
(l.tasks?.length?quick('ex/'+l.id,'pen',l.topic,l.tasks.length+(l.tasks.length===1?' Aufgabe':' Aufgaben'),get('master:'+l.id)?'✓':''):'')+
(l.talk?quick('talk/'+l.id,'chat','Frei sprechen',l.talk):'')+
'<div class="space">'+field('Meine Notiz','<textarea id="note" rows="3" placeholder="Ein Gedanke, ein Ausdruck oder eine Frage …">'+e(get('note:'+l.id,''))+'</textarea>')+'</div>'+
(user?btn('make/'+l.id,ic('box',17)+'Aufgaben vorbereiten','outlined space'):'')+
'<div class="finish">'+btn('done/'+l.id,ic('check',18)+(finished?'Als offen markieren':'Abschließen'),finished?'outlined':'primary')+
(user?btn('remove/'+l.id,'Entfernen','danger'):'')+'</div></article>'}
function savePosition(){if(el('prose')&&document.documentElement.scrollHeight>innerHeight)set('place:'+current,Math.min(1,scrollY/(document.documentElement.scrollHeight-innerHeight)))}
async function attach(l){if(l.file){let blob;try{blob=await fileOp('get',l.id)}catch{}if(!el('attached')||current!==l.id)return;if(blob){readURL=URL.createObjectURL(blob);el('attached').innerHTML=l.file==='pdf'?'<a class="outlined" target="_blank" rel="noopener" href="'+readURL+'">PDF öffnen</a>':'<'+l.file+' id="media" controls playsinline preload="metadata" src="'+readURL+'"></'+l.file+'>'}else el('attached').innerHTML='<p>Dateien bleiben auf dem ursprünglichen Gerät. Hier kannst du die Datei erneut verknüpfen.</p><input type="file" id="relink" accept="'+(l.file==='pdf'?'application/pdf':l.file+'/*')+'">'}
if(el('media')){let m=trackMedia=el('media');const restore=()=>{let p=get('pos:'+l.id,0);if(p>1&&p<m.duration-5)m.currentTime=p};m.onloadedmetadata=restore;if(m.readyState)restore();m.onpause=()=>{if(current===l.id)set('pos:'+l.id,Math.floor(m.currentTime))};m.onplay=stopVoice;m.ontimeupdate=()=>{let t=Math.floor(m.currentTime);if(t%10===0&&t!==get('pos:'+l.id))set('pos:'+l.id,t)}}}
function stopVoice(){++token;if(voice&&window.speechSynthesis)window.speechSynthesis.cancel();voice=null;if(el('speaker')){el('speaker').innerHTML=ic('play',20,true);el('speaker').setAttribute('aria-label','Vorlesen');el('voicestate').textContent='Deutsche Gerätestimme'}}
function readOut(){if(voice){stopVoice();return}if(!('speechSynthesis' in window))return notice('Vorlesen ist auf diesem Gerät nicht verfügbar.');let l=here(),su=window.speechSynthesis,seq=l.text.match(/[^.!?\n]+[.!?]?[“”"]?/g)?.filter(x=>x.trim())||[l.text],idx=get('audioPart:'+l.id,0);if(idx>=seq.length)idx=0;
let tid=++token;let speak=()=>{if(tid!==token)return;if(idx>=seq.length){set('audioPart:'+l.id,0);stopVoice();return}
let u=new SpeechSynthesisUtterance(seq[idx].trim()),v=su.getVoices().filter(v=>v.lang.startsWith('de')).sort((a,b)=>Number(b.localService)-Number(a.localService)).find(v=>/^de[-_]DE/i.test(v.lang));if(v)u.voice=v;u.lang='de-DE';u.rate=lessonSpeed;voice=u;
el('voicestate').textContent='Satz '+(idx+1)+' von '+seq.length;el('speaker').setAttribute('aria-label','Vorlesen anhalten');el('speaker').innerHTML=ic('pause');
u.onend=()=>{if(tid!==token)return;idx++;set('audioPart:'+l.id,idx);speak()};u.onerror=()=>{if(tid===token){stopVoice();notice('Bitte prüfe die deutsche Stimme in den Geräteeinstellungen.')}};su.speak(u)};speak()}
function definition(l,j){const w=l.words[j],id=l.id+'_'+j,held=get('word:'+id);modal(w[1],'<p class="definition">'+e(w[2])+'</p><blockquote>'+e(w[3])+'</blockquote>'+btn('keep/'+l.id+'/'+j,ic(held?'check':'plus',18)+(held?'Aus Wortschatz entfernen':'Zum Wortschatz'),'primary'))}
function wordbook(){return '<div class="reading">'+backbar()+'<h1>Mein Wortschatz</h1><p class="dim">Tippe im Lesetext auf unterstrichene Ausdrücke. Markiere hier nur Wörter als gelernt, die du selbst benutzen kannst.</p>'+(words().length?btn('csv',ic('box',18)+'Für ReWord exportieren','outlined')+words().map(w=>'<details><summary>'+e(w.term)+(w.learned?' ✓':'')+'</summary><p>'+e(w.meaning)+'</p><blockquote>'+e(w.example)+'</blockquote><div class="bar">'+btn('learn/'+w.id,w.learned?'Weiter üben':'Als gelernt markieren','primary')+btn('dropword/'+w.id,'Entfernen','danger')+'</div></details>').join(''):empty('Noch keine Ausdrücke gespeichert.'))+btn('newword',ic('plus',17)+'Ausdruck ergänzen','text space')+'</div>'}
function practice(){let rows=all().filter(l=>l.tasks?.length);return '<div class="reading"><h1>Üben</h1>'+quick('words','cards','Mein Wortschatz',words().filter(w=>w.learned).length+' von '+words().length+' gelernt')+quick('chooseTalk','chat','Frei sprechen','Nacherzählen, Stellung nehmen, diskutieren')+quick('plan','cal','Vier Wochen Deutsch','Deine Themen und Übungen')+section('Aufgaben zum Text','add','Importieren')+rows.map(l=>quick('ex/'+l.id,get('master:'+l.id)?'check':'pen',l.topic,l.title,(get('test:'+l.id)?.pts??'–')+' / '+l.tasks.length)).join('')+'</div>'}
function speakView(){let l=here();return '<div class="reading">'+backbar()+'<small class="rubric">Frei sprechen</small><h1>'+e(l.title)+'</h1><blockquote>'+e(l.talk)+'</blockquote><p>Sprich zuerst eine Minute lang ohne Hilfe. Erzähl dann dieselbe Geschichte noch einmal. Verwende dabei zwei neue Ausdrücke.</p>'+(l.words||[]).slice(0,4).map((w,j)=>btn('def/'+l.id+'/'+j,e(w[1]),'tag')).join('')+section('Gespräch mit deinem Tutor')+'<p>Du kannst den Auftrag in deinen Deutsch-Chat einfügen und dort den Sprachmodus starten.</p>'+btn('copyTalk','Gesprächsauftrag kopieren','outlined')+'<div class="space">'+field('Was hat dir gefehlt?','<textarea id="talknotes" placeholder="Wörter, die mir nicht eingefallen sind …">'+e(get('talknote:'+l.id,''))+'</textarea>')+'</div>'+btn('spoken',ic('check',17)+'Gespräch abschließen','primary')+'</div>'}
const types={wahl:'Auswahl',luecke:'Lückentext',umbau:'Satzumformung',bildung:'Wortbildung',satz:'Satzbau',paar:'Wortverbindungen',korrektur:'Fehler finden'};
const shuffle=a=>{let b=a.slice();for(let i=b.length-1;i>0;i--){let j=Math.floor(Math.random()*(i+1));[b[i],b[j]]=[b[j],b[i]]}return b.every((v,i)=>v===a[i])?b.slice(1).concat(b[0]):b};
const norm=x=>String(x).normalize('NFC').toLocaleLowerCase('de').replace(/[.!?;:,„“”"]/g,'').trim().replace(/\s+/g,' ').replace(/ä/g,'ae').replace(/ö/g,'oe').replace(/ü/g,'ue').replace(/ß/g,'ss');
function initQuiz(l,retry=false){let s=retry?null:get('inQuiz:'+l.id);
quiz=s&&s.i>=0&&s.i<l.tasks.length?s:{i:0,pts:0,miss:[]};resetStep()}
function resetStep(){const q=here().tasks[quiz.i];Object.assign(quiz,{response:'',left:null,matched:[],order:[],bag:['paar','satz'].includes(q[0])?shuffle(q[1].map((x,i)=>i)):[],feedback:null})}
function exerciseView(){let l=here(),n=l.tasks.length;
if(quiz.i===n){let ok=quiz.pts===n;return '<div class="reading">'+backbar()+'<div class="result"><small>Ergebnis</small><h1>'+quiz.pts+' von '+n+' richtig</h1><p>'+(ok?(l.auto?'Alles gelöst. Erzähl den Text nun frei nach.':'Du hast alle Aufgaben richtig gelöst. Versuch das Thema später noch einmal ohne Hilfe.'):'Sieh dir die Erklärungen an und versuch es noch einmal.')+'</p>'+quiz.miss.map(i=>'<div class="review"><b>'+e(right(l.tasks[i]))+'</b><p>'+e(l.tasks[i].at(-1))+'</p></div>').join('')+'<div class="bar">'+btn('again',ic('redo',17)+'Noch einmal','outlined')+btn('to/practice','Fertig','primary')+'</div></div></div>'}
let q=l.tasks[quiz.i],kind=q[0],feedback=quiz.feedback,body='',hint='',title=q[1];
if(kind==='wahl'){body=q[2].map((v,i)=>btn('answer/'+i,e(v),'option '+(quiz.response===i?'sel':''),'aria-pressed="'+(quiz.response===i)+'"')).join('')}
else if(kind==='satz'){title='Bilde einen Satz.';body='<div class="tray">'+(quiz.order.length?quiz.order.map((v,i)=>btn('undo/'+i,e(q[1][v]),'tag chosen')).join(''):'<span>Tippe die Wörter in der richtigen Reihenfolge an.</span>')+'</div>'+quiz.bag.filter(v=>!quiz.order.includes(v)).map(v=>btn('token/'+v,e(q[1][v]),'tag')).join('');hint='Tippe ein Wort noch einmal an, um es zurückzulegen.'}
else if(kind==='paar'){title='Was gehört zusammen?';hint='Wähle erst links, dann rechts. Um ein Paar zu lösen, tippe links erneut.';body='<div class="pairs"><div>'+q[1].map((p,i)=>btn('left/'+i,(quiz.matched[i]!=null?(i+1)+'. ':'')+e(p[0]),'option '+(quiz.left===i?'sel':quiz.matched[i]!=null?'paired':''))).join('')+'</div><div>'+quiz.bag.map(i=>btn('right/'+i,(quiz.matched.includes(i)?(quiz.matched.indexOf(i)+1)+'. ':'')+e(q[1][i][1]),'option '+(quiz.matched.includes(i)?'paired':''))).join('')+'</div></div>'}
else{hint=kind==='umbau'?q[2]+'   ·   Ergänze nur die Lücke.':kind==='bildung'?'Bilde das passende Wort aus „'+q[2]+'“.':kind==='korrektur'?'Korrigiere den ganzen Satz.':'Ergänze die Lücke.';body='<textarea id="response" rows="2" lang="de" autocomplete="off" autocorrect="off" spellcheck="false" aria-label="Deine Antwort" placeholder="Deine Antwort …">'+e(quiz.response)+'</textarea>'}
return '<div class="reading test">'+backbar()+ '<div class="section"><small>'+types[kind]+'</small><small>'+(quiz.i+1)+' / '+n+'</small></div><progress max="'+n+'" value="'+(quiz.i+(feedback?1:0))+'"></progress><h2>'+e(title)+'</h2><p class="dim">'+e(hint)+'</p><fieldset '+(feedback?'disabled':'')+'>'+body+'</fieldset>'+(feedback?'<div role="status" class="response '+(feedback.ok?'yes':'no')+'"><b>'+(feedback.ok?'Richtig!':'Lösung')+'</b><p>'+e(right(q))+'</p>'+e(q.at(-1))+'</div>'+btn('next',quiz.i===n-1?'Ergebnis':'Weiter','primary'): '<div class="bar">'+btn('check','Prüfen','primary')+btn('reveal','Lösung zeigen','text')+'</div>')+btn('snippet','Text nachlesen','text space')+'</div>'}
function right(q){switch(q[0]){case 'wahl':return q[2][q[3]];case 'paar':return q[1].map(p=>p.join(' – ')).join(' · ');case 'satz':return q[1].join(' ');default:return q.at(-2).split('|')[0]}}
function check(show){if(quiz.feedback)return;let q=here().tasks[quiz.i],k=q[0],a=quiz.response,ok=false;
if(k==='wahl')ok=a===q[3];else if(k==='satz'){a=quiz.order.map(i=>q[1][i]).join(' ');ok=norm(a)===norm(right(q))}
else if(k==='paar'){a=quiz.matched.filter(x=>x!=null).length===q[1].length?'x':'';ok=q[1].every((p,i)=>quiz.matched[i]===i)}
else{a=el('response').value;quiz.response=a;ok=q.at(-2).split('|').some(x=>norm(x)===norm(a)||(k==='umbau'&&norm(q[2].split('   ·')[0].replace('___',x))===norm(a)))}
if(!show&&a==='')return notice('Bitte ergänze zuerst deine Antwort.');quiz.feedback={ok:ok&&!show};paint(true);el('main').querySelector('.response')?.scrollIntoView({block:'nearest'})}
function nextStep(){if(!quiz.feedback)return;let l=here();if(quiz.feedback.ok)quiz.pts++;else quiz.miss.push(quiz.i);quiz.i++;if(quiz.i===l.tasks.length){finishTime();set('inQuiz:'+current,null);set('test:'+current,{day:dateKey(),pts:quiz.pts});if(!l.auto&&quiz.pts===l.tasks.length&&!get('master:'+current))set('master:'+current,{day:dateKey(),title:l.topic});ping();end()}else{set('inQuiz:'+current,{i:quiz.i,pts:quiz.pts,miss:quiz.miss});resetStep()}paint()}


let reportData;
function stats(key){let ms=studied().filter(s=>s.day.startsWith(key)),seconds=ms.reduce((a,b)=>a+b.secs,0);
let completed=list('done:').map(p=>p[1]).filter(x=>x.day.startsWith(key)),m=words().filter(w=>w.learned?.startsWith(key)),g=list('master:').map(p=>p[1]).filter(x=>x.day.startsWith(key));
return {ms,seconds,completed,m,g,days:new Set(ms.map(x=>x.day)).size}}
function heat(){let a={},today=new Date(),start=moveDay(monday(today),-7*16),last='',months='',body='';
for(let x of studied())a[x.day]=(a[x.day]||0)+x.secs;
for(let w=0;w<17;w++){let d=moveDay(start,7*w),lab=fmt(d,{month:'short'}).replace('.','');months+='<span>'+(lab===last||w===16?'':lab)+'</span>';last=lab;for(let i=0;i<7;i++){let day=moveDay(d,i),k=local(day),v=a[k]||0,level=day>today?'future':v>1799?4:v>899?3:v>299?2:v?1:0,s=fmt(day,{weekday:'short',day:'numeric',month:'long'})+' · '+duration(v);body+=btn('day/'+k,'','square c'+level+(k===dateKey()?' current':''),'aria-label="'+e(s)+'" title="'+e(s)+'" '+(day>today?'disabled':''))}}
return '<div class="heat"><div class="months">'+months+'</div><div class="letters"><span>Mo</span><span>Mi</span><span>Fr</span><span>So</span></div><div class="squares">'+body+'</div></div><div id="daytext" class="dim">Heute · '+duration(a[dateKey()]||0)+'</div><div class="legend">Weniger '+[0,1,2,3,4].map(i=>'<i class="c'+i+'"></i>').join('')+' Mehr</div>'}
function progress(){let m=stats(month),label=fmt(dt(month+'-01'),{month:'long',year:'numeric'});reportData=['Deutsch · '+label,'Lernzeit: '+duration(m.seconds),'Lerntage: '+m.days,'Abgeschlossen: '+m.completed.map(x=>x.title).join(', '),'Gelernt: '+m.m.map(x=>x.term).join(', '),'Grammatik: '+m.g.map(x=>x.title).join(', '),'',...m.ms.map(x=>x.day+' · '+x.title+' · '+duration(x.secs))].join('\n');
let alltime=stats('');
return '<div class="reading"><div class="titlerow"><h1>Fortschritt</h1>'+btn('log',ic('plus',17)+'Eintragen','outlined')+'</div><div class="totals">'+[['Lernzeit',duration(alltime.seconds)],['Wörter',alltime.m.length],['Grammatik',alltime.g.length]].map(([l,n])=>'<div><b>'+n+'</b>'+l+'</div>').join('')+'</div>'+section('Deine Lerntage')+heat()+'<section class="report"><small>Monatsbericht</small><div class="titlerow">'+iconbtn('month/-1','back','Monat zurück')+'<h2>'+label+'</h2>'+btn('month/1',ic('back',20),'round flipped','aria-label="Monat vor" '+(month>=dateKey().slice(0,7)?'disabled':''))+'</div><p>'+duration(m.seconds)+' an '+m.days+' Lerntag'+(m.days===1?'':'en')+'</p>'+
[...books.map(k=>[({Buch:'Bücher',Artikel:'Artikel',Podcast:'Podcasts',Hörtext:'Hörtexte',Video:'Videos'})[k],m.completed.filter(x=>x.kind===k).map(x=>x.title)]),['Gelernte Ausdrücke',m.m.map(x=>x.term)],['Gemeisterte Themen',m.g.map(x=>x.title)]].map(([key,v])=>v.length?'<details><summary>'+key+' · '+v.length+'</summary>'+v.map(s=>'<p>'+e(s)+'</p>').join('')+'</details>':'<div class="stat">'+key+'<b>0</b></div>').join('')+btn('report',ic('box',17)+'Bericht speichern','text space')+'</section>'+quick('prefs','gear','Einstellungen','Datensicherung und Synchronisierung')+'</div>'}
function logDialog(){modal('Lernzeit eintragen','<form id="logform">'+field('Titel','<input required name="title" maxlength="120" placeholder="z. B. Der Zauberberg">')+field('Was hast du gemacht?','<select name="kind">'+['Freie Übung',...books].map(x=>'<option>'+x+'</option>').join('')+'</select>')+field('Tag','<input type="date" name="day" required max="'+dateKey()+'" value="'+dateKey()+'">')+field('Minuten','<input type="number" inputmode="numeric" name="min" required min="1" max="720" value="15">')+'<label class="inline"><input name="complete" type="checkbox"> Beitrag abgeschlossen</label><button class="primary">Speichern</button></form>')}
function addDialog(){modal('Material hinzufügen','<form id="addform"><p>Füge einen Text oder ein Transkript ein. Daraus entstehen sofort Lücken- und Satzbauübungen.</p>'+field('Datei oder Aufgabenpaket','<input id="upload" type="file" accept=".json,.txt,.pdf,audio/*,video/*">')+field('Titel','<input name="title" id="customtitle" maxlength="140" placeholder="Titel deines Beitrags">')+field('Art','<select name="kind" id="customkind">'+books.map(x=>'<option>'+x+'</option>').join('')+'</select>')+field('Link (optional)','<input name="url" type="url" placeholder="https://…">')+field('Text oder Transkript','<textarea name="body" rows="5" maxlength="150000" placeholder="Hier einfügen …"></textarea>')+'<p class="dim">PDFs und Medien bleiben auf diesem Gerät. Bei Links und Dateien ohne Text kannst du im Chat ein passendes Aufgabenpaket erstellen lassen und es hier als JSON laden.</p><button class="primary">Hinzufügen</button></form>','add')}
function autoTasks(text){
let sentences=text.split(/(?<=[.!?])\s+|\n+/).map(s=>s.trim().split(/\s+/)).filter(a=>a.length>=4&&a.length<=26);
let out=[];for(let a of sentences){let clean=a.map(w=>w.replace(/^[^a-zäöüß]+|[^a-zäöüß]+$/gi,'')),j=clean.findIndex((w,i)=>i>0&&i<a.length-1&&/^(trotzdem|nachdem|obwohl|bevor|dass|als|wenn|weil|sondern|damit|seitdem|während|nach|an|mit|über|von|zwischen|für|aus|zum|zur|beim)$/i.test(w));
if(j<0)j=clean.findIndex((w,i)=>i>0&&w.length>=5);if(j<0)continue;let b=a.slice();b[j]=b[j].replace(clean[j],'___');
let answer=clean[j];out.push(['luecke',b.join(' ')+' ('+answer[0]+'…, '+answer.length+' Buchstaben)',answer,'Gesucht ist die Form aus dem Originaltext.']);if(a.length<=13)out.push(['satz',a,'So lautet der Satz im Originaltext.']);if(out.length>=6)break}return out.slice(0,6)}
function isTask(q){if(!Array.isArray(q)||!Object.hasOwn(types,q[0])||!str(q.at(-1)))return false;let [k,p,a,b]=q;
if(k==='paar')return Array.isArray(p)&&p.length>=2&&p.length<=8&&p.every(r=>Array.isArray(r)&&r.length===2&&r.every(str));
if(k==='satz')return Array.isArray(p)&&p.length>=2&&p.length<=28&&p.every(str);
if(!str(p))return false;
if(k==='wahl')return Array.isArray(a)&&a.length>1&&a.length<=8&&a.every(str)&&Number.isInteger(b)&&b>=0&&b<a.length;
return q.length===(['bildung','umbau'].includes(k)?5:4)&&q.every(str)}
function validLesson(l){return l&&/^u[a-z0-9-]{8,70}$/.test(l.id)&&str(l.title)&&books.includes(l.kind)&&(!l.url||safeURL(l.url))&&(!l.audio||safeURL(l.audio))&&(!l.text||str(l.text))&&(!l.file||['pdf','audio','video'].includes(l.file))&&Array.isArray(l.words)&&l.words.every(w=>Array.isArray(w)&&w.length===4&&w.every(str))&&Array.isArray(l.tasks)&&l.tasks.every(isTask)&&Number.isInteger(l.img)&&photos[l.img]}
const promptFor=l=>'Erstelle für die App Deutsch ein Aufgabenpaket als herunterladbare JSON-Datei (UTF-8). Alles auf Deutsch. Nutze das folgende Material, nur belegbare Details und natürliches Deutsch für A2+/B1. Prüfe jede Lösung. Bei externen Links ohne zugänglichen Inhalt bitte um Text oder Transkript. Keine erfundenen Quellen. Das Schema ist {"version":1,"lessons":[{"title":"Titel","kind":"'+l.kind+'","url":"'+(l.url||'')+'","desc":"Kurzbeschreibung","text":"Lesetext oder Transkript","words":[["genauer Textausschnitt","Grundform","einfache Erklärung","eigenes Beispiel"]],"talk":"eine persönliche offene Frage","topic":"Grammatikthema","tasks":[]}]}. Nutze 6–10 nützliche Ausdrücke und alle sieben Aufgabentypen genau wie in diesem Muster (bei wahl ist der Lösungsindex nullbasiert). Aufgaben inhaltlich neu für dieses Material schreiben, die Aufgaben des Beispiels nicht übernehmen. '+JSON.stringify(lessons[0].tasks)+'\n\nMein Material: '+l.title+'\n'+(l.url||'')+'\n'+(l.text||'Datei bitte im Chat anhängen.');
async function addMaterial(form){const fd=new FormData(form),f=el('upload').files[0],name=f?.name||'',text=String(fd.get('body')).trim(),url=String(fd.get('url')).trim(),title=String(fd.get('title')).trim(),kind=fd.get('kind');let items=[],media;
if(f&&/\.json$/i.test(name)){if(f.size>1500000)throw Error('Das Paket ist zu groß.');let data=JSON.parse(await f.text());if(data.version!==1||!Array.isArray(data.lessons)||!data.lessons.length||data.lessons.length>50)throw Error('Bitte wähle ein Deutsch-Aufgabenpaket (Version 1).');items=data.lessons.map((src,i)=>({title:src.title,kind:src.kind,desc:src.desc||'',cat:'Aufgabenpaket',img:i%5,topic:src.topic||'Zum Text',text:src.text||'',url:src.url||'',talk:src.talk||'Erzähle den Inhalt mit eigenen Worten.',tasks:src.tasks||[],words:src.words||[],audio:src.audio||''}))}
else{if(!title)throw Error('Bitte gib einen Titel an.');if(url&&!safeURL(url))throw Error('Der Link muss mit https:// oder http:// beginnen.');let body=text;if(f){if(/\.txt$/i.test(name)){if(f.size>320000)throw Error('Bitte wähle einen kürzeren Text.');body=(await f.text()).trim()+(text?'\n\n'+text:'')}else if(/\.pdf$/i.test(name))media='pdf';else if(/^(audio|video)\//.test(f.type))media=f.type.split('/')[0];else throw Error('Bitte wähle eine PDF-, Text-, Audio- oder Videodatei.')}
if(!url&&!body&&!media)throw Error('Füge einen Text, einen Link oder eine Datei hinzu.');let qs=autoTasks(body);
items=[{title,kind,cat:'Eigene Beiträge',img:2,url,text:body,talk:'Fasse den Beitrag in eigenen Worten zusammen. Was würdest du dem Autor oder der Autorin gern sagen?',words:[],file:media,tasks:qs,topic:'Üben am Original',auto:true,desc:body&&!qs.length?'Für automatische Übungen brauchst du einige ganze Sätze.':''}]}
for(let l of items){l.id='u'+uid();l.user=true;if(!validLesson(l))throw Error('Bitte prüfe Titel, Art, Erklärungen und Aufgabenformat.')}
if(media)await fileOp('put',items[0].id,f);
let before=state;state={...state};for(let l of items)state['add:'+l.id]={t:Date.now(),v:l};try{localStorage.setItem('deutsch:v1',JSON.stringify(state))}catch{state=before;throw Error('Zu wenig Platz. Versuche ein kleineres Paket.')}save();closeModal();go('lesson',items[0].id);notice(items.length+' '+(items.length===1?'Beitrag gespeichert':'Beiträge gespeichert'))}
function newsView(){return '<div class="reading">'+backbar()+'<h1>Was Deutschland bewegt</h1><p>Wähle eine Meldung. Fasse sie in drei Sätzen zusammen und sag, wie darüber wohl in deinem Umfeld gesprochen würde.</p><div id="feed"></div><div class="bar">'+link('https://www.tagesschau.de/','Zur Tagesschau','outlined')+'</div>'+section('Nachrichten hören')+row(find('dlf'))+btn('add','Eigene Meldung hinzufügen','text space')+'</div>'}
async function updateNews(){const render=()=>{if(el('feed'))el('feed').innerHTML=news.length?news.map(x=>'<a class="newslink" rel="noopener noreferrer" target="_blank" href="'+e(x.href)+'">'+e(x.name)+'</a>').join('')+'<p class="dim">Quelle: tagesschau.de · '+e(news[0].stamp)+'</p>':'<p class="dim">Aktuelle Meldungen findest du direkt bei der Tagesschau.</p>'};try{news=JSON.parse(localStorage.getItem('deutsch:news')||'[]').filter(x=>safeURL(x.href));render();if(!navigator.onLine)return;let r=await fetch('https://www.tagesschau.de/index~rss2.xml',{credentials:'omit',signal:AbortSignal.timeout(6000)});if(!r.ok)return;const doc=new DOMParser().parseFromString(await r.text(),'text/xml');let items=[...doc.querySelectorAll('item')].slice(0,4).map(n=>({name:n.querySelector('title').textContent,href:safeURL(n.querySelector('link').textContent),stamp:new Date().toLocaleString('de-DE',{dateStyle:'short',timeStyle:'short'})})).filter(x=>x.href);if(items.length){news=items;localStorage.setItem('deutsch:news',JSON.stringify(items));render()}}catch{render()}}


function download(name,data,type='text/plain;charset=utf-8'){let blob=new Blob([data],{type}),a=document.createElement('a');a.download=name;a.href=URL.createObjectURL(blob);document.body.appendChild(a);a.click();a.remove();setTimeout(()=>URL.revokeObjectURL(a.href),60000)}
async function copyText(s){try{await navigator.clipboard.writeText(s);notice('In die Zwischenablage kopiert.')}catch{modal('Zum Kopieren','<textarea rows="9" readonly>'+e(s)+'</textarea>');$('#dialog textarea').select()}}
const weekdays=['Mo','Di','Mi','Do','Fr','Sa','So'],codes=['MO','TU','WE','TH','FR','SA','SU'];
const baseLink='https://maybealexander17-pixel.github.io/deutsch/';
let schedule={days:[0,2,4],time:'12:30',enabled:false,notify:false};
try{Object.assign(schedule,JSON.parse(localStorage.getItem('deutsch:reminder')||'{}'))}catch{}
function calendar(p,today=new Date()){let d=new Date(today);d.setHours(+p.time.slice(0,2),+p.time.slice(3),0,0);while(d<=today||!p.days.includes((d.getDay()+6)%7))d.setDate(d.getDate()+1);
return ['BEGIN:VCALENDAR','VERSION:2.0','PRODID:-//Deutsch//Lernzeit//DE','CALSCALE:GREGORIAN','X-WR-CALNAME:Deutsch','BEGIN:VEVENT','UID:lernzeit-'+p.days.join('')+'-'+p.time.replace(':','')+'@maybealexander17-pixel.github.io','DTSTAMP:'+new Date().toISOString().replace(/[-:]/g,'').split('.')[0]+'Z','DTSTART:'+local(d).replace(/-/g,'')+'T'+p.time.replace(':','')+'00','DURATION:PT15M','RRULE:FREQ=WEEKLY;BYDAY='+p.days.map(i=>codes[i]).join(','),'SUMMARY:Zeit für Deutsch','DESCRIPTION:Ein kurzer Text oder ein Hörbeitrag.\\n'+baseLink,'URL:'+baseLink,'BEGIN:VALARM','TRIGGER:-PT0M','ACTION:DISPLAY','DESCRIPTION:Zeit für Deutsch','END:VALARM','END:VEVENT','END:VCALENDAR',''].join('\r\n').replace(/([^\r\n]{72})(?=[^\r\n])/g,'$1\r\n ')}
function reminder(){modal('Erinnerungen','<form id="schedule"><p>Wann passt Deutsch in deinen Tag?</p><div class="days">'+weekdays.map((x,i)=>'<label><input type="checkbox" name="day" value="'+i+'" '+(schedule.days.includes(i)?'checked':'')+'><span>'+x+'</span></label>').join('')+'</div>'+field('Ortszeit','<input required type="time" name="time" value="'+e(schedule.time)+'">')+'<button class="primary">Plan speichern</button><button type="submit" class="outlined" value="ics">'+ic('cal',18)+'In den Kalender</button></form><p class="dim">Für Mitteilungen bei geschlossener App den Termin im Kalender hinzufügen und Hinweise erlauben. Falls die Datei auf dem iPhone nicht geöffnet wird, öffne sie im Kalender auf dem Mac mit demselben iCloud-Konto. Bei Änderungen den alten Serientermin im Kalender löschen.</p><hr>'+btn('notify',schedule.notify?'App-Mitteilungen ausschalten':'App-Mitteilungen aktivieren','text')+'<p class="dim">App-Mitteilungen funktionieren nur, solange Deutsch geöffnet ist. Auf dem iPhone zuerst zum Home-Bildschirm hinzufügen.</p>'+(schedule.enabled?btn('noschedule','Plan auf diesem Gerät ausschalten','danger'):'')+'<p class="dim" id="notifyinfo"></p>','remind')}
async function notifyNow(test=false){if(!('Notification' in window)||Notification.permission!=='granted')return false;
let opts={body:test?'Die Mitteilungen sind eingeschaltet.':'Zeit für eine kleine Einheit. Was möchtest du heute machen?',icon:'./icon-192.png',tag:'deutsch-lernzeit'};
try{let sw=await navigator.serviceWorker?.getRegistration();if(sw?.active)await sw.showNotification('Deutsch',opts);else new Notification('Deutsch',opts);return true}catch{return false}}
function scheduleStore(){localStorage.setItem('deutsch:reminder',JSON.stringify(schedule))}
function checkSchedule(){let d=new Date();if(!schedule.enabled||!schedule.days.includes((d.getDay()+6)%7)||schedule.last===dateKey()||pad(d.getHours())+':'+pad(d.getMinutes())!==schedule.time)return;schedule.last=dateKey();scheduleStore();notice('Zeit für Deutsch. Schon fünf Minuten zählen.');if(schedule.notify)notifyNow()}
function prefs(){modal('Einstellungen','<h3>Deutsch auf dem iPhone</h3><p class="dim">In Safari „Teilen“ und „Zum Home-Bildschirm“ wählen. „Als Web-App öffnen“ einschalten und „Hinzufügen“ antippen. Öffne Deutsch danach einmal online über das Symbol.</p>'+
quick('remind','bell','Erinnerungen',schedule.enabled?schedule.days.map(i=>weekdays[i]).join(' · ')+' · '+schedule.time:'Kalender und Mitteilungen')+
quick('cloud','cloud','Geräte verbinden',cloudState||'Optional über remoteStorage')+quick('tone','wave','Ton beim Abschluss',get('sound',true)?'Ein':'Aus')+
section('Datensicherung')+'<p class="dim">Fortschritt, Texte und Notizen werden auf diesem Gerät gespeichert. Vor dem Löschen von Browserdaten bitte sichern. PDF-, Audio- und Videodateien bleiben separat auf dem Gerät.</p><div class="bar">'+btn('export','Sicherung speichern','outlined')+'<label class="filelabel">Einlesen<input id="restore" type="file" accept=".json"></label></div>'+
section('Offline')+'<p id="offline" class="dim">Offline-Speicher wird geprüft …</p>'+btn('update','Nach Updates suchen','text')+
'<details><summary>Fotos, Quellen und Lizenzen</summary><p>Alpenfotos von Wikimedia Commons, für die Anzeige zugeschnitten.</p>'+photos.map(([p,n,u,v])=>'<p>'+link('https://commons.wikimedia.org/wiki/File:'+p.split('/').pop(),n)+' · '+u+' · '+link('https://creativecommons.org/licenses/by-sa/'+v+'/','CC BY-SA '+v)+'</p>').join('')+'<p>Eigene Lerntexte und fiktive Erzählungen. Die verlinkten Sendungen stammen von SRF und Deutschlandfunk. Nachrichten von '+link('https://www.tagesschau.de/','tagesschau.de')+'.</p><p><a href="./OFL.txt" target="_blank">Newsreader · OFL</a> · <a href="./rs-license.txt" target="_blank">remoteStorage.js · MIT</a></p></details>','prefs');checkOffline()}
async function checkOffline(){let ok=false;try{ok=(await caches.match(new URL('./index.html',location.href)))&&!!(await navigator.serviceWorker.getRegistration())?.active}catch{}if(el('offline'))el('offline').textContent=ok?'Lerntexte und Übungen sind offline verfügbar. Für externe Inhalte brauchst du eine Verbindung. Zum Vorlesen muss eine deutsche Stimme installiert sein.':'Offline-Kopie noch nicht bereit. Bitte online öffnen und die Seite neu laden.'}
function setCloud(s){cloudState=s;if(el('cloudStatus'))el('cloudStatus').textContent=s}
function cloudDialog(){modal('Geräte verbinden','<p>Mit demselben remoteStorage-Konto auf beiden Geräten kannst du deinen Lernstand abgleichen. Du kannst auch ohne Konto weiterlernen.</p><p class="dim">Der gewählte Anbieter speichert deine Fortschritte, importierten Texte, Wörter und Notizen. Binärdateien und Erinnerungen bleiben auf diesem Gerät. Nur verbinden, wenn du damit einverstanden bist.</p><p id="cloudStatus">'+e(cloudState||'Noch nicht verbunden')+'</p>'+
(cloudHandle?'<div class="bar">'+btn('sync','Jetzt abgleichen','primary')+btn('disconnect','Trennen','text')+'</div>':'<form id="cloudform">'+field('remoteStorage-Adresse','<input name="user" type="email" placeholder="name@5apps.com" autocapitalize="none" required>')+'<button class="primary">Verbinden</button></form><p class="dim">Du brauchst eine Speicheradresse, keine gewöhnliche E-Mail-Adresse. '+link('https://5apps.com/storage','Speicher bei 5apps')+'</p>')+'<p class="dim">Alternativ kannst du unter „Einstellungen“ eine Sicherung über iCloud Drive übertragen.</p>','cloud')}
function merge(input){if(!input||input.version!==1||!input.records||Array.isArray(input.records))throw Error('Keine gültige Sicherung.');let next={...state},updated=false;
for(let [k,obj] of Object.entries(input.records)){if(!/^(?:last|sound|start|(?:test|inQuiz|mark|word|done|add|talknote|note|master|place|pos|audioPart|log):[\w-]+)$/.test(k)||!Number.isFinite(obj?.t)||obj.t<=(next[k]?.t||0))continue;
let v=obj.v;if(v!=null){if(k.startsWith('add:')&&(!validLesson(v)||v.id!==k.slice(4)||v.user!==true))throw Error('Fehler im Aufgabenpaket.');if(k.startsWith('word:')&&(!str(v.term)||!str(v.meaning)))continue;
if(k.startsWith('inQuiz:')&&(!Number.isInteger(v.i)||!Array.isArray(v.miss)||!Number.isInteger(v.pts)||!v.miss.every(n=>Number.isInteger(n)&&n>=0&&n<v.i)))continue;
if(k.startsWith('log:')&&(!Number.isFinite(v.secs)||!str(v.day)))continue;
if(k.startsWith('test:')&&!Number.isInteger(v.pts))continue;
if(k==='start'&&!/^\d{4}-\d{2}-\d{2}$/.test(v))continue}
next[k]=obj;updated=true}
if(updated){localStorage.setItem('deutsch:v1',JSON.stringify(next));state=next}return updated}
async function sync(write=false){if(!cloudHandle||cloudBusy)return;if(!navigator.onLine){setCloud('Offline · Änderungen bleiben gespeichert');return}
cloudBusy=true;try{setCloud('Abgleich läuft …');let allData=await cloudHandle.getAll('',0),diff=false;
for(let a of Object.values(allData||{}))if(a?.version===1&&a.records)diff=merge(a)||diff;
let key=device+'.json',serialized=JSON.stringify({version:1,records:state});if(write||!allData?.[key]||diff||JSON.stringify(allData[key].records)!==JSON.stringify(state))await cloudHandle.storeFile('application/json',key,serialized);
if(diff&&tabs.some(t=>t[0]===page))paint(true);setCloud('Abgleich · '+new Date().toLocaleTimeString('de-DE',{hour:'2-digit',minute:'2-digit'}))}
catch{setCloud('Abgleich nicht möglich. Lokal gespeichert.')}finally{cloudBusy=false}}
async function setupCloud(address){try{if(!window.RemoteStorage){await new Promise((ok,no)=>{const s=document.createElement('script');s.src='./rs.js';s.onload=ok;s.onerror=no;document.head.appendChild(s)})}
if(!cloud){cloud=new RemoteStorage();cloud.access.claim('deutsch','rw');cloud.on('connected',()=>{cloudHandle=cloud.scope('/deutsch/');sync(true);if(modalMode==='cloud'&&el('dialog').open)cloudDialog()});cloud.on('disconnected',()=>{cloudHandle=null;setCloud('Nicht verbunden')});cloud.on('error',()=>setCloud('Verbindung prüfen. Dein Stand bleibt lokal erhalten.'))}
if(address){localStorage.setItem('deutsch:remote','1');setCloud('Speicherkonto wird geöffnet …');await cloud.connect(address)}}
catch{setCloud('Verbindung fehlgeschlagen. Prüfe deine Speicheradresse.')}}


let displaySave=null;
document.addEventListener('input',ev=>{let x=ev.target;if(x.id==='note')set('note:'+current,x.value);if(x.id==='talknotes')set('talknote:'+current,x.value);if(x.id==='response'&&quiz)quiz.response=x.value});
document.addEventListener('change',async ev=>{const x=ev.target,f=x.files?.[0];if(!f)return;
try{if(x.id==='upload'){if(!el('customtitle').value)el('customtitle').value=f.name.replace(/\.[^.]+$/,'');if(f.type.startsWith('video'))el('customkind').value='Video';if(f.type.startsWith('audio'))el('customkind').value='Podcast'}
if(x.id==='restore'){if(f.size>5500000)throw Error('Datei zu groß.');let data=JSON.parse(await f.text());if(!data.records||data.version!==1)throw Error('Keine Deutsch-Sicherung.');displaySave=data;modal('Sicherung einlesen','<p>Die jeweils neuere Fassung wird übernommen. Lokale Dateien bleiben erhalten.</p>'+btn('restoreok','Zusammenführen','primary'))}
if(x.id==='relink'){let t=here().file;if(t==='pdf'?f.type!=='application/pdf':!f.type.startsWith(t+'/'))throw Error('Bitte wähle den richtigen Dateityp.');await fileOp('put',current,f);attach(here())}}catch(err){notice(err instanceof SyntaxError?'Die JSON-Datei ist ungültig.':err.message)}});
function fail(err){let slot=el('dialog').open?$('.modalbody'):null;let msg=err instanceof SyntaxError?'Ungültiges JSON. Bitte die Datei prüfen.':err.message||'Die Aktion konnte nicht abgeschlossen werden.';if(!slot)return notice(msg);el('warn')?.remove();slot.insertAdjacentHTML('beforeend','<p id="warn" role="alert" class="warn">'+e(msg)+'</p>');el('warn').scrollIntoView({block:'nearest'})}
document.addEventListener('submit',async ev=>{ev.preventDefault();let f=ev.target,fd=new FormData(f);try{
if(f.id==='addform'){ev.submitter.disabled=true;try{await addMaterial(f)}finally{ev.submitter.disabled=false}}
if(f.id==='newword'){let v=Object.fromEntries(fd);if(!v.term.trim()||!v.meaning.trim())throw Error('Ausdruck und Bedeutung fehlen.');set('word:'+uid(),v);closeModal();paint(true)}
if(f.id==='cloudform')await setupCloud(fd.get('user').trim());
if(f.id==='logform'){let id=uid(),day=fd.get('day'),title=fd.get('title').trim(),kind=fd.get('kind');if(!title||!day||day>dateKey())throw Error('Prüfe Titel und Datum.');set('log:'+id,{day,title,unit:id,secs:Number(fd.get('min'))*60,manual:true});if(kind!=='Freie Übung'&&fd.get('complete'))set('done:'+id,{day,title,kind});month=day.slice(0,7);closeModal();paint()}
if(f.id==='schedule'){let days=fd.getAll('day').map(Number);if(!days.length)throw Error('Wähle mindestens einen Tag.');schedule={...schedule,days,time:fd.get('time'),enabled:true};scheduleStore();if(ev.submitter.value==='ics'){const file=new File([calendar(schedule)],'Deutsch.ics',{type:'text/calendar'});if(navigator.canShare?.({files:[file]})&&/iPhone|iPad/.test(navigator.userAgent)){try{await navigator.share({files:[file]})}catch(err){if(err.name!=='AbortError')download('Deutsch.ics',calendar(schedule),'text/calendar')}}else download('Deutsch.ics',calendar(schedule),'text/calendar');closeModal();notice('Für Hinweise den Termin im Kalender hinzufügen.')}else{closeModal();notice('Plan gespeichert. Für geschlossene App „In den Kalender“ wählen.')}}}catch(err){fail(err)}});
function bookmarkList(){let rows=all().filter(l=>get('mark:'+l.id));modal('Merkliste',rows.map(row).join('')||empty('Tippe auf das Lesezeichen bei einem Beitrag, um ihn hier zu speichern.'),'saved')}
document.addEventListener('click',async ev=>{let target=ev.target.closest('[data-a]');if(!target||target.disabled)return;let [a,b,c]=target.dataset.a.split('/');try{
switch(a){
 case 'to':go(b);break;
 case 'close':closeModal();break;
 case 'back':if(history.state?.page===page&&history.state.depth>0)history.back();else go(prev,'',true);break;
 case 'open':go('lesson',b);break;
 case 'plan':go('plan');break;
 case 'news':go('news');break;
 case 'filter':tab=b;paint(true);break;
 case 'time':chosenTime=+b;paint(true);break;
 case 'saved':bookmarkList();break;
 case 'mark':{let v=!get('mark:'+b);set('mark:'+b,v);$$('[data-a="mark/'+b+'"]').forEach(x=>x.outerHTML=mark(find(b)));if(el('dialog').open&&modalMode==='saved')bookmarkList();else notice(v?'Auf der Merkliste.':'Aus der Merkliste entfernt.');break}
 case 'add':addDialog();break;
 case 'remove':modal('Beitrag entfernen?','<p>Auch die zugehörige Datei auf diesem Gerät wird entfernt. Gespeicherte Ausdrücke und Lernzeiten bleiben erhalten.</p>'+btn('yesremove/'+b,'Jetzt entfernen','danger'));break;
 case 'yesremove':{let l=find(b);if(l?.user){if(l.file)await fileOp('delete',b);for(let t of ['add','note','talknote','mark','place','inQuiz','pos'])set(t+':'+b,null);go(isAudio(l)?'listen':'read')}break}
 case 'done':{let l=find(b),v=!done(b);if(v)finishTime();set('done:'+b,v?{day:dateKey(),title:l.title,kind:l.kind}:null);if(v)ping();go(prev,'',true);notice(v?'Abgeschlossen und gespeichert.':'Wieder geöffnet.');break}
 case 'pause':if(active){tick(true);active.paused=!active.paused;target.outerHTML=timer()}break;
 case 'resume':window.scrollTo({top:get('place:'+current)*(document.documentElement.scrollHeight-innerHeight),behavior:'smooth'});break;
 case 'sound':readOut();break;
 case 'speed':lessonSpeed=lessonSpeed===1?.85:lessonSpeed===.85?.7:lessonSpeed===.7?1.15:1;target.textContent=String(lessonSpeed).replace('.',',')+'×';if(voice){stopVoice();readOut()}break;
 case 'def':definition(find(b),+c);break;
 case 'keep':{let id=b+'_'+c,w=find(b).words[c],held=get('word:'+id);set('word:'+id,held?null:{term:w[1],meaning:w[2],example:w[3]});closeModal();if(page==='wordbook')paint(true);notice(held?'Entfernt.':'Im Wortschatz gespeichert.');break}
 case 'words':go('wordbook');break;
 case 'learn':{let w=get('word:'+b);set('word:'+b,{...w,learned:w.learned?null:dateKey()});paint(true);break}
 case 'dropword':set('word:'+b,null);paint(true);break;
 case 'newword':modal('Neuer Ausdruck','<form id="newword">'+field('Ausdruck','<input required name="term" maxlength="160">')+field('Bedeutung','<input required name="meaning" maxlength="350">')+field('Beispiel','<textarea name="example" maxlength="450"></textarea>')+'<button class="primary">Speichern</button></form>');break;
 case 'csv':{let csv=words().map(w=>[w.term,w.meaning,w.example].map(x=>'"'+String(x||'').replace(/^[=+@-]/,"'$&").replace(/"/g,'""')+'"').join(';')).join('\r\n');download('Deutsch-Wortschatz.csv','\uFEFF'+csv,'text/csv;charset=utf-8');break}
 case 'chooseTalk':modal('Sprechthema wählen',all().filter(l=>l.talk).map(l=>quick('talk/'+l.id,'chat',l.title,l.cat)).join(''));break;
 case 'talk':go('speak',b);break;
 case 'spoken':finishTime();ping();go('practice');notice('Sprechzeit gespeichert.');break;
 case 'make':await copyText(promptFor(here()));break;
 case 'copyTalk':await copyText('Führe mit mir ein Gespräch auf Deutsch auf Niveau A2+/B1. Stell immer nur eine Frage. Korrigiere größere Fehler sofort und kleinere am Ende. Fordere mich auf, in ganzen Sätzen zu antworten. Thema: '+here().title+'. '+here().talk+' Verwende diese Ausdrücke: '+(here().words||[]).map(w=>w[1]).join(', ')+'\n'+(here().text||''));break;
 case 'ex':go('exercise',b);break;
 case 'snippet':modal(here().title,here().text?'<div class="snippet">'+e(here().text)+'</div>':link(here().url,'Quelle öffnen'));break;
 case 'answer':quiz.response=+b;paint(true);break;
 case 'token':if(!quiz.order.includes(+b))quiz.order.push(+b);paint(true);break;
 case 'undo':quiz.order.splice(+b,1);paint(true);break;
 case 'left':quiz.left=+b;quiz.matched[+b]=null;paint(true);break;
 case 'right':if(quiz.left==null){notice('Wähle zuerst einen Ausdruck links.');break}if(quiz.matched.includes(+b))quiz.matched[quiz.matched.indexOf(+b)]=null;quiz.matched[quiz.left]=+b;quiz.left=null;paint(true);break;
 case 'check':check(false);break;
 case 'reveal':check(true);break;
 case 'next':nextStep();break;
 case 'again':begin('task-'+current,here().topic);initQuiz(here(),true);paint();break;
 case 'log':logDialog();break;
 case 'month':{let d=dt(month+'-01');d.setMonth(d.getMonth()+Number(b));month=local(d).slice(0,7);paint(true);break}
 case 'report':download('Deutsch-'+month+'.txt',reportData);break;
 case 'day':{let r=list('log:').filter(([k,x])=>x.day===b);modal(fmt(dt(b),{weekday:'short',day:'numeric',month:'long'}),r.length?r.map(([k,x])=>'<p>'+e(x.title)+' · '+duration(x.secs)+' '+(x.manual?btn('unlog/'+k,'Entfernen','danger'):'')+'</p>').join(''):empty('An diesem Tag wurde keine Lernzeit eingetragen.'));break}
 case 'unlog':if(get('log:'+b)?.manual){set('log:'+b,null);set('done:'+b,null);closeModal();paint(true)}break;
 case 'prefs':prefs();break;
 case 'tone':set('sound',!get('sound',true));ping();prefs();break;
 case 'update':{let sw=await navigator.serviceWorker?.getRegistration();if(!sw)throw Error('Noch keine Offline-Kopie verfügbar.');await sw.update();closeModal();location.reload();break}
 case 'export':tick(true);download('Deutsch-Sicherung-'+dateKey()+'.json',JSON.stringify({version:1,records:state}),'application/json');break;
 case 'restoreok':merge(displaySave);displaySave=null;save();go('progress');notice('Sicherung eingelesen.');break;
 case 'cloud':cloudDialog();break;
 case 'sync':await sync(true);break;
 case 'disconnect':{let old=cloud;cloudHandle=null;localStorage.removeItem('deutsch:remote');await old.disconnect();cloud=null;setCloud('Verbindung getrennt');cloudDialog();break}
 case 'remind':reminder();break;
 case 'noschedule':schedule.enabled=false;scheduleStore();closeModal();notice('Erinnerungen in Deutsch ausgeschaltet.');break;
 case 'notify':if(schedule.notify){schedule.notify=false;scheduleStore();reminder();break}
 if(!('Notification' in window)){el('notifyinfo').textContent='Hier sind keine App-Mitteilungen verfügbar. Nutze den Kalender.';break}
 if(await Notification.requestPermission()==='granted'&&await notifyNow(true)){schedule.notify=true;scheduleStore();reminder()}else el('notifyinfo').textContent='Mitteilungen sind nicht verfügbar. Bitte prüfe die Einstellungen oder nutze den Kalender.';break;
}}catch(err){fail(err)}});
window.addEventListener('popstate',ev=>{if(el('dialog').open)closeModal();const v=ev.state||{};prev=v.prev||'home';go(v.page||'home',v.id||'',true)});
document.addEventListener('visibilitychange',()=>{if(document.hidden){tick(true);if(page==='lesson')savePosition();hiddenTime=Date.now();if(cloudHandle)sync(true)}
else{if(active&&hiddenTime&&!voice&&(!trackMedia||trackMedia.paused))active.last=Date.now();if(cloudHandle)sync();checkSchedule();if(lastDay!==dateKey()&&page==='home'){lastDay=dateKey();paint()}}});
window.addEventListener('pagehide',()=>{if(page==='lesson')savePosition();tick(true)});
window.addEventListener('online',()=>{sync(true);if(page==='news')updateNews()});
window.addEventListener('storage',ev=>{if(ev.key==='deutsch:v1'&&ev.newValue){try{let fresh=JSON.parse(ev.newValue);for(let [k,v] of Object.entries(fresh))if(!state[k]||v.t>state[k].t)state[k]=v;if(tabs.some(t=>t[0]===page))paint(true)}catch{}}});
if(!get('start'))set('start',dateKey());
if('serviceWorker' in navigator&&location.protocol!=='file:')navigator.serviceWorker.register('./sw.js',{scope:'./',updateViaCache:'none'}).catch(()=>notice('Offline-Speicherung ist hier nicht verfügbar.'));
if(window.speechSynthesis)window.speechSynthesis.getVoices();
try{if(location.hash.includes('access_token=')||localStorage.getItem('deutsch:remote'))setupCloud()}catch{}
history.replaceState({page:'home',depth:0},'',location.href);paint();setInterval(()=>tick(),1000);setInterval(checkSchedule,20000);setInterval(()=>{if(!document.hidden&&cloudHandle)sync()},60000);checkSchedule();

