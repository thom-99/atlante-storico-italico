const $=s=>document.querySelector(s), dialog=$('dialog'), main=$('main')
const icon=k=>'<svg aria-hidden="true" viewBox="0 0 24 24" class="icon">'+icons[k].map(([tag,a])=>'<'+tag+' '+Object.entries(a).map(([k,v])=>k+'="'+v+'"').join(' ')+'/>').join('')+'</svg>'
const btn=(k,title,fn)=>`<button title="${title}" aria-label="${title}" onclick="${fn}">${icon(k)}</button>`
let a=1861,b=1871,year=b,more=false,filters=[],selected=-1,saves=[],warning='',groups=[],kind='',query=''
try{saves=JSON.parse(localStorage.atlante1||'[]').filter(i=>Number.isInteger(i)&&all[i])}catch{warning='Preferiti locali non disponibili o danneggiati.'}
function star(i){return `<button data-save="${i}" title="Preferiti" aria-label="Preferiti · ${all[i].title}" aria-pressed="${saves.includes(i)}" onclick="save(${i})">${icon('Bookmark')}</button>`}
function save(i){
 saves=saves.includes(i)?saves.filter(j=>j!==i):[...saves,i]
 try{localStorage.atlante1=JSON.stringify(saves)}catch{warning='Salvataggio solo in memoria per questa sessione.';alert(warning)}
 document.querySelectorAll('[data-save="'+i+'"]').forEach(x=>x.setAttribute('aria-pressed',saves.includes(i)))
 if(location.hash=='#preferiti')gallery()
}
const visible=()=>all.filter(e=>e.loc&&e.a<=b&&e.b>=a&&(more||!e.more)&&(!filters.length||filters.some(i=>e.tags.includes(i)))).sort((x,y)=>x.order-y.order||x.title.localeCompare(y.title,"it"))
function row(e){return `<div class="row ${e.id===previous?'last':''}" data-event="${e.id}"><button class="event" onclick="pick(${e.id})"><i title="${cats[e.cat]}" style="background:${colors[e.cat]}">${icon(symbols[e.cat])}</i><span><small>${e.date}</small><strong>${e.title}</strong><em>${e.loc} · ${cats[e.cat]}</em></span></button>${star(e.id)}</div>`}
function popup(title,body){dialog.innerHTML=`<div class="bar"><h2>${title}</h2>${btn('X','Chiudi','dialog.close()')}</div>${body}`;dialog.showModal();dialog.scrollTop=0}
function reset(){mapOnly=false;filters=[];more=false;home();range(1861,1871)}
let listTop=0,previous=-1
function range(x,y){listTop=0;previous=-1;x=Math.round(x);y=Math.round(y);a=Math.max(1861,Math.min(x,2025));b=Math.max(a,Math.min(y,2025));year=b;selected=-1;refresh()}
function refresh(){
 let items=visible(),e=all[selected]
 $('#from').value=a;$('#to').value=b
 $('#window').style.cssText='left:'+100*(a-1861)/165+'%;width:'+100*(b-a+1)/165+'%'
 $('#filter').innerHTML=icon('SlidersHorizontal')+' Filtri'+(filters.length?' ('+filters.length+')':'')
 $('#more').innerHTML='<span class="switch '+(more?'on':'')+'"></span>'+(more?'Mostra solo gli essenziali':'Mostra più eventi')
 $('#more').setAttribute('aria-pressed',more)
 $('#date').innerHTML=Array.from({length:b-a+1},(_,i)=>'<option '+(year===a+i?'selected':'')+'>'+(a+i)+'</option>').join('')
 $('#side').innerHTML=e?`<div class="bar"><button onclick="pick(-1)">${icon('ChevronLeft')} Tutti gli eventi</button>${star(e.id)}</div><section><small>${e.date}</small><h1>${e.title}</h1>${meta(e)}<p>${e.summary}</p><p>${e.body}</p><a class="primary" href="#scheda/${e.id}">Leggi l’articolo ${icon('ArrowRight')}</a></section>`:
 `<div class="bar"><h2>Eventi <span class="count" aria-live="polite">${items.length}<span> / ${entries.length+51}</span></span></h2><span>${a} – ${b}</span></div><div class="rows">${items.map(row).join('')||'<section>Nessun evento per questa selezione.<p><button onclick="reset()">Ripristina filtri e anni</button></p></section>'}</div>`
 if($('.rows'))$('.rows').scrollTop=listTop
 draw()
}
function pick(i){dialog.close();if(i>=0)mapOnly=false
 if(i>=0){listTop=$('.rows')?.scrollTop||0;previous=i}
 selected=i;if(i>=0&&places[all[i].loc]){
 let [x,y]=places[all[i].loc],m=$('#map'),s=Math.min(m.clientWidth/1040,m.clientHeight/1190)*zoom
 if(Math.abs(x-cx)*74*s>m.clientWidth/2-45||Math.abs(y-cy)*100*s>m.clientHeight/2-55)focusPlace(all[i].loc)
 }refresh()
 if(i<0){let target=$('[data-event="'+previous+'"] .event');if(target){target.focus({preventScroll:true});target.scrollIntoView({block:'nearest'})}}
 else $('#side .bar button').focus({preventScroll:true})
 if(innerWidth<=800)$('#side').scrollIntoView({block:'nearest'})}
function showMap(i){
 let e=all[i];mapOnly=false;filters=[];more=e.more;a=e.a;b=year=e.b;home();selected=e.loc?i:-1
 if(places[e.loc])focusPlace(e.loc)
 location.hash='atlante'
}
function filterBox(){
 popup('Filtri tematici',cats.map((c,i)=>`<label class="check"><input type="checkbox" ${filters.includes(i)?'checked':''} onchange="filters=this.checked?[...filters,${i}]:filters.filter(x=>x!==${i});selected=-1;refresh()"><i style="background:${colors[i]}">${icon(symbols[i])}</i>${c}</label>`).join('')+'<section class="bar"><button onclick="filters=[];selected=-1;refresh();dialog.close()">Tutte le categorie</button><button class="primary" onclick="dialog.close()">Fatto</button></section>')
}
function shiftYears(event){
 const by=event.key=='ArrowLeft'?-1:event.key=='ArrowRight'?1:0
 if(by&&a+by>=1861&&b+by<=2025){event.preventDefault();range(a+by,b+by)}
}
const density=Array.from({length:165},(_,n)=>{
 let count=all.filter(e=>e.loc&&e.a===1861+n).length
 return count?'<u style="left:'+(n+.5)*100/165+'%;height:'+Math.min(23,count*2+2)+'px"></u>':''
}).join('')
function atlas(){
 main.innerHTML=`<div id="time"><div class="bar"><h2>${icon('CalendarDays')} Linea del tempo</h2><div class="controls"><button class="entire" title="Tutti gli anni, le categorie e i livelli di dettaglio" onclick="filters=[];more=true;mapOnly=false;home();range(1861,2025)">Tutti i 500 eventi</button><label>Da <input id="from" type="number" min="1861" max="2025" onchange="range(Math.min(+this.value,b),b)"></label><label>A <input id="to" type="number" min="1861" max="2025" onchange="range(a,+this.value)"></label>${btn('RotateCcw','Ripristina','reset()')}</div></div>
 <div id="track"><div id="bands">${names.map((n,i)=>`<button title="${n} · ${periods[i]}–${periods[i+1]-1}" style="width:${(periods[i+1]-periods[i])*100/165}%;background:${['#456857','#885b32','#7e6957','#9f5847','#705856','#45637a','#776382','#785f3e','#497770'][i]}" onclick="range(${periods[i]},${periods[i+1]-1})">${i===2?'Guerra':n}</button>`).join('')}</div>
 <div id="rail">${density}<div id="window" tabindex="0" role="group" aria-label="Sposta l’intervallo con le frecce" onkeydown="shiftYears(event)"><b></b><b></b></div></div>
 <div id="processBands">${processes.map(e=>`<button title="${e.title} · ${e.date}" style="left:${100*(e.a-1861)/165}%;width:${100*(e.b-e.a+1)/165}%" onclick="location.hash='scheda/${e.id}'"></button>`).join('')}</div><div id="ticks">${[1861,1880,1900,1920,1940,1960,1980,2000,2025].map(y=>'<span style="left:'+(y-1861)*100/164+'%">'+y+'</span>').join('')}</div></div></div>
 <div id="tools"><button id="filter" onclick="filterBox()"></button><button id="more" onclick="more=!more;range(a,b)"></button><button id="process" onclick="popup('Processi storici',[...processes].sort((x,y)=>Number(y.a<=b&&y.b>=a)-Number(x.a<=b&&x.b>=a)).map(result).join(''))">${icon('Layers')} Processi storici</button></div>
 <div id="layout"><div id="map" aria-label="Carta interattiva dell’Italia"><div id="canvas"></div><div class="zoom">${btn('Plus','Ingrandisci','magnify(1.35)')}${btn('Minus','Riduci','magnify(1/1.35)')}</div><button id="italia" title="Torna all’Italia" onclick="home();draw()">${icon('LocateFixed')} Torna all’Italia</button>
 <button id="soloCarta" aria-pressed="false" onclick="togglePoints()">${icon('MapPin')}<span>Nascondi eventi</span></button><div id="national"></div><div class="north">N<svg viewBox="-25 -25 50 50"><circle r="16" stroke="currentColor" fill="none"/><path fill="currentColor" d="M0 -25L5 -5L22 0L5 5L0 23L-5 5L-22 0L-5 -5Z"/><path fill="ivory" d="M0 0V-22L4 -4L19 0H0V21L-4 4L-19 0Z"/></svg></div>
 <div class="legend"><button onclick="legend()">${icon('Layers')} Legenda</button><select title="Anno di riferimento del territorio al 31 dicembre" aria-label="Anno della nota territoriale" id="date" onchange="year=+this.value;draw()"></select></div><small class="credit">Natural Earth</small></div>
 <aside id="side"></aside></div>`
 let rail=$('#rail'),drag
 rail.onpointerdown=e=>{
 let rect=rail.getBoundingClientRect(),x=(e.clientX-rect.left)*165/rect.width
 let mode=e.target.tagName=='B'?(e.target.previousElementSibling?'end':'start'):x>=a-1861&&x<=b-1860?'move':'jump'
 drag={x:e.clientX,a,b,mode,w:rect.width};rail.setPointerCapture(e.pointerId)
 if(mode=='jump'){let l=Math.max(1861,Math.min(2025-b+a,Math.round(1861+x-(b-a+1)/2)));range(l,l+b-a);drag.a=a;drag.b=b}
 }
 rail.onpointermove=e=>{if(!drag)return;let {x,a:l,b:r,mode,w}=drag,d=Math.round((e.clientX-x)*165/w)
 if(mode=='start')range(Math.min(r,l+d),r);else if(mode=='end')range(l,Math.max(l,r+d));else{d=Math.max(1861-l,Math.min(2025-r,d));range(l+d,r+d)}}
 rail.onlostpointercapture=()=>drag=null
 refresh();setupMap()
}
function meta(e){return '<em>'+[e.loc,...e.tags.map(i=>(e.type=='Personalità'?fields:cats)[i])].filter(Boolean).join(' · ')+'</em>'}
function result(e){return `<a class="result" href="#scheda/${e.id}" onclick="dialog.close()"><small>${e.type} · ${e.date} ${e.loc}</small><strong>${e.title}</strong>${e.summary}</a>`}
const norm=s=>s.toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g,'').replace(/[^a-z0-9]+/g,' ').trim()
function matches(x,y){if(y.includes(x))return true;if(x.length<5)return false
 return y.split(' ').some(w=>{if(Math.abs(x.length-w.length)>1)return false;let i=0;while(x[i]===w[i]&&i<x.length)i++;return x.slice(i+(x.length>=w.length?1:0))===w.slice(i+(w.length>=x.length?1:0))})}
function search(){popup('Cerca nell’atlante','<input type="search" aria-label="Ricerca globale" placeholder="Evento, luogo, anno o personalità…" autofocus oninput="results(this.value)"><div id="results"></div>');results('')}
const searchIndex=all.map(e=>norm([e.title,e.summary,e.body,...e.sections,e.kind,aliases[e.id]||'',e.date,e.loc,...e.tags.map(i=>(e.type==='Personalità'?fields:cats)[i]),...Array.from({length:e.b-e.a+1},(_,j)=>e.a+j)].join(' ')))
function results(q){let t=norm(q)
 const score=e=>norm(e.title)===t?3:norm(e.title).includes(t)?2:searchIndex[e.id].includes(t)?1:0
 $('#results').innerHTML=all.filter(e=>t.split(' ').every(x=>matches(x,searchIndex[e.id]))).sort((a,b)=>score(b)-score(a)||a.order-b.order).map(result).join('')||'<section>Nessun risultato</section>'}
function portrait(e){
 let p=e.pic||portraits[e.id-39]
 if(e.type==='Personalità'&&!p)return '<span class="monogram">'+e.title.split(' ').map(s=>s[0]).join('')+'</span>'
 return p?`<img class="portrait" loading="lazy" src="${p[1]}" alt="${e.title}" onerror="this.hidden=true;this.nextElementSibling.hidden=false"><span class="monogram" hidden>${e.title.split(" ").filter(t=>t.length>3).slice(0,2).map(t=>t[0]).join("")}</span>`:''}
function gallery(){
 let fav=location.hash=='#preferiti'
 main.innerHTML=`<article class="wide"><h1>${fav?'Preferiti':'Personalità'}</h1>${fav?'<p>Salvati in questo browser. '+warning+'</p>':'<input type="search" aria-label="Cerca per nome" placeholder="Cerca per nome" oninput="query=this.value;cards()">' }${fav?'':'<div class="groupActions"><button id="allGroups" onclick="groups=groups.length?[]:fields.map((_,i)=>i);cards()"></button><span id="peopleCount" role="status"></span></div>'}<div id="choices"></div><div id="cards"></div></article>`
 if(!fav)$('input').value=query
 cards()
}
function cards(){
 let fav=location.hash=='#preferiti'
 const focusedChoice=$('#choices').contains(document.activeElement)?[...$('#choices').children].indexOf(document.activeElement):-1
 $('#choices').innerHTML=(fav?['Tutti','Evento','Processo','Personalità']:fields).map((t,i)=>`<button aria-pressed="${fav?(kind||'Tutti')==t:groups.includes(i)}" onclick="${fav?"kind='"+(i?t:'')+"'":'groups=groups.includes('+i+')?groups.filter(x=>x!='+i+'):[...groups,'+i+']'};cards()">${t}</button>`).join('')
 let list=fav?saves.map(i=>all[i]).filter(e=>!kind||kind==e.type):people.filter(e=>norm(e.title+' '+(aliases[e.id]||'')).includes(norm(query))&&(!groups.length||e.tags.some(t=>groups.includes(t)))).sort((a,b)=>a.title.split(' ').pop().localeCompare(b.title.split(' ').pop()))
 if(!fav){
  $('#allGroups').textContent=groups.length?'Deseleziona tutti':'Seleziona tutti'
  $('#peopleCount').textContent=list.length+' di '+people.length+' personalità · '+(groups.length?groups.length+(groups.length===1?' ambito su ':' ambiti su ')+fields.length:'Nessun filtro')
 }
 $('#choices').children[focusedChoice]?.focus({preventScroll:true})
 $('#cards').innerHTML=list.map(e=>`<div class="card">${star(e.id)}<button aria-expanded="false" onclick="this.setAttribute('aria-expanded',this.classList.toggle('flip'))">${portrait(e)}<small>${e.date}</small><strong>${e.title}</strong>${meta(e)}<p>${e.type==="Personalità"?e.body:e.summary}</p></button><a href="#scheda/${e.id}">${e.type==="Personalità"?"Leggi la biografia":"Scheda completa"} →</a></div>`).join('')||'<p>Nessun elemento.</p>'
}
function render(){
 dialog.close();let h=location.hash.slice(1)||'atlante',e=/^scheda\/\d+$/.test(h)?all[h.split('/')[1]]:null;document.title=(e?e.title+' · ':'')+'Atlante storico d’Italia'
 $('header').innerHTML=`<a class="logo" href="#atlante">${icon('Map')} Atlante storico d’Italia</a><nav>${['Atlante','Personalità','Preferiti'].map((t,i)=>{let k=['atlante','persone','preferiti'][i];return `<a href="#${k}" class="${h==k?'active':''}">${icon(['Map','Users','Bookmark'][i])}${t}</a>`}).join('')}</nav><button onclick="search()" aria-label="Cerca">${icon('Search')}<span>Cerca nell’atlante</span></button>`
 if(e){article(e);$('h1').tabIndex=-1;$('h1').focus({preventScroll:true})}else if(['persone','preferiti'].includes(h))gallery();else atlas()
 window.scrollTo(0,0)
}
// Mantiene coordinate, filtri e posizione della lista nel ritorno dalla lettura.
function remember(){
 if(!$('#map'))return
 listTop=$('.rows')?.scrollTop??listTop
 history.replaceState({...history.state,atlas:{a,b,year,more,filters,selected,cx,cy,zoom,previous,listTop}},'')
}
document.addEventListener('click',event=>{if(event.target.closest('a[href^="#"]'))remember()},true)
window.addEventListener('pagehide',remember)
function restore(){
 const state=history.state?.atlas
 if(state)({a,b,year,more,filters,selected,cx,cy,zoom,previous,listTop}=state)
}
window.onhashchange=()=>{if(!history.state)history.replaceState({internal:true},'');restore();render()}
restore()
render()

