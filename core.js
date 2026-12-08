/* Tripufas · arranque: tema, breadcrumbs, lista de viagens e carregamento de uma viagem (?v=<nome>) */
window.Tripufas={list:[],trips:{},add(t){this.trips[t.slug]=t}};
(()=>{
const $=id=>document.getElementById(id);
const esc=s=>String(s??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const ico=n=>`<svg class="i" aria-hidden="true"><use href="#i-${n}"/></svg>`;
const MES=['jan','fev','mar','abr','mai','jun','jul','ago','set','out','nov','dez'];
const today=()=>new Date().toISOString().slice(0,10);

/* tema (partilhado por todas as páginas) */
const tbtn=$('theme');let theme='auto';try{theme=localStorage.getItem('acores-theme')||'auto'}catch(e){}
const NAMES={auto:'automático',light:'claro',dark:'escuro'};
const setT=t=>{if(t==='auto')delete document.documentElement.dataset.theme;else document.documentElement.dataset.theme=t;
 tbtn.innerHTML=ico(t==='dark'?'moon':t==='light'?'sun':'auto');tbtn.title='Tema: '+NAMES[t];tbtn.setAttribute('aria-label','Tema '+NAMES[t]+'. Mudar tema');
 try{localStorage.setItem('acores-theme',t)}catch(e){}if(window.__onTheme)window.__onTheme()};
setT(theme);tbtn.addEventListener('click',()=>{theme=({auto:'light',light:'dark',dark:'auto'})[theme];setT(theme)});

/* breadcrumbs: [{t,h}], o último é a página atual */
Tripufas.crumbs=items=>{$('crumbs').innerHTML='<ol>'+items.map((it,i)=>i<items.length-1
 ?`<li><a href="${esc(it.h)}">${it.i?ico(it.i):''}${esc(it.t)}</a></li>`
 :`<li><span aria-current="page">${it.i?ico(it.i):''}${esc(it.t)}</span></li>`).join('')+'</ol>'};

const range=(a,b)=>{const [y1,m1,d1]=a.split('-').map(Number),[y2,m2,d2]=b.split('-').map(Number);
 return m1===m2&&y1===y2?`${d1}–${d2} ${MES[m2-1]} ${y2}`:y1===y2?`${d1} ${MES[m1-1]} – ${d2} ${MES[m2-1]} ${y2}`:`${d1} ${MES[m1-1]} ${y1} – ${d2} ${MES[m2-1]} ${y2}`};
const nDays=t=>Math.round((Date.parse(t.end)-Date.parse(t.start))/864e5)+1;
const state=t=>today()>t.end?'past':today()>=t.start?'now':'soon';
Tripufas.range=range;

const load=src=>new Promise((ok,ko)=>{const s=document.createElement('script');s.src=src;s.onload=ok;s.onerror=ko;document.body.appendChild(s)});
const css=href=>{const l=document.createElement('link');l.rel='stylesheet';l.href=href;document.head.appendChild(l)};
const show=id=>{$(id).hidden=false;document.querySelector('.skip').href='#'+id};

/* página inicial */
const home=(msg)=>{
 show('home');Tripufas.crumbs([{t:'Viagens',i:'globe'}]);
 if(msg)$('homeLead').textContent=msg;
 const trips=Tripufas.list.map(s=>Tripufas.trips[s]).filter(Boolean).sort((a,b)=>a.start.localeCompare(b.start));
 const card=t=>{const s=state(t),left=Math.round((Date.parse(t.start)-Date.parse(today()))/864e5);
  const lab={soon:left>0?`Faltam ${left} dias`:'Próxima',now:'A decorrer',past:'Feita'}[s];
  const places=[...new Set(t.etapas.map(e=>e.nome))];
  return `<li><a class="trip" href="?v=${encodeURIComponent(t.slug)}">
  <span class="tag ${s}">${esc(lab)}</span>
  <h3>${esc(t.title)}</h3>
  <ul class="meta" aria-label="Detalhes">
   <li class="tag">${ico('cal')}${esc(range(t.start,t.end))} · ${nDays(t)} dias</li>
   ${[...new Set(t.countries||t.etapas.map(e=>e.pais))].map(c=>`<li class="tag country">${ico('flag')}${esc(c)}</li>`).join('')}
   <li class="tag">${ico('pin')}${esc(places.join(', '))}</li>
   ${t.people&&t.people.length?`<li class="tag">${ico('users')}${esc(t.people.join(' e '))}</li>`:''}
  </ul>
  ${t.summary?`<p>${esc(t.summary)}</p>`:''}
  <span class="go">Abrir viagem ${ico('right')}</span></a></li>`};
 const up=trips.filter(t=>state(t)!=='past'),past=trips.filter(t=>state(t)==='past').reverse();
 let h='';
 if(up.length)h+=`<section aria-labelledby="h-up"><h2 id="h-up">Próximas</h2><ul class="trips">${up.map(card).join('')}</ul></section>`;
 if(past.length)h+=`<section aria-labelledby="h-past"><h2 id="h-past">Feitas</h2><ul class="trips">${past.map(card).join('')}</ul></section>`;
 $('tripList').innerHTML=h||'<p class="lead">Ainda não há viagens.</p>';
};

/* abrir uma viagem */
const openTrip=slug=>load('viagens/'+slug+'.js').then(()=>{
 const t=Tripufas.trips[slug];if(!t)throw 0;
 window.TRIP=t;document.title=t.title+' · Tripufas';
 $('tdates').textContent=range(t.start,t.end);
 const b=t.etapas[0].base;$('tbase').textContent=t.etapas.length>1?t.etapas.length+' etapas':'Base: '+b.n+(b.nights?', '+b.nights+' noites':'');
 $('nres').textContent=t.bookings?t.bookings.tiles.length+' marcadas':'';
 $('nppl').textContent=t.people?t.people.length+' pessoas':'';
 $('tabs').hidden=false;show('tripui');
 css('https://unpkg.com/leaflet@1.9.4/dist/leaflet.css');
 return load('https://unpkg.com/leaflet@1.9.4/dist/leaflet.js').catch(()=>{}).then(()=>load('app.js'));
});

const slug=new URLSearchParams(location.search).get('v');
load('viagens/index.js').then(()=>{
 if(slug&&Tripufas.list.includes(slug))return openTrip(slug);
 return Promise.all(Tripufas.list.map(s=>load('viagens/'+s+'.js').catch(()=>{}))).then(()=>home(slug?'Não encontrei essa viagem. Escolhe uma da lista.':''));
}).catch(()=>{show('home');$('homeLead').textContent='Não foi possível carregar as viagens. Tenta recarregar a página.'});
})();
