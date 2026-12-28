// Date di fine anno. Le tavole sono collegate sul sito dell’istituto.
const borders=[
 [1861,'Il Regno dopo l’Unità','Roma appartiene allo Stato pontificio. Venezia e il Friuli occidentale sono sotto il dominio austriaco. Il confine orientale italiano passa lungo il Mincio per parte del suo percorso.','243/lombardo-veneto'],
 [1866,'La pace di Vienna','Il Veneto e il Friuli occidentale entrano nel Regno. Il confine con i territori asburgici si sposta verso est. Roma resta sotto il governo di Pio IX.','244/confine-del-1866'],
 [1870,'Roma e il Lazio','Dopo il plebiscito di ottobre Roma è parte del Regno. Trento e Trieste rimangono sotto la monarchia asburgica. Sul versante orientale vale ancora il confine del 1866.','244/confine-del-1866'],
 [1915,'Il fronte italiano','La linea di combattimento cambia durante la guerra. I territori occupati dagli eserciti e i confini di Stato sono realtà distinte. La carta illustra le promesse territoriali del patto di Londra.','245/patto-di-londra'],
 [1918,'Dopo l’armistizio','Le truppe italiane sono entrate a Trento e Trieste. I confini definitivi dipendono ancora dagli accordi di pace. La linea Wilson è una proposta negoziale del 1919.','246/linea-wilson'],
 [1920,'Il trattato di Rapallo','La frontiera fra Italia e Regno dei Serbi, Croati e Sloveni comprende Trieste e gran parte dell’Istria sul lato italiano. Il trattato prevede uno Stato libero per Fiume.','247/trattato-di-rapallo'],
 [1924,'L’accordo di Roma','Fiume passa al Regno d’Italia. Il vicino porto di Sušak resta al Regno dei Serbi, Croati e Sloveni.','401/accordo-di-roma'],
 [1941,'L’occupazione della Jugoslavia','Dopo l’invasione della Jugoslavia, il regime fascista proclama annessioni in Slovenia e Dalmazia. La carta distingue il territorio rivendicato nel contesto dell’occupazione.','249/annessioni-italiane'],
 [1943,'L’occupazione tedesca','Dopo l’armistizio la Germania istituisce la zona di operazioni del Litorale adriatico. Il controllo tedesco di fatto va distinto dalla sovranità formale.','250/ozak'],
 [1945,'La linea Morgan','La Venezia Giulia è divisa in due zone di amministrazione militare, una angloamericana e una jugoslava. La linea di demarcazione ha carattere provvisorio.','251/linea-morgan'],
 [1947,'Il trattato di Parigi','Il trattato assegna alla Jugoslavia gran parte dell’Istria e Fiume. Il Territorio Libero di Trieste resta diviso in due zone sotto amministrazione militare.','252/trattato-di-parigi'],
 [1954,'Il memorandum di Londra','L’Italia assume l’amministrazione civile della zona A con Trieste. La Jugoslavia amministra la zona B. La sistemazione della frontiera sarà oggetto degli accordi di Osimo.','253/memorandum-d-intesa'],
 [1975,'Gli accordi di Osimo','Italia e Jugoslavia firmano il trattato che definisce la frontiera fra le ex zone A e B. La firma precede l’entrata in vigore del 1977.','254/Trattato-di-Osimo'],
 [1977,'Il confine orientale','Il trattato di Osimo entra in vigore nel 1977. La tavola mostra il confine concordato con la Jugoslavia nel 1975.','254/Trattato-di-Osimo'],
 [1991,'La frontiera con la Slovenia','Dopo l’indipendenza slovena, il tratto di frontiera italiana concordato con la Jugoslavia separa Italia e Slovenia. La tavola ripercorre la delimitazione di Osimo.','254/Trattato-di-Osimo']
]
function territorialNote(y){
 const [,title,info,path]=borders.filter(x=>x[0]<=y).at(-1)
 return `<div class="territorial"><small>31 dicembre ${y} · Confine orientale</small><h2>${title}</h2><p>${info}</p><a href="https://www.regionestoriafvg.eu/tematiche/tema/${path}" target="_blank" rel="noopener">Consulta la tavola storica · Regione Storia FVG ↗</a></div>`
}
function mapSource(y){
 const census=y<1866?1861:y<1920?1871:y<1954?1951:1961
 let note=y<1866?'Regno del 1861, prima delle annessioni di Veneto e Lazio.':y<1870?'Dalla carta del 1871 è stata esclusa la provincia di Roma, ancora pontificia.':y<1918?'L’assetto del Regno si mantiene fino alla Grande Guerra.':y<1920?'I cerchi tratteggiati segnalano Trento e Trieste sotto controllo italiano. Si conserva la frontiera prebellica fino alla sistemazione territoriale del 1920.':y<1954?'Trieste è evidenziata a parte. La zona A è amministrata dagli angloamericani. La carta non distingue il perimetro delle due zone.':'Si assume come riferimento l’amministrazione italiana di Trieste dal 1954. La scala nazionale non consente di seguire le rettifiche locali della frontiera.'
 if(y>=1920&&y<1947)return `<p>Riferimento cartografico · <a href="https://github.com/aourednik/historical-basemaps/blob/master/geojson/world_1938.geojson" target="_blank" rel="noopener">Historical Basemaps, 1938</a>. La carta indica la configurazione generale fra le due guerre. ${y<1924?'Il cerchio segnala Fiume, distinta dal Regno fino al 1924. Il confine minuto dello Stato libero non è disponibile.':''}</p>
 ${y>=1941&&y<=1942?'<p>La trama rossa indica estensioni approssimative del controllo italiano nei Balcani, da <a href="https://github.com/Seshat-Global-History-Databank/cliopatria">Cliopatria · Seshat</a> (CC BY 4.0). La campitura non attesta sovranità riconosciuta.</p>':''}
 ${y>=1943?'<p>Rimane la base prebellica. Le zone militari, le occupazioni e le linee del fronte non sono ricostruite. Per il controllo effettivo si veda la tavola regionale.</p>':''}`
 return `<p>Province del censimento ${census} · ISTAT, <a href="https://demopast.it/download.html" target="_blank" rel="noopener">DEMOPAST</a>, Barban e altri, 2026. Perimetri aggregati e semplificati. ${note}</p>`
}
function legend(){
 popup('Legenda e territorio',`<section>${territorialNote(year)}
 <p>I simboli coprono ${a===b?'il '+a:'gli anni '+a+'–'+b}. Ogni punto indica una località approssimativa. Il numero riunisce eventi vicini.</p>
 <div class="map-note"><p><mark>Ocra</mark> · Territorio italiano nella regione rappresentata. Il disegno è generalizzato e non comprende tutti i possedimenti esteri, le isole minori o le enclavi.</p>
 ${mapSource(year)}
 <p>Le coste di riferimento sono moderne (<a target="_blank" rel="noopener" href="https://www.naturalearthdata.com/">Natural Earth</a>). I piccoli scarti fra costa e campitura dipendono dalla scala delle fonti. I punti degli eventi sono indicativi.</p></div>
 ${cats.map((c,i)=>`<div class="check"><i style="background:${colors[i]}">${icon(symbols[i])}</i>${c}</div>`).join('')}</section>`)
}

