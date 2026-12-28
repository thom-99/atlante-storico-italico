// ID stabili per i collegamenti diretti e i preferiti.
function addProfile({id,source,related,...e}){
 const ref='bio'+id
 bibliography[ref]=source
 catalog.push({...e,id,related,loc:'',type:'Personalità',kind:'persona',precision:'intervallo',more:false,refs:[ref],cite:Array.from({length:1+e.sections.length/2},()=>[ref])})
}
addProfile({
 "id": 513,
 "title": "Adriano Olivetti",
 "source": [
  "OLIVETTI, Adriano - Enciclopedia - Treccani",
  "https://www.treccani.it/enciclopedia/adriano-olivetti_%28Dizionario-Biografico%29/"
 ],
 "pic": [
  "https://commons.wikimedia.org/wiki/File:Olivetti_Adriano_1925.jpg",
  "https://upload.wikimedia.org/wikipedia/commons/a/a7/Olivetti_Adriano_1925.jpg"
 ],
 "date": "1901–1960",
 "tags": [
  4,
  0
 ],
 "summary": "Imprenditore e urbanista, portò la fabbrica di Ivrea dalla meccanica di precisione al calcolo elettronico.",
 "body": "A tredici anni Adriano Olivetti passò alcune settimane al banco di lavoro della fabbrica fondata dal padre Camillo. Più tardi avrebbe ricordato la fatica di quei giorni quando si trovò a decidere come organizzare il tempo degli operai e gli spazi in cui lavoravano.",
 "sections": [
  "Dal viaggio americano alla direzione",
  "Nato a Ivrea, studiò ingegneria chimica al Politecnico di Torino. Nel 1925 partì per gli Stati Uniti e visitò decine di stabilimenti. Tornò con quaderni pieni di osservazioni sulla produzione in serie. Propose di separare con maggiore chiarezza le responsabilità dei reparti e di programmare il percorso dei materiali attraverso le officine. Nel 1932 assunse la direzione generale dell’azienda, che aveva appena lanciato la sua prima macchina per scrivere portatile.",
  "Una città intorno alla fabbrica",
  "A Ivrea chiamò gli architetti Luigi Figini e Gino Pollini a progettare ampliamenti con grandi superfici vetrate. Accanto alle officine sorsero abitazioni, servizi sanitari e un asilo. Una biblioteca aziendale prestava romanzi e saggi anche durante la pausa del pranzo. Olivetti affidò a grafici, scrittori e disegnatori industriali il compito di dare una forma riconoscibile a ogni oggetto, dal manifesto alla tastiera. La Lettera 22, disegnata da Marcello Nizzoli, pesava abbastanza poco da poter accompagnare un giornalista in viaggio.",
  "Il progetto politico",
  "Durante la guerra si rifugiò in Svizzera e lavorò a un libro sull’organizzazione dello Stato. Immaginava comunità territoriali abbastanza piccole da consentire ai cittadini di intervenire nelle scelte economiche. Fondò il Movimento Comunità, divenne sindaco di Ivrea e nel 1958 entrò alla Camera. A Pozzuoli aprì uno stabilimento affacciato sul golfo, convinto che il lavoro industriale potesse svilupparsi anche dove l’emigrazione svuotava i paesi.",
  "La scommessa elettronica",
  "Affidò al gruppo di Mario Tchou la costruzione di un calcolatore elettronico. Nel 1959 fu presentato l’Elea 9003, una macchina a transistor destinata alle grandi organizzazioni. Olivetti morì l’anno dopo durante un viaggio in treno verso la Svizzera. La divisione elettronica passò pochi anni più tardi sotto il controllo della General Electric."
 ],
 "related": [
  37,
  36
 ]
})
addProfile({
 "id": 514,
 "title": "Fausto Coppi",
 "source": [
  "Còppi, Fausto - Enciclopedia - Treccani",
  "https://www.treccani.it/enciclopedia/fausto-coppi/"
 ],
 "pic": [
  "https://commons.wikimedia.org/wiki/File:Fausto_Coppi.jpg",
  "https://upload.wikimedia.org/wikipedia/commons/0/03/Fausto_Coppi.jpg"
 ],
 "credit": "Nationaal Archief · nessuna restrizione nota",
 "date": "1919–1960",
 "tags": [
  7
 ],
 "summary": "Ciclista piemontese, fu il primo a vincere Giro d’Italia e Tour de France nello stesso anno.",
 "body": "Sulla salita dell’Abetone, al Giro del 1940, un gregario ventenne si allontanò dai favoriti sotto la pioggia. Fausto Coppi era partito per aiutare Gino Bartali. Arrivò a Modena con un vantaggio che gli permise di indossare la maglia rosa e di conservarla fino a Milano.",
 "sections": [
  "Le strade di Castellania",
  "Cresciuto in una famiglia contadina sulle colline del Tortonese, da ragazzo lavorò per una salumeria a Novi Ligure e usò la bicicletta per le consegne. Nelle prime gare incontrò Biagio Cavanna, un massaggiatore cieco che sapeva valutare le gambe dei corridori e organizzare il loro allenamento. Attraverso la sua scuola entrò nel ciclismo professionistico e ottenne un contratto con la Legnano.",
  "Un record durante la guerra",
  "Nel novembre del 1942, sulla pista del Vigorelli di Milano, percorse in un’ora poco più di quarantacinque chilometri e ottocento metri. Il primato resistette fino al 1956. Mandato come soldato in Africa settentrionale, fu fatto prigioniero dagli inglesi in Tunisia. Al ritorno in Italia dovette ricostruire la propria carriera. Con la maglia della Bianchi conquistò nel 1946 la Milano-Sanremo al termine di una fuga solitaria che lasciò il secondo a quattordici minuti.",
  "Le due grandi corse",
  "Nel 1949, nella tappa da Cuneo a Pinerolo, superò da solo cinque colli alpini. Vinse il Giro e in luglio partecipò al Tour nella nazionale italiana insieme a Bartali. I due rivali si aiutarono sulle Alpi e chiusero la corsa ai primi due posti. Coppi ripeté la doppietta Giro e Tour nel 1952, quando l’arrivo in salita all’Alpe d’Huez mise in evidenza la sua capacità di mantenere un ritmo continuo per chilometri.",
  "La maglia iridata",
  "Nel 1953 conquistò il quinto Giro e il mondiale su strada a Lugano. La relazione con Giulia Occhini espose entrambi alle conseguenze delle leggi sull’adulterio e a una pesante intrusione della stampa. Dopo un viaggio in Africa occidentale si ammalò di malaria. Morì all’ospedale di Tortona il 2 gennaio 1960, a quarant’anni."
 ],
 "related": [
  192,
  552
 ]
})
addProfile({
 "id": 515,
 "title": "Ondina Valla",
 "source": [
  "VALLA, Trebisonda - Enciclopedia - Treccani",
  "https://www.treccani.it/enciclopedia/trebisonda-valla_%28Dizionario-Biografico%29/"
 ],
 "pic": [
  "https://commons.wikimedia.org/wiki/File:Testoni_and_Valla.jpg",
  "https://upload.wikimedia.org/wikipedia/commons/7/7a/Testoni_and_Valla.jpg"
 ],
 "credit": "FIDAL · Testoni e Valla · pubblico dominio",
 "date": "1916–2006",
 "tags": [
  7
 ],
 "summary": "Trebisonda Valla, detta Ondina, fu la prima italiana a conquistare un oro olimpico.",
 "body": "Il 6 agosto 1936 quattro atlete tagliarono il traguardo degli ottanta metri ostacoli a Berlino nello stesso decimo di secondo. Ondina Valla dovette attendere l’esame delle immagini dell’arrivo prima di sapere che il primo posto era suo. La compagna di allenamento Claudia Testoni risultò quarta.",
 "sections": [
  "Una scuola di atletica a Bologna",
  "Il padre aveva scelto per lei il nome di una città sul Mar Nero, Trebisonda. In pista tutti impararono a chiamarla Ondina. Crebbe a Bologna, ultima di cinque figli, e alle gare scolastiche incontrò Testoni. Le due ragazze frequentarono gli stessi impianti e si misurarono per anni nella velocità, negli ostacoli e nei salti. A quattordici anni Valla si era già imposta nei campionati italiani ed era entrata nella rappresentativa nazionale.",
  "Le gare che le erano consentite",
  "Per una giovane atleta le possibilità di competere dipendevano anche da decisioni prese fuori dallo stadio. Una parte del mondo cattolico giudicava sconvenienti le trasferte delle ragazze insieme a una delegazione prevalentemente maschile. Valla rimase esclusa dalla spedizione olimpica di Los Angeles del 1932. Continuò a gareggiare in Europa e ad affinare la tecnica necessaria per superare una barriera senza perdere velocità nei tre passi prima di quella successiva.",
  "Due giorni ai Giochi",
  "A Berlino corse la semifinale in 11 secondi e 6 decimi, eguagliando il primato mondiale con vento favorevole. Il giorno dopo vinse la finale in 11 secondi e 7 decimi. Partecipò anche alla staffetta quattro per cento insieme a Testoni e alle altre velociste italiane. La squadra arrivò quarta. Il regime fascista diede grande risalto alla vittoria individuale e la presentò come un successo della propria educazione fisica.",
  "Dopo il traguardo",
  "Problemi alla schiena limitarono progressivamente la sua attività, ma Valla continuò a cimentarsi in altre specialità, soprattutto nel salto in alto. Stabilì anche un primato italiano in questa disciplina. Dopo il matrimonio si trasferì all’Aquila, dove visse per molti anni. Conservò l’amicizia con Testoni, la rivale che aveva condiviso con lei i primi allenamenti sui campi di Bologna."
 ],
 "related": [
  401
 ]
})
addProfile({
 "id": 516,
 "title": "Tina Anselmi",
 "source": [
  "ANSELMI, Tina - Enciclopedia - Treccani",
  "https://www.treccani.it/enciclopedia/tina-anselmi_%28Dizionario-Biografico%29/"
 ],
 "pic": [
  "https://commons.wikimedia.org/wiki/File:Tina_Anselmi.jpg",
  "https://upload.wikimedia.org/wikipedia/commons/1/1a/Tina_Anselmi.jpg"
 ],
 "credit": "Camera dei deputati · CC BY-SA 4.0",
 "date": "1927–2016",
 "tags": [
  0,
  5
 ],
 "summary": "Partigiana, sindacalista e prima donna ministro in Italia, guidò l’inchiesta parlamentare sulla loggia P2.",
 "body": "Nel settembre del 1944 gli occupanti tedeschi costrinsero gli studenti di Bassano del Grappa ad assistere all’impiccagione di un gruppo di prigionieri. Tra i ragazzi c’era Tina Anselmi. Quando tornò a casa a Castelfranco Veneto aveva deciso di entrare nella Resistenza.",
 "sections": [
  "La bicicletta di Gabriella",
  "Con il nome di battaglia di Gabriella fece la staffetta per le formazioni partigiane. Percorreva in bicicletta le strade tra la pianura e le montagne portando ordini e informazioni oltre i posti di blocco. Aderì alla Democrazia cristiana mentre la guerra era ancora in corso. Dopo la Liberazione si laureò in lettere a Milano e cominciò a insegnare nelle scuole elementari.",
  "Dalle filande alla Camera",
  "Nel sindacato si occupò delle lavoratrici tessili. Le ragazze delle filande venete arrivavano al lavoro giovanissime e avevano scarso potere di trattare sulla paga o sulla durata dei turni. Anselmi imparò a organizzare assemblee e a negoziare i contratti. Portò queste esperienze nel movimento femminile democristiano e poi alla Camera, dove venne eletta nel 1968. Si occupò in particolare di previdenza e di tutela della maternità.",
  "Due ministeri",
  "Nel 1976 Giulio Andreotti le affidò il ministero del Lavoro. L’anno seguente fu approvata la legge sulla parità di trattamento tra uomini e donne, che vietava discriminazioni anche nell’accesso agli impieghi. Passata alla Sanità, nel dicembre del 1978 firmò la legge che istituiva il Servizio sanitario nazionale. Fino ad allora l’assistenza era dipesa in larga parte dalla mutua collegata al mestiere esercitato dal lavoratore.",
  "I nomi della loggia",
  "Nel 1981 la presidente della Camera Nilde Iotti la chiamò a presiedere la commissione parlamentare sulla loggia massonica Propaganda Due. Tra gli iscritti comparivano uomini dei servizi segreti, militari, politici e imprenditori. Dopo tre anni di audizioni e di esame dei documenti Anselmi presentò una relazione sui tentativi della rete di Licio Gelli di condizionare le istituzioni. Rimase deputata fino al 1992. Morì nella città in cui era nata."
 ],
 "related": [
  58,
  458,
  446
 ]
})
addProfile({
 "id": 517,
 "title": "Primo Levi",
 "source": [
  "Lèvi, Primo - Enciclopedia - Treccani",
  "https://www.treccani.it/enciclopedia/primo-levi/"
 ],
 "pic": [
  "https://commons.wikimedia.org/wiki/File:Primo_Levi_%281960%29.jpg",
  "https://upload.wikimedia.org/wikipedia/commons/d/da/Primo_Levi_%281960%29.jpg"
 ],
 "date": "1919–1987",
 "tags": [
  2,
  1
 ],
 "summary": "Chimico e scrittore torinese, raccontò la deportazione ad Auschwitz e il difficile ritorno alla vita civile.",
 "body": "Nel 1947 uscì a Torino un libro di un giovane chimico che pochi lettori conoscevano. Si intitolava Se questo è un uomo. Primo Levi aveva già raccontato a voce parte di quello che gli era accaduto, sui treni, agli amici e perfino a persone appena incontrate.",
 "sections": [
  "Una laurea sotto le leggi razziali",
  "Levi frequentò il liceo D’Azeglio e si iscrisse a chimica all’Università di Torino. Le leggi antiebraiche del 1938 permisero a chi era già iscritto di concludere il corso, ma gli resero difficile trovare un professore disposto ad accoglierlo per la tesi. Si laureò nel 1941. Lavorò in una cava di amianto, dove provò a ricavare nichel dalla roccia di scarto, e poi in un laboratorio a Milano.",
  "Fossoli e Monowitz",
  "Nell’autunno del 1943 raggiunse un piccolo gruppo partigiano in Valle d’Aosta. Arrestato in dicembre, si dichiarò ebreo e venne internato a Fossoli. Nel febbraio del 1944 fu deportato ad Auschwitz e assegnato al campo di Monowitz. Un operaio italiano, Lorenzo Perrone, gli procurò per mesi una porzione supplementare di zuppa. La conoscenza della chimica gli valse un posto in laboratorio durante l’ultimo inverno. Malato di scarlattina, rimase in infermeria quando i tedeschi evacuarono il campo.",
  "Scrivere dopo il lavoro",
  "Dopo la liberazione del campo nel gennaio del 1945 impiegò quasi nove mesi per tornare a Torino. Avrebbe narrato quel viaggio nella Tregua. Trovò impiego in una fabbrica di vernici e continuò a scrivere. Nel 1958 Einaudi ripropose il suo primo libro, che nella piccola edizione di undici anni prima aveva raggiunto pochi lettori.",
  "I racconti del chimico",
  "Nel Sistema periodico diede ai capitoli il nome di elementi chimici. Il ferro gli servì per raccontare le escursioni in montagna con l’amico Sandro Delmastro, il cerio per spiegare uno dei modi in cui si era procurato pane nel campo. Nel 1986 pubblicò I sommersi e i salvati, un’indagine sulla memoria e sui rapporti di potere tra i prigionieri. Morì a Torino l’anno seguente."
 ],
 "related": [
  18,
  20
 ]
})
addProfile({
 "id": 518,
 "title": "Giuseppe Verdi",
 "source": [
  "Verdi, Giuseppe - Enciclopedia - Treccani",
  "https://www.treccani.it/enciclopedia/giuseppe-verdi_%28Enciclopedia-dei-ragazzi%29/"
 ],
 "pic": [
  "https://commons.wikimedia.org/wiki/File:Giuseppe_Verdi_portrait.jpg",
  "https://upload.wikimedia.org/wikipedia/commons/5/5a/Giuseppe_Verdi_portrait.jpg"
 ],
 "date": "1813–1901",
 "tags": [
  3
 ],
 "summary": "Compositore di opere liriche, seguì personalmente la costruzione dei drammi, dalla scelta del soggetto alle prove in teatro.",
 "body": "Quando doveva decidere se mettere in musica un dramma, Giuseppe Verdi cercava prima di tutto situazioni che potessero vivere sulla scena. Discuteva con i librettisti perfino della lunghezza di una battuta. Una parola di troppo poteva rallentare il gesto dal quale dipendeva la tensione di un intero atto.",
 "sections": [
  "Da Roncole alla Scala",
  "Figlio di un oste delle Roncole, presso Busseto, imparò a suonare l’organo nella chiesa del paese. Il commerciante Antonio Barezzi lo aiutò a proseguire gli studi a Milano. Respinto dal conservatorio, prese lezioni private da Vincenzo Lavigna. Tornato a Busseto sposò Margherita Barezzi. In pochi anni perse entrambi i figli e la moglie. Nel 1842 il successo di Nabucco alla Scala gli procurò nuove commissioni dai maggiori teatri italiani.",
  "I personaggi al centro",
  "Per quasi un decennio viaggiò da un teatro all’altro scrivendo più opere in un anno. In Rigoletto dovette trattare con la censura veneziana per portare sulla scena un sovrano libertino, trasformato infine nel duca di Mantova. Il protagonista era il buffone di corte, crudele con i cortigiani e tenerissimo con la figlia. Con Il trovatore e La traviata completò in tre anni il gruppo di opere che lo rese celebre in tutto il mondo.",
  "La terra e la politica",
  "Nella tenuta di Sant’Agata seguiva i lavori agricoli e amministrava i poderi insieme a Giuseppina Strepponi, già cantante e poi sua moglie. Nel 1861 fu eletto deputato al primo Parlamento italiano. Alla morte di Alessandro Manzoni compose per lui la Messa da Requiem, eseguita a Milano nel primo anniversario della scomparsa dello scrittore.",
  "Il ritorno a Shakespeare",
  "Dopo Aida sembrava aver concluso la carriera teatrale. La collaborazione con Arrigo Boito lo riportò a Shakespeare, che aveva già affrontato in Macbeth. Da quel lavoro nacquero Otello e la commedia Falstaff, rappresentata quando Verdi era vicino agli ottant’anni. A Milano finanziò una casa di riposo per musicisti con pochi mezzi. Vi fu sepolto accanto a Giuseppina."
 ],
 "related": [
  53,
  178
 ]
})
addProfile({
 "id": 519,
 "title": "Margherita Hack",
 "source": [
  "HACK, Margherita - Enciclopedia - Treccani",
  "https://www.treccani.it/enciclopedia/margherita-hack_%28Enciclopedia-Italiana%29/"
 ],
 "pic": [
  "https://commons.wikimedia.org/wiki/File:Margherita_Hack.jpg",
  "https://upload.wikimedia.org/wikipedia/commons/8/8b/Margherita_Hack.jpg"
 ],
 "credit": "Cirone-Musi, Festival della Scienza · CC BY-SA 2.0",
 "date": "1922–2013",
 "tags": [
  1
 ],
 "summary": "Astrofisica fiorentina, studiò le atmosfere stellari e diresse l’Osservatorio astronomico di Trieste.",
 "body": "Per Margherita Hack una stella poteva raccontare molto di sé anche quando al telescopio appariva come un semplice punto. Occorreva separarne la luce nei colori che la compongono e osservare le righe scure e luminose che interrompono la successione dei colori.",
 "sections": [
  "La prima stella",
  "Nacque a Firenze in una famiglia che la lasciò libera di scegliere gli studi e di dedicarsi all’atletica. Praticò il salto in lungo e in alto. All’università provò a seguire le lezioni di lettere e passò quasi subito a fisica. Nel 1945 si laureò con una tesi su una variabile della famiglia delle Cefeidi. Per seguirne i cambiamenti di luminosità aveva lavorato all’osservatorio di Arcetri, sulle colline a sud di Firenze.",
  "Leggere gli spettri",
  "A Merate, nella sede lombarda dell’Osservatorio di Brera, si dedicò alla spettroscopia. Dalla posizione delle righe di uno spettro si può capire se una stella si avvicina o si allontana da chi la osserva. Hack studiò sistemi in cui due stelle girano una intorno all’altra e la materia può passare da una all’altra. Confrontò osservazioni compiute in tempi diversi per distinguere il movimento delle stelle da quello del gas che le circondava.",
  "Una scuola a Trieste",
  "Nel 1964 ottenne la cattedra di astronomia a Trieste e assunse la direzione dell’osservatorio. Cercò fondi per assumere ricercatori e favorì i soggiorni presso istituti stranieri. Quando i satelliti permisero di osservare la luce ultravioletta che l’atmosfera terrestre assorbe, il gruppo di Trieste era pronto a utilizzare i nuovi dati. Hack lasciò la direzione nel 1987 e continuò a insegnare.",
  "Il mestiere di spiegare",
  "Con Corrado Lamberti fondò la rivista L’Astronomia nel 1979. In libri, incontri pubblici e trasmissioni televisive raccontò come si arriva a conoscere la distanza e l’età degli astri. Intervenne anche nelle discussioni sulla laicità dello Stato, sui diritti civili e sul trattamento degli animali. Morì a Trieste a novantun anni."
 ],
 "related": [
  387
 ]
})
addProfile({
 "id": 520,
 "title": "Sandro Pertini",
 "source": [
  "Pertini, Sandro - Enciclopedia - Treccani",
  "https://www.treccani.it/enciclopedia/sandro-pertini/"
 ],
 "pic": [
  "https://commons.wikimedia.org/wiki/File:Sandro_Pertini.png",
  "https://upload.wikimedia.org/wikipedia/commons/a/ac/Sandro_Pertini.png"
 ],
 "date": "1896–1990",
 "tags": [
  0,
  5
 ],
 "summary": "Avvocato socialista e dirigente della Resistenza, fu presidente della Repubblica dal 1978 al 1985.",
 "body": "Nel novembre del 1980 Sandro Pertini visitò i paesi della Campania e della Basilicata devastati dal terremoto. Tornato a Roma, raccontò in televisione di aver visto persone scavare con le mani e chiese conto del ritardo dei soccorsi. Era il modo diretto in cui aveva scelto di interpretare la presidenza.",
 "sections": [
  "Dalle trincee all’esilio",
  "Nato a Stella, nell’entroterra di Savona, partecipò come ufficiale alla Prima guerra mondiale. Studiò diritto e scienze sociali e si impegnò nel movimento socialista. Dopo l’assassinio di Giacomo Matteotti intensificò la propaganda contro il fascismo. Nel 1926 aiutò Filippo Turati a lasciare clandestinamente l’Italia a bordo di un motoscafo diretto in Corsica. Rimase in Francia, dove per mantenersi lavorò anche come muratore.",
  "Il carcere e il confino",
  "Rientrato clandestinamente nel 1929, fu arrestato a Pisa e condannato dal Tribunale speciale. In carcere a Turi conobbe Antonio Gramsci. Quando la madre presentò una domanda di grazia a causa delle sue condizioni di salute, Pertini scrisse per dissociarsi dalla richiesta. Alle carceri seguirono gli anni del confino nelle isole, fino alla liberazione nell’estate del 1943.",
  "La lotta per la Liberazione",
  "Dopo l’armistizio partecipò alla difesa di Roma. Catturato insieme a Giuseppe Saragat, evase dal carcere di Regina Coeli nel gennaio del 1944 grazie a falsi ordini di scarcerazione preparati dai compagni. Raggiunse il Nord e rappresentò i socialisti nel Comitato di liberazione nazionale Alta Italia. A Milano fu tra gli organizzatori dell’insurrezione dell’aprile 1945.",
  "Dalla Camera al Quirinale",
  "Eletto alla Costituente, diresse il quotidiano Avanti! e presiedette la Camera per due legislature. Nel luglio del 1978, dopo le dimissioni di Giovanni Leone, il Parlamento lo elesse al Quirinale a larghissima maggioranza. Negli anni del terrorismo incontrò i familiari delle vittime e partecipò ai funerali degli agenti uccisi. Aprì il palazzo a migliaia di studenti. Concluso il mandato tornò in Senato come senatore di diritto e a vita."
 ],
 "related": [
  450,
  20
 ]
})
addProfile({
 "id": 521,
 "title": "Anna Maria Mozzoni",
 "source": [
  "Mozzoni, Anna Maria (Marianna) - Enciclopedia - Treccani",
  "https://www.treccani.it/enciclopedia/eol-mozzoni-anna-maria-marianna/"
 ],
 "pic": [
  "https://commons.wikimedia.org/wiki/File:Anna_Maria_Mozzoni.jpg",
  "https://upload.wikimedia.org/wikipedia/commons/9/91/Anna_Maria_Mozzoni.jpg"
 ],
 "date": "1837–1920",
 "tags": [
  5,
  0
 ],
 "summary": "Scrittrice e organizzatrice politica, portò davanti al Parlamento la richiesta del voto femminile.",
 "body": "Quando il Regno d’Italia si preparava a dare ai cittadini un unico codice civile, Anna Maria Mozzoni lesse il progetto dal punto di vista di una donna sposata. Poteva disporre dei propri beni, stipulare un contratto o presentarsi in giudizio senza il consenso del marito?",
 "sections": [
  "Una formazione fuori dalla scuola",
  "Nacque a Milano e trascorse parte dell’infanzia in un collegio per ragazze di famiglie nobili con pochi mezzi. Lasciato il collegio, continuò a studiare nella biblioteca di famiglia a Rescaldina. Lesse gli illuministi francesi e gli autori che discutevano delle origini della disuguaglianza. Seguì le vicende del Risorgimento, ma osservò che la partecipazione delle donne alla causa nazionale aveva avuto scarse conseguenze sulla loro condizione giuridica.",
  "La battaglia sul codice",
  "Nel 1864 pubblicò La donna e i suoi rapporti sociali. L’anno seguente dedicò un altro scritto al progetto del codice civile italiano. Contestava in particolare l’autorizzazione maritale, che subordinava al consenso del marito una serie di atti patrimoniali della moglie. Il codice entrò in vigore con quella disposizione. Mozzoni continuò la discussione sui giornali, collaborando con La Donna, la rivista fondata e diretta da Gualberta Alaide Beccari.",
  "La petizione del 1877",
  "Tradusse in italiano il saggio di John Stuart Mill sulla subordinazione delle donne. Tenne conferenze, insegnò e promosse una petizione alla Camera per il voto politico femminile. Se le donne pagavano le imposte e rispondevano davanti alla legge, sosteneva, dovevano avere voce nella scelta di chi fissava quelle imposte e scriveva quelle leggi. A Milano contribuì a fondare la Lega promotrice degli interessi femminili.",
  "Il confronto con le socialiste",
  "Partecipò alle iniziative del movimento operaio e discusse con Anna Kuliscioff sulle leggi speciali per le lavoratrici. Temeva che vietare alle sole donne determinati impieghi finisse per renderle economicamente dipendenti. Tornò a chiedere il suffragio con una nuova petizione nel 1906. Morì a Roma nel 1920, un anno dopo l’abolizione dell’autorizzazione maritale e un quarto di secolo prima del riconoscimento del voto."
 ],
 "related": [
  189,
  346
 ]
})
addProfile({
 "id": 522,
 "title": "Federico Fellini",
 "source": [
  "Fellini, Federico - Enciclopedia - Treccani",
  "https://www.treccani.it/enciclopedia/federico-fellini/"
 ],
 "pic": [
  "https://commons.wikimedia.org/wiki/File:Federico_Fellini_NYWTS.jpg",
  "https://upload.wikimedia.org/wikipedia/commons/7/70/Federico_Fellini_NYWTS.jpg"
 ],
 "date": "1920–1993",
 "tags": [
  3
 ],
 "summary": "Regista e sceneggiatore, trasformò ricordi di provincia, cronaca romana e sogni in racconti per il cinema.",
 "body": "Prima di girare un film Federico Fellini disegnava facce. Su fogli di carta tracciava profili, cappelli, abiti e proporzioni del corpo. A volte cercava poi per mesi una persona che somigliasse alla figura immaginata, affidandole una parte anche se non aveva mai recitato.",
 "sections": [
  "Il mestiere di inventare battute",
  "Cresciuto a Rimini, da ragazzo disegnava caricature e frequentava il cinema Fulgor. Nel 1939 si trasferì a Roma e cominciò a collaborare con il settimanale umoristico Marc’Aurelio. Scrisse anche per la radio, dove conobbe l’attrice Giulietta Masina. Si sposarono nel 1943. Alla fine della guerra Roberto Rossellini gli chiese di partecipare alla sceneggiatura di Roma città aperta. Con lui lavorò anche a Paisà, seguendo la troupe attraverso l’Italia da poco liberata.",
  "Dalla provincia alla strada",
  "Dopo Luci del varietà, diretto insieme ad Alberto Lattuada, Fellini firmò da solo Lo sceicco bianco. Nei Vitelloni raccontò un gruppo di amici incapaci di lasciare una città di mare fuori stagione. Per La strada affidò a Masina il personaggio di Gelsomina, venduta dalla madre a un artista girovago. Il film vinse l’Oscar, come accadde poco dopo a Le notti di Cabiria, ancora con Masina protagonista.",
  "Un regista che non sa cosa girare",
  "Nella Dolce vita un giornalista interpretato da Marcello Mastroianni attraversa le feste e gli incontri della Roma del boom. Nel 1960 il film vinse la Palma d’oro a Cannes. Tre anni dopo Mastroianni tornò in 8½ nella parte di un regista che ha già fatto costruire una scenografia enorme ma non sa più quale film realizzare.",
  "Ricostruire il passato",
  "Negli studi di Cinecittà Fellini ricreò perfino il mare con grandi teli mossi dai tecnici. In Amarcord, scritto con Tonino Guerra, tornò alla provincia romagnola degli anni del fascismo attraverso una successione di episodi comici e inquietanti. Nel 1993 ricevette a Los Angeles l’Oscar alla carriera. Morì a Roma nell’ottobre dello stesso anno."
 ],
 "related": [
  282
 ]
})
addProfile({
 "id": 523,
 "title": "Giuseppe Mazzini",
 "source": [
  "Mazzini, Giuseppe - Enciclopedia - Treccani",
  "https://www.treccani.it/enciclopedia/giuseppe-mazzini_%28Il-Contributo-italiano-alla-storia-del-Pensiero%3A-Filosofia%29/"
 ],
 "pic": [
  "https://commons.wikimedia.org/wiki/File:Giuseppe_mazzini_1.jpg",
  "https://upload.wikimedia.org/wikipedia/commons/f/f7/Giuseppe_mazzini_1.jpg"
 ],
 "date": "1805–1872",
 "tags": [
  0
 ],
 "summary": "Esule e organizzatore repubblicano, sostenne l’unità italiana attraverso giornali, associazioni e tentativi di insurrezione.",
 "body": "Giuseppe Mazzini passò gran parte della sua vita lontano dall’Italia. Da Marsiglia, dalla Svizzera e da Londra tenne insieme una rete di corrispondenti che si scambiavano lettere, raccoglievano denaro e cercavano di far entrare nella penisola giornali proibiti dai governi.",
 "sections": [
  "La Giovine Italia",
  "Figlio di un medico genovese, si laureò in legge e scrisse di letteratura. Aderì alla Carboneria e fu arrestato nel 1830. Dopo alcuni mesi nella fortezza di Savona scelse l’esilio. A Marsiglia fondò nel 1831 la Giovine Italia. Chi entrava nell’associazione si impegnava per una repubblica unitaria e indipendente. Mazzini voleva che lo scopo fosse noto anche a chi restava fuori dall’organizzazione, perché un’insurrezione avrebbe avuto successo solo con il sostegno della popolazione.",
  "Le sconfitte e la scuola di Londra",
  "La polizia scoprì i preparativi di una rivolta in Piemonte e nel 1834 fallì una spedizione in Savoia. Mazzini cercò di coordinare i rivoluzionari di diversi paesi nella Giovine Europa. A Londra conobbe le condizioni dei bambini italiani che si guadagnavano da vivere suonando per strada. Aprì per loro una scuola gratuita dove la sera si insegnavano lettura, aritmetica e storia.",
  "I mesi della Repubblica romana",
  "Nel 1849 fu eletto triumviro a Roma insieme ad Aurelio Saffi e Carlo Armellini. Il governo dovette organizzare la difesa della città contro l’esercito francese inviato a restaurare il potere del papa. Mentre i soldati entravano in città, l’assemblea portava a termine una costituzione che affermava la sovranità popolare e la libertà religiosa.",
  "Un repubblicano nel Regno",
  "Tornato in esilio, pubblicò per gli operai italiani i Doveri dell’uomo. Accolse l’unificazione sotto i Savoia come un risultato incompleto e rifiutò di giurare fedeltà alla monarchia per sedere alla Camera. Nel 1870 fu arrestato mentre cercava di raggiungere la Sicilia per un nuovo tentativo repubblicano. Morì due anni dopo a Pisa, ospite di amici sotto falso nome."
 ],
 "related": [
  42,
  0
 ]
})
addProfile({
 "id": 524,
 "title": "Vittorio Emanuele II",
 "source": [
  "VITTORIO EMANUELE II di Savoia, re d’Italia - Enciclopedia - Treccani",
  "https://www.treccani.it/enciclopedia/vittorio-emanuele-ii-di-savoia-re-d-italia_%28Dizionario-Biografico%29/"
 ],
 "pic": [
  "https://commons.wikimedia.org/wiki/File:Vittorio_Emanuele_II.jpg",
  "https://upload.wikimedia.org/wikipedia/commons/0/0f/Vittorio_Emanuele_II.jpg"
 ],
 "credit": "wvllvam · CC BY 2.0",
 "date": "1820–1878",
 "tags": [
  0,
  6
 ],
 "summary": "Ultimo re di Sardegna e primo re d’Italia, regnò durante le guerre di indipendenza e il trasferimento della capitale a Roma.",
 "body": "Il numero che Vittorio Emanuele conservò nel 1861 racconta una scelta politica. Primo sovrano del nuovo Regno d’Italia, continuò a chiamarsi secondo come sul trono di Sardegna. Con la dinastia passarono al nuovo Stato lo Statuto e gran parte delle istituzioni piemontesi.",
 "sections": [
  "Il trono dopo una sconfitta",
  "Figlio di Carlo Alberto e di Maria Teresa di Toscana, ricevette un’educazione militare e combatté nella guerra del 1848. Nel marzo del 1849 il padre abdicò dopo la sconfitta di Novara. Il nuovo re incontrò il maresciallo austriaco Radetzky per discutere l’armistizio. Mantenne in vigore lo Statuto e sciolse la Camera che ostacolava la pace, invitando gli elettori con il proclama di Moncalieri a scegliere deputati disposti ad approvarla.",
  "Il difficile rapporto con Cavour",
  "Nel 1852 affidò il governo a Camillo di Cavour. I due si scontrarono sulle leggi relative agli ordini religiosi e sulla conduzione della politica estera. Nel 1859 l’alleanza con la Francia consentì di battere gli austriaci in Lombardia. Quando Napoleone III decise di fermarsi a Villafranca, il re accettò i preliminari di pace e Cavour si dimise per protesta.",
  "L’incontro con Garibaldi",
  "Nel 1860 Vittorio Emanuele guidò verso sud l’esercito che aveva attraversato le Marche e l’Umbria pontificie. In ottobre incontrò Garibaldi nei pressi di Teano e ricevette il riconoscimento del comandante che aveva conquistato la Sicilia e Napoli. Il 17 marzo 1861 promulgò la legge che gli attribuiva il titolo di re d’Italia.",
  "Tre capitali",
  "Da Torino la corte si trasferì a Firenze. Nel 1866 l’alleanza con la Prussia consentì di acquisire il Veneto, malgrado le sconfitte di Custoza e Lissa. Dopo la presa di Roma nel settembre del 1870 il sovrano entrò in città in occasione di una grave piena del Tevere. Il Quirinale divenne la residenza della monarchia. Alla morte, nel gennaio del 1878, fu sepolto nel Pantheon."
 ],
 "related": [
  0,
  8
 ]
})
addProfile({
 "id": 525,
 "title": "Francesco Crispi",
 "source": [
  "Crispi, Francesco - Enciclopedia - Treccani",
  "https://www.treccani.it/enciclopedia/francesco-crispi_%28L%27Unificazione%29/"
 ],
 "pic": [
  "https://commons.wikimedia.org/wiki/File:Portrait_of_Francesco_Crispi%2C_1900_circa.jpg",
  "https://upload.wikimedia.org/wikipedia/commons/f/f8/Portrait_of_Francesco_Crispi%2C_1900_circa.jpg"
 ],
 "date": "1818–1901",
 "tags": [
  0
 ],
 "summary": "Organizzatore della spedizione dei Mille, da presidente del Consiglio promosse riforme amministrative, repressioni interne ed espansione coloniale.",
 "body": "Francesco Crispi contribuì a far cadere il governo dei Borbone in Sicilia. Poco più di trent’anni dopo, alla guida del governo italiano, mandò l’esercito a sciogliere le organizzazioni di lavoratori che chiedevano nell’isola nuovi contratti agrari e imposte meno gravose.",
 "sections": [
  "La rivoluzione siciliana",
  "Nacque a Ribera in una famiglia di origine albanese. Studiò diritto a Palermo ed esercitò la professione di avvocato a Napoli. Durante la rivoluzione siciliana del 1848 partecipò ai lavori del Parlamento dell’isola. La restaurazione borbonica lo costrinse a una lunga serie di spostamenti tra Piemonte, Malta, Londra e Parigi. Frequentò Giuseppe Mazzini e costruì rapporti con altri esuli impegnati a preparare una nuova insurrezione.",
  "Con i Mille",
  "Nel 1859 percorse clandestinamente la Sicilia per prendere contatto con i comitati locali. Insieme a Rosolino Pilo insistette perché Garibaldi intervenisse nell’isola. Partì da Quarto con i volontari e dopo lo sbarco a Marsala organizzò l’amministrazione del governo garibaldino. Avrebbe voluto rimandare l’annessione al Piemonte fino a quando la spedizione avesse raggiunto Roma. Eletto deputato, abbandonò poi il programma repubblicano e accettò la monarchia come garanzia di unità.",
  "La riforma dei comuni",
  "Presidente della Camera e ministro dell’Interno, nel 1887 succedette ad Agostino Depretis alla guida del governo. Una riforma ampliò il numero degli elettori amministrativi e consentì ai consigli dei centri maggiori di eleggere il sindaco. Sotto il suo governo entrò in vigore il codice penale preparato da Giuseppe Zanardelli, che aboliva la pena capitale per i reati comuni.",
  "Lo stato d’assedio e Adua",
  "Tornato al potere alla fine del 1893, dichiarò lo stato d’assedio in Sicilia e fece arrestare i dirigenti dei Fasci siciliani. In Africa orientale volle imporre il protettorato italiano all’Etiopia di Menelik. Il primo marzo del 1896 la sconfitta dell’esercito italiano ad Adua provocò proteste in molte città. Crispi lasciò definitivamente il governo e morì a Napoli cinque anni dopo."
 ],
 "related": [
  42,
  155
 ]
})
addProfile({
 "id": 526,
 "title": "Giovanni Giolitti",
 "source": [
  "Giolitti, Giovanni - Enciclopedia - Treccani",
  "https://www.treccani.it/enciclopedia/giovanni-giolitti/"
 ],
 "pic": [
  "https://commons.wikimedia.org/wiki/File:Giovanni_Giolitti%2C_ministro_del_Tesoro.jpg",
  "https://upload.wikimedia.org/wikipedia/commons/5/5c/Giovanni_Giolitti%2C_ministro_del_Tesoro.jpg"
 ],
 "date": "1842–1928",
 "tags": [
  0
 ],
 "summary": "Funzionario e cinque volte presidente del Consiglio, cercò di integrare nel sistema liberale le nuove organizzazioni di massa.",
 "body": "Per Giovanni Giolitti una controversia sulla paga tra un proprietario e i suoi braccianti poneva prima di tutto una domanda sul ruolo del prefetto. Se questi mandava i soldati a sostituire gli scioperanti, lo Stato finiva per decidere quanto doveva costare il lavoro.",
 "sections": [
  "Dai conti pubblici alla politica",
  "Nato a Mondovì, si laureò in legge a Torino e fece carriera nell’amministrazione del nuovo Regno. Lavorò al ministero delle Finanze e alla Corte dei conti prima di essere eletto deputato nel 1882. Nel 1892 formò il suo primo governo. Lo scandalo della Banca Romana, che aveva emesso biglietti oltre i limiti consentiti e finanziato uomini politici, lo costrinse alle dimissioni l’anno successivo.",
  "Gli scioperi e le riforme",
  "Nel 1901 tornò al ministero dell’Interno con Giuseppe Zanardelli. Sostenne che le autorità dovessero garantire l’ordine lasciando spazio alla contrattazione. Da presidente del Consiglio cercò la collaborazione dei socialisti riformisti. Durante i suoi governi lo Stato assunse la gestione delle principali ferrovie e istituì un ente pubblico per le assicurazioni sulla vita. Nel Mezzogiorno il ricorso alle pressioni dei prefetti nelle elezioni gli procurò dure accuse da parte di Gaetano Salvemini.",
  "La Libia e il voto",
  "Nel 1911 decise di attaccare l’Impero ottomano per conquistare la Libia. La guerra proseguì contro la resistenza locale anche dopo l’accordo di pace. Intanto la riforma elettorale del 1912 estese il voto anche agli uomini analfabeti che avevano compiuto trent’anni. Alla vigilia delle elezioni molti candidati liberali cercarono l’appoggio delle organizzazioni cattoliche.",
  "La crisi dello Stato liberale",
  "Contrario all’intervento nella Prima guerra mondiale, Giolitti tornò al governo nel 1920. Favorì un accordo durante l’occupazione delle fabbriche e impose a D’Annunzio di lasciare Fiume. Nel 1921 accolse candidati fascisti nei blocchi elettorali liberali, convinto di poterli assorbire nel sistema parlamentare. Dopo un iniziale sostegno a Mussolini passò all’opposizione. Morì a Cavour nel 1928."
 ],
 "related": [
  14,
  200
 ]
})
addProfile({
 "id": 527,
 "title": "Benito Mussolini",
 "source": [
  "Mussolini, Benito - Enciclopedia - Treccani",
  "https://www.treccani.it/enciclopedia/benito-mussolini_%28Enciclopedia-dei-ragazzi%29/"
 ],
 "pic": [
  "https://commons.wikimedia.org/wiki/File:Benito_Mussolini_Portrait.jpg",
  "https://upload.wikimedia.org/wikipedia/commons/1/17/Benito_Mussolini_Portrait.jpg"
 ],
 "date": "1883–1945",
 "tags": [
  0
 ],
 "summary": "Fondatore del fascismo, instaurò la dittatura, guidò l’espansione coloniale e portò l’Italia in guerra al fianco della Germania nazista.",
 "body": "Benito Mussolini cominciò la carriera politica dirigendo giornali che attaccavano la monarchia e la guerra. Nell’ottobre del 1922 ricevette dal re l’incarico di formare un governo mentre le squadre armate del movimento che aveva fondato occupavano edifici pubblici e si dirigevano verso Roma.",
 "sections": [
  "La rottura con il socialismo",
  "Nato a Predappio, figlio di un fabbro e di una maestra, insegnò per breve tempo e visse da emigrato in Svizzera. Militò nel Partito socialista e nel 1912 divenne direttore dell’Avanti! Allo scoppio della guerra europea passò dalla neutralità alla propaganda per l’intervento. Espulso dal partito, fondò Il Popolo d’Italia e combatté al fronte. Nel 1919 riunì a Milano i Fasci italiani di combattimento.",
  "La distruzione delle libertà",
  "Le spedizioni punitive fasciste devastarono cooperative, municipi e sedi sindacali, spesso con il sostegno degli agrari e la tolleranza delle autorità. Dopo la marcia su Roma Mussolini guidò un governo di coalizione. Superò la crisi seguita all’assassinio di Giacomo Matteotti e tra il 1925 e il 1926 soppresse la libertà di stampa, sciolse i partiti avversari e istituì un tribunale speciale. Nel 1929 concluse i Patti lateranensi con la Santa Sede.",
  "Impero e persecuzione",
  "Ordinò la conquista dell’Etiopia e autorizzò l’uso di aggressivi chimici. Intervenne nella guerra civile spagnola a sostegno di Franco e strinse l’alleanza con Hitler. Nel 1938 il regime impose leggi antiebraiche che esclusero studenti e insegnanti dalle scuole e privarono migliaia di persone del lavoro e dei diritti.",
  "La guerra e Salò",
  "Il 10 giugno 1940 dichiarò guerra a Francia e Gran Bretagna. Dopo le sconfitte militari e lo sbarco alleato in Sicilia, il re lo fece arrestare il 25 luglio 1943. Liberato dai tedeschi, guidò la Repubblica sociale italiana, che collaborò alle deportazioni e alla repressione antipartigiana. Catturato sul lago di Como mentre cercava di fuggire, fu fucilato dai partigiani il 28 aprile 1945."
 ],
 "related": [
  16,
  18,
  56
 ]
})
addProfile({
 "id": 528,
 "title": "Alcide De Gasperi",
 "source": [
  "De Gasperi, Alcide - Enciclopedia - Treccani",
  "https://www.treccani.it/enciclopedia/alcide-de-gasperi_%28Enciclopedia-dei-ragazzi%29/"
 ],
 "pic": [
  "https://commons.wikimedia.org/wiki/File:Alcide_De_Gasperi_frontale.jpg",
  "https://upload.wikimedia.org/wikipedia/commons/4/45/Alcide_De_Gasperi_frontale.jpg"
 ],
 "date": "1881–1954",
 "tags": [
  0
 ],
 "summary": "Dirigente del cattolicesimo politico trentino, guidò otto governi negli anni della ricostruzione e promosse l’integrazione europea.",
 "body": "Alcide De Gasperi imparò il mestiere di parlamentare a Vienna. Quando nacque a Pieve Tesino, il Trentino apparteneva all’Impero austro-ungarico. Per difendere gli interessi dei suoi elettori di lingua italiana doveva trovare alleati tra deputati che parlavano lingue diverse e rappresentavano altre nazionalità.",
 "sections": [
  "Da Vienna a Roma",
  "Studiò lettere a Vienna e diresse il giornale cattolico Il Trentino. Eletto al Parlamento imperiale nel 1911, durante la guerra si occupò delle famiglie evacuate dalle zone del fronte. Dopo l’annessione del Trentino all’Italia entrò nel Partito popolare di Luigi Sturzo e nel 1921 fu eletto alla Camera. Assunse la segreteria del partito durante la crisi seguita all’assassinio di Matteotti.",
  "Gli anni della Biblioteca Vaticana",
  "Privato del mandato parlamentare, nel 1927 fu arrestato mentre cercava di lasciare il paese. Dopo il carcere trovò impiego nella Biblioteca Apostolica Vaticana. Per anni lavorò alla catalogazione dei libri e seguì la politica internazionale attraverso le riviste. Durante la guerra riprese contatto con esponenti del cattolicesimo antifascista e preparò un programma per la futura Democrazia cristiana.",
  "Il passaggio alla Repubblica",
  "Nel dicembre del 1945 divenne presidente del Consiglio. Guidò il governo durante il referendum istituzionale e rappresentò un paese sconfitto alla conferenza di pace di Parigi. Con il ministro austriaco Karl Gruber negoziò garanzie per la popolazione di lingua tedesca dell’Alto Adige. Nel 1947 formò un governo senza comunisti e socialisti. La vittoria democristiana del 18 aprile 1948 consolidò la sua maggioranza.",
  "Una politica europea",
  "Sostenne l’adesione italiana al Patto atlantico e alla Comunità europea del carbone e dell’acciaio. Con Robert Schuman e Konrad Adenauer cercò di affidare a istituzioni comuni il controllo di risorse decisive per la guerra. Lasciò il governo nel 1953. Fino alla morte, avvenuta in Trentino l’estate seguente, lavorò al progetto di una difesa europea collegata a un’autorità politica eletta. Il Parlamento francese respinse il trattato pochi giorni dopo la sua scomparsa."
 ],
 "related": [
  21,
  22
 ]
})
addProfile({
 "id": 529,
 "title": "Nilde Iotti",
 "source": [
  "Iòtti, Nilde - Enciclopedia - Treccani",
  "https://www.treccani.it/enciclopedia/nilde-iotti/"
 ],
 "pic": [
  "https://commons.wikimedia.org/wiki/File:Nilde_Iotti.png",
  "https://upload.wikimedia.org/wikipedia/commons/2/25/Nilde_Iotti.png"
 ],
 "date": "1920–1999",
 "tags": [
  0,
  5
 ],
 "summary": "Deputata alla Costituente e prima donna alla presidenza della Camera, contribuì alla riforma del diritto di famiglia.",
 "body": "Quando nel giugno del 1979 Nilde Iotti salì al banco della presidenza di Montecitorio, conosceva l’aula da più di trent’anni. Vi era entrata a ventisei anni, una delle ventuno donne elette per scrivere la Costituzione della Repubblica italiana.",
 "sections": [
  "La formazione a Reggio Emilia",
  "Il padre ferroviere, socialista, perse il lavoro durante il fascismo. Dopo la sua morte la madre fece grandi sacrifici per permettere alla figlia di continuare gli studi. Iotti si laureò in lettere all’Università Cattolica di Milano e tornò a insegnare nella sua provincia. Durante l’occupazione tedesca partecipò ai Gruppi di difesa della donna, che raccoglievano aiuti per le famiglie e organizzavano il sostegno alla Resistenza.",
  "La famiglia alla Costituente",
  "Eletta nelle liste del Partito comunista nel giugno del 1946, entrò nella Commissione dei Settantacinque incaricata di preparare il progetto costituzionale. Come relatrice sulla famiglia sostenne che il matrimonio dovesse riconoscere la parità morale e giuridica tra i coniugi. Nello stesso periodo iniziò la relazione con Palmiro Togliatti, già sposato. La loro scelta di vivere insieme incontrò resistenze anche tra i dirigenti comunisti.",
  "Cambiare il codice civile",
  "Per rendere effettivi i principi costituzionali occorreva modificare le norme che attribuivano al marito la direzione della vita familiare. Da deputata Iotti lavorò alle proposte di riforma e difese la legge sul divorzio nella campagna referendaria del 1974. L’anno seguente il Parlamento approvò la riforma del diritto di famiglia. I coniugi avrebbero concordato insieme la residenza e le decisioni riguardanti i figli.",
  "Tredici anni alla presidenza",
  "Confermata per tre legislature consecutive, guidò i lavori della Camera fino al 1992. Dovette conciliare il diritto delle minoranze a intervenire con la necessità di arrivare al voto anche davanti a migliaia di emendamenti. In seguito presiedette la commissione bicamerale per le riforme istituzionali. Lasciò il seggio per motivi di salute nel novembre del 1999, poche settimane prima di morire."
 ],
 "related": [
  22,
  27
 ]
})
addProfile({
 "id": 530,
 "title": "Luigi Einaudi",
 "source": [
  "Einaudi, Luigi - Enciclopedia - Treccani",
  "https://www.treccani.it/enciclopedia/luigi-einaudi_%28Il-Contributo-italiano-alla-storia-del-Pensiero%3A-Economia%29/"
 ],
 "pic": [
  "https://commons.wikimedia.org/wiki/File:Luigi_Einaudi_1948_portrait.jpg",
  "https://upload.wikimedia.org/wikipedia/commons/6/60/Luigi_Einaudi_1948_portrait.jpg"
 ],
 "date": "1874–1961",
 "tags": [
  4,
  0
 ],
 "summary": "Economista, governatore della Banca d’Italia e presidente della Repubblica, intervenne nelle scelte monetarie del dopoguerra.",
 "body": "Nella casa di Dogliani Luigi Einaudi conservava libri di economia e registri della sua azienda agricola. Seguiva il costo di un impianto di viti con la stessa attenzione con cui leggeva un bilancio dello Stato. Da entrambi ricavava esempi per le lezioni e gli articoli di giornale.",
 "sections": [
  "Il professore e il lettore",
  "Nato a Carrù, studiò legge a Torino e cominciò giovanissimo a scrivere sulla stampa piemontese. Insegnò scienza delle finanze a Torino e alla Bocconi di Milano. Sulle pagine del Corriere della Sera spiegava a chi risparmiava una parte dello stipendio come un dazio sul grano o una nuova imposta potessero cambiare i conti di casa. Nel 1919 fu nominato senatore del Regno.",
  "Il dissenso e l’esilio",
  "Dopo aver guardato con favore ad alcuni provvedimenti economici del primo governo Mussolini, prese posizione contro la dittatura. Firmò nel 1925 il manifesto degli intellettuali antifascisti promosso da Benedetto Croce. Continuò a insegnare e a dirigere riviste scientifiche. Dopo l’armistizio del settembre 1943 si rifugiò in Svizzera, dove tenne corsi per gli studenti italiani internati e riprese a scrivere sul federalismo europeo.",
  "Fermare l’inflazione",
  "Nel 1945 divenne governatore della Banca d’Italia. Due anni più tardi entrò nel governo De Gasperi come ministro del Bilancio. I prezzi salivano rapidamente e le imprese prendevano denaro a prestito anche per accumulare merci in attesa di rivenderle. Le nuove regole sulle riserve bancarie limitarono il credito. L’inflazione rallentò, ma diverse aziende incontrarono difficoltà a finanziarsi.",
  "Le lettere del presidente",
  "Eletto al Quirinale nel maggio del 1948, esaminò con particolare cura le leggi che aumentavano la spesa senza indicare come pagarla. Scrisse ai ministri per chiedere chiarimenti e proporre correzioni prima che i provvedimenti fossero definitivi. Raccolse parte di queste osservazioni nello Scrittoio del Presidente. Terminato il mandato nel 1955, tornò in Senato e pubblicò le riflessioni delle Prediche inutili."
 ],
 "related": [
  21,
  37
 ]
})
addProfile({
 "id": 531,
 "title": "Altiero Spinelli",
 "source": [
  "Spinèlli, Altiero - Enciclopedia - Treccani",
  "https://www.treccani.it/enciclopedia/altiero-spinelli/"
 ],
 "pic": [
  "https://commons.wikimedia.org/wiki/File:Altiero_Spinelli2.jpg",
  "https://upload.wikimedia.org/wikipedia/commons/e/e8/Altiero_Spinelli2.jpg"
 ],
 "date": "1907–1986",
 "tags": [
  0
 ],
 "summary": "Autore con Ernesto Rossi del Manifesto di Ventotene, tentò di dare all’Europa una costituzione federale.",
 "body": "Altiero Spinelli trascorse quasi tutta la giovinezza nelle carceri e nelle isole di confino del fascismo. Quando nel 1943 poté tornare a circolare liberamente in Italia aveva trentasei anni e un progetto politico che avrebbe occupato il resto della sua vita.",
 "sections": [
  "La rottura con il partito",
  "Nato a Roma, aderì da adolescente alla gioventù comunista e lavorò nell’organizzazione clandestina del partito. Arrestato a Milano nel 1927, fu condannato dal Tribunale speciale a più di sedici anni di carcere. Lesse storia, filosofia e testi di politica nelle diverse lingue che studiava in cella. Durante il confino a Ponza il dissenso sui processi di Mosca e sulla politica di Stalin portò alla sua espulsione dal Partito comunista.",
  "Il progetto di Ventotene",
  "Trasferito a Ventotene, discusse con Ernesto Rossi ed Eugenio Colorni le cause delle guerre europee. Attraverso Rossi conobbe gli scritti dei federalisti britannici. Nel 1941 Spinelli e Rossi stesero un manifesto che proponeva di affidare a un potere europeo la difesa e altre competenze degli Stati nazionali. Ursula Hirschmann e Ada Rossi contribuirono a portare clandestinamente il testo fuori dall’isola.",
  "Dai movimenti alle istituzioni",
  "Nell’agosto del 1943 a Milano partecipò alla fondazione del Movimento federalista europeo. Lavorò con Alcide De Gasperi perché il progetto di un esercito comune fosse accompagnato da istituzioni politiche responsabili davanti ai cittadini. Il fallimento del trattato nel 1954 lo spinse a cercare altre strade. Fondò a Roma l’Istituto affari internazionali e nel 1970 entrò nella Commissione europea.",
  "Il Club del Coccodrillo",
  "Da parlamentare europeo invitò alcuni colleghi a cena in un ristorante di Strasburgo chiamato Au Crocodile. Da quelle riunioni nacque la proposta di far scrivere al Parlamento un nuovo trattato. Nel febbraio del 1984 l’assemblea approvò a larga maggioranza il progetto di Unione europea. I governi ne accolsero soltanto alcune idee. Spinelli morì a Roma nel 1986 mentre proseguiva la discussione sui poteri del Parlamento."
 ],
 "related": [
  315,
  23
 ]
})
addProfile({
 "id": 532,
 "title": "Guglielmo Marconi",
 "source": [
  "Marconi, Guglielmo - Enciclopedia - Treccani",
  "https://www.treccani.it/enciclopedia/guglielmo-marconi_%28Il-Contributo-italiano-alla-storia-del-Pensiero%3A-Scienze%29/"
 ],
 "pic": [
  "https://commons.wikimedia.org/wiki/File:Portrait_of_Guglielmo_Marconi.jpg",
  "https://upload.wikimedia.org/wikipedia/commons/f/f1/Portrait_of_Guglielmo_Marconi.jpg"
 ],
 "date": "1874–1937",
 "tags": [
  1,
  4
 ],
 "summary": "Inventore e imprenditore della telegrafia senza fili, costruì una rete di comunicazioni che raggiunse le navi in mare aperto.",
 "body": "Il primo problema che Guglielmo Marconi volle risolvere era capire se un impulso elettrico potesse raggiungere un ricevitore posto dietro un ostacolo. Nella tenuta di famiglia a Pontecchio fece portare il ricevitore oltre una collina, fuori dalla vista di chi azionava il trasmettitore.",
 "sections": [
  "Gli esperimenti e il brevetto",
  "Nato a Bologna da padre italiano e madre irlandese, studiò soprattutto con insegnanti privati. Conosceva gli esperimenti di Heinrich Hertz sulle onde elettromagnetiche. Nel 1895 provò diverse disposizioni di antenne e collegamenti a terra per aumentare la distanza alla quale si poteva distinguere un segnale. Nel 1896 partì per la Gran Bretagna, dove la madre aveva parenti e dove ottenne l’appoggio di William Preece, ingegnere delle poste britanniche. Depositò una domanda di brevetto e organizzò dimostrazioni pubbliche.",
  "Le stazioni sulle coste",
  "Con l’aiuto di investitori fondò una società per costruire apparati e gestire le stazioni. Nel 1899 stabilì un collegamento attraverso la Manica. Le compagnie di navigazione potevano ora ricevere notizie da una nave dopo che questa aveva lasciato il porto. Perché la comunicazione funzionasse occorrevano operatori capaci di distinguere i segnali Morse in mezzo ai disturbi e stazioni costiere sempre in ascolto.",
  "La prova dell’Atlantico",
  "Nel dicembre del 1901 a Terranova Marconi riferì di aver udito i tre punti della lettera S inviati dalla Cornovaglia. La ricezione, affidata al suo orecchio, fu discussa. Le prove successive su navi in movimento permisero di documentare collegamenti a distanze crescenti. Nel 1909 condivise con Karl Ferdinand Braun il Nobel per la fisica.",
  "Gli ultimi esperimenti",
  "Dallo yacht Elettra studiò la trasmissione con onde corte e antenne direzionali, che permettevano di concentrare il segnale verso una destinazione. Senatore dal 1914, aderì al fascismo e accettò importanti cariche culturali dal regime. Presiedette il Consiglio nazionale delle ricerche e l’Accademia d’Italia. Nel 1931 inaugurò con Pio XI la Radio Vaticana. Morì a Roma sei anni più tardi."
 ],
 "related": [
  159
 ]
})
addProfile({
 "id": 533,
 "title": "Camillo Golgi",
 "source": [
  "Golgi, Camillo - Enciclopedia - Treccani",
  "https://www.treccani.it/enciclopedia/camillo-golgi_%28Il-Contributo-italiano-alla-storia-del-Pensiero%3A-Scienze%29/"
 ],
 "pic": [
  "https://commons.wikimedia.org/wiki/File:Camillo_Golgi.jpg",
  "https://upload.wikimedia.org/wikipedia/commons/5/5f/Camillo_Golgi.jpg"
 ],
 "date": "1843–1926",
 "tags": [
  1
 ],
 "summary": "Medico e istologo, ideò un metodo per osservare cellule nervose intere e studiò il ciclo della malaria.",
 "body": "Una fettina di cervello al microscopio presentava ai medici dell’Ottocento un intrico di filamenti. Camillo Golgi trovò il modo di far apparire scure soltanto alcune cellule in mezzo alle altre. Poteva così seguirne le ramificazioni per una distanza che prima sembrava fuori portata.",
 "sections": [
  "Un laboratorio in cucina",
  "Nacque a Corteno in Val Camonica, dove il padre era medico. Si laureò a Pavia e lavorò con il patologo Giulio Bizzozero, che lo avvicinò alle tecniche di osservazione dei tessuti. Nel 1872 accettò un posto di medico presso la Pia Casa degli Incurabili di Abbiategrasso. L’ospedale gli garantiva uno stipendio ma non disponeva di un laboratorio adatto alle sue ricerche. Sistemò gli strumenti nella cucina del suo alloggio.",
  "La reazione nera",
  "Nel 1873 descrisse il risultato ottenuto trattando il tessuto nervoso con bicromato di potassio e nitrato d’argento. Il deposito scuro disegnava il corpo delle cellule e i loro prolungamenti più sottili. Tornato all’università studiò con questo metodo il cervelletto e altre regioni del sistema nervoso. A Pavia riunì intorno a sé una scuola di ricercatori e ricoprì anche la carica di rettore.",
  "La febbre e il parassita",
  "Lavorando all’ospedale di Pavia osservò al microscopio il sangue di persone colpite dalla malaria in diversi momenti della malattia. Mise in relazione gli accessi di febbre con le fasi di moltiplicazione dei parassiti nei globuli rossi. Mostrò che la diversa durata di questi cicli spiegava perché in alcuni pazienti la febbre tornasse ogni due giorni e in altri ogni tre.",
  "Due letture delle stesse immagini",
  "Nel 1898 descrisse nella cellula una struttura che oggi porta il suo nome, l’apparato di Golgi. Nel 1906 condivise il Nobel per la medicina con Santiago Ramón y Cajal. Lo spagnolo aveva usato la reazione nera per sostenere che i neuroni erano cellule distinte. Golgi continuò invece a difendere l’idea che i loro prolungamenti formassero una rete continua. Morì a Pavia nel 1926."
 ],
 "related": [
  185
 ]
})
addProfile({
 "id": 534,
 "title": "Emilio Segrè",
 "source": [
  "Segre, Emilio - Enciclopedia - Treccani",
  "https://www.treccani.it/enciclopedia/emilio-segre_%28Il-Contributo-italiano-alla-storia-del-Pensiero%3A-Scienze%29/"
 ],
 "pic": [
  "https://commons.wikimedia.org/wiki/File:Segre.jpg",
  "https://upload.wikimedia.org/wikipedia/commons/4/41/Segre.jpg"
 ],
 "date": "1905–1989",
 "tags": [
  1
 ],
 "summary": "Fisico italiano naturalizzato statunitense, partecipò alla scoperta del tecnezio e dell’antiprotone.",
 "body": "A Palermo Emilio Segrè ricevette dalla California un sottile pezzo di metallo che in un laboratorio di fisica era ormai materiale di scarto. Insieme al chimico Carlo Perrier vi trovò la traccia di un elemento che da decenni mancava alla tavola periodica.",
 "sections": [
  "Da Tivoli a via Panisperna",
  "Figlio di un industriale della carta di Tivoli, cominciò a studiare ingegneria a Roma. L’incontro con Franco Rasetti ed Enrico Fermi lo convinse a passare a fisica. Nel 1928 fu il primo a laurearsi con Fermi. Dopo soggiorni di studio in Germania e nei Paesi Bassi tornò a Roma e partecipò alle ricerche del gruppo di via Panisperna sulla radioattività indotta dai neutroni.",
  "Il posto numero 43",
  "Nel 1936 ottenne la cattedra di fisica sperimentale a Palermo. Durante una visita al laboratorio di Ernest Lawrence a Berkeley si interessò ai materiali che erano rimasti esposti alle particelle del ciclotrone. Nel molibdeno proveniente dalla macchina californiana Segrè e Perrier identificarono nel 1937 l’elemento di numero atomico 43. Scelsero in seguito il nome tecnezio per ricordare che era stato ottenuto artificialmente.",
  "La perdita della cattedra",
  "Nell’estate del 1938 si trovava di nuovo negli Stati Uniti quando il regime fascista avviò l’espulsione degli ebrei dalle università. Privato della cattedra di Palermo, rimase a Berkeley e dovette ricominciare con un incarico precario. Partecipò alla scoperta dell’astato e durante la guerra lavorò a Los Alamos al progetto statunitense per la bomba atomica.",
  "Una particella di carica opposta",
  "Tornato a Berkeley, con Owen Chamberlain e altri colleghi cercò fra le particelle prodotte da un nuovo acceleratore una particella della stessa massa del protone ma con carica negativa. La scoperta dell’antiprotone nel 1955 valse a Segrè e Chamberlain il Nobel nel 1959. Negli anni successivi scrisse una biografia di Fermi e libri di storia della fisica. Tornò anche a insegnare a Roma prima di ritirarsi in California."
 ],
 "related": [
  41,
  18
 ]
})
addProfile({
 "id": 535,
 "title": "Maria Bianca Cita",
 "source": [
  "Maria Bianca Cita · Università degli Studi di Milano",
  "https://lastatalenews.unimi.it/eventi/maria-bianca-cita-geologa-stratigrafa-esploratrice"
 ],
 "pic": null,
 "date": "1924–2024",
 "tags": [
  1
 ],
 "summary": "Geologa e micropaleontologa milanese, contribuì a ricostruire la storia del Mediterraneo attraverso i sedimenti dei fondali.",
 "body": "A bordo di una nave oceanografica Maria Bianca Cita lavorava su cilindri di fango e roccia estratti da sotto il fondo del mare. Le bastava una piccola porzione del campione per cercare al microscopio indizi sull’età dello strato che la trivella aveva attraversato.",
 "sections": [
  "Dalle montagne al mare",
  "Si laureò in scienze geologiche a Milano nel secondo dopoguerra. Le prime ricerche la portarono sulle montagne intorno al lago di Garda. Nelle rocce sedimentarie delle Alpi si trovano resti di organismi che vivevano in mari scomparsi da milioni di anni. Cita si specializzò nello studio dei foraminiferi, organismi unicellulari che lasciano piccoli gusci dalle forme riconoscibili. Imparò a confrontare le specie conservate in strati affioranti a grande distanza tra loro.",
  "Il lavoro in navigazione",
  "Quando i programmi internazionali di perforazione oceanica cominciarono a raccogliere lunghe successioni di sedimenti, la sua esperienza divenne preziosa a bordo della Glomar Challenger. Bisognava attribuire rapidamente un’età ai campioni che arrivavano sul ponte per orientare il lavoro dei geologi e decidere come proseguire la perforazione. Cita fu tra le prime scienziate italiane a partecipare a queste campagne.",
  "Il sale sotto il fondale",
  "Nel 1970 una spedizione nel Mediterraneo trovò sotto i sedimenti marini rocce che indicavano una forte evaporazione. I fossili permisero di collocare questi depositi nella parte finale del Miocene, chiamata Messiniano. Cita e i suoi colleghi contribuirono a ricostruire una fase in cui gli scambi con l’Atlantico si ridussero drasticamente. Il livello del mare scese e in grandi bacini si accumularono enormi quantità di sali.",
  "Formare geologi sul campo",
  "A Milano insegnò e diresse il Dipartimento di Scienze della Terra dal 1982 al 1988. Organizzò campagne in mare nelle quali gli studenti potevano partecipare alla raccolta e alla descrizione dei campioni. Continuò a studiare le tracce lasciate sui fondali da frane sottomarine e correnti di sedimento. Divenne la prima donna a presiedere la Società Geologica Italiana e morì nel 2024."
 ],
 "related": [
  63
 ]
})
addProfile({
 "id": 536,
 "title": "Sibilla Aleramo",
 "source": [
  "Aleramo, Sibilla - Enciclopedia - Treccani",
  "https://www.treccani.it/enciclopedia/sibilla-aleramo/"
 ],
 "pic": [
  "https://commons.wikimedia.org/wiki/File:Sibilla_Aleramo.jpg",
  "https://upload.wikimedia.org/wikipedia/commons/0/0e/Sibilla_Aleramo.jpg"
 ],
 "date": "1876–1960",
 "tags": [
  2,
  5
 ],
 "summary": "Scrittrice e giornalista, raccontò nel romanzo Una donna il costo personale della conquista dell’autonomia.",
 "body": "Quando nel 1906 uscì Una donna, il nome di Sibilla Aleramo era nuovo per i lettori. Dietro quello pseudonimo c’era Rina Faccio, che aveva già diretto un giornale e pubblicato articoli sulla condizione delle lavoratrici. Ora aveva deciso di raccontare una vicenda molto vicina alla propria.",
 "sections": [
  "Una ragazza alla scrivania",
  "Nacque ad Alessandria e trascorse parte dell’infanzia a Milano. La famiglia si trasferì poi a Porto Civitanova, nelle Marche, dove il padre dirigeva una fabbrica di bottiglie. Rina cominciò presto a occuparsi della contabilità dello stabilimento. Subì una violenza sessuale da parte di un dipendente e a sedici anni sposò quell’uomo. La nascita del figlio Walter rese ancora più difficile la decisione di lasciare un matrimonio segnato dal controllo e dai maltrattamenti.",
  "La scoperta dei giornali",
  "Cominciò a inviare articoli alle riviste e a corrispondere con altre donne impegnate nella battaglia per i diritti civili. A Milano diresse L’Italia femminile, che ospitava discussioni sul lavoro e sulla possibilità di introdurre il divorzio. Nel 1902 lasciò il marito. Il figlio rimase con il padre e per anni alla madre fu impedito di frequentarlo.",
  "Il romanzo e le scuole",
  "A Roma conobbe lo scrittore Giovanni Cena. Con lui partecipò alle iniziative per aprire scuole destinate ai figli dei lavoratori stagionali dell’Agro romano. Intanto rielaborava la propria esperienza in un libro. La protagonista di Una donna si chiede se il sacrificio di ogni aspirazione personale sia davvero il modo migliore di educare un figlio. Il romanzo venne tradotto in diversi paesi.",
  "Una vita nelle lettere",
  "Aleramo viaggiò, frequentò gli ambienti artistici di Firenze e Parigi e si dedicò sempre più alla poesia. Del rapporto tormentato con il poeta Dino Campana rimase una fitta corrispondenza. Nel dopoguerra aderì al Partito comunista e continuò a tenere un diario dove annotava incontri, difficoltà economiche e giudizi sui propri libri. Morì a Roma nel 1960."
 ],
 "related": [
  189
 ]
})
addProfile({
 "id": 537,
 "title": "Luigi Pirandello",
 "source": [
  "PIRANDELLO, Luigi - Enciclopedia - Treccani",
  "https://www.treccani.it/enciclopedia/luigi-pirandello_%28Dizionario-Biografico%29/"
 ],
 "pic": [
  "https://commons.wikimedia.org/wiki/File:Luigi_Pirandello_1932.jpg",
  "https://upload.wikimedia.org/wikipedia/commons/1/17/Luigi_Pirandello_1932.jpg"
 ],
 "date": "1867–1936",
 "tags": [
  2,
  3
 ],
 "summary": "Romanziere e drammaturgo siciliano, portò sulla scena il conflitto tra ciò che una persona crede di essere e ciò che gli altri vedono in lei.",
 "body": "Nel maggio del 1921 al Teatro Valle di Roma il pubblico vide un palcoscenico ancora da preparare. Gli attori stavano provando una commedia quando arrivarono sei personaggi in cerca di qualcuno che rappresentasse la loro storia. Alla fine della serata gli spettatori litigarono anche fuori dal teatro.",
 "sections": [
  "Gli studi e la crisi familiare",
  "Luigi Pirandello nacque presso Girgenti, oggi Agrigento, in una famiglia legata al commercio dello zolfo. Studiò a Palermo e a Roma e si laureò a Bonn con una ricerca sul dialetto della sua città. Tornato in Italia sposò Maria Antonietta Portulano e si stabilì a Roma. Nel 1903 l’allagamento di una miniera in cui erano investiti anche i beni della moglie mise in crisi le finanze familiari. Si aggravarono i disturbi psichici di Antonietta.",
  "Un uomo con due nomi",
  "Per mantenere la famiglia Pirandello affiancò all’insegnamento una produzione intensa di racconti e romanzi. Nel Fu Mattia Pascal un bibliotecario scopre sul giornale di essere stato riconosciuto nel corpo di un annegato. Può finalmente rifarsi una vita, ma senza documenti non riesce nemmeno a denunciare un furto. Il romanzo uscì nel 1904 e gli procurò lettori anche all’estero.",
  "Dalla novella al palcoscenico",
  "Molte commedie nacquero da situazioni già sperimentate nei racconti. Lavorò con l’attore siciliano Angelo Musco e poi con compagnie che recitavano in italiano. Dopo il tumulto romano, Sei personaggi in cerca d’autore ebbe successo a Milano e raggiunse i teatri di Londra e Parigi. Pirandello cominciò a viaggiare per seguire le rappresentazioni.",
  "La compagnia e il Nobel",
  "Nel 1924 chiese l’iscrizione al Partito fascista. Con il sostegno del regime diresse il Teatro d’Arte di Roma e affidò a Marta Abba alcuni dei suoi ruoli più impegnativi. Nel 1934 ricevette il Nobel per la letteratura. Morì a Roma due anni dopo lasciando incompiuto il dramma I giganti della montagna."
 ],
 "related": [
  288
 ]
})
addProfile({
 "id": 538,
 "title": "Eugenio Montale",
 "source": [
  "Montale, Eugenio - Enciclopedia - Treccani",
  "https://www.treccani.it/enciclopedia/eugenio-montale_%28Enciclopedia-dell%27Italiano%29/"
 ],
 "pic": [
  "https://commons.wikimedia.org/wiki/File:Eugenio_Montale_1964.jpg",
  "https://upload.wikimedia.org/wikipedia/commons/5/52/Eugenio_Montale_1964.jpg"
 ],
 "date": "1896–1981",
 "tags": [
  2
 ],
 "summary": "Poeta, traduttore e critico musicale, attraversò il Novecento dai paesaggi liguri di Ossi di seppia alla poesia quotidiana di Satura.",
 "body": "Eugenio Montale studiò da baritono prima di pubblicare i suoi primi versi. Avrebbe continuato a frequentare i teatri per tutta la vita, questa volta con un taccuino da recensore. Quando scriveva di un cantante sapeva riconoscere la difficoltà tecnica che si nascondeva dietro una frase apparentemente naturale.",
 "sections": [
  "Genova e Monterosso",
  "Ultimo di sei figli, nacque a Genova e prese il diploma di ragioniere. Lesse molto per proprio conto, incoraggiato dalla sorella Marianna. Passava le estati nella villa di famiglia a Monterosso, nelle Cinque Terre. Dopo aver combattuto come ufficiale nella Prima guerra mondiale tornò in Liguria. Nei versi di Ossi di seppia, pubblicati da Piero Gobetti nel 1925, muretti, orti e scogli diventano ostacoli che lo sguardo cerca di oltrepassare.",
  "Gli anni del Vieusseux",
  "Con un articolo contribuì a far conoscere in Italia i romanzi di Italo Svevo. Trasferitosi a Firenze, nel 1929 assunse la direzione del Gabinetto Vieusseux, una biblioteca frequentata anche da molti stranieri. Qui incontrò la studiosa americana Irma Brandeis, alla quale avrebbe dedicato Le occasioni. Nel 1938 perse il posto perché non era iscritto al Partito fascista. Si mantenne anche traducendo narrativa e teatro dall’inglese.",
  "Il giornale e le poesie",
  "Dopo la Liberazione partecipò per breve tempo alla vita del Partito d’Azione. Nel 1948 si trasferì a Milano e cominciò a lavorare al Corriere della Sera. Viaggiò come inviato e scrisse di libri, concerti e spettacoli. Nel 1956 raccolse nella Bufera e altro poesie segnate dall’esperienza della guerra e dalla separazione dalle persone amate.",
  "I colloqui con Mosca",
  "Alla morte della moglie Drusilla Tanzi, soprannominata Mosca, riprese in brevi poesie il dialogo sulle piccole faccende della loro vita comune. Quei testi confluirono in Satura. Nominato senatore a vita nel 1967, ricevette il Nobel nel 1975. A Stoccolma si interrogò sul destino della poesia in una società sommersa dalla produzione di messaggi. Morì a Milano nel 1981."
 ],
 "related": [
  441
 ]
})
addProfile({
 "id": 539,
 "title": "Italo Calvino",
 "source": [
  "Calvino, Italo - Enciclopedia - Treccani",
  "https://www.treccani.it/enciclopedia/italo-calvino/?search=Calvino%2C+Italo%2F%2F"
 ],
 "pic": [
  "https://commons.wikimedia.org/wiki/File:Italo-Calvino.jpg",
  "https://upload.wikimedia.org/wikipedia/commons/9/97/Italo-Calvino.jpg"
 ],
 "date": "1923–1985",
 "tags": [
  2
 ],
 "summary": "Scrittore ed editor, passò dai racconti della Resistenza alle fiabe e ai romanzi costruiti come esperimenti di lettura.",
 "body": "Italo Calvino si trovò per anni da entrambe le parti del tavolo di una casa editrice. Spediva agli amici le bozze dei propri racconti per sapere dove perdevano ritmo e rispondeva agli sconosciuti che mandavano a Torino un manoscritto in cerca di un editore.",
 "sections": [
  "Il bosco dei partigiani",
  "Nacque a Santiago de las Vegas, a Cuba, dove i genitori italiani lavoravano alla ricerca agronomica. Crebbe a Sanremo in mezzo alle coltivazioni sperimentali della famiglia. Si iscrisse ad agraria ma la guerra interruppe gli studi. Nel 1944 raggiunse le brigate Garibaldi sulle montagne liguri. Quando volle raccontare quella esperienza scelse come protagonista un bambino che guarda i partigiani senza capire fino in fondo le ragioni degli adulti. Il sentiero dei nidi di ragno uscì nel 1947.",
  "La redazione torinese",
  "A Torino si laureò in lettere e cominciò a lavorare con Cesare Pavese e gli altri redattori di Einaudi. Per preparare le Fiabe italiane confrontò raccolte dialettali di regioni diverse, scelse duecento storie e le riscrisse in una lingua comune. Intanto inventò un visconte tagliato in due e un ragazzo che decide di trascorrere la vita sugli alberi. Nel 1957, dopo la repressione sovietica in Ungheria, lasciò il Partito comunista.",
  "Le regole del gioco",
  "Trasferitosi a Parigi con la moglie Esther e la figlia, frequentò scrittori e matematici che studiavano come una regola potesse generare racconti. Nelle Città invisibili dispose le descrizioni delle città di Marco Polo in serie che si incrociano. In Se una notte d’inverno un viaggiatore il lettore cerca di continuare un romanzo interrotto e trova ogni volta un inizio diverso.",
  "Le lezioni interrotte",
  "Tornò a vivere a Roma e raccolse in Palomar le osservazioni di un uomo che tenta di descrivere con precisione anche una sola onda. Invitato a tenere un ciclo di conferenze a Harvard, ne aveva preparate cinque quando morì a Siena nel settembre del 1985. Uscirono postume come Lezioni americane."
 ],
 "related": [
  20,
  37
 ]
})
addProfile({
 "id": 540,
 "title": "Elsa Morante",
 "source": [
  "MORANTE, Elsa - Enciclopedia - Treccani",
  "https://www.treccani.it/enciclopedia/elsa-morante_%28Dizionario-Biografico%29/"
 ],
 "pic": [
  "https://commons.wikimedia.org/wiki/File:Elsa_morante_gatti.jpg",
  "https://upload.wikimedia.org/wikipedia/commons/7/7e/Elsa_morante_gatti.jpg"
 ],
 "date": "1912–1985",
 "tags": [
  2
 ],
 "summary": "Romanziera romana, raccontò i conflitti familiari e la violenza della guerra attraverso gli occhi di bambini e adulti vulnerabili.",
 "body": "Per scrivere La Storia Elsa Morante consultò cronache, fotografie e documenti sugli anni della guerra. Nel romanzo affiancò due calendari. In poche righe registrava le decisioni dei governi e gli spostamenti degli eserciti. Poi rallentava per seguire una maestra di Roma in cerca di cibo per il figlio.",
 "sections": [
  "Vivere di racconti",
  "Crebbe a Roma in una famiglia con diversi bambini e cominciò da piccola a inventare storie e a illustrarle. Ancora giovanissima andò a vivere per conto proprio. Si mantenne con lezioni private, traduzioni e racconti destinati a giornali e riviste per ragazzi. Nel 1941 pubblicò la raccolta Il gioco segreto e sposò Alberto Moravia. I due scrittori frequentavano gli stessi amici e leggevano i testi l’uno dell’altra.",
  "La guerra e il primo romanzo",
  "Dopo l’armistizio del settembre 1943 lasciarono Roma e trovarono rifugio sulle montagne nei pressi di Fondi, nel Lazio meridionale. Vissero per mesi presso una famiglia contadina. Tornata nella capitale, Morante portò a termine Menzogna e sortilegio. A raccontare le ambizioni e le gelosie di tre generazioni è una giovane rimasta sola che cerca di ricostruire la vita dei genitori. Il libro vinse il premio Viareggio nel 1948.",
  "Un’isola vista da un ragazzo",
  "Nel 1957 fu la prima donna a vincere il premio Strega con L’isola di Arturo. Il protagonista cresce a Procida nella convinzione che il padre, spesso assente, sia un avventuriero straordinario. L’arrivo della giovanissima matrigna lo costringe a guardare diversamente l’uomo che aveva trasformato in eroe.",
  "Raggiungere molti lettori",
  "Nel 1974 chiese a Einaudi di pubblicare La Storia direttamente in edizione economica perché fosse accessibile anche a chi comprava pochi libri. Il successo suscitò discussioni sulla possibilità di raccontare la guerra dalla prospettiva delle vittime. Nel 1982 uscì Aracoeli, il viaggio di un figlio alla ricerca delle origini spagnole della madre. Morante morì a Roma tre anni dopo."
 ],
 "related": [
  18,
  19
 ]
})
addProfile({
 "id": 541,
 "title": "Pier Paolo Pasolini",
 "source": [
  "Pasolini, Pier Paolo - Enciclopedia - Treccani",
  "https://www.treccani.it/enciclopedia/pier-paolo-pasolini/"
 ],
 "pic": [
  "https://commons.wikimedia.org/wiki/File:Pier_Paolo_Pasolini.jpg",
  "https://upload.wikimedia.org/wikipedia/commons/4/49/Pier_Paolo_Pasolini.jpg"
 ],
 "date": "1922–1975",
 "tags": [
  2,
  3
 ],
 "summary": "Poeta, romanziere e regista, osservò le trasformazioni dell’Italia attraverso i dialetti, le periferie e i nuovi consumi.",
 "body": "Pier Paolo Pasolini pubblicò il primo libro di poesie in una lingua che a scuola nessuno gli aveva insegnato a scrivere. Era il friulano di Casarsa, il paese di sua madre. Per fissare sulla pagina i suoni ascoltati per strada dovette scegliere come rappresentarli lettera per lettera.",
 "sections": [
  "Bologna e il Friuli",
  "Figlio di un ufficiale e di una maestra, nacque a Bologna e cambiò spesso città durante l’infanzia. All’università seguì le lezioni di storia dell’arte di Roberto Longhi. Durante la guerra si stabilì con la madre a Casarsa e aprì una scuola per ragazzi che non potevano raggiungere i centri maggiori. Il fratello Guido, partigiano della brigata Osoppo, fu ucciso da altri partigiani nell’eccidio di Porzûs nel 1945.",
  "La scoperta di Roma",
  "In Friuli insegnò e partecipò alle lotte dei braccianti. Nel 1949 una denuncia per fatti di natura sessuale gli costò l’insegnamento e l’espulsione dal Partito comunista. Nel 1950 si trasferì a Roma con la madre. Visse in condizioni precarie e frequentò le borgate. Raccolse parole ed espressioni dei ragazzi che vi abitavano e ne fece la lingua dei dialoghi di Ragazzi di vita, pubblicato nel 1955.",
  "I volti del cinema",
  "Dopo aver collaborato a diverse sceneggiature, nel 1961 diresse Accattone. Scelse come interpreti molti giovani incontrati in periferia e accostò alle loro vicende la musica di Bach. Per Mamma Roma chiamò invece Anna Magnani. Girò Il Vangelo secondo Matteo tra i paesi dell’Italia meridionale, affidando il ruolo di Cristo a uno studente spagnolo.",
  "Le polemiche pubbliche",
  "Negli articoli per il Corriere della Sera osservò che la televisione e i consumi stavano cancellando differenze di lingua e di comportamento sopravvissute al fascismo. Parte di quei testi confluì negli Scritti corsari. Dopo aver girato Salò o le 120 giornate di Sodoma fu assassinato all’Idroscalo di Ostia nella notte tra il primo e il 2 novembre 1975."
 ],
 "related": [
  37,
  282
 ]
})
addProfile({
 "id": 542,
 "title": "Giacomo Puccini",
 "source": [
  "Puccini, Giacomo - Enciclopedia - Treccani",
  "https://www.treccani.it/enciclopedia/giacomo-puccini_%28Enciclopedia-dei-ragazzi%29/"
 ],
 "pic": [
  "https://commons.wikimedia.org/wiki/File:GiacomoPuccini-portrait.jpg",
  "https://upload.wikimedia.org/wikipedia/commons/d/d9/GiacomoPuccini-portrait.jpg"
 ],
 "date": "1858–1924",
 "tags": [
  3
 ],
 "summary": "Compositore lucchese, portò nell’opera lirica le stanze degli studenti parigini, la Roma papale e il Giappone dei porti aperti agli stranieri.",
 "body": "Quando lavorava a un’opera Giacomo Puccini chiedeva ai librettisti di spostare intere scene, accorciare versi e inventare occasioni per far tacere i personaggi. Durante la lunga attesa della nave in Madama Butterfly l’orchestra e un coro senza parole raccontano il passaggio della notte.",
 "sections": [
  "La tradizione di famiglia",
  "Nacque a Lucca in una famiglia che per generazioni aveva fornito maestri di cappella alla cattedrale. Perse il padre da bambino e cominciò presto a guadagnare qualcosa suonando l’organo nelle chiese. Una borsa di studio gli permise di frequentare il conservatorio di Milano, dove studiò con Amilcare Ponchielli. La sua prima opera, Le Villi, rimase esclusa dai premi di un concorso ma trovò sostenitori disposti a finanziarne la rappresentazione.",
  "Il lavoro con Ricordi",
  "L’editore Giulio Ricordi gli offrì un contratto e continuò a sostenerlo anche dopo lo scarso successo di Edgar. Nel 1893 Manon Lescaut si impose al Teatro Regio di Torino. Intorno al compositore si formò una squadra in cui Luigi Illica lavorava soprattutto alla costruzione drammatica e Giuseppe Giacosa alla versificazione. Insieme crearono La bohème, Tosca e Madama Butterfly.",
  "Una prima da rifare",
  "Alla Scala nel febbraio del 1904 il pubblico accolse Madama Butterfly con fischi e risate. Puccini ritirò l’opera, intervenne sulla durata delle scene e diede al tenore una nuova aria. Tre mesi dopo a Brescia la protagonista ottenne un’accoglienza trionfale. Il successo internazionale portò il compositore fino a New York, dove nel 1910 Arturo Toscanini diresse la prima della Fanciulla del West.",
  "Il finale incompiuto",
  "Nella casa di Torre del Lago Puccini alternava il lavoro alla passione per la caccia e le imbarcazioni. Negli ultimi anni cercò a lungo una conclusione convincente per il duetto finale di Turandot. Morì a Bruxelles nel 1924 durante le cure per un tumore alla gola. Franco Alfano completò l’opera sulla base degli appunti rimasti."
 ],
 "related": [
  178
 ]
})
addProfile({
 "id": 543,
 "title": "Eleonora Duse",
 "source": [
  "DUSE, Eleonora - Enciclopedia - Treccani",
  "https://www.treccani.it/enciclopedia/eleonora-duse_%28Enciclopedia-del-Cinema%29/"
 ],
 "pic": [
  "https://commons.wikimedia.org/wiki/File:Eleonora_Duse.jpg",
  "https://upload.wikimedia.org/wikipedia/commons/b/b9/Eleonora_Duse.jpg"
 ],
 "date": "1858–1924",
 "tags": [
  3
 ],
 "summary": "Attrice e capocomica, portò il teatro italiano in Europa e nelle Americhe e scelse di dirigere in prima persona la propria compagnia.",
 "body": "Eleonora Duse imparò a recitare prima di imparare a leggere. I genitori si spostavano da una città all’altra con una compagnia di attori e quando sul palcoscenico serviva una bambina la parte toccava a lei. A quattro anni comparve nei Miserabili di Victor Hugo.",
 "sections": [
  "Una famiglia in tournée",
  "Nata a Vigevano durante una tappa dei genitori, trascorse l’infanzia tra viaggi, prove e spettacoli serali. Da adolescente dovette assumere ruoli sempre più impegnativi anche per contribuire al mantenimento della famiglia. A Verona interpretò Giulietta. A Napoli entrò nella compagnia di Giovanni Emanuel e Giacinta Pezzana, che le offrì l’occasione di affrontare il repertorio contemporaneo francese davanti a un pubblico esigente.",
  "La direzione della compagnia",
  "Negli anni Ottanta dell’Ottocento lavorò con Cesare Rossi e attraversò l’Atlantico per recitare in America meridionale. Formò poi una propria compagnia. Poteva scegliere le opere, contrattare le date, organizzare i viaggi e stabilire quante prove dedicare a un nuovo allestimento. Portò in scena La signora delle camelie di Alexandre Dumas figlio e si misurò con i personaggi di Henrik Ibsen. Anche chi non capiva l’italiano riusciva a seguire i cambiamenti di umore attraverso i movimenti delle mani e le pause.",
  "Le opere di D’Annunzio",
  "Il rapporto sentimentale con Gabriele D’Annunzio fu anche una collaborazione teatrale. Duse investì denaro e prestigio per rappresentare testi come La città morta e Francesca da Rimini. Lavorare su quelle opere richiedeva costumi, scene e gruppi di attori assai più costosi di quelli necessari ai drammi da salotto con cui viaggiava abitualmente.",
  "Il ritorno sulle scene",
  "Nel 1909 si ritirò dal teatro. Durante la guerra recitò in Cenere, tratto dal romanzo di Grazia Deledda, l’unico film in cui sia possibile osservarne la recitazione. Nel 1921 tornò sul palcoscenico a Torino con La donna del mare di Ibsen. Morì di polmonite a Pittsburgh nel 1924 durante una tournée negli Stati Uniti."
 ],
 "related": [
  488
 ]
})
addProfile({
 "id": 544,
 "title": "Anna Magnani",
 "source": [
  "MAGNANI, Anna - Enciclopedia - Treccani",
  "https://www.treccani.it/enciclopedia/anna-magnani_%28Enciclopedia-del-Cinema%29/"
 ],
 "pic": [
  "https://commons.wikimedia.org/wiki/File:1952_Ferrari_195_Inter_Vignale_0181EL_Magnani.png",
  "https://upload.wikimedia.org/wikipedia/commons/1/1e/1952_Ferrari_195_Inter_Vignale_0181EL_Magnani.png"
 ],
 "date": "1908–1973",
 "tags": [
  3
 ],
 "summary": "Attrice di teatro e di cinema, diede un volto alla Roma dell’occupazione e vinse l’Oscar per La rosa tatuata.",
 "body": "In Roma città aperta Anna Magnani corre dietro il camion che porta via l’uomo che avrebbe dovuto sposare il giorno seguente. La scena dura pochi secondi. Per il pubblico del 1945 le strade in cui cadeva Pina erano le stesse in cui si erano svolti i rastrellamenti da poco finiti.",
 "sections": [
  "La gavetta teatrale",
  "Nata a Roma, fu allevata soprattutto dalla nonna materna. Studiò musica e frequentò la scuola di recitazione intitolata a Eleonora Duse. Con le compagnie di prosa imparò a sostenere prove, trasferte e recite quotidiane. Passò poi alla rivista, dove cantava, improvvisava e si misurava con la risposta immediata degli spettatori. Negli spettacoli accanto a Totò poteva cambiare il ritmo di una scena aspettando che si spegnesse una risata.",
  "I film di Rossellini",
  "Vittorio De Sica le affidò la parte di una cantante di varietà in Teresa Venerdì. Il successo internazionale arrivò nel 1945 con il film di Roberto Rossellini sulla Resistenza romana. Tre anni più tardi in L’amore lo stesso regista la riprese mentre interpretava una donna abbandonata che tenta di trattenere al telefono l’amante. Per quasi tutto l’episodio lo spettatore sente una sola voce e deve immaginare le risposte.",
  "Una madre a Cinecittà",
  "Nel 1951 Luchino Visconti le affidò il ruolo centrale di Bellissima. La sua Maddalena investe i risparmi della famiglia per fare della figlia una piccola attrice. Quando assiste di nascosto alla proiezione del provino e sente gli uomini della produzione ridere della bambina, capisce cosa le sta chiedendo di sopportare.",
  "Il cinema americano e il ritorno",
  "Tennessee Williams la volle per La rosa tatuata. Recitò in inglese la parte di una vedova siciliana emigrata negli Stati Uniti e nel 1956 vinse l’Oscar. Tornò alle periferie romane con Mamma Roma di Pasolini. Tra le ultime apparizioni ci fu un breve incontro notturno con Federico Fellini nel film Roma. Morì l’anno dopo nella capitale."
 ],
 "related": [
  19,
  282
 ]
})
addProfile({
 "id": 545,
 "title": "Enzo Ferrari",
 "source": [
  "Ferrari, Enzo - Enciclopedia - Treccani",
  "https://www.treccani.it/enciclopedia/enzo-ferrari/"
 ],
 "pic": [
  "https://commons.wikimedia.org/wiki/File:Enzo_FerRari.jpg",
  "https://upload.wikimedia.org/wikipedia/commons/4/46/Enzo_FerRari.jpg"
 ],
 "date": "1898–1988",
 "tags": [
  4,
  7
 ],
 "summary": "Pilota, direttore di squadra e costruttore modenese, fondò a Maranello la casa automobilistica che porta il suo nome.",
 "body": "Prima di costruire un’automobile con il proprio nome Enzo Ferrari passò quasi vent’anni a far correre soprattutto le vetture di un’altra casa. Doveva trovare piloti e meccanici, convincere i fornitori a concedere materiali e fare in modo che le macchine arrivassero alla partenza in condizioni di vincere.",
 "sections": [
  "Le prime gare",
  "Nato a Modena, da bambino assistette a una corsa sul circuito di Bologna. Durante la Prima guerra mondiale perse il padre e il fratello e prestò servizio nell’esercito. Dopo il congedo cercò lavoro nell’industria automobilistica torinese. Trovò un impiego come collaudatore e nel 1919 partecipò alla Parma-Poggio di Berceto. Passò poi all’Alfa Romeo, per la quale corse anche sulle strade siciliane della Targa Florio.",
  "La Scuderia a Modena",
  "Nel 1929 fondò la Scuderia Ferrari con il sostegno di alcuni appassionati facoltosi. Preparava vetture Alfa Romeo per clienti privati e piloti professionisti. Quando la casa milanese ridusse il proprio impegno diretto nelle competizioni, la Scuderia ne assunse gran parte delle responsabilità. Nel 1935 Tazio Nuvolari ottenne al Nürburgring una vittoria inattesa contro le favorite vetture tedesche.",
  "Il motore a dodici cilindri",
  "Separatosi dall’Alfa, Ferrari fondò Auto Avio Costruzioni e durante la guerra trasferì l’attività a Maranello. Nel 1947 uscì dall’officina la 125 S, la prima automobile con il suo nome. Per il motore aveva scelto un piccolo dodici cilindri progettato da Gioachino Colombo. Nel 1951 José Froilán González conquistò a Silverstone la prima vittoria della squadra nel mondiale di Formula Uno.",
  "Le corse e la produzione",
  "Vendere automobili sportive da strada aiutava a pagare gli esperimenti per le gare. Crescendo, la produzione richiese investimenti sempre più difficili da sostenere. Nel 1969 Ferrari cedette alla Fiat metà della società e mantenne la guida delle attività sportive. Seguì ancora i campionati vinti da Niki Lauda e Jody Scheckter. Morì a Modena nell’agosto del 1988."
 ],
 "related": [
  12,
  37
 ]
})
addProfile({
 "id": 546,
 "title": "Enrico Mattei",
 "source": [
  "Mattèi, Enrico - Enciclopedia - Treccani",
  "https://www.treccani.it/enciclopedia/enrico-mattei/"
 ],
 "pic": [
  "https://commons.wikimedia.org/wiki/File:Enrico_Mattei_1950.jpg",
  "https://upload.wikimedia.org/wikipedia/commons/d/d8/Enrico_Mattei_1950.jpg"
 ],
 "date": "1906–1962",
 "tags": [
  4,
  0
 ],
 "summary": "Dirigente partigiano e fondatore dell’ENI, usò le risorse della Pianura Padana per costruire un gruppo energetico pubblico.",
 "body": "Nella primavera del 1945 Enrico Mattei ricevette l’incarico di occuparsi delle attività dell’Agip nell’Italia settentrionale in vista della loro liquidazione. Esaminando i risultati delle perforazioni eseguite durante la guerra si convinse che valesse la pena di spendere ancora denaro per cercare gas nella Pianura Padana.",
 "sections": [
  "Dalla conceria alla Resistenza",
  "Nato ad Acqualagna nelle Marche, cominciò a lavorare molto giovane in una conceria di Matelica. Imparò a conoscere i procedimenti industriali e la vendita dei prodotti chimici. Trasferitosi a Milano, avviò una piccola impresa di oli e vernici. Dopo l’armistizio entrò nella Resistenza cattolica. Rappresentò le formazioni democristiane nel comando generale del Corpo volontari della libertà e si occupò anche dei finanziamenti necessari alle brigate.",
  "Il metano sotto la pianura",
  "I pozzi di Caviaga, vicino a Lodi, confermarono la presenza di importanti riserve di metano. Per venderlo occorreva raggiungere le fabbriche. Mattei fece posare tubazioni attraverso la pianura e propose agli industriali di sostituire il carbone importato con il gas nazionale. Le entrate ottenute dalle vendite permisero di finanziare nuove esplorazioni. Nel 1953 il Parlamento istituì l’Ente nazionale idrocarburi e Mattei ne divenne presidente.",
  "Trattare con i paesi produttori",
  "L’Italia continuava ad avere bisogno di petrolio estero. Mattei cercò accordi diretti con i governi dei paesi produttori. In Iran propose una società mista che consentiva allo Stato ospitante di partecipare agli utili anche come socio dell’impresa. Acquistò inoltre greggio dall’Unione Sovietica, suscitando proteste tra gli alleati occidentali e le grandi compagnie internazionali.",
  "Potere e morte",
  "Per sostenere la politica dell’ente coltivò rapporti con diversi partiti e promosse la nascita del quotidiano Il Giorno. L’ampiezza dei mezzi a sua disposizione aprì una discussione sul controllo politico delle imprese pubbliche. Il 27 ottobre 1962, di ritorno da Catania, morì quando il suo aereo precipitò a Bascapè, vicino a Pavia. Morirono anche il pilota e il giornalista americano che viaggiava con lui."
 ],
 "related": [
  384,
  407
 ]
})
addProfile({
 "id": 547,
 "title": "Carlo Alberto dalla Chiesa",
 "source": [
  "DALLA CHIESA, Carlo Alberto - Enciclopedia - Treccani",
  "https://www.treccani.it/enciclopedia/dalla-chiesa-carlo-alberto_%28Dizionario-Biografico%29/"
 ],
 "pic": [
  "https://commons.wikimedia.org/wiki/File:Generale-dei-carabinieri-carlo-alberto-dalla-chiesa.jpg",
  "https://upload.wikimedia.org/wikipedia/commons/d/d8/Generale-dei-carabinieri-carlo-alberto-dalla-chiesa.jpg"
 ],
 "date": "1920–1982",
 "tags": [
  6,
  5
 ],
 "summary": "Generale dei carabinieri, indagò sulla mafia siciliana e organizzò reparti specializzati contro il terrorismo. Fu assassinato da prefetto di Palermo.",
 "body": "Carlo Alberto dalla Chiesa arrivò a Palermo come prefetto nella primavera del 1982. Conosceva già la città, dove aveva comandato la Legione dei carabinieri. Nel frattempo la guerra tra gruppi mafiosi aveva provocato centinaia di morti e pochi giorni prima era stato ucciso il deputato Pio La Torre.",
 "sections": [
  "La scelta dopo l’armistizio",
  "Nato a Saluzzo, figlio di un ufficiale dei carabinieri, entrò a sua volta nell’Arma durante la Seconda guerra mondiale. Dopo l’8 settembre 1943 si trovava nelle Marche. Collaborò con la Resistenza e aiutò prigionieri alleati a sottrarsi alla cattura. Nel dopoguerra prestò servizio anche in Campania e in Sicilia. A Corleone si occupò delle indagini sulla scomparsa del sindacalista Placido Rizzotto, rapito nel 1948.",
  "Le famiglie di Palermo",
  "Tornato in Sicilia alla fine degli anni Sessanta, lavorò a mettere in relazione i singoli delitti con la struttura dei gruppi che controllavano i quartieri. Nel 1971 la mafia uccise il procuratore Pietro Scaglione. L’anno seguente un rapporto preparato insieme dalla polizia e dai carabinieri indicò alla magistratura i nomi di oltre cento persone e ricostruì i rapporti tra diverse famiglie mafiose.",
  "Un nucleo contro le Brigate rosse",
  "A Torino nel 1974 organizzò un piccolo reparto investigativo i cui uomini potevano seguire gli spostamenti dei militanti anche fuori dalla propria provincia. Attraverso l’infiltrazione di Silvano Girotto il nucleo arrivò all’arresto di Renato Curcio e Alberto Franceschini a Pinerolo. Dopo il sequestro e l’uccisione di Aldo Moro, dalla Chiesa ricevette nuovi compiti di coordinamento nazionale nella lotta al terrorismo.",
  "Cento giorni da prefetto",
  "A Palermo chiese strumenti per coordinare le indagini oltre i confini provinciali e denunciò pubblicamente l’isolamento in cui operava. La sera del 3 settembre 1982 un gruppo di fuoco mafioso lo uccise in via Isidoro Carini insieme alla moglie Emanuela Setti Carraro. L’agente di scorta Domenico Russo morì in ospedale alcuni giorni dopo."
 ],
 "related": [
  28,
  31
 ]
})
addProfile({
 "id": 548,
 "title": "Armando Diaz",
 "source": [
  "Armando Diaz il Generale della Vittoria",
  "https://www.esercito.difesa.it/comunicazione/editoria/Rivista-Militare/Documents/2018/3/Opuscolo_diaz.pdf#page=6"
 ],
 "pic": [
  "https://commons.wikimedia.org/wiki/File:Italian_Genera_Armandol_Diaz.jpg",
  "https://upload.wikimedia.org/wikipedia/commons/6/6a/Italian_Genera_Armandol_Diaz.jpg"
 ],
 "date": "1861–1928",
 "tags": [
  6
 ],
 "summary": "Generale napoletano, assunse il comando dell’esercito dopo Caporetto e diresse le operazioni sul Piave e a Vittorio Veneto.",
 "body": "Quando Armando Diaz sostituì Luigi Cadorna nel novembre del 1917, una parte dell’esercito italiano era ancora in ritirata. Bisognava sapere quanti soldati fossero arrivati ai ponti sul Piave, ricostituire reparti che avevano perso i comandanti e fermare l’avanzata avversaria prima che raggiungesse la pianura veneta.",
 "sections": [
  "Dall’artiglieria allo Stato maggiore",
  "Nato a Napoli in una famiglia di tradizioni militari, frequentò l’Accademia di Torino e iniziò la carriera nell’artiglieria. Dopo la Scuola di guerra alternò incarichi negli uffici dello Stato maggiore al comando di reparti sul terreno. Durante la guerra contro l’Impero ottomano fu inviato in Libia, dove rimase ferito a Zanzur. Nel maggio del 1915 entrò nel Comando supremo diretto da Cadorna.",
  "Un comando da ricostruire",
  "Prima di diventare capo di Stato maggiore comandò una divisione e poi un corpo d’armata sul fronte dell’Isonzo. Scelto dopo lo sfondamento di Caporetto, ebbe come collaboratori Pietro Badoglio e Gaetano Giardino. Distribuì tra i suoi vice una parte delle responsabilità operative e mantenne contatti frequenti con il governo e con i rappresentanti degli eserciti alleati arrivati in Italia.",
  "La tenuta del Piave",
  "Per recuperare la fiducia delle truppe favorì turni di riposo più regolari, licenze e miglioramenti del vitto. Furono organizzati servizi di assistenza e propaganda e si cercò di far arrivare ai soldati notizie delle famiglie rimaste nei territori occupati. Nel giugno del 1918 l’esercito riuscì a contenere l’offensiva austro-ungarica e a respingere le forze che avevano attraversato il Piave.",
  "L’ultima offensiva e il governo",
  "Diaz attese fino a ottobre per lanciare l’attacco che portò alla battaglia di Vittorio Veneto. Firmò il bollettino della vittoria del 4 novembre. Dopo la guerra ricevette il titolo di duca della Vittoria. Nell’ottobre del 1922 accettò di diventare ministro della Guerra nel primo governo Mussolini, contribuendo a dare alla nuova compagine l’appoggio dei vertici militari. Lasciò il ministero nel 1924 e morì a Roma nel 1928."
 ],
 "related": [
  224,
  229
 ]
})
addProfile({
 "id": 549,
 "title": "Luigi Cadorna",
 "source": [
  "Lu​​igi Cadorna",
  "https://www.esercito.difesa.it/storia/luigi-cadorna/125233.html"
 ],
 "pic": [
  "https://commons.wikimedia.org/wiki/File:Luigi_Cadorna_-_Paris_-_1914.jpg",
  "https://upload.wikimedia.org/wikipedia/commons/f/fa/Luigi_Cadorna_-_Paris_-_1914.jpg"
 ],
 "date": "1850–1928",
 "tags": [
  6
 ],
 "summary": "Capo di Stato maggiore dal 1914 al 1917, guidò le offensive italiane sull’Isonzo e fu sostituito dopo la disfatta di Caporetto.",
 "body": "Luigi Cadorna aveva passato gran parte della carriera a preparare piani per una guerra contro la Francia. Nell’estate del 1914 la neutralità italiana gli impose di studiare anche lo scenario opposto, una campagna sulle Alpi orientali contro l’Austria-Ungheria, fino ad allora alleata del Regno.",
 "sections": [
  "Una famiglia di ufficiali",
  "Nacque a Pallanza, sul lago Maggiore, figlio di Raffaele Cadorna, il generale che avrebbe comandato le truppe entrate a Roma nel 1870. Frequentò le scuole militari e divenne ufficiale di artiglieria. Partecipò alla campagna di Roma e negli anni seguenti alternò il comando di unità alla preparazione di studi tattici. Nel luglio del 1914 succedette ad Alberto Pollio alla guida dello Stato maggiore dell’esercito.",
  "Le battaglie sull’Isonzo",
  "Dopo l’ingresso in guerra nel maggio del 1915 concentrò lo sforzo offensivo lungo il fiume Isonzo, nella speranza di aprire la strada verso Lubiana. I soldati dovevano attraversare terreni scoperti sotto il tiro delle mitragliatrici e superare reticolati che l’artiglieria spesso lasciava intatti. Nel 1916 Cadorna trasferì rinforzi in Trentino per contenere l’offensiva austriaca e in agosto riuscì a conquistare Gorizia. Le offensive proseguirono fino all’estate del 1917, quando le truppe italiane conquistarono parte dell’altopiano della Bainsizza.",
  "Il governo delle truppe",
  "Rivendicò un’ampia autonomia rispetto ai ministri e rimosse numerosi comandanti ai quali attribuiva gli insuccessi. Impose una disciplina che prevedeva anche esecuzioni sommarie e autorizzò il ricorso alla decimazione. Quando non si identificavano i responsabili di una rivolta, potevano essere fucilati soldati estratti a sorte tra gli appartenenti al reparto.",
  "La ritirata e l’inchiesta",
  "Il 24 ottobre 1917 le forze tedesche e austro-ungariche sfondarono il fronte a Caporetto. Cadorna accusò pubblicamente alcuni reparti di essersi arresi senza combattere. Sostituito da Diaz, dovette rispondere davanti alla commissione d’inchiesta che esaminò anche le responsabilità del comando nella preparazione difensiva. Nel 1924 il governo Mussolini gli conferì il grado di maresciallo d’Italia. Morì a Bordighera quattro anni più tardi."
 ],
 "related": [
  15,
  224
 ]
})
addProfile({
 "id": 550,
 "title": "Giovanni Falcone",
 "source": [
  "Giovanni Falcone - Fondazione Falcone",
  "https://www.fondazionefalcone.it/giovanni-falcone/"
 ],
 "pic": [
  "https://commons.wikimedia.org/wiki/File:Giovanni_Falcone%2C_1984.jpg",
  "https://upload.wikimedia.org/wikipedia/commons/3/36/Giovanni_Falcone%2C_1984.jpg"
 ],
 "date": "1939–1992",
 "tags": [
  5
 ],
 "summary": "Magistrato palermitano, ricostruì i traffici internazionali di Cosa nostra e contribuì a preparare il maxiprocesso di Palermo.",
 "body": "Per seguire una partita di droga Giovanni Falcone cercava anche le carte che il commercio lasciava dietro di sé. Un assegno poteva passare per diverse banche e tornare come pagamento a una società apparentemente estranea. Confrontare le firme e le date aiutava a ricostruire la catena di interessi.",
 "sections": [
  "La formazione a Trapani",
  "Cresciuto alla Kalsa di Palermo, frequentò per breve tempo l’Accademia navale di Livorno prima di scegliere giurisprudenza. Entrò in magistratura nel 1964. A Trapani si occupò anche di cause civili e fallimenti, imparando a leggere la contabilità delle imprese. Tornato a Palermo, nel 1980 ricevette da Rocco Chinnici l’incarico di istruire il procedimento contro Rosario Spatola e altri imputati per traffico di stupefacenti.",
  "Le indagini tra due continenti",
  "Le tracce del denaro lo portarono negli Stati Uniti. Stabilì rapporti diretti con investigatori e magistrati americani per confrontare i dati sulle spedizioni di eroina e sui pagamenti. Dopo l’assassinio di Chinnici entrò nel gruppo di giudici coordinato da Antonino Caponnetto. Nel 1984 raccolse le dichiarazioni di Tommaso Buscetta, che descrisse le regole interne di Cosa nostra e gli organi attraverso i quali le famiglie prendevano decisioni comuni.",
  "Il maxiprocesso",
  "Il gruppo verificò le dichiarazioni confrontandole con le prove già raccolte. Nell’estate del 1985 Falcone e Paolo Borsellino dovettero trasferirsi con le famiglie nel carcere dell’Asinara per completare in sicurezza il lavoro sull’ordinanza di rinvio a giudizio. Il dibattimento cominciò nel febbraio del 1986 nell’aula bunker costruita accanto al carcere dell’Ucciardone.",
  "Gli anni di Roma e Capaci",
  "Nel 1991 passò al ministero della Giustizia, dove lavorò alla creazione di strutture nazionali di coordinamento delle indagini antimafia. Nel gennaio del 1992 la Cassazione confermò le principali condanne del maxiprocesso. Il 23 maggio una carica di esplosivo sotto l’autostrada presso Capaci uccise Falcone, la moglie Francesca Morvillo e gli agenti Antonio Montinaro, Rocco Dicillo e Vito Schifani."
 ],
 "related": [
  31,
  478
 ]
})
addProfile({
 "id": 551,
 "title": "Paolo Borsellino",
 "source": [
  "Borsellino, Paolo - Enciclopedia - Treccani",
  "https://www.treccani.it/enciclopedia/paolo-borsellino/"
 ],
 "pic": [
  "https://commons.wikimedia.org/wiki/File:PaoloBorsellino.jpg",
  "https://upload.wikimedia.org/wikipedia/commons/5/56/PaoloBorsellino.jpg"
 ],
 "date": "1940–1992",
 "tags": [
  5
 ],
 "summary": "Magistrato del gruppo antimafia di Palermo, diresse la procura di Marsala e fu ucciso nella strage di via D’Amelio.",
 "body": "Paolo Borsellino sosteneva che per capire le decisioni di una famiglia mafiosa occorresse conoscere le persone e i luoghi in cui esercitava il suo potere. Quando assunse la direzione della procura di Marsala scelse di lavorare in una zona dove molti delitti erano ancora considerati episodi separati.",
 "sections": [
  "I primi incarichi",
  "Nacque nel quartiere palermitano della Kalsa, dove i genitori avevano una farmacia. Tra i ragazzi del vicinato c’era Giovanni Falcone. Si laureò in giurisprudenza a ventidue anni ed entrò in magistratura nel 1963. Dopo gli incarichi a Enna e Mazara del Vallo fu pretore a Monreale. Qui lavorò con il capitano dei carabinieri Emanuele Basile, che sarebbe stato assassinato dalla mafia nel 1980.",
  "I fascicoli in comune",
  "All’ufficio istruzione di Palermo collaborò con Rocco Chinnici. Dopo la morte di quest’ultimo nell’attentato di via Pipitone Federico, Antonino Caponnetto riunì Borsellino, Falcone, Giuseppe Di Lello e Leonardo Guarnotta in un gruppo che condivideva le informazioni sulle inchieste. Se un magistrato veniva ucciso o trasferito, i colleghi erano in grado di proseguire il lavoro. Dalle loro indagini nacque il maxiprocesso aperto nel 1986.",
  "La procura di Marsala",
  "Nello stesso anno divenne procuratore a Marsala. Seguì le vicende delle cosche del Trapanese e incoraggiò giovani magistrati a lavorare insieme. Raccolse testimonianze di donne che avevano deciso di rompere con le famiglie di origine, tra cui Piera Aiello e Rita Atria. Prese pubblicamente posizione quando a Palermo la distribuzione dei fascicoli rischiò di disperdere le conoscenze accumulate dal gruppo.",
  "Il ritorno a Palermo",
  "Tornato come procuratore aggiunto, dopo la strage di Capaci continuò a interrogare collaboratori di giustizia e a incontrare gli investigatori. Il 19 luglio 1992 andò a trovare la madre in via D’Amelio. Un’autobomba lo uccise insieme agli agenti Agostino Catalano, Emanuela Loi, Vincenzo Li Muli, Walter Eddie Cosina e Claudio Traina. Erano trascorsi cinquantasette giorni dalla morte di Falcone."
 ],
 "related": [
  31,
  478
 ]
})
addProfile({
 "id": 552,
 "title": "Gino Bartali",
 "source": [
  "BARTALI, Gino - Enciclopedia - Treccani",
  "https://www.treccani.it/enciclopedia/gino-bartali_%28Dizionario-Biografico%29/"
 ],
 "pic": [
  "https://commons.wikimedia.org/wiki/File:Gino_Bartali.jpg",
  "https://upload.wikimedia.org/wikipedia/commons/b/b6/Gino_Bartali.jpg"
 ],
 "date": "1914–2000",
 "tags": [
  7,
  5
 ],
 "summary": "Ciclista toscano, vinse tre Giri d’Italia e due Tour de France a dieci anni di distanza. Durante la guerra aiutò ebrei perseguitati.",
 "body": "Nel luglio del 1948 Gino Bartali arrivò ai piedi delle Alpi con oltre venti minuti di ritardo dalla maglia gialla del Tour de France. Aveva appena compiuto trentaquattro anni. In tre tappe, tra Cannes e Losanna, vinse ogni giorno e cambiò la classifica della corsa.",
 "sections": [
  "Le prime biciclette",
  "Era nato a Ponte a Ema, alle porte di Firenze. Da ragazzo raggiungeva la scuola in bicicletta e passava il tempo libero in un’officina dove imparò a smontare e riparare i meccanismi che avrebbe usato in gara. Nel 1935 si mise in luce alla Milano-Sanremo e vinse la classifica degli scalatori al Giro. L’anno dopo, con la Legnano, conquistò la prima maglia rosa finale. Poco dopo perse il fratello Giulio in un incidente durante una corsa.",
  "Le montagne di Francia",
  "Dopo il secondo Giro vinto nel 1937, partì per il Tour e dovette ritirarsi in seguito a una caduta quando aveva già indossato la maglia gialla. Tornò nel 1938 e sulle salite dell’Izoard costruì la vittoria a Parigi. Il regime fascista cercò di appropriarsi del successo del corridore, conosciuto anche per la sua militanza nell’Azione cattolica.",
  "Gli anni dell’occupazione",
  "Durante la persecuzione degli ebrei collaborò con una rete di soccorso legata al cardinale di Firenze Elia Dalla Costa. Secondo le testimonianze raccolte nel dopoguerra portava documenti nascosti nella bicicletta durante i viaggi di allenamento. Aiutò anche la famiglia Goldenberg a trovare rifugio. Nel 2013 Yad Vashem gli conferì il riconoscimento di Giusto fra le nazioni.",
  "Due rivali nella stessa squadra",
  "Nel 1946 vinse il primo Giro disputato dopo la guerra davanti a Fausto Coppi. Dopo il trionfo francese del 1948 tornò al Tour insieme al rivale nella nazionale italiana. Questa volta fu Coppi a vincere e Bartali arrivò secondo. Lasciate le corse negli anni Cinquanta, diresse squadre e commentò il ciclismo per il pubblico televisivo. Morì a Firenze nel 2000."
 ],
 "related": [
  192
 ]
})

