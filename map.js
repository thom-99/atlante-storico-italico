const places={
 Maastricht:[5.69,50.85],Torino:[7.68,45.07],Aspromonte:[15.85,38.17],Firenze:[11.26,43.77],Custoza:[10.8,45.37],Venezia:[12.33,45.44],Mentana:[12.64,42.03],Roma:[12.5,41.9],Fréjus:[6.69,45.12],Messina:[15.55,38.19],Tripoli:[13.19,32.89],Milano:[9.19,45.46],Bologna:[11.34,44.5],Capaci:[13.24,38.17],"L’Aquila":[13.4,42.35],Stoccolma:[18.07,59.33],Genova:[8.93,44.41],Napoli:[14.27,40.85],Palermo:[13.36,38.12],Bari:[16.87,41.13],Cagliari:[9.12,39.22],Trieste:[13.78,45.65],Ancona:[13.52,43.62],Catania:[15.09,37.5],Nizza:[7.27,43.7],Zagabria:[15.98,45.81],Spalato:[16.44,43.51],Ajaccio:[8.73,41.92],Tunisi:[10.18,36.8],Vienna:[16.37,48.2],Berna:[7.45,46.95]}
const baseNames=Object.keys(places)
Object.assign(places, otherPlaces)
let mapOnly=false
function togglePoints(){mapOnly=!mapOnly;draw()}
let zoom=1,cx=12.4,cy=41.94
function home(){zoom=1;cx=12.4;cy=41.94}
const xy=([x,y])=>[x*74,-y*100]
const line=p=>'M'+p.map(v=>xy(v).map(Math.round).join(',')).join('L')
function geography(){
 let seed=217,r=()=>((seed=seed*16807%2147483647)/2147483647)
 let paths='<path transform="scale(.1)" d="COAST"/>'
 let hills=''
 for(let chain of [[[5,45],[6.8,44],[7.2,45.8],[9,46.5],[12,46.6],[15,47.3],[17,47]],[[8.4,44.3],[10,44.4],[12,43.6],[13.5,42.3],[15.7,40.5],[16.4,39],[16,38.4]],[[8.9,42.8],[9.2,39.4]],[[13,38],[15,37.8]],[[14,46],[16,44],[19,42],[21,39]]]){
 for(let i=1;i<chain.length;i++){
 let [x,y]=xy(chain[i-1]),[u,v]=xy(chain[i])
 for(let j=0;j<Math.hypot(u-x,v-y)*1.6;j++){
 let t=r(),w=chain[0][0]==5?105:45,a=Math.round(x+(u-x)*t+(r()-r())*w),b=Math.round(y+(v-y)*t+(r()-r())*w)
 hills+='M'+a+' '+b+'l-6 10m8 -9l-5 11m7 -9l-3 7'
 }}}
 return `<defs><pattern id="grid" width="148" height="200" patternUnits="userSpaceOnUse"><path d="M148 0H0V200" stroke="#597e80" opacity=".34" fill="none"/></pattern>
 <g id="earth">${paths}</g><clipPath id="clip">${paths}</clipPath></defs>
 <use href="#earth" fill="#e6dfc9" stroke="#74a09d" stroke-width="9" opacity=".4"/>
 <use href="#earth" fill="#e6dfc9" stroke="#e6dfc9" stroke-width="8" stroke-linejoin="round"/><use href="#earth" fill="#e6dfc9" stroke="#9e9980" stroke-width="1.6"/>TERRITORY
 <path clip-path="url(#clip)" d="${hills}" stroke="#797d57" stroke-width="1.4" opacity=".28" fill="none"/>
 <path d="${line([[7.1,44.68],[7.68,45.07],[8.6,45],[9.2,45.1],[9.7,45.05],[10.3,45.1],[11.3,44.9],[12.35,44.96]])}" stroke="#79a2aa" stroke-width="3" fill="none"/>
 <rect x="-2000" y="-7000" width="6000" height="6000" fill="url(#grid)"/>`
}
function sheet(y){
 const origin=y<1866?1861:y<1870?1866:y<1920?1870:y<1947?1920:y<1954?1947:1954
 const shape=origin===1920?interwar:historical[origin]
 const extra=y>=1941&&y<=1942?`<path d="${occupation}" fill="url(#occupied)" stroke="#87432e" stroke-width="16" stroke-dasharray="30 20"/>`:''
 const control=y>=1918&&y<=1919?['Trento','Trieste']:y>=1920&&y<1924?['Fiume']:y>=1947&&y<1954?['Trieste']:[]
 const points=control.map(name=>{let [x,v]=xy(places[name]);return `<circle cx="${x*10}" cy="${v*10}" r="88" fill="#fff5c8" stroke="#823c25" stroke-width="25" stroke-dasharray="35 15"><title>${name} · vedi legenda</title></circle>`}).join('')
 return `<defs><clipPath id="east"><rect x="10360" y="-47000" width="3700" height="5000"/></clipPath><pattern id="occupied" width="90" height="90" patternUnits="userSpaceOnUse" patternTransform="rotate(45)"><rect width="90" height="90" fill="#edd3a1"/><rect width="22" height="90" fill="#b97550"/></pattern></defs>
 <g transform="scale(.1)" stroke-linejoin="round"><g clip-path="url(#east)">${extra}</g><path d="${shape}" stroke="#82582b" stroke-width="18" fill="#f4dfa3" fill-rule="evenodd"/>${points}</g>`
}
function mappedTerrain(){
 const coast=cx<-1||cx>29||cy<28||cy>54?coastline.world:coastline.eu
 return terrain.replaceAll('COAST',coast).replace('TERRITORY',sheet(year))
}
let terrain=''
try{terrain=geography()}catch{console.warn('Base cartografica non disponibile')}
function focusPlace(name){if(places[name]){[cx,cy]=places[name];zoom=1.6}}
function draw(){
 let m=$('#map');if(!m)return
 if(!terrain){$('#canvas').innerHTML='<section>Mappa non disponibile. Consulta l’elenco cronologico.</section>';return}
 let w=m.clientWidth,h=m.clientHeight,s=Math.min(w/1040,h/1190)*zoom
 let pt=([x,y])=>[w/2+(x-cx)*74*s,h/2-(y-cy)*100*s]
 let pos=p=>{let [x,y]=pt(p);return 'left:'+x+'px;top:'+y+'px'}
 $('#italia').classList.toggle('away',cx!==12.4||cy!==41.94||zoom!==1)
 let groups=[],out=[]
 $('#soloCarta').setAttribute('aria-pressed',mapOnly)
 $('#soloCarta span').textContent=mapOnly?'Mostra eventi':'Nascondi eventi'
 $('#soloCarta').title=mapOnly?'Mostra eventi':'Nascondi eventi'
 $('#soloCarta').setAttribute('aria-label',$('#soloCarta').title)
 for(let e of mapOnly?[]:visible()){
 if(!places[e.loc]){out.push(e);continue}
 let [x,y]=pt(places[e.loc])
 let g=groups.find(g=>Math.hypot(g.x-x,g.y-y)<(w<500?40:46))
 if(g){g.items.push(e);if(selected===e.id){g.x=x;g.y=y}}else groups.push({x,y,items:[e]})
 }
 groups=groups.filter(g=>g.x>=-10&&g.x<w+10&&g.y>=-10&&g.y<h+10)
 let labels=[]
 function label(name,p,cl='',angle=0){
 let [x,y]=pt(p)
 if((y<70&&x<195)||(y>h-65&&x<210)||(y<47&&Math.abs(x-w/2)<137&&innerWidth<=800))return ''
 if(x<name.length*3||w-x<name.length*3||y<12||y>h-15)return ''
 if(groups.some(g=>Math.abs(g.x-x)<name.length*4+22&&Math.abs(g.y-y)<(w>650&&y<g.y?52:26)))return ''
 if(!cl&&labels.some(([a,b])=>Math.abs(x-a)<75&&Math.abs(y-b)<22))return ''
 labels.push([x,y]);return `<span class="place ${cl}" style="${pos(p)};rotate:${angle}deg">${name}</span>`
 }
 $('#canvas').innerHTML=`<svg width="100%" height="100%" aria-label="Territorio italiano, ${year}" viewBox="${cx*74-w/2/s} ${-cy*100-h/2/s} ${w/s} ${h/s}">${mappedTerrain()}</svg>`+
 [['FRANCIA',4.4,44.45],['SVIZZERA',8.2,46.95],['ALPI',14.3,47.45],['Mar Tirreno',11.9,39.9,-12],['Mar Adriatico',15.5,43.45,32],['Mar Ionio',18.5,38.1,-15],['Mar Ligure',7.9,43.18,-9],['SICILIA',14,37.48],['SARDEGNA',8.5,40.33,-80]].map(([n,x,y,a])=>label(n,[x,y],n.startsWith('Mar')?'sea':'country',a)).join('')+
 Object.entries(places).filter(([n])=>baseNames.includes(n)).filter(([n])=>zoom>2||!['Cagliari','Aspromonte','Mentana','Custoza','Capaci','Fréjus','L’Aquila'].includes(n)).map(([n,p])=>label(n,p)).join('')+
 groups.map(({x,y,items:a})=>{let e=a.find(i=>i.id===selected)||a[0];return `${w>650&&['Torino','Roma','Firenze','Venezia'].includes(e.loc)?'<span class="city" style="left:'+x+'px;top:'+(y-44)+'px">'+e.loc+'</span>':''}<button class="pin ${e.id===selected?'chosen':''}" style="top:${y}px;left:${x}px;background:${colors[e.cat]}" aria-label="${a.map(i=>i.loc+' · '+i.title).join(', ')}" title="${a.map(i=>i.loc+' · '+i.title).join(' · ')}" onclick="cluster([${a.map(i=>i.id)}])">${icon(symbols[e.cat])}${a.length>1?'<b>'+a.length+'</b>':''}</button>`}).join('')
 $('.credit').textContent='31 XII '+year+' · '+(year>=1920&&year<1947?'Historical Basemaps':'ISTAT / DEMOPAST')+' · NE'
 $('#national').innerHTML=out.length?`<button onclick="cluster([${out.map(i=>i.id)}])">${icon('Globe')} Portata nazionale <span>${out.length}</span></button>`:''
}
function cluster(ids){if(ids.length==1)return pick(ids[0]);popup('Scegli un evento',ids.map(id=>row(all[id])).join(''))}
function setupMap(){
 let m=$('#map'),p
 m.onpointerdown=e=>{if(e.target.closest('button,select,a'))return;m.setPointerCapture(e.pointerId);p=[e.clientX,e.clientY,cx,cy]}
 m.onpointermove=e=>{if(!p)return;let s=Math.min(m.clientWidth/1040,m.clientHeight/1190)*zoom;cx=p[2]-(e.clientX-p[0])/74/s;cy=p[3]+(e.clientY-p[1])/100/s;draw()}
 m.onlostpointercapture=()=>p=null
 draw()
}
function magnify(k){zoom=Math.max(.65,Math.min(6,zoom*k));draw()}
window.addEventListener('resize',draw)

