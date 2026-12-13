'use strict';
const icons={
 book:'M12 6C9 4 5 4 2 4v15c4 0 7 0 10 2 3-2 6-2 10-2V4c-4 0-7 0-10 2v15',
 paper:'M5 5H2v14a2 2 0 0 0 4 0V3h16v16a2 2 0 0 1-2 2H4M10 7h8m-8 4h8m-8 4h4',
 video:'M9.5 8.5v7l6-3.5zM5 4h14q3 0 3 3v10q0 3-3 3H5q-3 0-3-3V7q0-3 3-3z',
 listen:'M3 16v-4a9 9 0 0 1 18 0v4M3 15q0-2 2-2h2v8H5q-2 0-2-2zM21 15q0-2-2-2h-2v8h2q2 0 2-2z',
 talk:'M4 13a6.5 6 0 1 1 4 2l-5 1 1-3zM10 18c1 2 4 3 7 2l4 1-1-3a6 6 0 0 0-2-9',
 cards:'m3 7 11-4 2 5M3 7l4 12M9 9h12v12H9zM12 13h6m-6 4h4',
 pen:'m4 14 11-11a2 2 0 0 1 3 0l3 3a2 2 0 0 1 0 3L10 20l-7 1zM14 5l5 5M4 15l5 5',
 dots:'M4 12a.8.8 0 1 0 1.6 0 .8.8 0 1 0-1.6 0m7.2 0a.8.8 0 1 0 1.6 0 .8.8 0 1 0-1.6 0m7.2 0a.8.8 0 1 0 1.6 0 .8.8 0 1 0-1.6 0',
 chart:'M4 20v-6m5 6V7m5 13V4m5 16v-9',
 bell:'M18 9a6 6 0 0 0-12 0c0 6-3 6-3 8h18c0-2-3-2-3-8M10 20q2 3 4 0M12 2V1',
 gear:'m10 2-.7 2.2-2 .9-2.1-.9-2 3.5 1.6 1.8v4.7L3 16l2.2 3.7 2.2-.8 2 .9.6 2.2h4l.6-2.2 2-.9 2.2.8L21 16l-1.8-1.8V9.5l1.6-1.8-2-3.5-2.1.9-2-.9L14 2zM15.5 12a3.5 3.5 0 1 1-7 0 3.5 3.5 0 1 1 7 0',
 search:'M18 10.5a7.5 7.5 0 1 1-15 0 7.5 7.5 0 1 1 15 0M16 16l5 5',
 cal:'M3 5h18v16H3zM3 10h18M8 3v4m8-4v4M8 14h2m4 0h2M8 17h2',
 left:'m15 5-7 7 7 7',right:'m9 5 7 7-7 7',close:'M5 5l14 14M19 5 5 19',check:'m4 12 5 5L20 6',
 plus:'M5 12h14M12 5v14',down:'m6 9 6 6 6-6',time:'M21 12a9 9 0 1 1-18 0 9 9 0 1 1 18 0M12 6v6l4 2',
 file:'M20 11 11 20a6 6 0 0 1-8-9l9-8a4.2 4.2 0 0 1 6 6l-9 9a2 2 0 0 1-3-3l8-8',
 link:'M10 13.5a5 5 0 0 0 7 0l3-3a5 5 0 0 0-7-7l-2 2m3 5a5 5 0 0 0-7 0l-3 3a5 5 0 0 0 7 7l2-2',
 photo:'M3 3h18v18H3zM3 17l5-5 3 3 6-6 4 4M10 8a1.5 1.5 0 1 1-3 0 1.5 1.5 0 1 1 3 0',
 mic:'M9 5a3 3 0 0 1 6 0v7a3 3 0 0 1-6 0zM5 11v1a7 7 0 0 0 14 0v-1m-7 8v3m-3 0h6',
 mark:'M6 3h12v18l-6-4-6 4z',copy:'M8 8h12v13H8zM15 5V3H3v13h2',
 save:'M5 12l5 5L20 6',download:'M4 15v5h16v-5M12 3v12m-5-5 5 5 5-5',cloud:'M6 18a4 4 0 0 1 0-8 6.5 6.5 0 0 1 13 1 3.5 3.5 0 1 1 0 7z',
 trash:'M3 6h18M6 6l1 15h10l1-15M9 6V3h6v3m-5 4v7m4-7v7',
 journal:'M5 3h15v18H5zM3 7h4M3 12h4M3 17h4M11 8h5m-5 4h5',
 stop:'M5 5h14v14H5z'
};
function icon(k,size=20){
 if(k==='fire')return `<svg width="${size}" height="${size}" viewBox="0 0 24 24" aria-hidden="true"><path fill="#d56d32" d="M12 23C1 23 1 12 7 7c-.1 2 .7 3.4 1.7 4C8.5 8.2 13 6 11.6 1 20 6.1 26 22 12 23"/><path fill="#ffc16b" d="M12 22c-4.8 0-4-5.3-.1-9 0 3.2 3.2 3.4 3.1 6.3a3 3 0 0 1-3 2.7"/></svg>`;
 return `<svg width="${size}" height="${size}" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.75" stroke-linejoin="round" stroke-linecap="round" aria-hidden="true"><path d="${icons[k]}"/></svg>`
}
const logo=`<svg width="41" height="37" viewBox="0 0 44 38" aria-hidden="true"><circle cx="22" cy="12.5" r="8" fill="#d97636"/><g fill="currentColor" stroke="var(--paper)" stroke-width="1.7" stroke-linejoin="round"><path d="M1 11q12 0 21 8 9-8 21-8v21q-11-2-21 4-10-6-21-4z"/><path d="M5 7q9 1 17 10v16Q14 26 5 26zM39 7q-9 1-17 10v16q8-7 17-7z"/></g></svg>`;
const btn=(a,t,c='',extra='')=>`<button type="button" class="${c}" data-act="${esc(a)}" ${extra}>${t}</button>`;
const ib=(a,k,title,extra='',size=20)=>btn(a,icon(k,size),'ib',`aria-label="${esc(title)}" title="${esc(title)}" ${extra}`);
const field=(label,inside)=>`<label class="field"><span>${label}</span>${inside}</label>`;
const primary=t=>`<button type="submit" class="primary">${t}</button>`;
const blank=(k,t,desc)=>`<div class="blank">${icon(k,30)}<h3>${t}</h3><p>${desc}</p></div>`;
const ext=(url,name)=>`<a href="${esc(safeURL(url))}" target="_blank" rel="noopener noreferrer">${esc(name)}</a>`;
let selected=local(),month=selected.slice(0,7),tab='diary',lastDay=local(),period='week',query='',sortAZ=false;
let days={},draft,dirty=false,editing=false,baseTime=0,toastTimer,dialogMode='',wordTarget,mediaBusy=false;
const urls=new Set();
let recording=null,recordTimer=null,attachNonce=0;
function notice(message){
 const box=el('dialog').open?el('message'):el('toast');
 box.textContent=message;box.classList.add('visible');
 clearTimeout(toastTimer);toastTimer=setTimeout(()=>box.classList.remove('visible'),3800)
}
function modal(title,html,mode='',focus=''){
 const d=el('dialog');dialogMode=mode;
 d.innerHTML=`<div class="modalhead"><h2 id="modalHead">${title}</h2>${ib('close','close','Schließen')}</div><div class="body">${html}</div><div role="status" id="message"></div>`;
 if(!d.open)d.showModal();
 d.scrollTop=0;document.body.classList.add('locked');
 if(focus)$(focus)?.focus()
}
function closeModal(){
 if(dialogMode==='mic')cancelRecording();
 el('dialog').close();el('dialog').innerHTML='';dialogMode='';document.body.classList.remove('locked')
}
function storedDraft(day){
 try{const x=JSON.parse(localStorage.getItem(draftKey+day));if(validPage(x)&&Array.isArray(x.newWords)&&x.newWords.every(validWord))return x}catch{}
 return null
}
function startPage(day,edit=false){
 selected=day;month=day.slice(0,7);days=allDays();
 const saved=days[day],pending=storedDraft(day);
 baseTime=records['diary:'+day]?.t||0;
 draft=pending||{...JSON.parse(JSON.stringify(saved||fresh())),newWords:[],base:baseTime};
 dirty=!!pending;editing=edit||dirty||!saved;
}
function remember(){
 dirty=true;
 try{localStorage.setItem(draftKey+selected,JSON.stringify(draft));if(el('draft'))el('draft').textContent='Entwurf gespeichert'}
 catch{if(el('draft'))el('draft').textContent='Entwurf nur im Arbeitsspeicher';return false}
 return true
}
function canLeave(){
 if(mediaBusy){notice('Die Datei wird noch gespeichert.');return false}
 return !dirty||remember()||confirm('Der Entwurf konnte nicht gesichert werden. Trotzdem verlassen?')
}
function go(next,day=selected){
 if(!canLeave())return;
 if(el('dialog').open)closeModal();
 tab=next;
 if(next==='diary')startPage(day);
 render();window.scrollTo(0,0)
}
function refreshExternal(){
 days=allDays();
 if(mediaBusy)return;
 if(tab==='diary'&&dirty){if(draft.base!==(records['diary:'+selected]?.t||0))notice('Dieser Tag hat sich auf einem anderen Gerät geändert.');return}
 if(tab==='diary')startPage(selected,editing);
 render()
}
function head(){
 el('mast').innerHTML=`<div class="wrap mastrow">${btn('today',logo+'Deutsch','brand','aria-label="Deutsch · Heute"')}
 <nav aria-label="Hauptnavigation">${[['diary','Tagebuch'],['words','Wortschatz'],['stats','Rückblick']].map(([key,title])=>btn('tab:'+key,title,tab===key?'current':'',tab===key?'aria-current="page"':'')).join('')}</nav>
 <div class="tools">${ib('search','search','Tagebuch durchsuchen')}${ib('remind','bell','Erinnerungen',schedule.enabled?'data-on="1"':'')}${ib('prefs','gear','Einstellungen')}</div></div>`
}
function hero(){
 const dates=Object.keys(days),{n}=streak(dates),pages=sum(Object.values(days).flatMap(d=>d.items),'pages');
 const titles={diary:'Mein Sprachtagebuch',words:'Mein Wortschatz',stats:'Mein Rückblick'};
 return `<div class="banner"><div class="wrap landscape"><img src="./schwarzwald.webp" alt="" fetchpriority="high"><div class="intro">
 ${btn('pickdate',icon('cal',16)+esc(fmt(tab==='diary'?selected:local()))+icon('down',14),'datebtn','aria-label="Datum wählen"')}
 <h1>${titles[tab]}</h1>
 <div class="numbers"><span>${icon('fire',23)}${count(n,'Tag','Tage')} in Folge</span><span>${icon('book',18)}${count(pages,'Seite','Seiten')}</span><span>${icon('mark',17)}${count(words().length,'Ausdruck','Ausdrücke')}</span></div>
 </div></div></div>`
}
function calHTML(){
 const first=month+'-01',n=move(first,32).slice(0,7)+'-01',offset=(dt(first).getDay()+6)%7;
 const end=Number(move(n,-1).slice(-2)),total=Math.ceil((end+offset)/7)*7;
 const today=local();
 let html=`<div class="between calhead"><h2>${fmt(first,{month:'long',year:'numeric'})}</h2><div class="inline">${ib('prev','left','Vorheriger Monat') +ib('next','right','Nächster Monat',month>=today.slice(0,7)?'disabled':'')}</div></div><div class="gridcal">${weekdays.map(d=>' <small>'+d+'</small>').join('')}`;
 for(let i=0;i<total;i++){
  const day=move(first,i-offset),active=!!days[day],off=day.slice(0,7)!==month,dr=!active&&storedDraft(day);
  const title=fmt(day)+(active?' · Eintrag':dr?' · Entwurf':'');
  html+=btn('day:'+day,String(+day.slice(-2)),['day',off?'outside':'',day===today?'today':'',active?'logged':dr?'unfinished':'',day===selected?'selected':''].join(' '),`aria-label="${esc(title)}" title="${esc(title)}" ${day>today?'disabled':''} ${day===selected?'aria-pressed="true"':''}`)
 }
 return html+`</div><div class="between key"><span><i></i>Mit Eintrag</span>${btn('today','Heute','text')}</div>`
}
function goalHTML(){
 const goal=get('leseziel',1),p=sum(days[selected]?.items||[],'pages');
 const range=Array.from({length:7},(_,i)=>move(weekStart(selected),i));
 return `<div class="between"><h2>Leseziel</h2>${ib('goal','pen','Leseziel ändern','',17)}</div>
 <div class="goalcopy"><span>${icon('book',19)} <strong>${p} / ${count(goal,'Seite','Seiten')}</strong></span>${selected===local()?'heute':dateShort(selected)}</div>
 <div class="meter" role="progressbar" aria-label="Gelesene Seiten" aria-valuenow="${Math.min(p,goal)}" aria-valuemin="0" aria-valuemax="${goal}"><i style="width:${Math.min(100,p/goal*100)}%"></i></div>
 <p class="muted">${count(sum(range.flatMap(d=>days[d]?.items||[]),'pages'),'Seite','Seiten')} in dieser Woche</p>`
}
function activityHTML(){
 return Object.entries(activities).map(([k,{name,glyph,color}])=>{
  const on=draft.items.some(i=>i.kind===k);
  return btn('toggle:'+k,icon(glyph,22)+name+(on?icon('check',16):''),'activity',`style="--tone:${color}" aria-pressed="${on}"`)
 }).join('')
}
function activityDetails(){
 const books=[...new Set(Object.keys(days).sort().reverse().flatMap(d=>days[d].items.filter(a=>a.kind==='book'&&a.title).map(a=>a.title)))];
 return draft.items.map(({kind,title,mins,pages},i)=>{
  const {name,glyph,color}=activities[kind],book=kind==='book';
  return `<div class="detail ${book?'bookrow':''}" style="--tone:${color}">
  <span class="kind">${icon(glyph,17)}${name}</span>
  <input data-row="${i}" data-field="title" value="${esc(title)}" placeholder="${esc(activities[kind].hint)}" aria-label="${name} · Titel oder Thema" maxlength="400" ${book?'list="books"':''}>
  ${book?amount(i,'pages',pages,'Seiten'):''}${amount(i,'mins',mins,'Min.')}
  <div class="inline">${ib('more:'+kind,'plus','Weitere Aktivität · '+name,'',17)}${ib('remove:'+i,'close',name+' entfernen','',17)}</div></div>`
 }).join('')+`<datalist id="books">${books.map(t=>`<option value="${esc(t)}"></option>`).join('')}</datalist>`
}
function amount(i,k,v,txt){
 return `<label class="amount"><input data-row="${i}" data-field="${k}" inputmode="numeric" type="number" min="0" max="99999" value="${v||''}" placeholder="–" aria-label="${txt}"><span>${txt}</span></label>`
}
function dayWords(day){return words().filter(w=>w.day===day)}
function linkedWords(){
 const row=(w,key)=>btn('phrase:'+key,icon('mark',15)+esc(w.term),'token');
 return dayWords(selected).map(w=>row(w,'w'+w.id)).join('')+draft.newWords.map((w,i)=>row(w,'n'+i)).join('')
}
function editor(){
 const today=selected===local(),has=days[selected];
 return `<form id="entry">
 <div class="between"><h2>${today?'Was hast du heute gemacht?':'Was hast du an diesem Tag gemacht?'}</h2>${!today?btn('today','Heute','text'):''}</div>
 <div id="types" aria-label="Aktivitäten">${activityHTML()}</div>
 <div id="details">${activityDetails()}</div>
 <div class="between writehead"><h2><label for="note">Tagebucheintrag</label></h2><span class="muted" id="draft">${dirty?'Entwurf gespeichert':''}</span></div>
 <div class="notebook"><textarea id="note" lang="de" rows="4" placeholder="Was ist dir im Gedächtnis geblieben?">${esc(draft.note)}</textarea>
 <div id="assets"></div>
 <div class="attachbar"><div class="inline">
 ${ib('link','link','Link hinzufügen')+ib('photo','photo','Foto hinzufügen')+ib('file','file','Datei anhängen')+ib('mic','mic','Sprachnotiz aufnehmen')}</div>
 ${btn('phrase:new',icon('plus',17)+'Ausdruck','text')}</div></div>
 <input hidden id="photos" type="file" accept="image/*" multiple><input hidden id="files" type="file" multiple>
 <div id="linked" class="tokens">${linkedWords()}</div>
 <div class="footline">${primary(icon('check',19)+(has?'Änderungen speichern':'Eintrag speichern'))}
 ${btn('discard',has?'Abbrechen':'Entwurf verwerfen','subtle',!dirty&&!has?'hidden':'')}</div></form>`
}
function savedPage(){
 const a=days[selected],ws=dayWords(selected),mins=sum(a.items,'mins');
 return `<article class="saved">
 <div class="between"><h2>${selected===local()?'Mein Tag':fmt(selected,{weekday:'long',day:'numeric',month:'long'})}</h2>${btn('edit',icon('pen',16)+'Bearbeiten','text')}</div>
 <div class="recordlist">${a.items.map(item=>{
  const {name,glyph,color}=activities[item.kind];
  return `<div class="item"><span style="--tone:${color}">${icon(glyph,21)}${name}</span><b>${esc(item.title)}</b><small>${[item.pages?count(item.pages,'Seite','Seiten'):'',item.mins?duration(item.mins):''].filter(Boolean).join(' · ')}</small></div>`
 }).join('')}</div>
 ${mins?`<div class="right muted">${duration(mins)} insgesamt</div>`:''}
 ${a.note?`<h2>Tagebucheintrag</h2><p class="prose">${esc(a.note)}</p>`:''}
 <div id="assets"></div>
 ${ws.length?`<h2>Meine Ausdrücke</h2>${ws.map(w=>wordCard(w,false)).join('')}`:''}
 <div class="footline">${btn('copyday',icon('copy',17)+'Für ChatGPT kopieren','outline')}${ib('delete','trash','Eintrag löschen')}</div></article>`
}
function journal(){
 return `<div class="wrap spread"><div class="sheet">${editing?editor():savedPage()}</div>
 <aside><div id="calendar">${calHTML()}</div><div id="goal">${goalHTML()}</div></aside></div>`
}
function wordCard(w,showSource=true){
 return `<article class="word">
 <div class="between"><h3>${esc(w.term)}</h3>${ib('word:'+w.id,'pen','Ausdruck bearbeiten','',17)}</div>
 ${w.meaning?`<p>${esc(w.meaning)}</p>`:''}
 ${w.example?`<blockquote>${esc(w.example)}</blockquote>`:''}
 ${showSource&&w.day&&days[w.day]?btn('day:'+w.day,icon('journal',15)+dateShort(w.day),'text'):''}
 </article>`
}
function wordList(){
 let items=words().filter(w=>searchKey(wordString(w)).includes(searchKey(query.trim())));
 if(sortAZ)items.sort((a,b)=>a.term.localeCompare(b.term,'de'));
 return items.length?items.map(w=>wordCard(w)).join(''):query?blank('search','Keine Treffer','Versuche es mit einem anderen Wort.'):blank('mark','Deine Sammlung beginnt hier.','Speichere einen Ausdruck mit einem Satz aus deinem Alltag.')
}
const searchBar=(id,placeholder,value='')=>`<label class="searchbar">${icon('search',19)}<input type="search" aria-label="${placeholder}" id="${id}" placeholder="${placeholder}" value="${esc(value)}"></label>`;
function lexicon(){
 return `<div class="wrap single"><div class="between"><h2>Meine Ausdrücke</h2>${btn('newword',icon('plus',18)+'Ausdruck','primary')}</div>
 <div class="filters">${searchBar('filter','Ausdrücke und Beispiele durchsuchen',query)}${btn('sort',sortAZ?'A – Z':'Neueste zuerst','outline')}</div>
 <div id="wordlist">${wordList()}</div></div>`
}
function reportDates(){
 const start=period==='week'?weekStart(local()):period==='month'?local().slice(0,7)+'-01':'';
 return Object.keys(days).filter(d=>d>=start).sort().reverse()
}
function excerpt(day){
 const d=days[day],mins=sum(d.items,'mins');
 const line=d.items.map(a=>a.title||activities[a.kind].name).join(' · ');
 return btn('day:'+day,`<span><small>${dateShort(day)} ${mins?' · '+duration(mins):''}</small><strong>${esc(line)}</strong>${d.note?`<span>${esc(d.note)}</span>`:''}</span>`+icon('right',17),'excerpt')
}
function stats(){
 const dates=reportDates(),items=dates.flatMap(d=>days[d].items),best=streak(Object.keys(days)).best;
 const stats=[['Lerntage',dates.length],['Aktivitäten',items.length],['Lernzeit',duration(sum(items,'mins'))],['Seiten',sum(items,'pages')]];
 const totals=Object.keys(activities).map(k=>[k,items.filter(a=>a.kind===k)]).filter(x=>x[1].length).sort((a,b)=>b[1].length-a[1].length);
 return `<div class="wrap single"><div class="switch">${[['week','Diese Woche'],['month','Dieser Monat'],['all','Insgesamt']].map(([key,title])=>btn('period:'+key,title,period===key?'on':'')).join('')}</div>
 <div class="tiles">${stats.map(([txt,val])=>`<div><strong>${val}</strong>${txt}</div>`).join('')}</div>
 <p class="best">${icon('fire')} Längste Serie insgesamt · ${count(best,'Tag','Tage')}</p>
 ${totals.map(([key,rows])=>`<div class="bar" style="--tone:${activities[key].color}"><span>${icon(activities[key].glyph,18)}${activities[key].name}</span><div class="meter"><i style="width:${100*rows.length/totals[0][1].length}%"></i></div><b>${rows.length}</b><small>${sum(rows,'mins')?duration(sum(rows,'mins')):''}</small></div>`).join('')}
 <div class="between hist"><h2>Einträge</h2>${dates.length?btn('copyreport',icon('copy',17)+'Für ChatGPT kopieren','text'):''}</div>
 ${dates.length?dates.map(excerpt).join(''):blank('journal','Noch kein Eintrag','Sobald du einen Tag speicherst, erscheint er hier.')+btn('today','Zum Tagebuch','primary')}</div>`
}
function clearURLs(){for(const url of urls)URL.revokeObjectURL(url);urls.clear()}
function render(){
 head();days=allDays();clearURLs();
 el('main').innerHTML=(storageProblem?'<p class="warning">Speicher nicht verfügbar. Verwende ein normales Browserfenster mit aktiviertem Gerätespeicher.</p>':'')+hero()+(tab==='diary'?journal():tab==='words'?lexicon():stats());
 if(tab==='diary')showAssets();
 document.title=({diary:'Tagebuch',words:'Wortschatz',stats:'Rückblick'})[tab]+' · Deutsch'
}
function refreshDraft(details=false){
 if(details){el('types').innerHTML=activityHTML();el('details').innerHTML=activityDetails()}
 el('linked').innerHTML=linkedWords();
 $('[data-act="discard"]').hidden=false;
 remember()
}
function removeItem(i){
 const a=draft.items[i];
 if((a.title||a.mins||a.pages)&&!confirm('Aktivität mit allen Details entfernen?'))return;
 draft.items.splice(i,1);refreshDraft(true)
}
function addItem(k){
 const last=k==='book'&&Object.keys(days).filter(d=>d<selected).sort().reverse().flatMap(d=>days[d].items).find(a=>a.kind==='book'&&a.title);
 draft.items.push({kind:k,title:last?.title||'',mins:0,pages:0});refreshDraft(true)
}
function saveEntry(){
 if(mediaBusy)return notice('Die Datei wird noch gespeichert.');
 if(!draft.items.length){
  if(draft.newWords.length)draft.items.push({kind:'vocab',title:'',mins:0,pages:0});
  else{el('types').scrollIntoView({block:'nearest'});return notice('Wähle mindestens eine Aktivität aus.')}
 }
 if((records['diary:'+selected]?.t||0)!==draft.base&&!confirm('Es gibt eine neuere Fassung. Mit diesem Entwurf überschreiben?'))return;
 const {newWords,base,...page}=draft;
 if(!validPage(page))throw Error('Prüfe deine Angaben.');
 const patch={['diary:'+selected]:page};
 for(const w of newWords)patch['word:'+uid()]={...w,day:selected};
 const old=days[selected];
 change(patch);localStorage.removeItem(draftKey+selected);clearUnused(old?.files,page.files);
 startPage(selected);render();window.scrollTo(0,0);
 notice(selected===local()?'Dein Tag ist gespeichert.':'Eintrag gespeichert.')
}
function clearUnused(before=[],after=[]){
 const used=fileIds(records);
 for(const f of before)if(!used.has(f.id)&&!after.some(x=>x.id===f.id))fileOp('delete',f.id).catch(()=>{})
}
function discard(){
 if(mediaBusy)return;
 if(dirty&&!confirm('Diesen Entwurf verwerfen?'))return;
 clearUnused(draft.files,days[selected]?.files);
 localStorage.removeItem(draftKey+selected);startPage(selected);render()
}
function removeDay(){
 if(!confirm('Eintrag und Anhänge für diesen Tag löschen? Gespeicherte Ausdrücke bleiben im Wortschatz.'))return;
 const old=days[selected];change({['diary:'+selected]:null});clearUnused(old.files);
 startPage(selected);render();notice('Eintrag gelöscht.')
}
function showAssets(){
 const box=el('assets');if(!box)return;
 const nonce=++attachNonce,entry=editing?draft:days[selected];clearURLs();
 box.innerHTML=entry.links.map((l,i)=>`<div class="asset">${icon('link',18)}${ext(l.url,l.name||l.url)}${editing?ib('unlink:'+i,'close','Link entfernen','',17):''}</div>`).join('')+
 entry.files.map((f,i)=>`<div class="asset" id="asset${i}"><span class="preview"></span><span class="filetext">${esc(f.name)}</span><span class="dl"></span>${editing?ib('unfile:'+i,'close','Anhang entfernen','',17):''}</div>`).join('');
 entry.files.forEach(async(f,i)=>{
  let file;try{file=await fileOp('get',f.id)}catch{}
  const item=el('asset'+i);if(nonce!==attachNonce||!item||!box.isConnected)return;
  if(!file){item.querySelector('.dl').textContent='Nur auf dem ursprünglichen Gerät';return}
  const url=URL.createObjectURL(file);urls.add(url);
  const audio=file.type.startsWith('audio/'),img=/^image\/(png|jpeg|webp|gif|avif|heic|heif)$/.test(file.type);
  const preview=item.querySelector('.preview');
  if(audio){
   preview.innerHTML=`<audio src="${url}" controls preload="metadata"></audio>`;item.classList.add('sound')
  }else if(img)preview.innerHTML=btn('preview:'+i,`<img src="${url}" alt="${esc(f.name)}">`,'thumb');
  else preview.innerHTML=icon('file',19);
  item.querySelector('.dl').innerHTML=`<a href="${url}" download="${esc(f.name)}" aria-label="Anhang herunterladen">${icon('download',18)}</a>`
 })
}
async function addFiles(files){
 if(!files.length||mediaBusy)return;
 mediaBusy=true;
 try{
  for(const file of files){
   const id=uid();await fileOp('put',id,file);
   draft.files.push({id,name:file.name||'Anhang',type:file.type,size:file.size})
  }
 }catch{notice('Datei konnte nicht gespeichert werden. Prüfe den freien Speicherplatz.')}
 finally{mediaBusy=false;refreshDraft();showAssets()}
}
function cancelRecording(){
 const r=recording;recording=null;
 clearInterval(recordTimer);
 if(!r)return;
 if(r.recorder?.state==='recording')r.recorder.stop();
 r.stream?.getTracks().forEach(t=>t.stop())
}
async function microphone(){
 modal('Sprachnotiz',`<p id="micMsg">Mikrofon wird geöffnet …</p>${btn('audiofile',icon('file',17)+'Audiodatei auswählen','outline')}`,'mic');
 const r=recording={parts:[]};
 try{
  if(!navigator.mediaDevices?.getUserMedia||!window.MediaRecorder)throw Error();
  const stream=await navigator.mediaDevices.getUserMedia({audio:true});
  if(recording!==r){stream.getTracks().forEach(t=>t.stop());return}
  r.stream=stream;
  const rec=r.recorder=new MediaRecorder(stream);
  rec.ondataavailable=ev=>{if(ev.data.size)r.parts.push(ev.data)};
  rec.onerror=()=>{if(recording===r){cancelRecording();el('micMsg').textContent='Aufnahme fehlgeschlagen. Du kannst eine Audiodatei auswählen.'}};
  rec.onstop=async()=>{
   stream.getTracks().forEach(t=>t.stop());
   if(recording!==r)return;
   const type=r.parts[0]?.type||rec.mimeType||'audio/webm',ext=type.includes('mp4')?'m4a':type.includes('ogg')?'ogg':'webm';
   closeModal();
   if(!r.parts.length)return notice('Keine Aufnahme. Versuche es erneut.');
   await addFiles([new File(r.parts,['Sprachnotiz',selected,Date.now()].join('-')+'.'+ext,{type})])
  };
  rec.start();const start=Date.now();
  el('micMsg').innerHTML=`<span class="rec"><i></i>Aufnahme läuft · <b id="timer">0:00</b></span>${btn('stop',icon('stop',16)+'Aufnahme übernehmen','primary')}`;
  recordTimer=setInterval(()=>{let s=Math.floor((Date.now()-start)/1000);if(el('timer'))el('timer').textContent=Math.floor(s/60)+':'+pad(s%60)},300)
 }catch{
  if(recording!==r)return;cancelRecording();
  el('micMsg').textContent='Kein Mikrofonzugriff. Erlaube den Zugriff im Browser oder wähle eine Aufnahme aus.'
 }
}
async function copyText(s){
 try{await navigator.clipboard.writeText(s);notice('Kopiert. Du kannst den Text in ChatGPT einfügen.')}
 catch{modal('Zum Kopieren',`<textarea rows="9" readonly>${esc(s)}</textarea>`);$('#dialog textarea').select()}
}
function wordDialog(target){
 wordTarget=target;
 const word=target.startsWith('w')?get('word:'+target.slice(1)):target!=='new'&&target!=='loose'?draft.newWords[Number(target.slice(1))]:null;
 modal(word?'Ausdruck bearbeiten':'Neuer Ausdruck',`<form id="phraseform">
 ${field('Wort oder Wendung',`<input name="term" placeholder="sich Zeit nehmen für …" maxlength="400" value="${esc(word?.term)}" required>`)}
 ${field('Bedeutung oder Kontext',`<input name="meaning" placeholder="Was bedeutet das für dich?" maxlength="1000" value="${esc(word?.meaning)}">`)}
 ${field('Mein eigener Beispielsatz',`<textarea rows="3" name="example" maxlength="4000" placeholder="Abends nehme ich mir Zeit für ein paar Seiten auf Deutsch.">${esc(word?.example)}</textarea>`)}
 <div class="footline">${primary(word||target==='loose'?'Speichern':'Zum Eintrag hinzufügen')+ (word?ib('dropword','trash','Ausdruck löschen'):'')}</div></form>`,'phrase','[name="term"]')
}
function applyWord(value){
 const t=wordTarget;
 if(t==='loose'||t.startsWith('w')){
  const key='word:'+(t==='loose'?uid():t.slice(1));
  change({[key]:value?{...get(key,{}),...value}:null});closeModal();render()
 }else{
  if(t==='new')draft.newWords.push(value);
  else if(value)draft.newWords[+t.slice(1)]=value;
  else draft.newWords.splice(+t.slice(1),1);
  closeModal();refreshDraft()
 }
}
function searchResults(q){
 const key=searchKey(q.trim());
 const results=Object.keys(days).sort().reverse().filter(day=>searchKey([day,summary(day,days[day]),...days[day].files.map(f=>f.name)].join(' ')).includes(key));
 const loose=key?words().filter(w=>(!w.day||!days[w.day])&&searchKey(wordString(w)).includes(key)):[];
 el('results').innerHTML=(results.map(excerpt).join('')+loose.map(w=>wordCard(w,false)).join(''))||`<p class="muted">${key?'Keine Treffer.':'Noch keine gespeicherten Einträge.'}</p>`
}
function chooseDate(){
 modal('Datum wählen',`<form id="dateform">${field('Tag',`<input type="date" name="day" required value="${selected}" max="${local()}">`)}<div class="footline">${primary('Öffnen')+btn('today','Heute','text')}</div></form>`)
}
function goalDialog(){
 modal('Mein tägliches Leseziel',`<form id="goalform">${field('Seiten pro Tag',`<input type="number" min="1" max="999" required name="goal" value="${get('leseziel',1)}">`)}<p class="muted">Trage deine Seiten unter „Buch“ ein. Für deine Serie zählt jede Aktivität.</p>${primary('Speichern')}</form>`)
}
function reminder(){
 modal('Erinnerungen',`<form id="schedule"><p>Wann möchtest du deinen Tag festhalten?</p>
 <div class="weekdays">${weekdays.map((x,i)=>`<label><input type="checkbox" name="day" value="${i}" ${schedule.days.includes(i)?'checked':''}><span>${x}</span></label>`).join('')}</div>
 ${field('Ortszeit',`<input required type="time" name="time" value="${esc(schedule.time)}">`)}
 <div class="footline">${primary('Plan speichern')}<button type="submit" class="outline" value="ics">${icon('cal',18)}In den Kalender</button></div></form>
 <p class="muted">Bei geschlossener App erinnert dich dein Kalender. Füge die heruntergeladene Datei dort hinzu und erlaube Hinweise. Bei Änderungen den alten Serientermin im Kalender löschen.</p>
 ${btn('notify',schedule.notify?'Mitteilungen ausschalten':'Mitteilungen aktivieren','text')}
 <p class="muted">App-Mitteilungen funktionieren nur bei geöffneter App. Auf dem iPhone zuerst zum Home-Bildschirm hinzufügen.</p>
 ${schedule.enabled?btn('disable','Erinnerung in der App ausschalten','danger'):''}`,'remind')
}
function cloudDialog(){
 modal('Geräte verbinden',`<p>Mit demselben remoteStorage-Konto kannst du dein Tagebuch und deinen Wortschatz abgleichen.</p><p class="muted">Der Anbieter erhält Einträge, Links, Dateinamen, deine bisherigen Lernstände und Texte. Dateien, Aufnahmen, Entwürfe und Erinnerungen bleiben auf diesem Gerät. Bei Änderungen am selben Tag gilt die zuletzt gespeicherte Fassung.</p>
 <p id="cloudStatus">${esc(cloudState||'Nicht verbunden')}</p>
 ${cloudHandle?btn('sync','Jetzt abgleichen','primary')+btn('disconnect','Trennen','danger'):`<form id="cloudform">${field('remoteStorage-Adresse','<input name="user" type="email" placeholder="name@5apps.com" autocapitalize="none" required>')}${primary('Verbinden')}</form>`}
 <p class="muted">Mit einer Sicherung kannst du auch Anhänge übertragen.</p>`,'cloud')
}
function legacyList(){
 const rows=list('add:').map(([id,v])=>[id,v.title,v.text||'',v.url||'',v.file]);
 for(const p of ['note:','talknote:'])for(const [id,note] of list(p))if(note)rows.push([id,p==='note:'?'Notiz':'Gesprächsnotiz',note,'',null]);
 if(!rows.length)return '';
 return `<details><summary>Frühere Texte und Notizen</summary>${rows.map(([id,title,copy,url,file])=>`<details><summary>${esc(title)}</summary><p class="legacy">${esc(copy)}</p>${safeURL(url)?ext(url,'Quelle'):''} ${file&&validId(id)?btn('old:'+id,'Datei herunterladen','text'):''}</details>`).join('')}</details>`
}
const setting=(a,k,title)=>btn(a,icon(k,19)+title+icon('right',16),'setting');
function prefs(){
 modal('Einstellungen',`${setting('remind','bell','Erinnerungen')+setting('goal','book','Leseziel')+setting('cloud','cloud','Geräte verbinden')}
 <h3>Datensicherung</h3>
 <p class="muted">Dein Tagebuch liegt in diesem Browser. Sichere es vor einem Gerätewechsel oder dem Löschen von Browserdaten. Eine Sicherung enthält gespeicherte Einträge, Ausdrücke und lokale Anhänge. Entwürfe sind ausgenommen.</p>
 <div class="inline">${btn('backup',icon('download',17)+'Sichern','outline')+btn('restore','Einlesen','outline')}</div>
 <input hidden type="file" id="restore" accept=".json,application/json">
 <p id="backupState" class="muted"></p>
 ${legacyList()}
 <details><summary>Offline und auf dem iPhone</summary><p>Öffne Deutsch in Safari und wähle „Teilen“ und „Zum Home-Bildschirm“. Öffne die App einmal online.</p><p id="offline"></p>${btn('update','Nach Updates suchen','text')}</details>
 <details><summary>Über das Tagebuch</summary><p>Jeder Tag mit mindestens einer gespeicherten Aktivität zählt für deine Serie. Du hast bis Mitternacht Zeit, den heutigen Tag einzutragen. Du kannst frühere Tage jederzeit ergänzen.</p><p>„Für ChatGPT kopieren“ kopiert nur Text und Links. Nichts wird automatisch an ChatGPT geschickt.</p>
 <p><a href="./OFL.txt" target="_blank">Newsreader · OFL</a> · <a href="./rs-license.txt" target="_blank">remoteStorage.js · MIT</a></p></details>`,'prefs');
 offlineStatus()
}
async function offlineStatus(){
 let ok=false;
 try{ok=!!(await caches.match(new URL('./journal.js',location.href)))&&!!(await navigator.serviceWorker.getRegistration())?.active}catch{}
 if(el('offline'))el('offline').textContent=ok?'Dein Tagebuch ist offline verfügbar.':'Die Offline-Kopie ist noch nicht bereit.'
}
async function action(a,b,target){
 switch(a){
  case 'tab':if(tab!==b)go(b);break;
  case 'today':go('diary',local());break;
  case 'day':go('diary',b);break;
  case 'prev':case 'next':month=move(month+'-01',a==='prev'?-1:32).slice(0,7);el('calendar').innerHTML=calHTML();break;
  case 'pickdate':chooseDate();break;
  case 'toggle':{
   if(!draft.items.some(x=>x.kind===b))addItem(b);
   else{
    const rows=draft.items.filter(x=>x.kind===b);
    if((rows.length>1||rows.some(x=>x.title||x.mins||x.pages))&&!confirm('Diese Aktivität mit allen Details entfernen?'))return;
    draft.items=draft.items.filter(x=>x.kind!==b);refreshDraft(true)
   }
   break
  }
  case 'more':addItem(b);break;
  case 'remove':removeItem(+b);break;
  case 'edit':startPage(selected,true);render();break;
  case 'discard':discard();break;
  case 'delete':removeDay();break;
  case 'photo':el('photos').click();break;
  case 'file':el('files').removeAttribute('accept');el('files').click();break;
  case 'mic':await microphone();break;
  case 'audiofile':closeModal();el('files').accept='audio/*';el('files').click();break;
  case 'stop':if(recording?.recorder?.state==='recording'){target.disabled=true;recording.recorder.stop()}break;
  case 'unfile':{
   const [f]=draft.files.splice(+b,1);refreshDraft();showAssets();clearUnused([f]);break
  }
  case 'preview':{
   const img=el('asset'+b).querySelector('img');modal('Foto',`<img class="large" src="${esc(img.src)}" alt="${esc(img.alt)}">`);break
  }
  case 'link':modal('Link hinzufügen',`<form id="linkform">${field('Link','<input type="url" name="url" required placeholder="https://…" maxlength="4096">')+field('Titel (optional)','<input name="name" maxlength="400" placeholder="z. B. Easy German">')+primary('Hinzufügen')}</form>`,'link','[name="url"]');break;
  case 'unlink':draft.links.splice(+b,1);refreshDraft();showAssets();break;
  case 'phrase':wordDialog(b);break;
  case 'newword':wordDialog('loose');break;
  case 'word':wordDialog('w'+b);break;
  case 'dropword':if(confirm('Diesen Ausdruck löschen?'))applyWord(null);break;
  case 'sort':sortAZ=!sortAZ;render();break;
  case 'period':period=b;render();break;
  case 'copyday':await copyText(summary(selected,days[selected]));break;
  case 'copyreport':await copyText(reportDates().reverse().map(d=>summary(d,days[d])).join('\n\n'));break;
  case 'goal':goalDialog();break;
  case 'search':modal('Tagebuch durchsuchen',searchBar('find','Titel, Notizen, Ausdrücke …')+'<div id="results"></div>','search','#find');searchResults('');break;
  case 'close':closeModal();break;
  case 'prefs':prefs();break;
  case 'remind':reminder();break;
  case 'disable':schedule.enabled=false;scheduleStore();closeModal();head();notice('Erinnerung in der App ausgeschaltet.');break;
  case 'notify':
   if(schedule.notify)schedule.notify=false;
   else if(!window.Notification||await Notification.requestPermission()!=='granted')return notice('Keine Berechtigung. Nutze den Kalender.');
   else schedule.notify=true;
   scheduleStore();target.textContent=schedule.notify?'Mitteilungen ausschalten':'Mitteilungen aktivieren';break;
  case 'cloud':cloudDialog();break;
  case 'sync':await sync(true);break;
  case 'disconnect':{
   const old=cloud;cloudHandle=null;localStorage.removeItem('deutsch:remote');await old.disconnect();cloud=null;setCloud('Verbindung getrennt');cloudDialog();break
  }
  case 'old':{
   const file=await fileOp('get',b);if(file)download(file.name||b,file);else notice('Die Datei liegt auf einem anderen Gerät.');break
  }
  case 'backup':{
   target.disabled=true;el('backupState').textContent='Sicherung wird erstellt …';
   try{const missing=await backup();if(el('backupState'))el('backupState').textContent=missing?missing+' Anhänge fehlen auf diesem Gerät.':'Die Sicherung steht zum Download bereit.'}
   finally{target.disabled=false}
   break
  }
  case 'restore':el('restore').click();break;
  case 'update':{
   const sw=await navigator.serviceWorker?.getRegistration();
   if(sw){await sw.update();notice('Prüfung abgeschlossen. Öffne die App erneut, um Änderungen zu sehen.')}
   else notice('Offline-Speicherung ist hier nicht verfügbar.');break
  }
 }
}
async function submit(ev){
 ev.preventDefault();const f=ev.target,fd=new FormData(f);
 const value=k=>String(fd.get(k)||'').trim();
 switch(f.id){
  case 'entry':saveEntry();break;
  case 'dateform':if(validDay(value('day'))&&value('day')<=local())go('diary',value('day'));else notice('Bitte wähle einen gültigen Tag.');break;
  case 'goalform':change({leseziel:+value('goal')});closeModal();if(el('goal'))el('goal').innerHTML=goalHTML();notice('Leseziel gespeichert.');break;
  case 'phraseform':{
   const term=value('term');if(!term)return notice('Bitte gib einen Ausdruck ein.');
   applyWord({term,meaning:value('meaning'),example:value('example')});break
  }
  case 'linkform':{
   const url=safeURL(value('url'));if(!url)return notice('Bitte verwende einen Link mit https:// oder http://.');
   draft.links.push({url,name:value('name')});closeModal();refreshDraft();showAssets();break
  }
  case 'schedule':{
   const times=fd.getAll('day').map(Number);if(!times.length)return notice('Wähle mindestens einen Tag.');
   schedule={...schedule,days:times,time:value('time'),enabled:true};scheduleStore();
   if(ev.submitter?.value==='ics')download('Deutsch.ics',calendar(schedule),'text/calendar;charset=utf-8');
   closeModal();head();notice(ev.submitter?.value==='ics'?'Füge den Termin deinem Kalender hinzu.':'Erinnerung für die geöffnete App gespeichert.');break
  }
  case 'cloudform':await setupCloud(value('user'));break
 }
}
function handleError(err){
 console.error(err);
 notice(err instanceof SyntaxError?'Ungültige Datei.':err instanceof DOMException?'Vorgang fehlgeschlagen. Prüfe Speicher und Berechtigungen.':err.message||'Fehler beim Speichern.')
}
document.addEventListener('click',ev=>{
 const t=ev.target.closest('[data-act]');if(!t||t.disabled)return;
 const [a,b]=t.dataset.act.split(':');action(a,b,t).catch(handleError)
});
document.addEventListener('submit',ev=>submit(ev).catch(handleError));
document.addEventListener('input',ev=>{
 const t=ev.target;
 if(t.id==='note'){draft.note=t.value;refreshDraft()}
 if(t.dataset.field){
  const k=t.dataset.field;
  draft.items[+t.dataset.row][k]=k==='title'?t.value:Math.max(0,Math.min(99999,Math.trunc(+t.value||0)));
  refreshDraft()
 }
 if(t.id==='filter'){query=t.value;el('wordlist').innerHTML=wordList()}
 if(t.id==='find')searchResults(t.value)
});
document.addEventListener('change',async ev=>{
 const t=ev.target;
 try{
  if(t.id==='files'||t.id==='photos'){await addFiles([...t.files]);t.value=''}
  if(t.id==='restore'&&t.files[0]){
   if(confirm('Sicherung zusammenführen? Für jeden Tag bleibt die zuletzt gespeicherte Fassung erhalten.')){
    el('backupState').textContent='Sicherung wird eingelesen …';
    await restore(t.files[0]);closeModal();refreshExternal();notice('Sicherung eingelesen.')
   }
   t.value=''
  }
 }catch(err){handleError(err)}
});
el('dialog').addEventListener('cancel',ev=>{ev.preventDefault();closeModal()});
window.addEventListener('online',()=>sync(true));
window.addEventListener('storage',ev=>{
 if(ev.key===storageKey&&ev.newValue){
  try{records=JSON.parse(ev.newValue);refreshExternal()}catch{}
 }
 if(ev.key==='deutsch:reminder'&&ev.newValue){try{schedule=JSON.parse(ev.newValue);head()}catch{}}
});
function tick(){
 if(document.hidden)return;
 if(lastDay!==local()&&!el('dialog').open&&!mediaBusy){
  const wasToday=selected===lastDay;lastDay=local();
  if(tab==='diary'&&wasToday&&!dirty)startPage(lastDay);
  render()
 }
 checkSchedule().catch(()=>{})
}
document.addEventListener('visibilitychange',()=>{
 if(!document.hidden){tick();if(cloudHandle)sync()}
});
const hadController=!!navigator.serviceWorker?.controller;
if('serviceWorker' in navigator&&location.protocol!=='file:')navigator.serviceWorker.register('./sw.js',{scope:'./',updateViaCache:'none'}).catch(()=>notice('Offline-Speicherung ist hier nicht verfügbar.'));
try{if(location.hash.includes('access_token=')||localStorage.getItem('deutsch:remote'))setupCloud()}catch{}
navigator.serviceWorker?.addEventListener('controllerchange',()=>{
 if(!dirty&&!mediaBusy&&!el('dialog').open&&tab==='diary'&&selected===local()&&hadController)location.reload();
});
startPage(local());render();setInterval(tick,20000);setInterval(()=>{if(!document.hidden&&cloudHandle)sync()},60000);tick();
