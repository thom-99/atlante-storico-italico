# Atlante storico d’Italia · Registro del 28 dicembre 2026

## Come aggiornare i testi

data.js contiene gli ID da 0 a 63. biografie.js estende i testi delle persone da 39 a 48. profili.js aggiunge 40 biografie dal 513 al 552 dopo la cronologia. Ogni profilo riporta in source la lettura di riferimento e in related gli ID delle schede collegate. Per le aggiunte usare pic e credit nello stesso file. cronologia.js aggiunge gli eventi da 64 a 512 in ordine di inserimento. Ogni riga contiene anno, luogo, categoria, titolo, testo, fonte, URL e stato di accesso. eventDates specifica le date complete e themes raggruppa le schede per contesto. Modificare il record senza spostarlo. Per aggiungerne uno accodarlo con il primo ID libero. Il numero corrisponde alla posizione a partire da zero e fa parte dell’indirizzo della scheda e dei preferiti locali. Dopo le modifiche eseguire il controllo di build e aggiornare le quantità attese nei test.

- title, summary e body contengono titolo, sintesi e apertura. sections alterna titoli e paragrafi. Usare testo semplice senza HTML.
- date contiene uno o due anni a quattro cifre e, quando disponibili, giorno e mese italiano. precision distingue anno, giorno e intervallo. Gli estremi annuali sono inclusi. Per le fasce editoriali, ogni soglia in periods appartiene al periodo che inizia. La soglia finale è esclusa.
- type distingue Evento, Personalità e Processo. Il vocabolario kind è controllato da build.cjs. tags riporta indici da zero delle categorie cats o, per le persone, fields. Il primo determina icona e colore. more indica gli eventi di approfondimento.
- loc è vuoto per biografie e processi. Per un evento nazionale usare Italia. Per una località aggiungere in localita.js, una coppia longitudine e latitudine in gradi decimali. I punti sono indicativi e vanno verificati. Non usare il centro di Roma per un evento nazionale.
- In sources.js aggiungere a bibliography un ID univoco con titolo e URL HTTPS. Elencarlo in refs e associare la fonte ai paragrafi tramite cite, un elenco di elenchi di ID. Il primo gruppo riguarda body, i seguenti i singoli paragrafi di sections. La numerazione segue l’ordine di prima citazione. Le altre letture sono elencate alla fine.
- In letture.js aggiungere eventuali nomi alternativi in aliases e relazioni in relations. Scrivere una sola volta i due ID e una motivazione che funzioni in entrambe le direzioni. I collegamenti sono reciproci e non implicano necessariamente un rapporto causale.
- Per un nuovo ritratto inserire in portraits, alla posizione ID meno 39, l’indirizzo della scheda Commons e quello dell’immagine. Controllare licenza e attribuzione nella scheda prima di ogni riuso. Le eccezioni ai crediti standard sono gestite in letture.js.
- In territorio.js mantenere le note in ordine crescente per primo anno di validità al 31 dicembre. Non estendere i confini attuali al passato. Le tavole di [Regione Storia FVG](https://www.regionestoriafvg.eu/tematiche/tema/254/Trattato-di-Osimo) sono consultabili sul sito di origine. Alcuni collegamenti non hanno risposto durante i controlli.

## Copertura e stato

Le nove fasce comprendono 500 eventi dal 1861 al 2025, 50 biografie e 3 processi. Il catalogo conta 140 relazioni esplicite. Ai 51 articoli si aggiungono 449 voci brevi con un paragrafo condiviso per tema. Per 225 nuove voci è indicato il giorno. A parità di anno, le date prive di giorno e mese compaiono in fondo.

Tutte le schede sono in revisione. L’apertura tecnica di una fonte non certifica le singole affermazioni. Le pagine non consultabili sono indicate come letture suggerite. Restano da verificare puntualmente date, testi e riferimenti.

## Carte e limiti

Il selettore rappresenta la situazione di fine anno a scala nazionale. Le coste e i confini sono semplificati. Le coordinate dei luoghi indicano la località, senza identificare il sito preciso. Le carte non coprono sistematicamente i territori d’oltremare.

- 1861–1865 dalla rilevazione del 1861. Per il 1866–1869 si usa il 1871 escludendo la provincia di Roma. Dal 1870 al 1919 la base è il 1871. Trento e Trieste hanno simboli specifici nel 1918–1919.
- 1920–1946 dalla carta del 1938. Il simbolo di Fiume segnala la differenza prima del 1924. Il tratteggio del 1941–1942 indica le estensioni approssimative sull’Adriatico. Le note descrivono le discontinuità successive. Fronti mobili e zone di occupazione non sono ricostruiti nel dettaglio.
- 1947–1953 dalla rilevazione del 1951. Trieste è indicata separatamente senza delimitare le due zone. Dal 1954 la base del 1961 rappresenta l’amministrazione italiana di Trieste. Consultare le note sulla sovranità. Le rettifiche locali successive non sono modellate.

## Materiali e diritti

- [ISTAT, confini storici](https://www.istat.it/notizia/confini-statistico-amministrativi-analisi-storica/) e [note legali](https://www.istat.it/note-legali/). Geometrie provinciali [DEMOPAST](https://github.com/nicolabarban/demopast/tree/main/data/geojson) aggregate, semplificate e proiettate in atlante-geo.js. Barban, N., Raftakis, M., Lionello, L., Maselli, L., & Omenti, R. (2026). [DEMOPAST, Italian Historical Demographic Atlas](https://demopast.it/download.html). GENPOP project. Verificare le condizioni di riuso dei livelli derivati prima della pubblicazione.
- A. Ourednik, [Historical Basemaps, 1938](https://github.com/aourednik/historical-basemaps/blob/master/geojson/world_1938.geojson). Estratto italiano riproiettato in interbellico.js, GPL v3, vedere GPL-3.0.txt.
- Seshat Global History Databank, [Cliopatria 0.2.0](https://github.com/Seshat-Global-History-Databank/cliopatria), [estratto del 1941 da Borderdrift](https://github.com/borderdrift-org/borderdrift/blob/main/data/imports/cliopatria/shapes/cliopatria-kingdom-of-italy-1941.geojson), riproiettato e limitato all’area adriatica, [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/).
- [Natural Earth](https://github.com/nvkelso/natural-earth-vector/tree/master/geojson), terre emerse a 50m e 110m, pubblico dominio. Le diverse scale possono produrre piccoli disallineamenti.
- Carta e fregio originali in SVG. Icone Lucide, vedere lucide-LICENSE.txt. Caratteri di sistema.
- I ritratti remoti provengono da Wikimedia Commons. Le pagine dei file sono in sources.js, profili.js e nelle biografie. Maria Bianca Cita è rappresentata dalle iniziali. Per i nuovi ritratti consultare anche i crediti specifici di Coppi, Anselmi, Hack e Vittorio Emanuele II. Per i dieci profili originali le indicazioni preliminari sono di pubblico dominio salvo Maria Montessori (CC0) e Rita Levi-Montalcini (Jollyroger, [CC BY-SA 2.5](https://creativecommons.org/licenses/by-sa/2.5/), lieve tonalità seppia via CSS). La verifica definitiva dei diritti, anche territoriali, è aperta. Senza connessione compaiono le iniziali. Nessuna copia locale.

## Controlli

Eseguiti con Node.js 24.24.0, Playwright 1.62.1 e Edge in modalità headless. Verificati 1440×900, 768×1024, 390×844 e 360×800, senza overflow orizzontale della pagina. Il test copre le finestre annuali, il ridimensionamento e la tastiera, i filtri combinati, il gruppo di Torino, Tripoli, il ritorno dalla scheda, la ricerca per alias, le carte, la persistenza dei preferiti e la resa di tutte le schede a 360 pixel. I test isolano le richieste esterne. Restano da verificare ritratti in rete, link in un browser reale, dispositivi fisici, tecnologie assistive e conformità WCAG.

La distribuzione locale è separata dall’eventuale pubblicazione. Il controllo aggiuntivo richiede i metadati di revisione delle schede, la verifica dei diritti e quella dei confini. Non sostituisce una revisione storica e cartografica.

