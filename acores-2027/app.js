{
const {island,days,H,tasks,extras,flights,hotel,car}=window.TRIP;
const $=id=>document.getElementById(id);
const esc=s=>String(s??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const eur=v=>v.toLocaleString('pt-PT',{minimumFractionDigits:2,maximumFractionDigits:2})+' €';
const ico=n=>`<svg class="i" aria-hidden="true"><use href="#i-${n}"/></svg>`;
const gm=q=>'https://www.google.com/maps/search/?api=1&query='+encodeURIComponent(q);
const dir=(o,d,w)=>'https://www.google.com/maps/dir/?api=1&travelmode=driving&origin='+encodeURIComponent(o)+'&destination='+encodeURIComponent(d)+(w.length?'&waypoints='+w.map(encodeURIComponent).join('%7C'):'');
const fmtMin=m=>m<60?m+' min':Math.floor(m/60)+' h'+(m%60?' '+String(m%60).padStart(2,'0'):'');
const KL={fly:'Voo',car:'Carro',ci:'Check-in',co:'Check-out',bf:'Pequeno-almoço',eat:'Refeição',see:'Paragem',walk:'A pé',swim:'Banho quente',museum:'Visita',sun:'Pôr do sol',shop:'Compras',act:'Atividade',spa:'Spa'};
const IC={fly:'plane',car:'car',ci:'key',co:'out',bf:'coffee',eat:'fork',see:'camera',walk:'boot',swim:'waves',museum:'landmark',sun:'sunset',shop:'bag',act:'ticket',spa:'waves'};

/* coordenadas aproximadas dos sítios do plano (lat, lon) */
const P={'Aeroporto João Paulo II':[37.7412,-25.6979],'Mercure Ponta Delgada Azores':[37.7412,-25.6700],'Portas da Cidade Ponta Delgada':[37.7393,-25.6680],'Forte de São Brás Ponta Delgada':[37.7366,-25.6745],'Ponta Delgada':[37.7400,-25.6660],'Gruta do Carvão Ponta Delgada':[37.7495,-25.6800],'Bar Caloura':[37.7142,-25.5020],'Vila Franca do Campo':[37.7160,-25.4320],'Miradouro da Ermida de Nossa Senhora da Paz':[37.7225,-25.4300],'Piscina de Caloura':[37.7135,-25.5035],'Cerâmica Vieira Lagoa Açores':[37.7450,-25.5750],'Miradouro da Lagoa do Fogo':[37.7670,-25.4800],'Lagoa do Congro':[37.7540,-25.4030],'Furnas Açores':[37.7730,-25.3130],'Bolos Lêvedos Glória Moniz Furnas':[37.7745,-25.3125],'Parque Terra Nostra':[37.7720,-25.3165],'Miradouro do Pico do Ferro':[37.7660,-25.3260],'Poça da Dona Beija':[37.7700,-25.3180],'Largo das Três Bicas Furnas':[37.7700,-25.3150],'Caldeiras da Lagoa das Furnas':[37.7580,-25.3300],"Restaurante Tony's Furnas":[37.7740,-25.3140],'Povoação Açores':[37.7480,-25.2460],'Miradouro da Ponta da Madrugada':[37.7950,-25.1430],'Miradouro da Ponta do Sossego':[37.7840,-25.1400],'Ponte dos Sete Arcos Nordeste':[37.8310,-25.1500],'Parque Natural da Ribeira dos Caldeirões':[37.8560,-25.2300],'Chá Gorreana':[37.8180,-25.4000],'Fábrica de Chá Porto Formoso':[37.8200,-25.4300],'Caldeira Velha':[37.7850,-25.5000],'Fábrica de Licores Mulher de Capote Ribeira Grande':[37.8220,-25.5200],'Arquipélago Centro de Artes Contemporâneas Ribeira Grande':[37.8230,-25.5250],'Praia de Santa Bárbara Ribeira Grande':[37.8170,-25.5550],'Ribeira Grande Açores':[37.8220,-25.5200],'Miradouro de Santa Iria':[37.8350,-25.4540],'Miradouro da Vista do Rei':[37.8400,-25.7900],'Miradouro da Boca do Inferno':[37.8360,-25.7740],'Igreja de São Nicolau Sete Cidades':[37.8610,-25.7950],'Miradouro do Cerrado das Freiras':[37.8550,-25.7810],'Miradouro da Grota do Inferno':[37.8360,-25.7760],'Mercado da Graça Ponta Delgada':[37.7420,-25.6660],'Praia dos Mosteiros':[37.8880,-25.8200],'Mosteiros Açores':[37.8900,-25.8200],'Miradouro do Escalvado':[37.8730,-25.8350],'Ponta da Ferraria':[37.8580,-25.8520],'Jardim António Borges':[37.7430,-25.6730],'Plantação Ananases A Arruda':[37.7560,-25.6480]};

/* estado */
const store={get(k,d){try{const v=localStorage.getItem('smapp-'+k);return v==null?d:JSON.parse(v)}catch(e){return d}},set(k,v){try{localStorage.setItem('smapp-'+k,JSON.stringify(v))}catch(e){}}};
const DATES=['2027-02-20','2027-02-21','2027-02-22','2027-02-23','2027-02-24','2027-02-25','2027-02-26','2027-02-27'];
const todayIdx=DATES.indexOf(new Date().toISOString().slice(0,10));
let dayI=todayIdx>=0?todayIdx:Math.min(7,Math.max(0,store.get('day',0)));
let stepI=Math.max(0,store.get('step',0));if(stepI>=days[dayI].s.length)stepI=0;
let view=['roteiro','reservas','orcamento','checklist'].includes(location.hash.slice(1))?location.hash.slice(1):'roteiro';
const done=store.get('done',{});
const allTasks=tasks.flatMap(g=>g.items);
allTasks.forEach(t=>{if(t.fixed)done[t.id]=true});
let playing=false,timer=null,carPos=null,anim=null;

/* barra de topo */
$('tabs').addEventListener('click',e=>{const b=e.target.closest('[data-v]');if(b)go(b.dataset.v)});
const go=v=>{view=v;try{history.replaceState(null,'','#'+v)}catch(e){}render()};
window.addEventListener('hashchange',()=>{const v=location.hash.slice(1);if(['roteiro','reservas','orcamento','checklist'].includes(v)&&v!==view){view=v;render()}});
const left=Math.round((Date.parse(DATES[0])-Date.parse(new Date().toISOString().slice(0,10)))/864e5);
$('count').textContent=left>0?'Faltam '+left+' dias':todayIdx>=0?'Dia '+(todayIdx+1)+' da viagem':'Boa viagem';

/* tema */
const tbtn=$('theme');
const setT=t=>{if(t==='auto')delete document.documentElement.dataset.theme;else document.documentElement.dataset.theme=t;tbtn.innerHTML=ico(t==='dark'?'moon':t==='light'?'sun':'auto');tbtn.title='Tema: '+({auto:'automático',light:'claro',dark:'escuro'})[t];try{localStorage.setItem('acores-theme',t)}catch(e){}if(window.__onTheme)window.__onTheme()};
let theme='auto';try{theme=localStorage.getItem('acores-theme')||'auto'}catch(e){}
setT(theme);tbtn.addEventListener('click',()=>{theme=({auto:'light',light:'dark',dark:'auto'})[theme];setT(theme)});

/* barra lateral */
const pend=d=>d.s.map(e=>(e[5]||{}).b).filter(b=>b&&!done[b]).length;
const FC=['#d9a868','#5fa35a','#7d5fd6','#e0874a','#4a86d9','#3f9e93','#d65a78','#9aa33f'];
const seen=store.get('seen',{});const opened=new Set([dayI]);
const renderSide=()=>{
 $('dlist').innerHTML=days.map((d,i)=>{const op=opened.has(i),cur=view==='roteiro'&&i===dayI;const vis=d.s.filter((v,j)=>seen[i+'-'+j]).length;
  return `<div class="fold${op?' open':''}"><button type="button" class="fh${cur?' cur':''}" data-fold="${i}" aria-expanded="${op}"><svg class="i chev" aria-hidden="true"><use href="#i-chev"/></svg><svg class="i fic" style="color:${FC[i]}" aria-hidden="true"><use href="#i-folderf"/></svg><span class="t">${String(d.n).padStart(2,'0')}. ${esc(d.d)} · ${esc(d.a)}</span><span class="cnt">${vis}/${d.s.length}</span></button>`+
  (op?`<ul class="files">${d.s.map((v,j)=>`<li><button type="button" class="file" data-d="${i}" data-s="${j}" aria-current="${cur&&j===stepI}"><svg class="i" aria-hidden="true"><use href="#i-file"/></svg><span class="t">${esc(v[1])}</span><time>${esc(v[0])}</time></button></li>`).join('')}</ul>`:'')+`</div>`}).join('');
 const n=allTasks.filter(t=>done[t.id]).length;
 $('progn').textContent=n+' / '+allTasks.length;$('progb').style.width=(n/allTasks.length*100)+'%';
 $('navck').textContent=n+'/'+allTasks.length;
};
$('dlist').addEventListener('click',e=>{
 const f=e.target.closest('[data-fold]');
 if(f){const i=+f.dataset.fold;if(i!==dayI||view!=='roteiro'){stop();dayI=i;stepI=0;carPos=null;opened.clear();opened.add(i);view='roteiro';try{history.replaceState(null,'','#roteiro')}catch(err){}save();render()}else{opened.has(i)?opened.delete(i):opened.add(i);renderSide()}return}
 const b=e.target.closest('[data-s]');if(b){stop();const i=+b.dataset.d;if(i!==dayI)carPos=null;dayI=i;stepI=+b.dataset.s;view='roteiro';try{history.replaceState(null,'','#roteiro')}catch(err){}save();render()}});
document.querySelector('.navs').addEventListener('click',e=>{const b=e.target.closest('[data-v]');if(b)go(b.dataset.v)});
const save=()=>{store.set('day',dayI);store.set('step',stepI);if(!opened.has(dayI)){opened.clear();opened.add(dayI)}seen[dayI+'-'+stepI]=1;store.set('seen',seen)};

/* palco: ilha isométrica */
const svg=$('svg');
const coordOf=(d,j)=>{for(let k=j;k>=0;k--){const c=P[d.s[k][3]];if(c)return c}return P['Mercure Ponta Delgada Azores']};
let proj=null;
const makeProj=(W,H,focus)=>{const lat0=37.80,c=Math.cos(lat0*Math.PI/180);const raw=(la,lo)=>{const x=(lo+25.5)*c*100,y=(lat0-la)*100;return[x+y*.35,y*.75-x*.12]};
 const pts=(focus&&focus.length?focus:island.map(p=>[p[1],p[0]])).map(p=>raw(p[0],p[1]));const xs=pts.map(p=>p[0]),ys=pts.map(p=>p[1]);
 let minX=Math.min(...xs),maxX=Math.max(...xs),minY=Math.min(...ys),maxY=Math.max(...ys);
 const mx=Math.max(38,(maxX-minX)*1.3),my=Math.max(17,(maxY-minY)*1.5),cx=(minX+maxX)/2,cy=(minY+maxY)/2;
 const mh=document.getElementById('metrics').offsetHeight,top=mh?mh+80:40,bot=70,pad=W<500?20:40;const k=Math.min((W-2*pad)/mx,(H-top-bot)/my);
 const ox=W/2-cx*k,oy=top+(H-top-bot)/2-cy*k;
 return (la,lo)=>{const r=raw(la,lo);return[ox+r[0]*k,oy+r[1]*k]}};
const drawSvg=()=>{
 const W=svg.clientWidth,Hh=svg.clientHeight;if(!W||!Hh||view!=='roteiro')return;
 const d=days[dayI];proj=makeProj(W,Hh,d.s.map(v=>P[v[3]]).filter(Boolean).concat([P['Mercure Ponta Delgada Azores']]));
 const path=island.map((p,i)=>(i?'L':'M')+proj(p[1],p[0]).map(v=>v.toFixed(1)).join(',')).join('')+'Z';
 const dep=Math.max(10,W/70);
 const seen=new Map();d.s.forEach((e,j)=>{const c=P[e[3]];if(!c)return;const key=c.join();if(!seen.has(key))seen.set(key,{c,j,first:j});else seen.get(key).j=j});
 const route=d.s.map((e,j)=>proj(...coordOf(d,j)));
 const routeD=route.map((p,i)=>(i?'L':'M')+p[0].toFixed(1)+','+p[1].toFixed(1)).join('');
 const doneD=route.slice(0,stepI+1).map((p,i)=>(i?'L':'M')+p[0].toFixed(1)+','+p[1].toFixed(1)).join('');
 const base=proj(...P['Mercure Ponta Delgada Azores']),ap=proj(...P['Aeroporto João Paulo II']);
 const cur=P[d.s[stepI][3]]?proj(...P[d.s[stepI][3]]):route[stepI];
 const pins=[...seen.values()].filter(v=>v.c!==P['Mercure Ponta Delgada Azores']&&v.c!==P['Aeroporto João Paulo II']).map(v=>{const [x,y]=proj(...v.c);const st=v.first<=stepI&&v.j>=stepI?'cur':v.j<stepI?'past':'next';const h=st==='cur'?30:22;
  return `<g opacity="${st==='past'?.55:1}"><ellipse cx="${x}" cy="${y}" rx="7" ry="3.5" fill="var(--edge)" opacity=".25"/><line x1="${x}" y1="${y}" x2="${x}" y2="${y-h}" stroke="var(--edge)" stroke-width="2"/><circle cx="${x}" cy="${y-h}" r="${st==='cur'?13:10}" fill="${st==='cur'?'var(--green)':st==='past'?'var(--line)':'var(--panel2)'}" stroke="var(--edge)" stroke-width="2"/><text x="${x}" y="${y-h+4}" text-anchor="middle" font-size="${st==='cur'?13:11}" font-weight="800" fill="var(--ink)" style="stroke-width:0">${v.first+1}</text></g>`}).join('');
 const house=(x,y)=>`<g><path d="M${x-14},${y-8} L${x},${y-16} L${x+14},${y-8} L${x},${y} Z" fill="var(--peach)" stroke="var(--edge)" stroke-width="1.5"/><path d="M${x-14},${y-8} L${x-14},${y-26} L${x},${y-34} L${x},${y-16} Z" fill="var(--panel2)" stroke="var(--edge)" stroke-width="1.5"/><path d="M${x},${y-16} L${x},${y-34} L${x+14},${y-26} L${x+14},${y-8} Z" fill="var(--side)" stroke="var(--edge)" stroke-width="1.5"/><path d="M${x-16},${y-25} L${x},${y-44} L${x+16},${y-25} L${x},${y-33} Z" fill="var(--accent)" stroke="var(--edge)" stroke-width="1.5"/></g>`;
 const label=d.s[stepI][1].length>34?d.s[stepI][1].slice(0,32)+'…':d.s[stepI][1];
 const lw=label.length*7.3+36,lx=Math.min(Math.max(cur[0]-lw/2,10),W-lw-10),ly=Math.max(cur[1]-78,(document.getElementById('metrics').offsetHeight||60)+22);
 svg.innerHTML=`<path d="${path}" transform="translate(0 ${dep})" fill="var(--side)" stroke="var(--edge)" stroke-width="2" stroke-linejoin="round"/>
 <path d="${path}" fill="var(--land)" stroke="var(--edge)" stroke-width="2" stroke-linejoin="round"/>
 <path d="${routeD}" fill="none" stroke="var(--muted)" stroke-width="2" stroke-dasharray="5 6" opacity=".7"/>
 <path d="${doneD}" fill="none" stroke="var(--accent)" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"/>
 <g><rect x="${ap[0]-8}" y="${ap[1]-8}" width="16" height="16" rx="3" fill="var(--panel2)" stroke="var(--edge)" stroke-width="1.5" transform="rotate(45 ${ap[0]} ${ap[1]})"/></g>
 ${house(base[0],base[1])}${pins}
 <g id="carTok"><circle r="9" fill="var(--accent)" stroke="var(--edge)" stroke-width="2"/></g>
 <g><rect x="${lx}" y="${ly}" width="${lw}" height="28" rx="2" fill="var(--panel2)" stroke="var(--edge)" stroke-width="2"/><text x="${lx+lw/2}" y="${ly+18}" text-anchor="middle" font-size="12" font-weight="700" fill="var(--ink)" style="stroke-width:0">${esc(label)}</text></g>`;
 moveCar(route[stepI]);
};
const moveCar=to=>{const tok=$('carTok');if(!tok)return;const from=carPos||to;cancelAnimationFrame(anim);
 const reduce=matchMedia('(prefers-reduced-motion:reduce)').matches;const t0=performance.now(),dur=reduce?0:900;
 const tick=t=>{const k=dur?Math.min(1,(t-t0)/dur):1,e=k<.5?2*k*k:1-((-2*k+2)**2)/2;const x=from[0]+(to[0]-from[0])*e,y=from[1]+(to[1]-from[1])*e;tok.setAttribute('transform',`translate(${x} ${y-4})`);carPos=[x,y];if(k<1)anim=requestAnimationFrame(tick)};anim=requestAnimationFrame(tick)};
/* mapa real (Leaflet + OpenStreetMap/CARTO, rotas OSRM); se não carregar, fica a ilha desenhada */
let useMap=typeof L!=='undefined';
let carStep=0,carIdx=0,fitB=null;
const refit=()=>{if(!lmap||!fitB)return;const mh=$('metrics').offsetHeight;lmap.fitBounds(fitB,{paddingTopLeft:[24,mh?mh+40:24],paddingBottomRight:[24,70],maxZoom:15,animate:false})};
let lmap=null,tiles=null,routeL=null,pinL=null,carM=null,mapDay=-1,tileErr=0,tileOk=0,carLL=null,canim=null;
const routes=store.get('routes',{});
const isDark=()=>{const t=document.documentElement.dataset.theme;return t==='dark'||(!t&&matchMedia('(prefers-color-scheme: dark)').matches)};
const setTiles=()=>{if(!lmap)return;if(tiles)lmap.removeLayer(tiles);
 const E='https://server.arcgisonline.com/ArcGIS/rest/services/',T='/MapServer/tile/{z}/{y}/{x}',at='Tiles © Esri — Esri, HERE, Garmin, © OpenStreetMap';const base=isDark()?L.tileLayer(E+'Canvas/World_Dark_Gray_Base'+T,{maxZoom:19,maxNativeZoom:16,attribution:at}):L.tileLayer(E+'World_Street_Map'+T,{maxZoom:19,attribution:at});tiles=L.layerGroup([base].concat(isDark()?[L.tileLayer(E+'Canvas/World_Dark_Gray_Reference'+T,{maxZoom:19,maxNativeZoom:16})]:[])).addTo(lmap);
 base.on('tileerror',()=>{tileErr++;if(tileErr>3&&!tileOk)fallback()});base.on('tileload',()=>{tileOk++})};
window.__onTheme=setTiles;
const fallback=()=>{if(!useMap)return;useMap=false;try{lmap.remove()}catch(e){}lmap=null;$('lmap').hidden=true;svg.style.display='';carPos=null;drawSvg()};
const initMap=()=>{const el=$('lmap');el.hidden=false;svg.style.display='none';
 try{lmap=L.map(el,{zoomControl:false,attributionControl:true,maxZoom:19});L.control.zoom({position:'topright'}).addTo(lmap);setTiles();routeL=L.layerGroup().addTo(lmap);pinL=L.layerGroup().addTo(lmap)}catch(e){fallback()}};
const accent=()=>getComputedStyle(document.documentElement).getPropertyValue('--accent').trim()||'#e08a35';
const loadRoute=(i,pts)=>{const d=days[i];const seq=pts.filter((p,k)=>!k||p.join()!==pts[k-1].join());
 const drawLine=(ll,real)=>{if(i!==dayI||!routeL)return;routeL.clearLayers();L.polyline(ll,{color:isDark()?'#eba25a':'#e08a35',weight:real?4:3,opacity:.85,dashArray:real?null:'6 8'}).addTo(routeL)};
 if(routes[i]){drawLine(routes[i],true);return}
 drawLine(seq,false);
 if(seq.length<2)return;
 fetch('https://router.project-osrm.org/route/v1/driving/'+seq.map(c=>c[1].toFixed(5)+','+c[0].toFixed(5)).join(';')+'?overview=full&geometries=geojson')
  .then(r=>r.ok?r.json():Promise.reject()).then(j=>{const g=j.routes&&j.routes[0];if(!g)return;const ll=g.geometry.coordinates.map(c=>[+c[1].toFixed(5),+c[0].toFixed(5)]);routes[i]=ll;store.set('routes',routes);drawLine(ll,true)}).catch(()=>{});
};
const near=(r,c,a,b)=>{let bi=a,bd=1e9;for(let q=a;q<=b;q++){const d=(r[q][0]-c[0])**2+(r[q][1]-c[1])**2;if(d<bd){bd=d;bi=q}}return bi};
const pathAlong=(r,from,to,s0,s1)=>{if(from===to||(from[0]===to[0]&&from[1]===to[1]))return[to];if(!r||r.length<2)return[from,to];
 const n=r.length-1;let a=Math.min(carIdx,n);if((r[a][0]-from[0])**2+(r[a][1]-from[1])**2>4e-6)a=near(r,from,0,n);
 let b=s1>=s0?near(r,to,a,n):near(r,to,0,a);carIdx=b;
 const seg=s1>=s0?r.slice(a,b+1):r.slice(b,a+1).reverse();return[from].concat(seg,[to])};
const pinIcon=(n,st)=>L.divIcon({className:'lpin '+st,html:'<span>'+n+'</span>',iconSize:[26,26],iconAnchor:[13,13]});
const drawMap=()=>{if(!lmap)initMap();if(!useMap||!lmap)return;
 const d=days[dayI],base=P['Mercure Ponta Delgada Azores'];
 const pts=d.s.map((v,j)=>coordOf(d,j));
 lmap.invalidateSize();
 if(mapDay!==dayI){mapDay=dayI;carLL=null;carIdx=0;
  fitB=L.latLngBounds(pts.concat([base]));refit();
  loadRoute(dayI,pts)}
 pinL.clearLayers();
 const seen=new Map();d.s.forEach((e,j)=>{const c=P[e[3]];if(!c)return;const k=c.join();if(!seen.has(k))seen.set(k,{c,j,first:j});else seen.get(k).j=j});
 L.marker(base,{icon:L.divIcon({className:'lpin home',html:'<svg class="i"><use href="#i-bed"/></svg>',iconSize:[30,30],iconAnchor:[15,15]}),keyboard:false,zIndexOffset:500}).bindTooltip('Mercure (base)',{direction:'top',offset:[0,-14]}).addTo(pinL);
 [...seen.values()].forEach(v=>{if(v.c===base)return;const st=v.first<=stepI&&v.j>=stepI?'cur':v.j<stepI?'past':'next';
  const m=L.marker(v.c,{icon:pinIcon(v.first+1,st),keyboard:false,zIndexOffset:st==='cur'?1000:0}).addTo(pinL);
  m.on('click',()=>{stop();stepI=v.first;save();render()});
  m.bindTooltip(d.s[v.first][1],{direction:'top',offset:[0,-14],permanent:st==='cur',className:st==='cur'?'ltip cur':'ltip'})});
 const cur=pts[stepI];
 if(!carM)carM=L.marker(cur,{icon:L.divIcon({className:'lcar',iconSize:[18,18],iconAnchor:[9,9]}),interactive:false,zIndexOffset:900}).addTo(lmap);
 const from=carLL||cur,prevStep=carStep;carLL=cur;carStep=stepI;cancelAnimationFrame(canim);
 const reduce=matchMedia('(prefers-reduced-motion:reduce)').matches;
 const path=pathAlong(routes[dayI],from,cur,prevStep,stepI);
 const cum=[0];for(let q=1;q<path.length;q++)cum.push(cum[q-1]+Math.hypot(path[q][0]-path[q-1][0],(path[q][1]-path[q-1][1])*.79));
 const tot=cum[cum.length-1],t0=performance.now(),dur=reduce||!tot?0:Math.min(2300,Math.max(700,tot*9000));
 const at=dd=>{let q=1;while(q<cum.length-1&&cum[q]<dd)q++;const a=path[q-1],b=path[q],seg=cum[q]-cum[q-1]||1,f=Math.max(0,Math.min(1,(dd-cum[q-1])/seg));return[a[0]+(b[0]-a[0])*f,a[1]+(b[1]-a[1])*f]};
 const tick=t=>{const k=dur?Math.min(1,(t-t0)/dur):1,e=k<.5?2*k*k:1-((-2*k+2)**2)/2;const ll=path.length>1?at(e*tot):cur;carM.setLatLng(ll);
  if(dur&&!lmap.getBounds().pad(-.1).contains(ll))lmap.panTo(ll,{animate:false});if(k<1)canim=requestAnimationFrame(tick)};canim=requestAnimationFrame(tick);
 if(!lmap.getBounds().pad(-.15).contains(cur))lmap.panTo(cur,{animate:!reduce});
};
const draw=()=>useMap?drawMap():drawSvg();
const ro=new ResizeObserver(()=>{carPos=null;if(useMap&&lmap){lmap.invalidateSize();refit()}else drawSvg()});ro.observe($('stage'));


/* resumo do dia: o que está reservado e o que falta */
const pvItems=d=>{const L=[];const T=id=>allTasks.find(t=>t.id===id);
 if(d.n===1){L.push(['ok','plane','Voo S4125 · 14:05 → 15:35','Pago']);L.push(['ok','car','Carro Ilha Verde · levantar às 16:00 no terminal','Pago']);L.push(['ok','key','Mercure · check-in a partir das 15:00','Reservado'])}
 else if(d.n===8)L.push(['ok','out','Mercure · check-out até às 12:00','Reservado']);
 else L.push(['ok','bed','Noite no Mercure, pequeno-almoço e spa incluídos','Reservado']);
 d.s.forEach(v=>{const x=v[5]||{};if(x.b&&x.b!=='carro'){const t=T(x.b),ok=!!done[x.b];L.push([ok?'ok':'todo',x.b==='checkin'?'plane':'ticket',v[0]+' · '+v[1],x.b==='checkin'?(ok?'Feito':'Fazer check-in online'):(ok?'Reservado':'Por reservar')])}
  else if(x.bt)L.push(['soft','fork',v[0]+' · '+v[1],x.bt])});
 if(d.n===8){L.push(['ok','car','Carro · entregar às 16:00 no aeroporto','Pago']);L.push(['ok','plane','Voo S4128 · 20:00 → 23:15','Pago'])}
 return L};
const renderPv=d=>{const L=pvItems(d),n=L.filter(l=>l[0]==='todo').length;
 $('pv').innerHTML=`<summary><span>${ico('file')}RESUMO DO DIA</span><small>${n?n+' por reservar':'tudo tratado'}</small></summary><p class="pvt">${esc(d.pv||'')}</p><ul class="pvl">${L.map(l=>`<li class="${l[0]}"><span>${ico(l[1])}${esc(l[2])}</span><b>${esc(l[3])}</b></li>`).join('')}</ul>`};
/* passos */
const renderDay=()=>{
 const d=days[dayI],e=d.s[stepI],x=e[5]||{};
 $('crumb').textContent=`Dia ${d.n} de 8 · ${d.d} de fevereiro`;
 $('title').textContent=d.t;
 renderPv(d);
 $('subt').textContent=d.n===8?'Último dia: check-out, Ponta Delgada e voo às 20:00.':d.n===1?'Chegada, carro e primeira noite no Mercure.':'Sai do Mercure de manhã e volta ao fim do dia.';
 const drv=d.s.reduce((a,v)=>a+((v[5]||{}).drv||0),0),stops=d.s.filter(v=>!['bf','co','ci','fly','spa','car'].includes(v[4])).length;
 $('chips').innerHTML=`<span class="chip a">${ico('clock')}${esc(d.s[0][0])}</span><span class="chip b">${ico('car')}${fmtMin(drv)}</span><span class="chip c">${ico('pin')}${stops} paragens</span>`;
 const back=[...d.s].reverse().find(v=>v[4]==='car'&&/Regresso/.test(v[1]));
 const met=[['clock','Início',d.s[0][0]],['car','Carro',fmtMin(drv)],['pin','Paragens',String(stops)],['bed',d.n===8?'Voo':'Regresso',d.n===8?'20:00':back?back[0]:'–'],['ticket','Reservar',String(pend(d))]];
 $('metrics').innerHTML=met.map(m=>`<div class="metric"><span>${ico(m[0])}${m[1]}</span><b>${esc(m[2])}</b></div>`).join('');
 $('track').innerHTML=d.s.map((v,j)=>`<button type="button" class="st${j<stepI?' past':''}" data-s="${j}" aria-current="${j===stepI}"><span class="c">${j+1}</span><span class="l">${esc(v[0])}</span><span class="l">${esc(KL[v[4]])}</span></button>`).join('');
 $('stepn').textContent=`Passo ${stepI+1} de ${d.s.length}`;
 const on=$('track').querySelector('[aria-current=true]');if(on){const tk=$('track');const a=tk.getBoundingClientRect(),b=on.getBoundingClientRect();tk.scrollLeft+=b.left-a.left-(a.width-b.width)/2}
 $('sh').innerHTML=`<span>PASSO ${stepI+1} / ${d.s.length}</span><span class="badge ${e[4]}">${esc(KL[e[4]].toUpperCase())}</span>`;
 $('stt').textContent=e[1];
 $('when').textContent=e[0]+(x.end?' – '+x.end:'')+(x.drv?` · ${fmtMin(x.drv)} de carro até aqui`:'');
 $('desc').textContent=e[2]||(e[4]==='bf'?'Pequeno-almoço incluído no Mercure.':e[4]==='car'?'Malas e casacos no carro.':'');
 const nx=d.s[stepI+1];const hd=H.mer;
 let key;
 if(x.b){const t=allTasks.find(t=>t.id===x.b);key=['ticket',done[x.b]?'Já tratado':'Por reservar',t?t.t+'. '+t.d:'Ver checklist.']}
 else if(e[4]==='spa'||e[4]==='ci')key=['waves','Spa do Mercure',hd.x];
 else if(x.bt)key=['fork','Reservar',x.bt+' com antecedência.']
 else if(nx)key=['right','A seguir',`${nx[0]} · ${nx[1]}${(nx[5]||{}).drv?' ('+fmtMin(nx[5].drv)+' de carro)':''}`];
 else key=['check','Fim do dia',d.n===8?'Boa viagem de regresso.':'Dormir no Mercure.'];
 $('key').innerHTML=`<div class="ic">${ico(key[0])}</div><div><small>${esc(key[1].toUpperCase())}</small><p>${esc(key[2])}</p></div>`;
 const w=d.s.map(v=>v[3]).filter(q=>q!==d.to&&q!=='Mercure Ponta Delgada Azores'&&P[q]);const uw=[...new Set(w)].slice(0,8);
 $('slinks').innerHTML=`<a href="${esc(gm(e[3]))}" target="_blank" rel="noopener">Abrir no mapa ↗</a><a href="${esc(dir('Mercure Ponta Delgada Azores',d.n===8?'Aeroporto João Paulo II':'Mercure Ponta Delgada Azores',uw))}" target="_blank" rel="noopener">Percurso do dia ↗</a>`;
 $('prev').disabled=dayI===0&&stepI===0;
 $('nextl').textContent=nx?'Seguinte: '+nx[1]:dayI<7?'Dia '+(dayI+2)+': '+days[dayI+1].t:'Fim da viagem';
 $('next').disabled=!nx&&dayI===7;
 $('mstep').textContent=`Dia ${dayI+1} · passo ${stepI+1}/${d.s.length} · ${e[0]}`;$('mtitle').textContent=e[1];$('mprev').disabled=$('prev').disabled;$('mnext').disabled=$('next').disabled;
 const tr=d.tr;
 $('learn').innerHTML=`<h3>TRILHO DO DIA</h3><div class="task"><span>${ico('boot')}</span><div><b>${esc(tr.c)} · ${esc(tr.n)}</b><p>${esc(tr.info)} · ${tr.closed?'fechado no site oficial':tr.inc?'já no plano':'se houver tempo'}</p><p>${esc(tr.note)}</p><p><a href="${esc(tr.u)}" target="_blank" rel="noopener">Trilho oficial ↗</a></p></div></div>`+
  (d.s.some(v=>(v[5]||{}).b)?`<h3 style="margin-top:12px">PARA ESTE DIA</h3>`+d.s.filter(v=>(v[5]||{}).b).map(v=>{const t=allTasks.find(t=>t.id===v[5].b);return t?taskHTML(t):''}).join(''):'');
 draw();
};
const taskHTML=t=>`<div class="task${done[t.id]?' done':''}"><input type="checkbox" id="c-${t.id}" data-id="${t.id}"${done[t.id]?' checked':''}${t.fixed?' disabled':''}><div><label for="c-${t.id}">${esc(t.t)}</label><p>${esc(t.d)}</p>${(t.l||[]).length?`<p>${t.l.map(l=>`<a href="${esc(l[1])}" target="_blank" rel="noopener">${esc(l[0])} ↗</a>`).join(' · ')}</p>`:''}</div></div>`;
document.addEventListener('change',e=>{const id=e.target.dataset&&e.target.dataset.id;if(!id)return;done[id]=e.target.checked;store.set('done',done);render()});
const step=dlt=>{const d=days[dayI];let s=stepI+dlt;
 if(s<0){if(dayI===0)return;dayI--;carPos=null;s=days[dayI].s.length-1}
 else if(s>=d.s.length){if(dayI===7){stop();return}dayI++;carPos=null;s=0}
 stepI=s;save();render()};
$('prev').addEventListener('click',()=>{stop();step(-1)});
$('mprev').addEventListener('click',()=>{stop();step(-1)});$('mnext').addEventListener('click',()=>{stop();step(1)});
$('next').addEventListener('click',()=>{stop();step(1)});
$('track').addEventListener('click',e=>{const b=e.target.closest('[data-s]');if(b){stop();stepI=+b.dataset.s;save();render()}});
const stop=()=>{playing=false;clearInterval(timer);$('play').innerHTML=ico('play')+'<span>Reproduzir</span>'};
const play=()=>{if(playing)return stop();playing=true;$('play').innerHTML=ico('pause')+'<span>Pausa</span>';timer=setInterval(()=>{const d=days[dayI];if(stepI>=d.s.length-1)return stop();step(1)},2600)};
$('play').addEventListener('click',play);
$('replay').addEventListener('click',()=>{stop();stepI=0;carPos=null;save();render();play()});
document.addEventListener('keydown',e=>{if(view!=='roteiro'||/INPUT|TEXTAREA|SELECT/.test(e.target.tagName))return;
 if(e.key==='ArrowRight'){stop();step(1)}else if(e.key==='ArrowLeft'){stop();step(-1)}else if(e.key==='r'||e.key==='R'){$('replay').click()}else if(e.key===' '){e.preventDefault();play()}});

/* outras vistas */
const renderPage=()=>{const el=$('page');
 if(view==='reservas'){const cx=tasks.find(g=>/Cancelar/.test(g.g));
  el.innerHTML=`<p class="crumb">Reservas</p><h1>Tudo o que está marcado</h1><p class="sub">Um hotel para as 7 noites, carro e voos. Valores do Booking a 30 nov 2026.</p>
  <div class="grid">
  <div class="tile"><span class="chip b">${ico('check')}Pago</span><h3>Voos ${esc(flights.out.c)} e ${esc(flights.back.c)}</h3><p>${esc(flights.out.d)} · ${esc(flights.out.t)}</p><p>${esc(flights.back.d)} · ${esc(flights.back.t)}</p><p class="big">${eur(flights.price)}</p></div>
  <div class="tile"><span class="chip a">${ico('clock')}Cobrado pelo Booking mais tarde</span><h3>${esc(hotel.n)}</h3><p>20 → 27 fev · ${hotel.nights} noites · ${esc(hotel.room)}</p><p>Pequeno-almoço e spa incluídos. Cancelamento grátis até ${esc(hotel.free)}.</p><p class="big">${eur(hotel.p)}</p></div>
  <div class="tile"><span class="chip b">${ico('check')}Pago</span><h3>Carro · ${esc(car.n)}</h3><p>20 fev 16:00 → 27 fev 16:00, aeroporto. Proteção Total do Booking.</p><p>A Filipa conduz. Caução de ${car.deposit.toLocaleString('pt-PT')} € em cartão de débito físico com PIN.</p><p class="big">${eur(car.p)}</p></div>
  </div>
  <div class="group card" style="padding:16px 20px;margin-top:24px"><h3>${esc(cx.g)}<small>${esc(cx.sub)}</small></h3>${cx.items.map(taskHTML).join('')}</div>`}
 else if(view==='orcamento'){const rows=[['Voos (2 pessoas)',flights.price,flights.price],['Mercure Ponta Delgada, 7 noites',hotel.p,0],...extras];
  const tot=rows.reduce((a,r)=>a+r[1],0),paid=rows.reduce((a,r)=>a+r[2],0);
  el.innerHTML=`<p class="crumb">Orçamento · 2 pessoas</p><h1>${eur(tot)} sem refeições</h1><p class="sub">Já pago: ${eur(paid)} (voos e carro). Falta: ${eur(tot-paid)}.</p>
  <div class="bar" style="height:12px;max-width:640px;margin-top:14px"><i style="width:${paid/tot*100}%"></i></div>
  <div class="scroll" style="margin-top:20px;max-width:860px"><table><thead><tr><th>Item</th><th class="n">Valor</th><th class="n">Já pago</th></tr></thead><tbody>${rows.map(r=>`<tr><td>${esc(r[0])}</td><td class="n">${eur(r[1])}</td><td class="n">${r[2]?eur(r[2]):'–'}</td></tr>`).join('')}</tbody><tfoot><tr><td>Total</td><td class="n">${eur(tot)}</td><td class="n">${eur(paid)}</td></tr></tfoot></table></div>
  <p class="sub" style="font-size:13px;margin-top:10px">Parque Terra Nostra, gasolina e canyoning são estimativas. As reservas antigas a cancelar não entram no total.</p>`}
 else if(view==='checklist'){const n=allTasks.filter(t=>done[t.id]).length;
  el.innerHTML=`<p class="crumb">Checklist</p><h1>${n} de ${allTasks.length} feitos</h1><div class="bar" style="height:12px;max-width:640px"><i style="width:${n/allTasks.length*100}%"></i></div>`+
  `<div class="grid">${tasks.map(g=>`<div class="card group" style="padding:16px 20px;margin:0"><h3>${esc(g.g)}<small>${esc(g.sub)}</small></h3>${g.items.map(taskHTML).join('')}</div>`).join('')}</div>`}
};

const render=()=>{
 document.querySelectorAll('#tabs [data-v]').forEach(b=>b.setAttribute('aria-selected',b.dataset.v===view));
 const r=view==='roteiro';$('centre').hidden=!r;$('right').hidden=!r;$('page').hidden=r;$('mbar').hidden=!r;
 renderSide();if(r)renderDay();else{stop();renderPage()}
};
seen[dayI+'-'+stepI]=1;stop();render();
}
