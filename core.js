/* Tripufas bootstrap: settings (theme, language), breadcrumbs, trip list and loading one trip (?trip=<name>) */
window.Tripufas={list:[],trips:{},add(trip){this.trips[trip.slug]=trip}};
(()=>{
const {t,loc,locale}=I18N;
const $=id=>document.getElementById(id);
const esc=s=>String(s??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const ico=n=>`<svg class="i" aria-hidden="true"><use href="#i-${n}"/></svg>`;
const today=()=>new Date().toISOString().slice(0,10);
I18N.apply();

/* theme, shared by every page (the storage key comes from the first version of the app) */
const THEME_KEY='acores-theme';
let theme='auto';try{theme=localStorage.getItem(THEME_KEY)||'auto'}catch(e){}
const setTheme=v=>{theme=v;if(v==='auto')delete document.documentElement.dataset.theme;else document.documentElement.dataset.theme=v;
 try{localStorage.setItem(THEME_KEY,v)}catch(e){}if(window.__onTheme)window.__onTheme()};
setTheme(theme);

/* settings dialog: language, theme and per-trip data */
const dlg=$('settings'),form=dlg.querySelector('form');
const syncSettings=()=>{form.elements.lang.value=I18N.lang;form.elements.theme.value=theme};
$('openSettings').addEventListener('click',()=>{syncSettings();dlg.showModal()});
dlg.addEventListener('click',e=>{if(e.target===dlg)dlg.close()}); /* click on the backdrop closes */
form.addEventListener('change',e=>{
 if(e.target.name==='theme')setTheme(e.target.value);
 if(e.target.name==='lang'&&e.target.value!==I18N.lang)I18N.setLang(e.target.value);
});
$('buildInfo').textContent=t('version',{v:window.TRIPUFAS_BUILD&&!/__/.test(window.TRIPUFAS_BUILD)?window.TRIPUFAS_BUILD:'dev'});
/* the trip engine registers a reset handler when a trip is open */
Tripufas.onReset=null;
$('resetChecklist').addEventListener('click',()=>{if(Tripufas.onReset&&confirm(t('resetConfirm'))){Tripufas.onReset();dlg.close()}});

/* credits and licences: required attribution for the map data and services */
const CREDITS=[
 ['OpenStreetMap contributors','https://www.openstreetmap.org/copyright','creditOsm'],
 ['CARTO','https://carto.com/attributions','creditCarto'],
 ['MapLibre GL JS','https://maplibre.org/','creditMaplibre'],
 ['AWS Terrain Tiles','https://registry.opendata.aws/terrain-tiles/','creditTerrain'],
 ['OSRM','https://project-osrm.org/','creditOsrm'],
 ['JetBrains Mono / Google Fonts','https://fonts.google.com/specimen/JetBrains+Mono','creditFonts'],
 ['unpkg','https://unpkg.com/','creditUnpkg']];
const cdlg=$('credits');
$('creditList').innerHTML=CREDITS.map(([n,u,k])=>`<li><a href="${esc(u)}" target="_blank" rel="noopener">${esc(n)}</a><span>${esc(t(k))}</span></li>`).join('');
Tripufas.openCredits=()=>{if(dlg.open)dlg.close();cdlg.showModal()};
$('openCredits').addEventListener('click',Tripufas.openCredits);
cdlg.addEventListener('click',e=>{if(e.target===cdlg)cdlg.close()});
/* the map's (i) button links here */
document.addEventListener('click',e=>{const a=e.target.closest('a[data-credits]');if(a){e.preventDefault();Tripufas.openCredits()}});

/* breadcrumbs: [{text, href, icon}], the last item is the current page */
Tripufas.crumbs=items=>{$('crumbs').innerHTML='<ol>'+items.map((it,i)=>i<items.length-1
 ?`<li><a href="${esc(it.href)}">${it.icon?ico(it.icon):''}${esc(it.text)}</a></li>`
 :`<li><span aria-current="page">${it.icon?ico(it.icon):''}${esc(it.text)}</span></li>`).join('')+'</ol>'};

/* date helpers (ISO yyyy-mm-dd in, localised text out) */
const parts=iso=>{const [y,m,d]=iso.split('-').map(Number);return{y,m,d,wd:new Date(Date.UTC(y,m-1,d)).getUTCDay()}};
const range=(a,b)=>{const A=parts(a),B=parts(b),M=t('months');
 return A.y!==B.y?`${A.d} ${M[A.m-1]} ${A.y} – ${B.d} ${M[B.m-1]} ${B.y}`:A.m!==B.m?`${A.d} ${M[A.m-1]} – ${B.d} ${M[B.m-1]} ${B.y}`:`${A.d}–${B.d} ${M[B.m-1]} ${B.y}`};
const dayTag=iso=>{const p=parts(iso);return t('weekdays')[p.wd]+' '+p.d};
const longDate=iso=>{const p=parts(iso);return t('longDate',{wd:t('weekdays')[p.wd],d:p.d,month:t('monthsLong')[p.m-1]})};
const country=code=>{try{return new Intl.DisplayNames([locale],{type:'region'}).of(code)}catch(e){return code}};
const dayCount=trip=>Math.round((Date.parse(trip.end)-Date.parse(trip.start))/864e5)+1;
const status=trip=>today()>trip.end?'past':today()>=trip.start?'now':'soon';
Object.assign(Tripufas,{range,dayTag,longDate,country,esc,ico});

/* local files get ?v=<build> so a new deploy never mixes with cached old files */
const ver=u=>/^https?:/.test(u)?u:u+'?v='+encodeURIComponent(window.TRIPUFAS_BUILD||'dev');
const loadScript=src=>new Promise((ok,ko)=>{const s=document.createElement('script');s.src=ver(src);s.onload=ok;s.onerror=ko;document.body.appendChild(s)});
const loadCss=href=>{const l=document.createElement('link');l.rel='stylesheet';l.href=ver(href);document.head.appendChild(l)};
const show=id=>{$(id).hidden=false;document.querySelector('.skip').href='#'+id};

/* home: list of trips */
const renderHome=msg=>{
 show('home');Tripufas.crumbs([{text:t('trips'),icon:'globe'}]);
 if(msg)$('homeLead').textContent=msg;
 const trips=Tripufas.list.map(s=>Tripufas.trips[s]).filter(Boolean).sort((a,b)=>a.start.localeCompare(b.start));
 const card=trip=>{const st=status(trip),left=Math.round((Date.parse(trip.start)-Date.parse(today()))/864e5);
  const badge={soon:left>0?t('daysLeft',{n:left}):t('nextTrip'),now:t('ongoing'),past:t('done')}[st];
  const places=[...new Set(trip.stages.map(s=>loc(s.name)))];
  const countries=[...new Set(trip.countries||trip.stages.map(s=>s.country))];
  return `<li><a class="trip" href="?trip=${encodeURIComponent(trip.slug)}">
  <span class="tag ${st}">${esc(badge)}</span>
  <h3>${esc(loc(trip.title))}</h3>
  <ul class="meta" aria-label="${esc(t('details'))}">
   <li class="tag">${ico('cal')}${esc(range(trip.start,trip.end))} · ${esc(t('days',{n:dayCount(trip)}))}</li>
   ${countries.map(c=>`<li class="tag country">${ico('flag')}${esc(country(c))}</li>`).join('')}
   <li class="tag">${ico('pin')}${esc(places.join(', '))}</li>
   ${trip.people&&trip.people.length?`<li class="tag">${ico('users')}${esc(trip.people.join(t('and')))}</li>`:''}
  </ul>
  ${trip.summary?`<p>${esc(loc(trip.summary))}</p>`:''}
  <span class="go">${esc(t('openTrip'))} ${ico('right')}</span></a></li>`};
 const upcoming=trips.filter(x=>status(x)!=='past'),past=trips.filter(x=>status(x)==='past').reverse();
 let h='';
 if(upcoming.length)h+=`<section aria-labelledby="h-up"><h2 id="h-up">${esc(t('upcoming'))}</h2><ul class="trips">${upcoming.map(card).join('')}</ul></section>`;
 if(past.length)h+=`<section aria-labelledby="h-past"><h2 id="h-past">${esc(t('past'))}</h2><ul class="trips">${past.map(card).join('')}</ul></section>`;
 $('tripList').innerHTML=h||`<p class="lead">${esc(t('noTrips'))}</p>`;
};

/* open one trip */
const openTrip=slug=>loadScript('trips/'+slug+'.js').then(()=>{
 const trip=Tripufas.trips[slug];if(!trip)throw new Error('missing trip');
 window.TRIP=trip;document.title=loc(trip.title)+' · Tripufas';
 $('tdates').textContent=range(trip.start,trip.end);
 const base=trip.stages[0].base;
 $('tbase').textContent=trip.stages.length>1?t('stages',{n:trip.stages.length}):base.nights?t('baseNights',{name:base.name,n:base.nights}):t('base',{name:base.name});
 $('nres').textContent=trip.bookings?t('booked',{n:trip.bookings.tiles.length}):'';
 $('nppl').textContent=trip.people?t('people',{n:trip.people.length}):'';
 $('tabs').hidden=false;$('tripOpts').hidden=false;show('tripui');
 loadCss('https://unpkg.com/maplibre-gl@4.7.1/dist/maplibre-gl.css');loadCss('assets/tripmap.css');
 return loadScript('https://unpkg.com/maplibre-gl@4.7.1/dist/maplibre-gl.js').then(()=>loadScript('assets/tripmap.js')).catch(()=>{}).then(()=>loadScript('app.js'));
});

const params=new URLSearchParams(location.search);
const slug=params.get('trip')||params.get('v'); /* ?v= was the first address format */
loadScript('trips/index.js').then(()=>{
 if(slug&&Tripufas.list.includes(slug))return openTrip(slug);
 return Promise.all(Tripufas.list.map(s=>loadScript('trips/'+s+'.js').catch(()=>{}))).then(()=>renderHome(slug?t('tripNotFound'):''));
}).catch(()=>{show('home');$('homeLead').textContent=t('loadError')});
})();
