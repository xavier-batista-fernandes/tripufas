/* Tripufas i18n: interface strings in Portuguese (pt-PT) and English.
   t(key, vars) returns the string for the current language; {name} placeholders are replaced.
   loc(value) resolves trip data that is either a plain string or {pt, en}. */
(()=>{
const STR={
pt:{
 skip:'Saltar para o conteúdo',home:'Tripufas, página inicial',breadcrumbs:'Estás aqui',trips:'Viagens',
 homeTitle:'As nossas viagens',homeLead:'Escolhe uma viagem para abrir o roteiro.',upcoming:'Próximas',past:'Feitas',noTrips:'Ainda não há viagens.',
 tripNotFound:'Não encontrei essa viagem. Escolhe uma da lista.',loadError:'Não foi possível carregar as viagens. Tenta recarregar a página.',
 daysLeft:'Faltam {n} dias',nextTrip:'Próxima',ongoing:'A decorrer',done:'Feita',days:'{n} dias',details:'Detalhes',openTrip:'Abrir viagem',and:' e ',
 sections:'Secções da viagem',itinerary:'Roteiro',bookings:'Reservas',budget:'Orçamento',checklist:'Checklist',
 settings:'Definições',close:'Fechar',languageLabel:'Idioma',themeLabel:'Aspeto',themeAuto:'Como o sistema',themeAutoHint:'Segue o modo claro ou escuro do dispositivo',themeLight:'Claro',themeDark:'Escuro',
 tripData:'Esta viagem',resetHint:'As marcações da checklist ficam guardadas só neste dispositivo.',resetChecklist:'Desmarcar toda a checklist',resetConfirm:'Desmarcar todos os itens da checklist desta viagem?',version:'Versão {v}',
 aboutLabel:'Sobre',credits:'Créditos e licenças',creditsMap:'Créditos',creditsIntro:'A Tripufas usa estes serviços e dados abertos. Obrigado a quem os mantém.',
 creditOsm:'Dados do mapa (estradas, nomes, edifícios). Licença ODbL.',creditCarto:'Estilos e mosaicos do mapa (Voyager e Dark Matter).',creditMaplibre:'Motor do mapa interativo e 3D. Licença BSD-3.',creditTerrain:'Relevo do terreno (Mapzen Terrarium, a partir de SRTM, GMTED, ETOPO1 e outros).',creditOsrm:'Cálculo das rotas de carro, com dados do OpenStreetMap.',creditFonts:'Tipo de letra JetBrains Mono, pelo Google Fonts. Licença OFL.',creditUnpkg:'Entrega das bibliotecas (CDN).',
 trip:'Viagem',baseNights:'Base: {name}, {n} noites',base:'Base: {name}',stages:'{n} etapas',booked:'{n} marcadas',people:'{n} pessoas',progress:'PROGRESSO',
 tripDay:'Dia {n} da viagem',enjoy:'Boa viagem',
 dayOf:'Dia {n} de {total} · {date}',dayShort:'Dia {n} · {date}',stops:'{n} paragens',
 start:'Início',car:'Carro',stopsLabel:'Paragens',back:'Regresso',toBook:'Reservar',
 brief:'RESUMO DO DIA',nToBook:'{n} por reservar',allSet:'tudo tratado',
 kDone:'Feito',kCheckin:'Fazer check-in online',kBooked:'Reservado',kToBook:'Por reservar',
 onThisDay:'NESTE DIA',stepOf:'Passo {n} de {total}',stepUpper:'PASSO {n} / {total}',
 driveHere:'{t} de carro até aqui',breakfastAt:'Pequeno-almoço incluído no {name}.',carBags:'Malas e casacos no carro.',
 alreadyDone:'Já tratado',seeChecklist:'Ver checklist.',spaAt:'Spa do {name}',bookAhead:'{what} com antecedência.',
 next:'A seguir',byCar:'{t} de carro',endOfDay:'Fim do dia',sleepAt:'Dormir no {name}.',
 openMap:'Abrir no mapa',dayRoute:'Percurso do dia',prev:'Voltar',nextStep:'Seguinte: {name}',nextDay:'Dia {n}: {name}',tripEnd:'Fim da viagem',
 mobileStep:'Dia {d} · passo {n}/{total} · {time}',prevStep:'Passo anterior',nextStepAria:'Passo seguinte',
 moreDay:'Trilho e tarefas do dia',trail:'TRILHO DO DIA',trailClosed:'fechado no site oficial',trailIn:'já no plano',trailMaybe:'se houver tempo',trailLink:'Trilho oficial',forThisDay:'PARA ESTE DIA',
 play:'Reproduzir',pause:'Pausa',replay:'Repetir',keys:'{a} passo · {r} repetir · {s} pausa',space:'Espaço',
 map3d:'Ver o mapa em 3D, com relevo',map2d:'Ver o mapa plano',now:'agora',upNext:'a seguir',carToken:'carro',mapAria:'Mapa com as paragens do dia',dayPlan:'Roteiro do dia',
 paidSoFar:'Já pago',item:'Item',value:'Valor',total:'Total',budgetLine:'{people}{total} {label}. Já pago: {paid}{note}. Falta: {left}.',nPeople:'{n} pessoas · ',
 doneOf:'{n} de {total} feitos',base_:'base',
 months:['jan','fev','mar','abr','mai','jun','jul','ago','set','out','nov','dez'],
 monthsLong:['janeiro','fevereiro','março','abril','maio','junho','julho','agosto','setembro','outubro','novembro','dezembro'],
 weekdays:['Dom','Seg','Ter','Qua','Qui','Sex','Sáb'],
 longDate:'{wd} {d} de {month}',
 kinds:{fly:'Voo',car:'Carro',ci:'Check-in',co:'Check-out',bf:'Pequeno-almoço',eat:'Refeição',see:'Paragem',walk:'A pé',swim:'Banho quente',museum:'Visita',sun:'Pôr do sol',shop:'Compras',act:'Atividade',spa:'Spa'}
},
en:{
 skip:'Skip to content',home:'Tripufas, home page',breadcrumbs:'You are here',trips:'Trips',
 homeTitle:'Our trips',homeLead:'Pick a trip to open its itinerary.',upcoming:'Upcoming',past:'Past',noTrips:'No trips yet.',
 tripNotFound:'That trip was not found. Pick one from the list.',loadError:'Could not load the trips. Try reloading the page.',
 daysLeft:'{n} days to go',nextTrip:'Upcoming',ongoing:'Happening now',done:'Done',days:'{n} days',details:'Details',openTrip:'Open trip',and:' and ',
 sections:'Trip sections',itinerary:'Itinerary',bookings:'Bookings',budget:'Budget',checklist:'Checklist',
 settings:'Settings',close:'Close',languageLabel:'Language',themeLabel:'Appearance',themeAuto:'Match system',themeAutoHint:'Follows the device light or dark mode',themeLight:'Light',themeDark:'Dark',
 tripData:'This trip',resetHint:'Checklist ticks are saved on this device only.',resetChecklist:'Untick the whole checklist',resetConfirm:'Untick every checklist item for this trip?',version:'Version {v}',
 aboutLabel:'About',credits:'Credits and licences',creditsMap:'Credits',creditsIntro:'Tripufas relies on these services and open data. Thanks to everyone who maintains them.',
 creditOsm:'Map data (roads, names, buildings). ODbL licence.',creditCarto:'Map styles and tiles (Voyager and Dark Matter).',creditMaplibre:'Interactive and 3D map engine. BSD-3 licence.',creditTerrain:'Terrain elevation (Mapzen Terrarium, from SRTM, GMTED, ETOPO1 and others).',creditOsrm:'Driving routes, using OpenStreetMap data.',creditFonts:'JetBrains Mono typeface, via Google Fonts. OFL licence.',creditUnpkg:'Library delivery (CDN).',
 trip:'Trip',baseNights:'Base: {name}, {n} nights',base:'Base: {name}',stages:'{n} stages',booked:'{n} booked',people:'{n} people',progress:'PROGRESS',
 tripDay:'Day {n} of the trip',enjoy:'Enjoy the trip',
 dayOf:'Day {n} of {total} · {date}',dayShort:'Day {n} · {date}',stops:'{n} stops',
 start:'Start',car:'Car',stopsLabel:'Stops',back:'Back',toBook:'To book',
 brief:'DAY SUMMARY',nToBook:'{n} to book',allSet:'all set',
 kDone:'Done',kCheckin:'Check in online',kBooked:'Booked',kToBook:'To book',
 onThisDay:'THIS DAY',stepOf:'Step {n} of {total}',stepUpper:'STEP {n} / {total}',
 driveHere:'{t} drive to get here',breakfastAt:'Breakfast included at {name}.',carBags:'Bags and coats in the car.',
 alreadyDone:'Already done',seeChecklist:'See the checklist.',spaAt:'{name} spa',bookAhead:'{what} in advance.',
 next:'Next',byCar:'{t} by car',endOfDay:'End of the day',sleepAt:'Night at {name}.',
 openMap:'Open in maps',dayRoute:'Route of the day',prev:'Back',nextStep:'Next: {name}',nextDay:'Day {n}: {name}',tripEnd:'End of the trip',
 mobileStep:'Day {d} · step {n}/{total} · {time}',prevStep:'Previous step',nextStepAria:'Next step',
 moreDay:'Trail and tasks for the day',trail:'TRAIL OF THE DAY',trailClosed:'closed on the official site',trailIn:'already in the plan',trailMaybe:'if there is time',trailLink:'Official trail',forThisDay:'FOR THIS DAY',
 play:'Play',pause:'Pause',replay:'Replay',keys:'{a} step · {r} replay · {s} pause',space:'Space',
 map3d:'Show the map in 3D, with relief',map2d:'Show the flat map',now:'now',upNext:'next',carToken:'car',mapAria:'Map with the stops of the day',dayPlan:'Plan of the day',
 paidSoFar:'Paid so far',item:'Item',value:'Amount',total:'Total',budgetLine:'{people}{total} {label}. Paid: {paid}{note}. Left: {left}.',nPeople:'{n} people · ',
 doneOf:'{n} of {total} done',base_:'base',
 months:['Jan','Feb','Mar','Apr','May','Jun','Jul','Aug','Sep','Oct','Nov','Dec'],
 monthsLong:['January','February','March','April','May','June','July','August','September','October','November','December'],
 weekdays:['Sun','Mon','Tue','Wed','Thu','Fri','Sat'],
 longDate:'{wd} {d} {month}',
 kinds:{fly:'Flight',car:'Car',ci:'Check-in',co:'Check-out',bf:'Breakfast',eat:'Meal',see:'Stop',walk:'On foot',swim:'Hot bath',museum:'Visit',sun:'Sunset',shop:'Shopping',act:'Activity',spa:'Spa'}
}};
const LANGS=['pt','en'],KEY='tripufas-lang';
let lang;try{lang=localStorage.getItem(KEY)}catch(e){}
if(!LANGS.includes(lang))lang=(navigator.language||'pt').toLowerCase().startsWith('pt')?'pt':(navigator.language||'').toLowerCase().startsWith('en')?'en':'pt';
document.documentElement.lang=lang==='pt'?'pt-PT':'en';
const t=(k,v)=>{let s=STR[lang][k]??STR.pt[k]??k;if(v&&typeof s==='string')s=s.replace(/\{(\w+)\}/g,(m,n)=>v[n]??m);return s};
const loc=v=>v&&typeof v==='object'&&!Array.isArray(v)?(v[lang]??v.pt??Object.values(v)[0]):v;
const locale=lang==='pt'?'pt-PT':'en-GB';
const setLang=l=>{try{localStorage.setItem(KEY,l)}catch(e){}location.reload()};
/* fill static markup: data-i18n (text), data-i18n-aria (aria-label) */
const apply=(root=document)=>{root.querySelectorAll('[data-i18n]').forEach(e=>e.textContent=t(e.dataset.i18n));root.querySelectorAll('[data-i18n-aria]').forEach(e=>e.setAttribute('aria-label',t(e.dataset.i18nAria)))};
window.I18N={lang,t,loc,locale,setLang,apply,other:lang==='pt'?'en':'pt'};
})();
