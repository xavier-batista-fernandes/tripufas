/* Tripufas trip engine: renders one trip from window.TRIP (a file in trips/) */
{
const TRIP=window.TRIP;
const P=TRIP.places||{};
const days=TRIP.stages.flatMap(stage=>stage.days.map(d=>Object.assign(d,{stage})));
const tasks=TRIP.tasks||[];
const N=days.length,LAST=N-1;
const {t,loc}=I18N;
const dayDate=i=>Tripufas.longDate(DATES[i]),dayTag=i=>Tripufas.dayTag(DATES[i]);
const baseQuery=d=>d.stage.base.query,baseName=d=>d.stage.base.name;
const $=id=>document.getElementById(id);
const esc=s=>String(s??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const eur=v=>v.toLocaleString(I18N.locale,{style:'currency',currency:'EUR'});
const ico=n=>`<svg class="i" aria-hidden="true"><use href="#i-${n}"/></svg>`;
const gm=q=>'https://www.google.com/maps/search/?api=1&query='+encodeURIComponent(q);
const dir=(o,d,w)=>'https://www.google.com/maps/dir/?api=1&travelmode=driving&origin='+encodeURIComponent(o)+'&destination='+encodeURIComponent(d)+(w.length?'&waypoints='+w.map(encodeURIComponent).join('%7C'):'');
const fmtMin=m=>m<60?m+' min':Math.floor(m/60)+' h'+(m%60?' '+String(m%60).padStart(2,'0'):'');
const KL=t('kinds');
$('kbd').innerHTML=t('keys',{a:'<kbd>←</kbd> <kbd>→</kbd>',r:'<kbd>R</kbd>',s:'<kbd>'+t('space')+'</kbd>'});
const IC={fly:'plane',car:'car',ci:'key',co:'out',bf:'coffee',eat:'fork',see:'camera',walk:'boot',swim:'waves',museum:'landmark',sun:'sunset',shop:'bag',act:'ticket',spa:'waves'};


/* state */
const SP=(TRIP.storageKey||'tripufas-'+TRIP.slug)+'-';
const store={get(k,d){try{const v=localStorage.getItem(SP+k);return v==null?d:JSON.parse(v)}catch(e){return d}},set(k,v){try{localStorage.setItem(SP+k,JSON.stringify(v))}catch(e){}}};
const DATES=days.map((d,i)=>new Date(Date.parse(TRIP.start)+i*864e5).toISOString().slice(0,10));
const todayIdx=DATES.indexOf(new Date().toISOString().slice(0,10));
let dayI=todayIdx>=0?todayIdx:Math.min(LAST,Math.max(0,store.get('day',0)));
let stepI=Math.max(0,store.get('step',0));if(stepI>=days[dayI].stops.length)stepI=0;
const VIEWS=['itinerary','bookings','budget','checklist'],OLD_VIEWS={roteiro:'itinerary',reservas:'bookings',orcamento:'budget'};
const hashView=()=>{const h=location.hash.slice(1);return OLD_VIEWS[h]||h};
let view=VIEWS.includes(hashView())?hashView():'itinerary';
const done=store.get('done',{});
const allTasks=tasks.flatMap(g=>g.items);
allTasks.forEach(t=>{if(t.fixed)done[t.id]=true});
let playing=false,timer=null,carPos=null,anim=null;

/* top bar */
$('tabs').addEventListener('click',e=>{const b=e.target.closest('[data-v]');if(b)go(b.dataset.v)});
const go=v=>{view=v;try{history.replaceState(null,'','#'+v)}catch(e){}render()};
window.addEventListener('hashchange',()=>{const v=hashView();if(VIEWS.includes(v)&&v!==view){view=v;render()}});
const left=Math.round((Date.parse(DATES[0])-Date.parse(new Date().toISOString().slice(0,10)))/864e5);
$('count').textContent=left>0?t('daysLeft',{n:left}):todayIdx>=0?t('tripDay',{n:todayIdx+1}):t('enjoy');


/* sidebar */
const pend=d=>d.stops.map(e=>(e[5]||{}).b).filter(b=>b&&!done[b]).length;
const FC=['#d9a868','#5fa35a','#7d5fd6','#e0874a','#4a86d9','#3f9e93','#d65a78','#9aa33f'];
const seen=store.get('seen',{});const opened=new Set([dayI]);
const renderSide=()=>{
 $('dlist').innerHTML=days.map((d,i)=>{const op=opened.has(i),cur=view==='itinerary'&&i===dayI;const vis=d.stops.filter((v,j)=>seen[i+'-'+j]).length;
  return `<div class="fold${op?' open':''}"><button type="button" class="fh${cur?' cur':''}" data-fold="${i}" aria-expanded="${op}"><svg class="i chev" aria-hidden="true"><use href="#i-chev"/></svg><svg class="i fic" style="color:${FC[i]}" aria-hidden="true"><use href="#i-folderf"/></svg><span class="t">${String(i+1).padStart(2,'0')}. ${esc(dayTag(i))} · ${esc(loc(d.label))}</span><span class="cnt">${vis}/${d.stops.length}</span></button>`+
  (op?`<ul class="files">${d.stops.map((v,j)=>`<li><button type="button" class="file" data-d="${i}" data-s="${j}" aria-current="${cur&&j===stepI}"><svg class="i" aria-hidden="true"><use href="#i-file"/></svg><span class="t">${esc(loc(v[1]))}</span><time>${esc(v[0])}</time></button></li>`).join('')}</ul>`:'')+`</div>`}).join('');
 const n=allTasks.filter(t=>done[t.id]).length;
 $('progn').textContent=n+' / '+allTasks.length;$('progb').style.width=(n/allTasks.length*100)+'%';
 $('navck').textContent=n+'/'+allTasks.length;
};
$('dlist').addEventListener('click',e=>{
 const f=e.target.closest('[data-fold]');
 if(f){const i=+f.dataset.fold;if(i!==dayI||view!=='itinerary'){stop();dayI=i;stepI=0;carPos=null;opened.clear();opened.add(i);view='itinerary';try{history.replaceState(null,'','#itinerary')}catch(err){}save();render()}else{opened.has(i)?opened.delete(i):opened.add(i);renderSide()}return}
 const b=e.target.closest('[data-s]');if(b){stop();const i=+b.dataset.d;if(i!==dayI)carPos=null;dayI=i;stepI=+b.dataset.s;view='itinerary';try{history.replaceState(null,'','#itinerary')}catch(err){}save();render()}});
document.querySelector('.navs').addEventListener('click',e=>{const b=e.target.closest('[data-v]');if(b)go(b.dataset.v)});
const save=()=>{store.set('day',dayI);store.set('step',stepI);if(!opened.has(dayI)){opened.clear();opened.add(dayI)}seen[dayI+'-'+stepI]=1;store.set('seen',seen)};

/* stage: isometric island (fallback when the real map is unavailable) */
const svg=$('svg');
const coordOf=(d,j)=>{for(let k=j;k>=0;k--){const c=P[d.stops[k][3]];if(c)return c}return P[baseQuery(d)]};
let proj=null;
const makeProj=(W,H,focus)=>{const island=days[dayI].stage.outline||[];const ref=island.length?island.map(p=>[p[1],p[0]]):focus;const lat0=ref.reduce((a,p)=>a+p[0],0)/ref.length,lon0=ref.reduce((a,p)=>a+p[1],0)/ref.length,c=Math.cos(lat0*Math.PI/180);const raw=(la,lo)=>{const x=(lo-lon0)*c*100,y=(lat0-la)*100;return[x+y*.35,y*.75-x*.12]};
 const pts=(focus&&focus.length?focus:island.map(p=>[p[1],p[0]])).map(p=>raw(p[0],p[1]));const xs=pts.map(p=>p[0]),ys=pts.map(p=>p[1]);
 let minX=Math.min(...xs),maxX=Math.max(...xs),minY=Math.min(...ys),maxY=Math.max(...ys);
 const mx=Math.max(38,(maxX-minX)*1.3),my=Math.max(17,(maxY-minY)*1.5),cx=(minX+maxX)/2,cy=(minY+maxY)/2;
 const mh=document.getElementById('metrics').offsetHeight,top=mh?mh+80:40,bot=70,pad=W<500?20:40;const k=Math.min((W-2*pad)/mx,(H-top-bot)/my);
 const ox=W/2-cx*k,oy=top+(H-top-bot)/2-cy*k;
 return (la,lo)=>{const r=raw(la,lo);return[ox+r[0]*k,oy+r[1]*k]}};
const drawSvg=()=>{
 const W=svg.clientWidth,Hh=svg.clientHeight;if(!W||!Hh||view!=='itinerary')return;
 const d=days[dayI];proj=makeProj(W,Hh,d.stops.map(v=>P[v[3]]).filter(Boolean).concat([P[baseQuery(d)]]));
 const path=(d.stage.outline||[]).map((p,i)=>(i?'L':'M')+proj(p[1],p[0]).map(v=>v.toFixed(1)).join(',')).join('')+'Z';
 const dep=Math.max(10,W/70);
 const seen=new Map();d.stops.forEach((e,j)=>{const c=P[e[3]];if(!c)return;const key=c.join();if(!seen.has(key))seen.set(key,{c,j,first:j});else seen.get(key).j=j});
 const route=d.stops.map((e,j)=>proj(...coordOf(d,j)));
 const routeD=route.map((p,i)=>(i?'L':'M')+p[0].toFixed(1)+','+p[1].toFixed(1)).join('');
 const doneD=route.slice(0,stepI+1).map((p,i)=>(i?'L':'M')+p[0].toFixed(1)+','+p[1].toFixed(1)).join('');
 const base=proj(...P[baseQuery(d)]),ap=proj(...(P[d.stage.airport]||P[baseQuery(d)]));
 const cur=P[d.stops[stepI][3]]?proj(...P[d.stops[stepI][3]]):route[stepI];
 const pins=[...seen.values()].filter(v=>v.c!==P[baseQuery(d)]&&v.c!==(P[d.stage.airport]||P[baseQuery(d)])).map(v=>{const [x,y]=proj(...v.c);const st=v.first<=stepI&&v.j>=stepI?'cur':v.j<stepI?'past':'next';const h=st==='cur'?30:22;
  return `<g opacity="${st==='past'?.55:1}"><ellipse cx="${x}" cy="${y}" rx="7" ry="3.5" fill="var(--edge)" opacity=".25"/><line x1="${x}" y1="${y}" x2="${x}" y2="${y-h}" stroke="var(--edge)" stroke-width="2"/><circle cx="${x}" cy="${y-h}" r="${st==='cur'?13:10}" fill="${st==='cur'?'var(--green)':st==='past'?'var(--line)':'var(--panel2)'}" stroke="var(--edge)" stroke-width="2"/><text x="${x}" y="${y-h+4}" text-anchor="middle" font-size="${st==='cur'?13:11}" font-weight="800" fill="var(--ink)" style="stroke-width:0">${v.first+1}</text></g>`}).join('');
 const house=(x,y)=>`<g><path d="M${x-14},${y-8} L${x},${y-16} L${x+14},${y-8} L${x},${y} Z" fill="var(--peach)" stroke="var(--edge)" stroke-width="1.5"/><path d="M${x-14},${y-8} L${x-14},${y-26} L${x},${y-34} L${x},${y-16} Z" fill="var(--panel2)" stroke="var(--edge)" stroke-width="1.5"/><path d="M${x},${y-16} L${x},${y-34} L${x+14},${y-26} L${x+14},${y-8} Z" fill="var(--side)" stroke="var(--edge)" stroke-width="1.5"/><path d="M${x-16},${y-25} L${x},${y-44} L${x+16},${y-25} L${x},${y-33} Z" fill="var(--accent)" stroke="var(--edge)" stroke-width="1.5"/></g>`;
 const lt=loc(d.stops[stepI][1]);const label=lt.length>34?lt.slice(0,32)+'…':lt;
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
/* real map (Leaflet + Esri tiles, OSRM routes); falls back to the drawn island */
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
 const d=days[dayI],base=P[baseQuery(d)];
 const pts=d.stops.map((v,j)=>coordOf(d,j));
 lmap.invalidateSize();
 if(mapDay!==dayI){mapDay=dayI;carLL=null;carIdx=0;
  fitB=L.latLngBounds(pts.concat([base]));refit();
  loadRoute(dayI,pts)}
 pinL.clearLayers();
 const seen=new Map();d.stops.forEach((e,j)=>{const c=P[e[3]];if(!c)return;const k=c.join();if(!seen.has(k))seen.set(k,{c,j,first:j});else seen.get(k).j=j});
 L.marker(base,{icon:L.divIcon({className:'lpin home',html:'<svg class="i"><use href="#i-bed"/></svg>',iconSize:[30,30],iconAnchor:[15,15]}),keyboard:false,zIndexOffset:500}).bindTooltip(baseName(d)+' ('+t('base_')+')',{direction:'top',offset:[0,-14]}).addTo(pinL);
 [...seen.values()].forEach(v=>{if(v.c===base)return;const st=v.first<=stepI&&v.j>=stepI?'cur':v.j<stepI?'past':'next';
  const m=L.marker(v.c,{icon:pinIcon(v.first+1,st),keyboard:false,zIndexOffset:st==='cur'?1000:0}).addTo(pinL);
  m.on('click',()=>{stop();stepI=v.first;save();render()});
  m.bindTooltip(loc(d.stops[v.first][1]),{direction:'top',offset:[0,-14],permanent:st==='cur',className:st==='cur'?'ltip cur':'ltip'})});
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


/* day summary: what is booked and what is still missing */
const briefItems=d=>{const out=(d.booked||[]).map(l=>[l[0],l[1],loc(l[2]),loc(l[3])]);
 d.stops.forEach(v=>{const x=v[5]||{};if(x.b&&x.b!=='carro'){const ok=!!done[x.b];out.push([ok?'ok':'todo',x.b==='checkin'?'plane':'ticket',v[0]+' · '+loc(v[1]),x.b==='checkin'?(ok?t('kDone'):t('kCheckin')):(ok?t('kBooked'):t('kToBook'))])}
  else if(x.bt)out.push(['soft','fork',v[0]+' · '+loc(v[1]),loc(x.bt)])});
 return out.concat((d.bookedAfter||[]).map(l=>[l[0],l[1],loc(l[2]),loc(l[3])]))};
const renderBrief=d=>{const items=briefItems(d),n=items.filter(l=>l[0]==='todo').length;
 $('brief').innerHTML=`<summary><span>${ico('file')}${esc(t('brief'))}</span><small>${esc(n?t('nToBook',{n}):t('allSet'))}</small></summary><p class="brieft">${esc(loc(d.brief)||'')}</p><ul class="briefl">${items.map(l=>`<li class="${l[0]}"><span>${ico(l[1])}${esc(l[2])}</span><b>${esc(l[3])}</b></li>`).join('')}</ul>`};
/* steps */
const renderDay=()=>{
 const d=days[dayI],e=d.stops[stepI],x=e[5]||{};
 $('crumb').textContent=t('dayOf',{n:dayI+1,total:N,date:dayDate(dayI)})+(TRIP.stages.length>1?' · '+loc(d.stage.name):'');
 $('title').textContent=loc(d.title);
 renderBrief(d);
 $('subt').textContent=loc(d.sub)||'';
 const drv=d.stops.reduce((a,v)=>a+((v[5]||{}).drv||0),0),stops=d.stops.filter(v=>!['bf','co','ci','fly','spa','car'].includes(v[4])).length;
 $('chips').innerHTML=`<span class="chip a">${ico('clock')}${esc(d.stops[0][0])}</span><span class="chip b">${ico('car')}${fmtMin(drv)}</span><span class="chip c">${ico('pin')}${esc(t('stops',{n:stops}))}</span>`;
 const back=d.stops.slice(1).reverse().find(v=>v[4]==='car'&&v[3]===baseQuery(d));
 const met=[['clock',t('start'),d.stops[0][0]],['car',t('car'),fmtMin(drv)],['pin',t('stopsLabel'),String(stops)],['bed',loc(d.endLabel)||t('back'),d.endTime||(back?back[0]:'–')],['ticket',t('toBook'),String(pend(d))]];
 $('metrics').innerHTML=met.map(m=>`<div class="metric"><span>${ico(m[0])}${m[1]}</span><b>${esc(m[2])}</b></div>`).join('');
 $('track').innerHTML=d.stops.map((v,j)=>`<button type="button" class="st${j<stepI?' past':''}" data-s="${j}" aria-current="${j===stepI}"><span class="c">${j+1}</span><span class="l">${esc(v[0])}</span><span class="l">${esc(KL[v[4]])}</span></button>`).join('');
 $('stepn').textContent=t('stepOf',{n:stepI+1,total:d.stops.length});
 const on=$('track').querySelector('[aria-current=true]');if(on){const tk=$('track');const a=tk.getBoundingClientRect(),b=on.getBoundingClientRect();tk.scrollLeft+=b.left-a.left-(a.width-b.width)/2}
 $('sh').innerHTML=`<span>${esc(t('stepUpper',{n:stepI+1,total:d.stops.length}))}</span><span class="badge ${e[4]}">${esc(KL[e[4]].toUpperCase())}</span>`;
 $('stt').textContent=loc(e[1]);
 $('when').textContent=e[0]+(x.end?' – '+x.end:'')+(x.drv?' · '+t('driveHere',{t:fmtMin(x.drv)}):'');
 $('desc').textContent=loc(e[2])||(e[4]==='bf'?t('breakfastAt',{name:baseName(d)}):e[4]==='car'?t('carBags'):'');
 const nx=d.stops[stepI+1];const hd=d.stage.base;
 let key;
 if(x.b){const task=allTasks.find(k=>k.id===x.b);key=['ticket',done[x.b]?t('alreadyDone'):t('kToBook'),task?loc(task.t)+'. '+loc(task.d):t('seeChecklist')]}
 else if(e[4]==='spa'||e[4]==='ci')key=['waves',t('spaAt',{name:hd.name}),loc(hd.info)||''];
 else if(x.bt)key=['fork',t('toBook'),t('bookAhead',{what:loc(x.bt)})]
 else if(nx)key=['right',t('next'),`${nx[0]} · ${loc(nx[1])}${(nx[5]||{}).drv?' ('+t('byCar',{t:fmtMin(nx[5].drv)})+')':''}`];
 else key=['check',t('endOfDay'),loc(d.endText)||t('sleepAt',{name:baseName(d)})];
 $('key').innerHTML=`<div class="ic">${ico(key[0])}</div><div><small>${esc(key[1].toUpperCase())}</small><p>${esc(key[2])}</p></div>`;
 const w=d.stops.map(v=>v[3]).filter(q=>q!==d.to&&q!==baseQuery(d)&&P[q]);const uw=[...new Set(w)].slice(0,8);
 $('slinks').innerHTML=`<a href="${esc(gm(e[3]))}" target="_blank" rel="noopener">${esc(t('openMap'))} ↗</a><a href="${esc(dir(baseQuery(d),d.to||baseQuery(d),uw))}" target="_blank" rel="noopener">${esc(t('dayRoute'))} ↗</a>`;
 $('prev').disabled=dayI===0&&stepI===0;
 $('nextl').textContent=nx?t('nextStep',{name:loc(nx[1])}):dayI<LAST?t('nextDay',{n:dayI+2,name:loc(days[dayI+1].title)}):t('tripEnd');
 $('next').disabled=!nx&&dayI===LAST;
 $('mstep').textContent=t('mobileStep',{d:dayI+1,n:stepI+1,total:d.stops.length,time:e[0]});$('mtitle').textContent=loc(e[1]);$('mprev').disabled=$('prev').disabled;$('mnext').disabled=$('next').disabled;
 const tr=d.trail;
 $('learn').innerHTML=(tr?`<h3>${esc(t('trail'))}</h3><div class="task"><span>${ico('boot')}</span><div><b>${esc(tr.c)} · ${esc(loc(tr.n))}</b><p>${esc(loc(tr.info))} · ${esc(tr.closed?t('trailClosed'):tr.inc?t('trailIn'):t('trailMaybe'))}</p><p>${esc(loc(tr.note))}</p><p><a href="${esc(tr.u)}" target="_blank" rel="noopener">${esc(t('trailLink'))} ↗</a></p></div></div>`:'')+
  (d.stops.some(v=>(v[5]||{}).b)?`<h3 style="margin-top:12px">${esc(t('forThisDay'))}</h3>`+d.stops.filter(v=>(v[5]||{}).b).map(v=>{const task=allTasks.find(k=>k.id===v[5].b);return task?taskHTML(task):''}).join(''):'');
 draw();
};
const taskHTML=k=>`<div class="task${done[k.id]?' done':''}"><input type="checkbox" id="c-${k.id}" data-id="${k.id}"${done[k.id]?' checked':''}${k.fixed?' disabled':''}><div><label for="c-${k.id}">${esc(loc(k.t))}</label><p>${esc(loc(k.d))}</p>${(k.l||[]).length?`<p>${k.l.map(l=>`<a href="${esc(l[1])}" target="_blank" rel="noopener">${esc(loc(l[0]))} ↗</a>`).join(' · ')}</p>`:''}</div></div>`;
document.addEventListener('change',e=>{const id=e.target.dataset&&e.target.dataset.id;if(!id)return;done[id]=e.target.checked;store.set('done',done);render()});
const step=dlt=>{const d=days[dayI];let s=stepI+dlt;
 if(s<0){if(dayI===0)return;dayI--;carPos=null;s=days[dayI].stops.length-1}
 else if(s>=d.stops.length){if(dayI===LAST){stop();return}dayI++;carPos=null;s=0}
 stepI=s;save();render()};
$('prev').addEventListener('click',()=>{stop();step(-1)});
$('mprev').addEventListener('click',()=>{stop();step(-1)});$('mnext').addEventListener('click',()=>{stop();step(1)});
$('next').addEventListener('click',()=>{stop();step(1)});
$('track').addEventListener('click',e=>{const b=e.target.closest('[data-s]');if(b){stop();stepI=+b.dataset.s;save();render()}});
const stop=()=>{playing=false;clearInterval(timer);$('play').innerHTML=ico('play')+'<span>'+esc(t('play'))+'</span>'};
const play=()=>{if(playing)return stop();playing=true;$('play').innerHTML=ico('pause')+'<span>'+esc(t('pause'))+'</span>';timer=setInterval(()=>{const d=days[dayI];if(stepI>=d.stops.length-1)return stop();step(1)},2600)};
$('play').addEventListener('click',play);
$('replay').addEventListener('click',()=>{stop();stepI=0;carPos=null;save();render();play()});
document.addEventListener('keydown',e=>{if(view!=='itinerary'||/INPUT|TEXTAREA|SELECT/.test(e.target.tagName))return;
 if(e.key==='ArrowRight'){stop();step(1)}else if(e.key==='ArrowLeft'){stop();step(-1)}else if(e.key==='r'||e.key==='R'){$('replay').click()}else if(e.key===' '){e.preventDefault();play()}});

/* other views */
const renderPage=()=>{const el=$('page');
 if(view==='bookings'){const B=TRIP.bookings||{tiles:[]};const cx=B.group&&tasks.find(g=>loc(g.g)===loc(B.group));
  el.innerHTML=`<h1>${esc(t('bookings'))}</h1><p class="sub">${esc(loc(B.intro)||'')}</p>
  <div class="grid">${B.tiles.map(b=>`<div class="tile"><span class="chip ${esc(b.tone||'b')}">${ico(b.icon||'check')}${esc(loc(b.status))}</span><h2>${esc(loc(b.title))}</h2>${(b.lines||[]).map(l=>`<p>${esc(loc(l))}</p>`).join('')}${b.price!=null?`<p class="big">${eur(b.price)}</p>`:''}</div>`).join('')}</div>
  ${cx?`<div class="group card" style="padding:16px 20px;margin-top:24px"><h2>${esc(loc(cx.g))}<small>${esc(loc(cx.sub))}</small></h2>${cx.items.map(taskHTML).join('')}</div>`:''}`}
 else if(view==='budget'){const B=TRIP.budget||{rows:[]};const rows=B.rows;
  const tot=rows.reduce((a,r)=>a+r[1],0),paid=rows.reduce((a,r)=>a+r[2],0);
  el.innerHTML=`<h1>${esc(t('budget'))}</h1><p class="sub">${esc(t('budgetLine',{people:B.people?t('nPeople',{n:B.people}):'',total:eur(tot),label:loc(B.label)||'',paid:eur(paid),note:B.paidNote?' ('+loc(B.paidNote)+')':'',left:eur(tot-paid)}))}</p>
  <div class="bar" style="height:12px;max-width:640px;margin-top:14px" role="progressbar" aria-label="${esc(t('paidSoFar'))}" aria-valuemin="0" aria-valuemax="100" aria-valuenow="${Math.round(tot?paid/tot*100:0)}"><i style="width:${tot?paid/tot*100:0}%"></i></div>
  <div class="scroll" style="margin-top:20px;max-width:860px"><table><thead><tr><th scope="col">${esc(t('item'))}</th><th scope="col" class="n">${esc(t('value'))}</th><th scope="col" class="n">${esc(t('paidSoFar'))}</th></tr></thead><tbody>${rows.map(r=>`<tr><td>${esc(loc(r[0]))}</td><td class="n">${eur(r[1])}</td><td class="n">${r[2]?eur(r[2]):'–'}</td></tr>`).join('')}</tbody><tfoot><tr><td>${esc(t('total'))}</td><td class="n">${eur(tot)}</td><td class="n">${eur(paid)}</td></tr></tfoot></table></div>
  ${B.note?`<p class="sub" style="font-size:13px;margin-top:10px">${esc(loc(B.note))}</p>`:''}`}
 else if(view==='checklist'){const n=allTasks.filter(t=>done[t.id]).length;
  el.innerHTML=`<h1>${esc(t('checklist'))}</h1><p class="sub">${esc(t('doneOf',{n,total:allTasks.length}))}</p><div class="bar" style="height:12px;max-width:640px"><i style="width:${n/allTasks.length*100}%"></i></div>`+
  `<div class="grid">${tasks.map(g=>`<div class="card group" style="padding:16px 20px;margin:0"><h2>${esc(loc(g.g))}<small>${esc(loc(g.sub))}</small></h2>${g.items.map(taskHTML).join('')}</div>`).join('')}</div>`}
};

const render=()=>{
 document.querySelectorAll('#tabs [data-v]').forEach(b=>{if(b.dataset.v===view)b.setAttribute('aria-current','page');else b.removeAttribute('aria-current')});
 Tripufas.crumbs([{text:t('trips'),href:'./',icon:'globe'},{text:loc(TRIP.title),href:'?trip='+encodeURIComponent(TRIP.slug)+'#itinerary'}].concat(view==='itinerary'?[{text:t('dayShort',{n:dayI+1,date:dayTag(dayI)})}]:[{text:t(view)}]));
 const r=view==='itinerary';$('centre').hidden=!r;$('right').hidden=!r;$('page').hidden=r;$('mbar').hidden=!r;
 renderSide();if(r)renderDay();else{stop();renderPage()}
};
seen[dayI+'-'+stepI]=1;stop();render();
}
