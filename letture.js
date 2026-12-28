const months='gennaio febbraio marzo aprile maggio giugno luglio agosto settembre ottobre novembre dicembre'.split(' ')
const all=catalog.map(e=>{
 const [a,b=a]=e.date.match(/\d{4}/g).map(Number)
 const month=months.findIndex(m=>e.date.includes(m))+1
 return {...e,refs:[...new Set([...e.cite.flat(),...e.refs])],a,b,cat:e.tags[0],order:a*10000+(month||12)*100+(month?parseInt(e.date)||1:31)}
})
const people=all.filter(e=>e.type==='Personalità'),processes=all.filter(e=>e.type==='Processo')
const aliases={0:'unità unita risorgimento vittorio emanuele',1:'conte di cavour',2:'istat',8:'breccia bersaglieri',10:'frejus moncenisio',14:'guerra di libia',15:'prima guerra mondiale',18:'leggi razziali antisemitismo',21:'suffragio femminile voto alle donne',26:'strategia della tensione',27:'fortuna baslini',30:'tangentopoli',34:'coronavirus lockdown pandemia',37:'boom economico',39:'conte di cavour',42:'eroe dei due mondi',55:'conciliazione',58:'ssn sanità',61:'cirinnà'}
Object.assign(aliases,{515:'Trebisonda Valla',520:'Alessandro Pertini',536:'Rina Faccio'})
const relations=[
 ...people.flatMap(p=>(p.related||[]).map(id=>[p.id,id,'Per approfondire la biografia di '+p.title+' e il suo contesto.'])),
 [0,1,'Cavour guidò il governo nei primi mesi del Regno.'],
 [0,2,'Il censimento misurò la popolazione del nuovo Stato.'],
 [0,4,'Firenze subentrò a Torino come sede del Parlamento.'],
 [4,9,'Il governo e le Camere lasciarono Firenze per Roma.'],
 [3,7,'Due spedizioni di Garibaldi verso Roma a cinque anni di distanza.'],
 [5,6,'Il plebiscito seguì la guerra combattuta anche a Custoza.'],
 [7,8,'La guarnigione francese a Roma condizionò le due campagne.'],
 [8,9,'L’ingresso in città precedette il trasferimento della capitale.'],
 [8,55,'Il trattato chiuse la questione della sovranità del pontefice.'],
 [11,51,'Due interventi sull’infanzia, fra scuola obbligatoria e educazione prescolare.'],
 [13,33,'Due ricostruzioni urbane dopo il terremoto, a un secolo di distanza.'],
 [14,15,'Due guerre del Regno prima e dopo la crisi europea del 1914.'],
 [15,16,'La mobilitazione fascista si sviluppò nel dopoguerra.'],
 [16,17,'Matteotti contestò le elezioni svolte sotto il governo Mussolini.'],
 [17,54,'Due deputati di opposizione colpiti dalla repressione fascista.'],
 [18,50,'La persecuzione colpì la famiglia del fisico.'],
 [56,19,'L’armistizio interruppe la guerra contro gli Alleati.'],
 [19,20,'Dopo l’armistizio prese forma la Resistenza.'],
 [20,21,'La scelta istituzionale si svolse nell’Italia liberata.'],
 [21,22,'L’assemblea eletta nel 1946 elaborò la Costituzione.'],
 [22,60,'La revisione modificò la ripartizione delle competenze.'],
 [22,63,'La revisione intervenne su due articoli della Carta.'],
 [23,59,'Dalle Comunità alla nascita dell’Unione europea.'],
 [59,32,'Il trattato indicava le tappe per arrivare alla moneta unica.'],
 [26,29,'Due stragi e due lunghe vicende giudiziarie.'],
 [27,61,'Due riforme dei rapporti familiari.'],
 [57,58,'Lo Stato intervenne sulle condizioni di lavoro e sull’accesso alle cure.'],
 [58,60,'La tutela della salute è una materia di legislazione concorrente.'],
 [58,34,'Il Servizio sanitario affrontò l’emergenza pandemica.'],
 [24,62,'Due momenti nella storia della rete autostradale italiana.'],
 [36,12,'L’automobile fu uno dei settori di sviluppo industriale di Torino.'],
 [37,24,'La crescita della motorizzazione accompagnò i lavori dell’autostrada.'],
 ...[0,3,4,5,6,7,8,9].map(id=>[38,id,'Una tappa della costruzione territoriale dello Stato.']),
 [39,0,'Cavour presentò il progetto sul titolo di re d’Italia.'],
 [39,1,'La scomparsa dello statista aprì la successione al governo.'],
 [40,49,'Il premio riconobbe l’opera narrativa della scrittrice.'],
 [41,50,'Il fisico guidò il gruppo che studiò i neutroni lenti.'],
 [42,3,'Garibaldi guidò la spedizione e fu ferito in Calabria.'],
 [42,7,'Garibaldi comandava i volontari a Mentana.'],
 [43,54,'Gramsci scrisse i Quaderni durante la detenzione.'],
 [44,53,'Gli ultimi lavori dello scrittore milanese.'],
 [45,51,'Montessori curò l’esperienza educativa di San Lorenzo.'],
 [46,28,'Le Brigate Rosse sequestrarono e uccisero lo statista.'],
 [47,18,'Levi-Montalcini fu esclusa dalla ricerca universitaria in Italia.'],
 [47,52,'La neurobiologa condivise il premio con Stanley Cohen.'],
 [48,17,'Il discorso di Matteotti precedette il rapimento.']
]
// Indicizziamo i rimandi senza ripetere una relazione in entrambe le direzioni.
for(const [id,ids] of Object.entries({
 39:[64,65],40:[49],41:[289,318],42:[85,90,129],43:[235,245],44:[107],45:[179,197],46:[410,433],47:[18,52],48:[250,256,257]
})){
 for(const other of ids)if(!relations.some(([i,j])=>i===+id&&j===other))relations.push([+id,other,'Per approfondire la biografia di '+all[id].title+' e il suo contesto.'])
}
function linked(e){
 const linkedIds=new Set([e.id])
 const links=relations.filter(([a,b])=>a===e.id||b===e.id).map(([a,b,why])=>{
 let other=all[e.id===a?b:a];linkedIds.add(other.id)
 return result(other).replace('</a>','<span class="reason">'+why+'</span></a>')
 })
 const topic=themes.find(t=>t.ids.includes(e.id))
 if(topic){
 const neighbours=topic.ids.filter(i=>!linkedIds.has(i)).map(i=>all[i]).sort((a,b)=>Math.abs(e.a-a.a)-Math.abs(e.a-b.a)).slice(0,3)
 for(const other of neighbours)links.push(result(other).replace('</a>','<span class="reason">'+topic.title+'</span></a>'))
 }
 return links.join('')
}
function ref(e,n){
 let [name,url]=bibliography[e.refs[n]]
 return `<sup><a href="${url}" rel="noopener" target="_blank" title="${name.replaceAll('"','&quot;')}" aria-label="Riferimento ${n+1}">[${n+1}]</a></sup>`
}
function reading(e){
 const citations=n=>e.cite[n].map(id=>ref(e,e.refs.indexOf(id))).join('')
 return '<div class="history"><p>'+e.body+(e.access==='indice'?'':citations(0))+'</p>'+e.sections.map((s,i)=>i%2?'<p class="'+(e.brief?'story-context':'')+'">'+s+citations((i+1)/2)+'</p>':'<h2>'+s+'</h2>').join('')+'</div>'
}
function notes(e){
 return '<ol class="refs">'+e.refs.map(id=>{
 const [name,url]=bibliography[id]
 return `<li><a href="${url}" target="_blank" rel="noopener">${name} ↗</a><span>${new URL(url).hostname.replace(/^www\./,'')}</span></li>`
 }).join('')+'</ol>'
}
function article(e){
 const related=linked(e),pic=e.pic||portraits[e.id-39]
 const credit=pic?'<p><a href="'+pic[0]+'">Ritratto · Wikimedia Commons ↗</a> · '+(e.credit?e.credit.replace(/CC (BY(?:-SA)?) ([24]\.0)/,(_,kind,v)=>'<a href="https://creativecommons.org/licenses/'+kind.toLowerCase()+'/'+v+'/">CC '+kind+' '+v+'</a>')+' · tonalità seppia':e.id===47?'<a href="https://creativecommons.org/licenses/by-sa/2.5/">Jollyroger, CC BY-SA 2.5</a>':e.id===45?'CC0':'Pubblico dominio secondo Commons')+'</p>':''
 
 main.innerHTML=`<article><div class="bar"><button onclick="history.state?.internal?history.back():(location.hash='atlante')">${icon('ArrowLeft')} Indietro</button><span class="folio">Atlante storico d’Italia</span>${star(e.id)}</div><small>${e.brief?'Cronologia':e.type} · ${e.date}</small><h1>${e.title}</h1>${meta(e)}${portrait(e)}<p class="lead">${e.summary}</p>${reading(e)}
 ${e.type=='Processo'?'<p>Gli estremi sono convenzionali.</p>':''}
 ${e.type!='Personalità'?`<button class="primary" onclick="showMap(${e.id})">${icon('Map')} Mostra sulla mappa</button>`:''}
 <h2>${e.access==='indice'?'Lettura suggerita':'Fonti e approfondimenti'}</h2>${notes(e)}${credit}
 <div class="review">${e.access==='indice'?'Collegamento individuato nell’indice di ricerca. Testo integrale da verificare.':e.brief?'Voce breve con inquadramento tematico.':'Riferimenti raccolti il 27–28 dicembre 2026.'} Revisione editoriale in corso.</div>
 ${related?'<h2>Per continuare la lettura</h2>'+related:''}</article>`
}

