(function(){
const ICON_KEYS=["alexa", "anziehen", "apfel", "arbeit", "arzt", "aufraeumen", "ausflug", "baden", "banane", "basteln", "bilder", "brezel", "brot", "buch", "burger", "butter", "curry", "eier", "einkauf", "eis", "erdbeere", "essen", "f_baer", "f_frosch", "f_fuchs", "f_hase", "f_katze", "f_panda", "fisch", "frit", "fruehstueck", "geburtstag", "geschenk", "gross", "gurke", "haare", "haehnchen", "haende", "haende_waschen", "haus", "herz", "hotdog", "ja", "jacke", "joghurt", "kaese", "kalender", "kartoffel", "keks", "kino", "klein", "klo", "klopapier", "kuchen", "lampe", "mama", "milch", "moehre", "mond", "muesli", "musik", "nein", "nudeln", "oma", "papa", "party", "pfannkuchen", "pizza", "plus", "pokal", "regen", "reis", "reiten", "reste", "saft", "salat", "sandwich", "schlafanzug", "schloss", "schoko", "schuhe", "schule", "schwimmen", "socken", "sonne", "sonnenaufgang", "sonnewolke", "spielbesuch", "spielplatz", "sport", "stern", "sterne", "stundenplan", "suppe", "taco", "tomate", "trauben", "turnbeutel", "turnen", "uhr", "waffel", "waschen", "wolke", "wunsch", "wurst", "zaehne", "zahnrad", "zoo", "zurueck"];
const I=Object.fromEntries(ICON_KEYS.map(k=>[k,'img/icons/'+k+'.webp']));
const ic=(k,st)=>`<img class="ic" src="${I[k]||I.stern}" alt=""${st?` style="${st}"`:''}>`;

const PEOPLE=[
  {id:'papa',name:'Papa',icon:'papa',role:'parent'},
  {id:'mama',name:'Mama',icon:'mama',role:'parent'},
  {id:'gross',name:'Große',icon:'gross',role:'kid',age:6},
  {id:'klein',name:'Kleine',icon:'klein',role:'kid',age:2}
];
const ALLE={id:'alle',name:'Alle',icon:'haus'};
const P=id=>id==='alle'?ALLE:PEOPLE.find(p=>p.id===id);
const col=id=>`var(--p-${id})`;
const ACTS=[['spielplatz','Spielplatz'],['spielbesuch','Spielbesuch'],['schwimmen','Schwimmen'],['sport','Fußball'],['turnen','Turnen'],['geburtstag','Geburtstag'],['ausflug','Ausflug'],['oma','Oma & Opa'],['zoo','Zoo'],['kino','Kino'],['musik','Musik'],['basteln','Basteln'],['reiten','Reiten'],['arzt','Arzt'],['schule','Schule'],['arbeit','Arbeit']];
const AL=k=>(ACTS.find(a=>a[0]===k)||[k,k])[1];
const FRIENDS=[['Ida','f_katze'],['Noah','f_fuchs'],['Freja','f_hase'],['Malte','f_baer'],['Emil','f_panda'],['Alma','f_frosch']];
const TIMES=[['08:00','sonnenaufgang','früh'],['10:00','sonne','Vormittag'],['12:00','essen','Mittag'],['14:00','sonnewolke','nach dem Essen'],['15:00','keks','Nachmittag'],['16:00','spielplatz','Nachmittag'],['17:00','uhr','später'],['18:30','mond','Abend']];
const REPEAT=[[null,'Einmal','kalender'],['w','Jede Woche','uhr'],['2w','Alle 2 Wochen','uhr'],['m','Jeden Monat','kalender']];
const REPL={w:'jede Woche','2w':'alle 2 Wo.',m:'monatlich'};
const ITEMS=[['milch','Milch'],['brot','Brot'],['apfel','Äpfel'],['banane','Bananen'],['kaese','Käse'],['eier','Eier'],['joghurt','Joghurt'],['nudeln','Nudeln'],['butter','Butter'],['gurke','Gurke'],['tomate','Tomaten'],['moehre','Möhren'],['erdbeere','Erdbeeren'],['trauben','Trauben'],['saft','Saft'],['schoko','Schokolade'],['brezel','Brezeln'],['wurst','Aufschnitt'],['muesli','Croissants'],['klopapier','Klopapier']];
const KLEIN_ITEMS=['milch','brot','apfel','banane','kaese','joghurt','erdbeere','saft'];
const MEALS=[['nudeln','Spaghetti Bolognese'],['pfannkuchen','Pfannkuchen'],['suppe','Gemüsesuppe'],['fisch','Fischstäbchen'],['pizza','Pizza'],['hotdog','Hotdogs'],['haehnchen','Hähnchen mit Reis'],['taco','Tacos'],['burger','Burger'],['kartoffel','Ofenkartoffeln'],['salat','Großer Salat'],['curry','Curry'],['reis','Milchreis'],['reste','Reste-Tag']];
const ML=k=>(MEALS.find(m=>m[0]===k)||[k,k])[1];
const FRITM=[['apfel','Obst & Knäckebrot'],['sandwich','Roggenbrot mit Gurke'],['keks','Haferkekse & Milch'],['moehre','Gemüsesticks & Dip'],['waffel','Waffeln']];
const SUBJ={da:['Dänisch','buch','var(--p-mama)'],ma:['Mathe','stundenplan','var(--p-papa)'],en:['Englisch','wunsch','var(--p-alle)'],sp:['Sport','turnen','var(--p-gross)'],mu:['Musik','musik','var(--p-klein)'],nt:['Natur & Technik','f_frosch','var(--p-gross)'],ku:['Kunst','basteln','var(--p-klein)'],de:['Deutsch','buch','var(--p-papa)']};
const TT=[['da','ma','en','sp','sp'],['ma','da','nt','da','ku'],['en','mu','ma','de','ma'],['da','nt','ku','en',null],['mu','da','ma','ma',null]];
const TTSLOTS=['8:00','8:50','9:55','10:45','12:10'];
const MITCH=[['turnbeutel','Turnbeutel'],['schwimmen','Schwimmsachen'],['buch','Bibliotheksbuch'],['musik','Instrument'],['kuchen','Kuchen'],['jacke','Regenjacke'],['schuhe','Hallenschuhe']];
const MITL=k=>(MITCH.find(m=>m[0]===k)||[k,k])[1];
const RICONS=['klo','waschen','haende_waschen','zaehne','anziehen','socken','haare','fruehstueck','schuhe','jacke','turnbeutel','aufraeumen','baden','schlafanzug','buch','haende','essen','lampe'];
const REWICONS=['eis','kino','zoo','buch','geschenk','pizza','spielplatz','kuchen'];
const WD=['Mo','Di','Mi','Do','Fr','Sa','So'];
const WDL=['Montag','Dienstag','Mittwoch','Donnerstag','Freitag','Samstag','Sonntag'];
const MON=['Januar','Februar','März','April','Mai','Juni','Juli','August','September','Oktober','November','Dezember'];
const WX={temp:7,hi:9,lo:3,icon:'sonnewolke',text:'Wolkig'};

const pad=n=>String(n).padStart(2,'0');
const iso=d=>d.getFullYear()+'-'+pad(d.getMonth()+1)+'-'+pad(d.getDate());
const wdi=d=>(d.getDay()+6)%7;
const D=s=>new Date(s+'T12:00');
const monday=d=>{const x=new Date(d.getFullYear(),d.getMonth(),d.getDate(),12);x.setDate(x.getDate()-wdi(x));return x};
const addD=(d,n)=>{const x=new Date(d);x.setDate(x.getDate()+n);return x};
const esc=s=>String(s).replace(/[&<>"]/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]));
let uid=Date.now();const nid=()=>'x'+(uid++).toString(36);
const today=()=>iso(new Date());
const nowStr=()=>{const d=new Date();return pad(d.getHours())+':'+pad(d.getMinutes())};
const dateStr=d=>{d=d||new Date();return WDL[wdi(d)]+', '+d.getDate()+'. '+MON[d.getMonth()]};

function seed(){
  const m=monday(new Date()),d=n=>iso(addD(m,n));
  const st=(icon,label,time,days)=>({id:nid(),icon,label,time:time||'',days:days||[]});
  return {v:2,palette:'sand',pin:'1234',photos:{},
    events:[
      {id:nid(),act:'schwimmen',title:'Babyschwimmen',date:d(0),time:'10:00',who:['klein','mama'],cal:'p',repeat:{freq:'w'}},
      {id:nid(),act:'sport',title:'Fußball',date:d(1),time:'16:00',who:['gross'],cal:'p',repeat:{freq:'w'}},
      {id:nid(),act:'arbeit',title:'Spätschicht',date:d(1),time:'14:00',who:['mama'],cal:'p'},
      {id:nid(),act:'spielbesuch',title:'Spielbesuch bei Ida',friend:'f_katze',date:d(2),time:'15:00',who:['gross'],cal:'p'},
      {id:nid(),act:'schule',title:'Elternabend',date:d(3),time:'18:30',who:['papa','mama'],cal:'p'},
      {id:nid(),act:'musik',title:'Musikschule',date:d(3),time:'16:00',who:['gross'],cal:'p',repeat:{freq:'2w'}},
      {id:nid(),act:'arzt',title:'Zahnarzt',date:d(4),time:'08:00',who:['papa'],cal:'p'},
      {id:nid(),act:'ausflug',title:'Ausflug zum Strand',date:d(5),time:'10:00',who:['alle'],cal:'p'},
      {id:nid(),act:'oma',title:'Kaffee bei Oma & Opa',date:d(6),time:'15:00',who:['alle'],cal:'p'},
      {id:nid(),act:'spielbesuch',title:'Spielbesuch bei Freja',friend:'f_hase',date:d(4),time:'15:00',who:['gross'],cal:'w',by:'gross'},
      {id:nid(),act:'zoo',date:d(5),time:'14:00',who:['gross'],cal:'w',by:'gross'}
    ],
    shop:[{id:nid(),k:'milch',n:'Milch',by:'mama',got:false},{id:nid(),k:'banane',n:'Bananen',by:'klein',got:false},{id:nid(),k:null,n:'Backpapier',by:'papa',got:false},{id:nid(),k:'brot',n:'Brot',by:'gross',got:true}],
    home:['nudeln','pfannkuchen','suppe','fisch','pizza','hotdog','haehnchen'],
    frit:['apfel','sandwich','keks','moehre','waffel'],
    mwishes:[{id:nid(),k:'taco',by:'gross'}],
    mit:{0:['turnbeutel'],1:[],2:['buch'],3:['turnbeutel'],4:['schwimmen']},
    routines:{
      gross:[{id:'gm',name:'Morgens',icon:'sonnenaufgang',auto:'morgen',steps:[st('klo','Klo'),st('waschen','Gesicht waschen'),st('zaehne','Zähne putzen','07:10'),st('anziehen','Anziehen'),st('haare','Haare kämmen'),st('fruehstueck','Frühstück','07:30'),st('schuhe','Schuhe & Jacke','07:45')]},
             {id:'ga',name:'Abends',icon:'mond',auto:'abend',steps:[st('aufraeumen','Aufräumen'),st('baden','Baden','',[2,6]),st('schlafanzug','Schlafanzug'),st('zaehne','Zähne putzen'),st('klo','Klo'),st('buch','Geschichte','19:00')]}],
      klein:[{id:'km',name:'Morgens',icon:'sonnenaufgang',auto:'morgen',steps:[st('klo','Töpfchen'),st('waschen','Waschen'),st('zaehne','Zähne putzen'),st('anziehen','Anziehen'),st('fruehstueck','Frühstück')]},
             {id:'ka',name:'Abends',icon:'mond',auto:'abend',steps:[st('baden','Baden'),st('schlafanzug','Schlafanzug'),st('zaehne','Zähne putzen'),st('buch','Geschichte','18:30')]}]
    },
    rdone:{date:'',m:{}},
    stars:{papa:4,mama:7,gross:12,klein:9},
    rewards:[{id:nid(),icon:'eis',label:'Eis essen gehen',cost:15},{id:nid(),icon:'buch',label:'Neues Buch',cost:20},{id:nid(),icon:'kino',label:'Kinoabend',cost:30},{id:nid(),icon:'zoo',label:'Zoo-Ausflug für alle',cost:60}]
  };
}
const KEY='familienplaner-demo-v2';
let S=null;
try{S=JSON.parse(localStorage.getItem(KEY)||'null')}catch(e){}
if(!S||S.v!==2)S=seed();
function save(){try{localStorage.setItem(KEY,JSON.stringify(S))}catch(e){}}
function applyPalette(){document.documentElement.dataset.palette=S.palette}

const ui={view:'home',person:null,filter:'mine',weekOff:0,mealTab:'home',ov:null,rsel:{},ered:{kid:'gross',r:0}};
const bathMode=location.hash==='#bad';
const $app=document.getElementById('app'),$layer=document.getElementById('layer');
const me=()=>ui.person?P(ui.person):null;
const isParent=()=>{const p=me();return !!(p&&p.role==='parent')};

function av(p,s){const ph=S.photos[p.id];return `<span class="av" style="--c:${col(p.id)};--s:${s||64}px">${ph?`<img class="photo" src="${ph}" alt="">`:ic(p.icon)}</span>`}
function dots(who){return `<span class="dots">${who.map(w=>{const p=P(w),ph=S.photos[w];return `<span class="dot" style="--c:${col(w)}" title="${p.name}">${ph?`<img class="photo" src="${ph}" alt="">`:ic(p.icon)}</span>`}).join('')}</span>`}
function evColor(e){return e.who.length>1?col('alle'):col(e.who[0])}
const evIcon=e=>e.friend||e.act;
const evTitle=e=>e.title||AL(e.act);

function occurs(e,ds){
  if(!e.repeat||!e.repeat.freq)return e.date===ds;
  if(ds<e.date)return false;
  if(e.repeat.until&&ds>e.repeat.until)return false;
  const diff=Math.round((D(ds)-D(e.date))/864e5);
  if(e.repeat.freq==='w')return diff%7===0;
  if(e.repeat.freq==='2w')return diff%14===0;
  if(e.repeat.freq==='m')return D(e.date).getDate()===D(ds).getDate();
  return false;
}
function eventsOn(ds,f){return S.events.filter(e=>occurs(e,ds)&&(!f||f(e))).sort((a,b)=>a.time.localeCompare(b.time))}
const termWishes=()=>S.events.filter(e=>e.cal==='w');
const wishCount=()=>termWishes().length+S.mwishes.length;
function visibleTo(e){
  const p=me();
  if(e.cal==='n')return !!(p&&p.role==='kid'&&e.by===p.id&&e.date>=today());
  return true;
}

/* ---------- top bar ---------- */
function top(){
  const p=me();
  return `<header class="top">
    <div><div class="clock" data-clock>${nowStr()}</div><div class="date">${dateStr()}</div></div>
    <span class="wx" title="Wetter (Beispiel)">${ic(WX.icon)}<b>${WX.temp}°</b><span>${WX.text}</span></span>
    <div class="spacer"></div>
    ${ui.view!=='home'?`<button class="pill" data-a="back">${ic('zurueck')}<span class="lbl">Zurück</span></button>`:''}
    ${p?`<button class="pill" data-a="home" aria-label="Profil wechseln">${av(p,40)}<span class="lbl">${p.name}</span></button>`:''}
    <button class="pill" data-a="standby" aria-label="Bilderrahmen starten">${ic('bilder')}<span class="lbl">Bilder</span></button>
  </header>`;
}

/* ---------- home ---------- */
function vHome(){
  const t=today(),ev=eventsOn(t,e=>e.cal!=='n');
  const meal=S.home[wdi(new Date())];
  const tm=addD(new Date(),1),twd=wdi(tm),mit=twd<5?(S.mit[twd]||[]):[];
  const open=S.shop.filter(x=>!x.got).length;
  return `<div class="between"><div><h1>Wer bist du?</h1><p class="sub">Tippe auf dein Bild.</p></div><span class="demo">Prototyp mit Beispieldaten</span></div>
  <div class="profiles">${PEOPLE.map(p=>`<button class="ptile" data-a="pick" data-id="${p.id}">${p.role==='parent'?`<span class="lock">${ic('schloss')}</span>`:''}${av(p,112)}${p.name}<span class="stars-mini">${ic('stern')}${S.stars[p.id]||0}</span></button>`).join('')}</div>
  <div class="home-grid">
    <section class="panel"><div class="between"><h2>Heute bei uns</h2><button class="chip" data-a="overview">${ic('kalender')}Ganze Woche</button></div>
      ${ev.length?ev.map(rowEv).join(''):`<div class="empty">Heute steht nichts im Kalender.</div>`}</section>
    <div class="stack">
      <section class="panel"><h2>Heute Abend gibt's</h2><div class="bigmeal">${ic(meal)}<b>${esc(ML(meal))}</b></div></section>
      ${mit.length?`<section class="panel"><h2>Morgen mitnehmen</h2><div class="row">${av(P('gross'),44)}${mit.map(k=>`<span class="chip" style="box-shadow:none;background:var(--surface2)">${ic(k)}${MITL(k)}</span>`).join('')}</div></section>`:''}
      <section class="panel"><div class="bring">${ic('einkauf')}<div><b>${open} Sachen</b> auf der Einkaufsliste<br><span class="sub">landen bei euch in Bring!</span></div></div></section>
    </div>
  </div>
  <section class="panel"><div class="between"><h3>Farbe ausprobieren</h3><div class="swatches">${swatches()}</div></div></section>`;
}
function swatches(){return [['sand','Sand','#E9DCC6','#B8743A'],['salbei','Salbei','#DCE5D3','#5E7F53'],['nacht','Nacht','#292630','#E8A95E']].map(([k,l,a,b])=>`<button class="sw" data-a="palette" data-p="${k}" aria-pressed="${S.palette===k}"><i style="background:linear-gradient(135deg,${a} 50%,${b} 50%)"></i>${l}</button>`).join('')}
function rowEv(e){
  const w=e.cal==='w',n=e.cal==='n';
  return `<div class="evrow ${w?'wish':''}" style="--c:${evColor(e)}">${ic(evIcon(e))}<span class="t">${e.time}</span><span class="n">${esc(evTitle(e))}${w?' <span class="tag">Wunsch</span>':''}${n?' <span class="tag">Leider nein</span>':''}</span>${dots(e.who)}</div>`;
}

/* ---------- menus ---------- */
function vMenu(){
  const p=me(),t=today();
  const mine=eventsOn(t,e=>visibleTo(e)&&(e.who.includes(p.id)||e.who.includes('alle')));
  let tiles,cls='';
  if(p.id==='klein'){cls='huge';tiles=[['shop','Einkaufen','einkauf'],['routine','Was mach ich jetzt?','zaehne'],['mytoday','Mein Tag','sonne'],['stars','Sterne','stern']]}
  else if(p.role==='kid'){tiles=[['cal','Kalender','kalender'],['newev','Termin wünschen','wunsch'],['shop','Einkaufen','einkauf'],['meals','Essen','essen'],['mwish','Essen wünschen','pizza'],['school','Stundenplan','stundenplan'],['routine','Was mach ich jetzt?','zaehne'],['stars','Sterne','stern']]}
  else{const w=wishCount();tiles=[['cal','Kalender','kalender'],['newev','Termin für …','plus'],['wishes','Wünsche','wunsch',w],['shop','Einkaufen','einkauf'],['meals','Essen','essen'],['school','Stundenplan','stundenplan'],['stars','Sterne','stern'],['alexa','Smart Home','alexa'],['settings','Einstellungen','zahnrad']]}
  return `<div class="menuhead">${av(p,84)}<div><h1>Hallo ${p.name}!</h1><p class="sub">${mine.length?`Heute: ${mine.length} ${mine.length===1?'Termin':'Termine'}`:'Heute hast du frei.'}</p></div></div>
  <div class="tiles ${cls}">${tiles.map(([v,l,i,b])=>`<button class="tile" data-a="go" data-v="${v}">${b?`<span class="badge">${b}</span>`:''}${ic(i)}${l}</button>`).join('')}</div>
  ${mine.length&&p.id!=='klein'?`<section class="panel"><h2>Mein Tag</h2>${mine.map(rowEv).join('')}</section>`:''}`;
}
function vMyToday(){
  const p=me(),t=today(),mine=eventsOn(t,e=>visibleTo(e)&&(e.who.includes(p.id)||e.who.includes('alle')));
  const meal=S.home[wdi(new Date())];
  return `<h1>Mein Tag</h1>
  <div class="tiles huge">${mine.map(e=>`<div class="tile" style="cursor:default">${ic(evIcon(e))}<span>${e.time}</span></div>`).join('')}
  <div class="tile" style="cursor:default">${ic(meal)}<span>Abendessen</span></div></div>`;
}

/* ---------- calendar ---------- */
function vCal(){
  const p=me(),base=addD(monday(new Date()),ui.weekOff*7),t=today();
  const filt=e=>{
    if(!visibleTo(e))return false;
    if(e.cal==='n')return true;
    if(ui.filter==='all'||!p)return true;
    if(ui.filter==='shared')return e.who.includes('alle')||e.who.length>1;
    return e.who.includes(p.id)||e.who.includes('alle');
  };
  const days=[...Array(7)].map((_,i)=>addD(base,i)),end=days[6];
  const w=termWishes();
  return `<div class="between"><h1>Kalender</h1>${p&&p.id!=='klein'?`<button class="big" data-a="go" data-v="newev">${ic(isParent()?'plus':'wunsch')}${isParent()?'Termin für …':'Termin wünschen'}</button>`:''}</div>
  ${isParent()&&w.length?`<section class="wishbar"><h3>Terminwünsche</h3>${w.map(wishItem).join('')}
    <p class="note">Am Handy geht es auch: Termin im roten Kalender „Wünsche“ öffnen und in den Kalender des Kindes verschieben heißt Ja, löschen heißt Nein.</p></section>`:''}
  <div class="between">
    <div class="chips">${p?`<button class="chip" data-a="filter" data-f="mine" aria-pressed="${ui.filter==='mine'}">${av(p,30)}Meine</button>`:''}
      <button class="chip" data-a="filter" data-f="shared" aria-pressed="${ui.filter==='shared'}">${ic('haus')}Gemeinsame</button>
      <button class="chip" data-a="filter" data-f="all" aria-pressed="${ui.filter==='all'||!p}">${ic('kalender')}Alle</button></div>
    <div class="chips"><button class="chip" data-a="wk" data-d="-1" aria-label="Woche zurück">◀</button>
      <span class="chip" style="box-shadow:none;background:transparent">${base.getDate()}. ${MON[base.getMonth()].slice(0,3)} – ${end.getDate()}. ${MON[end.getMonth()].slice(0,3)}</span>
      <button class="chip" data-a="wk" data-d="1" aria-label="Woche vor">▶</button></div>
  </div>
  <div class="weekwrap"><div class="week">${days.map((d,i)=>{
    const ds=iso(d),ev=eventsOn(ds,filt);
    return `<div class="day ${ds===t?'is-today':''}"><div class="dayhead"><span class="dn">${WD[i]}</span><span class="dd">${d.getDate()}.</span></div>
    ${ev.map(e=>`<div class="ev ${e.cal==='w'?'wish':''} ${e.cal==='n'?'no-ev':''}" style="--c:${evColor(e)}"><div class="r1">${ic(evIcon(e))}<span class="t">${e.time}</span>${e.repeat&&e.repeat.freq?`<span class="rep">↻</span>`:''}</div>
      <span class="n">${esc(evTitle(e))}</span>${e.cal==='w'?'<span class="tag">Wunsch, wartet</span>':e.cal==='n'?'<span class="tag">Leider nein</span>':dots(e.who)}</div>`).join('')}</div>`;
  }).join('')}</div></div>
  <div class="legend">${PEOPLE.map(x=>`<span><i style="--c:${col(x.id)}"></i>${x.name}</span>`).join('')}<span><i style="--c:${col('alle')}"></i>Mehrere / Alle</span><span><i style="--c:var(--wish)"></i>Wunsch</span><span>↻ wiederholt sich</span></div>`;
}
function wishItem(e){return `<div class="witem">${ic(evIcon(e))}<span class="txt">${P(e.by).name} möchte: <b>${esc(evTitle(e))}</b>, ${WDL[wdi(D(e.date))]} ${D(e.date).getDate()}. um ${e.time}</span>
  <button class="yes" data-a="approve" data-id="${e.id}">${ic('ja')}Ja</button><button class="no" data-a="decline" data-id="${e.id}">${ic('nein')}Nein</button></div>`}

function vWishes(){
  const w=termWishes(),m=S.mwishes;
  return `<h1>Wünsche</h1>
  <section class="wishbar"><h3>Termine</h3>${w.length?w.map(wishItem).join(''):'<div class="empty">Keine offenen Terminwünsche.</div>'}</section>
  <section class="wishbar"><h3>Essen</h3>${m.length?m.map(x=>`<div class="witem">${ic(x.k)}<span class="txt">${P(x.by).name} wünscht sich: <b>${ML(x.k)}</b></span>
    <button class="yes" data-a="planwish" data-id="${x.id}">${ic('kalender')}Einplanen</button><button class="no" data-a="dropwish" data-id="${x.id}">${ic('nein')}Nein</button></div>`).join(''):'<div class="empty">Keine Essenswünsche.</div>'}</section>`;
}

/* ---------- wizard ---------- */
function startWiz(){
  const p=me(),kid=p.role==='kid';
  ui.ov={t:'wiz',steps:kid?['act','day','time']:['who','act','day','time','rep'],i:0,d:{who:kid?[p.id]:[]}};
  render();
}
function wizStep(){
  const o=ui.ov,s=o.steps[o.i],kid=me().role==='kid';
  let title='',body='';
  if(s==='who'){title='Für wen ist der Termin?';
    body=`<div class="pick">${PEOPLE.concat([ALLE]).map(x=>`<button class="pb" data-a="wwho" data-id="${x.id}" aria-pressed="${o.d.who.includes(x.id)}">${x.id==='alle'?`<span class="av" style="--c:${col('alle')};--s:84px">${ic('haus')}</span>`:av(x,84)}${x.name}</button>`).join('')}</div>
    <div><button class="big" data-a="wnext" ${o.d.who.length?'':'disabled style="opacity:.4"'}>Weiter</button></div>`}
  else if(s==='act'){title=kid?'Was möchtest du machen?':'Was steht an?';
    body=`<div class="pick">${ACTS.filter(a=>!kid||!['arbeit','arzt','schule'].includes(a[0])).map(([k,l])=>`<button class="pb" data-a="wact" data-k="${k}">${ic(k)}${l}</button>`).join('')}</div>`}
  else if(s==='friend'){title='Mit wem?';
    body=`<div class="pick">${FRIENDS.map(([n,k])=>`<button class="pb" data-a="wfriend" data-n="${n}" data-k="${k}">${ic(k)}${n}</button>`).join('')}<button class="pb" data-a="wfriend" data-n="" data-k="">${ic('wunsch')}Jemand anderes</button></div>`}
  else if(s==='day'){title='An welchem Tag?';const d0=new Date();
    body=`<div class="pick small">${[...Array(14)].map((_,i)=>{const d=addD(d0,i);return `<button class="pb" data-a="wday" data-d="${iso(d)}">${ic(i===0?'sonne':i===1?'mond':'kalender')}${i===0?'Heute':i===1?'Morgen':WDL[wdi(d)]}<small>${d.getDate()}. ${MON[d.getMonth()]}</small></button>`}).join('')}</div>`}
  else if(s==='time'){title='Um wie viel Uhr?';
    body=`<div class="pick small">${TIMES.map(([t,k,l])=>`<button class="pb" data-a="wtime" data-t="${t}">${ic(k)}${t}<small>${l}</small></button>`).join('')}</div>`}
  else if(s==='rep'){title='Wiederholen?';
    body=`<div class="pick">${REPEAT.map(([f,l,k])=>`<button class="pb" data-a="wrep" data-f="${f||''}">${ic(k)}${l}</button>`).join('')}</div>`}
  else if(s==='done'){
    return `<div class="done">${ic(kid?'wunsch':'party')}<h1>${kid?'Dein Wunsch ist bei Mama und Papa!':'Der Termin steht im Kalender.'}</h1>
      <p class="sub">${kid?'Sie sagen dir bald Ja oder Nein.':'Ihr seht ihn jetzt auch auf euren Handys.'}</p><button class="big" data-a="closeov">${ic('ja')}Fertig</button></div>`;
  }
  const real=o.steps.filter(x=>x!=='friend'&&x!=='done');
  const idx=Math.max(0,real.indexOf(s==='friend'?'act':s));
  return `<div class="row"><button class="pill" data-a="closeov">${ic('nein')}<span class="lbl">Abbrechen</span></button>${o.i>0?`<button class="pill" data-a="wback">${ic('zurueck')}<span class="lbl">Zurück</span></button>`:''}
    <div class="steps">${real.map((_,i)=>`<i class="${i<=idx?'on':''}"></i>`).join('')}</div></div><h1>${title}</h1>${body}`;
}
function wizAdvance(){const o=ui.ov;o.i++;if(o.i>=o.steps.length)finishWiz();else render()}
function finishWiz(){
  const o=ui.ov,d=o.d,p=me(),kid=p.role==='kid';
  S.events.push({id:nid(),act:d.act,title:d.title||undefined,friend:d.friend||undefined,date:d.date,time:d.time,who:d.who.length?d.who:['alle'],cal:kid?'w':'p',by:p.id,repeat:d.rep?{freq:d.rep}:undefined});
  save();o.steps.push('done');o.i=o.steps.length-1;render();
}

/* ---------- PIN ---------- */
function pinOv(){
  const o=ui.ov,p=P(o.pid);
  return `<div class="wiz" style="align-items:center;text-align:center;max-width:420px">
    <div class="row" style="align-self:stretch"><button class="pill" data-a="closeov">${ic('nein')}<span class="lbl">Abbrechen</span></button></div>
    ${av(p,96)}<h1>PIN für ${p.name}</h1><p class="sub">Beispiel-PIN: 1234</p>
    <div class="pindots ${o.err?'shake':''}">${[0,1,2,3].map(i=>`<i class="${i<o.v.length?'on':''}"></i>`).join('')}</div>
    <div class="pinpad">${[1,2,3,4,5,6,7,8,9,'',0,'⌫'].map(k=>k===''?'<span></span>':`<button data-a="pinkey" data-k="${k}">${k}</button>`).join('')}</div></div>`;
}

/* ---------- shopping ---------- */
function vShop(){
  const p=me(),open=S.shop.filter(x=>!x.got),got=S.shop.filter(x=>x.got),has=k=>open.some(x=>x.k===k);
  const klein=p&&p.id==='klein';
  const list=klein?ITEMS.filter(i=>KLEIN_ITEMS.includes(i[0])):ITEMS;
  return `<h1>Einkaufen</h1>
  <div class="shop" ${klein?'style="grid-template-columns:1fr"':''}>
    <section class="panel"><h2>Was fehlt? Tippe drauf!</h2>
      <div class="items ${klein?'huge':''}">${list.map(([k,n])=>`<button class="item ${has(k)?'on':''}" data-a="additem" data-k="${k}" data-n="${n}">${has(k)?`<span class="ck">${ic('ja')}</span>`:''}${ic(k)}${klein?'':n}</button>`).join('')}</div>
      ${isParent()?`<form class="form" id="addf"><input id="addin" placeholder="Etwas anderes eintippen" autocomplete="off"><button type="submit">Dazu</button></form>`:''}
    </section>
    ${klein?'':`<section class="panel"><div class="between"><h2>Liste</h2><span class="sub">${open.length} offen</span></div>
      <div class="list">${open.concat(got).map(x=>`<button class="li ${x.got?'got':''}" data-a="toggleitem" data-id="${x.id}"><span class="box">${x.got?'✓':''}</span>${x.k?ic(x.k):ic('stundenplan')}<span class="n">${esc(x.n)}</span>${x.by?dots([x.by]):''}</button>`).join('')||'<div class="empty">Alles da.</div>'}</div>
      ${got.length?`<button class="chip sm" data-a="cleargot">Gekaufte entfernen</button>`:''}
      <p class="note">In der echten Version ist das eure Bring!-Liste. Abhaken passiert beim Einkaufen am Handy.</p></section>`}
  </div>`;
}

/* ---------- meals ---------- */
function vMeals(){
  const p=me(),tab=ui.mealTab,today_=wdi(new Date()),canFrit=!p||p.id!=='klein';
  const list=tab==='frit'?S.frit:S.home;
  return `<div class="between"><h1>${tab==='frit'?'Essen im Frit':'Abendessen zu Hause'}</h1>
    ${canFrit?`<div class="chips"><button class="chip" data-a="mtab" data-t="home" aria-pressed="${tab==='home'}">${ic('haus')}Zu Hause</button><button class="chip" data-a="mtab" data-t="frit" aria-pressed="${tab==='frit'}">${av(P('gross'),30)}Frit</button></div>`:''}</div>
  <div class="meals ${tab==='frit'?'five':''}">${list.map((k,i)=>{const lbl=tab==='frit'?(FRITM.find(f=>f[0]===k)||[k,k])[1]:ML(k);
    return `<${isParent()?'button':'div'} class="meal ${i===today_?'is-today':''}" ${isParent()?`data-a="medit" data-i="${i}"`:''}><span class="dn">${WD[i]}</span>${ic(k)}<span class="n">${esc(lbl)}</span></${isParent()?'button':'div'}>`}).join('')}</div>
  ${isParent()?(tab==='frit'?`<section class="panel"><h3>Frit-Plan aus Famly übernehmen</h3><p class="note">Bild vom Plan auswählen. In der echten Version liest der Planer den Text heraus und füllt die Woche aus, ihr korrigiert nur noch.</p>
      <label class="big ghost" style="align-self:flex-start;cursor:pointer">${ic('bilder')}Bild auswählen<input type="file" accept="image/*" data-a="fritfile" hidden></label><div id="fritprev"></div></section>`
    :`<p class="note">Am Handy plant ihr das Essen im Kalender „Essensplan“. Hier könnt ihr auf einen Tag tippen und direkt ändern.${S.mwishes.length?` Es gibt ${S.mwishes.length} Essenswunsch.`:''}</p>`):''}`;
}
function mealPick(){
  const o=ui.ov,frit=o.tab==='frit',choices=frit?FRITM:MEALS;
  const wishes=frit?[]:S.mwishes;
  return `<div class="wiz"><div class="row"><button class="pill" data-a="closeov">${ic('nein')}<span class="lbl">Abbrechen</span></button></div>
    <h1>${frit?'Frit am':'Abendessen am'} ${WDL[o.i]}</h1>
    ${wishes.length?`<h3>Wünsche der Kinder</h3><div class="pick">${wishes.map(w=>`<button class="pb" data-a="mpick" data-k="${w.k}" data-w="${w.id}">${ic(w.k)}${ML(w.k)}<small>Wunsch von ${P(w.by).name}</small></button>`).join('')}</div><h3>Alle Gerichte</h3>`:''}
    <div class="pick">${choices.map(([k,l])=>`<button class="pb" data-a="mpick" data-k="${k}">${ic(k)}${l}</button>`).join('')}</div></div>`;
}
function dayPick(){
  const o=ui.ov;
  return `<div class="wiz"><div class="row"><button class="pill" data-a="closeov">${ic('nein')}<span class="lbl">Abbrechen</span></button></div>
    <h1>${ML(o.k)} an welchem Tag?</h1>
    <div class="pick small">${S.home.map((k,i)=>`<button class="pb" data-a="wishday" data-i="${i}">${ic(k)}${WDL[i]}<small>bisher: ${ML(k)}</small></button>`).join('')}</div></div>`;
}
function vMWish(){
  return `<h1>Was möchtest du essen?</h1><p class="sub">Tippe auf ein Bild. Mama und Papa sehen deinen Wunsch.</p>
  <div class="pick">${MEALS.filter(m=>m[0]!=='reste').map(([k,l])=>`<button class="pb" data-a="mwish" data-k="${k}">${ic(k)}${l}</button>`).join('')}</div>`;
}

/* ---------- school ---------- */
function vSchool(){
  const t=wdi(new Date());
  let h=`<div class="tt"><span></span>${WD.slice(0,5).map((d,i)=>`<span class="h ${i===t?'is-today':''}">${d}</span>`).join('')}`;
  TT.forEach((row,r)=>{h+=`<span class="slot">${r+1}.<br>${TTSLOTS[r]}</span>`;row.forEach(k=>{
    if(!k){h+=`<span class="lesson free">frei</span>`;return}
    const s=SUBJ[k];h+=`<span class="lesson" style="--c:${s[2]}">${ic(s[1])}${s[0]}</span>`;})});
  h+=`<span class="slot">Mit-<br>nehmen</span>${[0,1,2,3,4].map(i=>{const m=S.mit[i]||[];
    return `<${isParent()?'button':'div'} class="mit" ${isParent()?`data-a="editmit" data-i="${i}"`:''}>${m.map(k=>`${ic(k)}`).join('')}${m.length?'':(isParent()?'+ hinzufügen':'nichts')}</${isParent()?'button':'div'}>`}).join('')}</div>`;
  return `<h1>Stundenplan</h1><div class="ttwrap">${h}</div>
  <p class="note">Was in „Mitnehmen“ steht, taucht morgens automatisch in der Routine der Großen auf${isParent()?'. Zum Ändern auf ein Feld tippen':''}.</p>`;
}
function mitPick(){
  const o=ui.ov,cur=S.mit[o.i]||[];
  return `<div class="wiz"><div class="row"><button class="pill" data-a="closeov">${ic('ja')}<span class="lbl">Fertig</span></button></div>
    <h1>${WDL[o.i]}: Was muss mit?</h1><p class="sub">Antippen zum An- und Abwählen.</p>
    <div class="pick">${MITCH.map(([k,l])=>`<button class="pb" data-a="mittoggle" data-k="${k}" aria-pressed="${cur.includes(k)}">${ic(k)}${l}</button>`).join('')}</div></div>`;
}

/* ---------- routines ---------- */
function rAuto(){return new Date().getHours()<14?'morgen':'abend'}
function rIndex(pid){const rs=S.routines[pid]||[];if(ui.rsel[pid]!=null&&rs[ui.rsel[pid]])return ui.rsel[pid];const a=rAuto();const i=rs.findIndex(r=>r.auto===a);return i<0?0:i}
function rSteps(pid,r){
  const wd=wdi(new Date());
  let st=r.steps.filter(s=>!s.days||!s.days.length||s.days.includes(wd));
  if(pid==='gross'&&r.auto==='morgen'&&wd<5){
    const extra=(S.mit[wd]||[]).map(k=>({id:'mit-'+k,icon:k,label:MITL(k)+' einpacken',time:''}));
    if(extra.length)st=st.slice(0,-1).concat(extra,st.slice(-1));
  }
  return st;
}
function rDoneMap(){const t=today();if(S.rdone.date!==t){S.rdone={date:t,m:{}};save()}return S.rdone.m}
function routineBlock(pid,compact){
  const rs=S.routines[pid]||[];if(!rs.length)return `<div class="empty">Noch keine Routine eingestellt.</div>`;
  const ri=rIndex(pid),r=rs[ri],steps=rSteps(pid,r),key=pid+':'+r.id,dm=rDoneMap(),done=Math.min(dm[key]||0,steps.length),cur=steps[done];
  const tabs=`<div class="chips">${rs.map((x,i)=>`<button class="chip ${compact?'sm':''}" data-a="rsel" data-p="${pid}" data-i="${i}" aria-pressed="${i===ri}">${ic(x.icon)}${esc(x.name)}</button>`).join('')}</div>`;
  const nowB=cur?`<button class="now" data-a="rdone" data-p="${pid}">${ic(cur.icon)}<span><span class="lbl">Jetzt dran</span><br><span class="bt">${esc(cur.label)}</span>${cur.time?`<br><span class="tm">um ${cur.time}</span>`:''}<br><span class="sub">Fertig? Tippe hier!</span></span></button>`
    :`<div class="now">${ic('party')}<span><span class="lbl">Geschafft</span><br><span class="bt">Super gemacht!</span><br><span class="starrow">${ic('stern')}${ic('stern')}${ic('stern')}</span><span class="sub">3 Sterne für dich</span></span></div>`;
  return `${tabs}${nowB}<div class="rsteps">${steps.map((s,i)=>`<div class="rstep ${i<done?'did':''} ${i===done?'cur':''}">${ic(s.icon)}${esc(s.label)}${s.time?`<span class="tm">${s.time}</span>`:''}</div>`).join('')}</div>
  ${done?`<button class="chip sm" data-a="rreset" data-p="${pid}" style="align-self:flex-start">Nochmal von vorn</button>`:''}`;
}
function vRoutine(){const p=me();return `<h1>Was mach ich jetzt?</h1>${routineBlock(p.id)}`}
function rDone(pid){
  const rs=S.routines[pid],r=rs[rIndex(pid)],steps=rSteps(pid,r),key=pid+':'+r.id,dm=rDoneMap();
  dm[key]=(dm[key]||0)+1;
  if(dm[key]===steps.length&&!dm[key+':star']){dm[key+':star']=1;S.stars[pid]=(S.stars[pid]||0)+3}
  save();
}

/* ---------- routine editor ---------- */
function vREdit(){
  const e=ui.ered,rs=S.routines[e.kid]||[];if(e.r>=rs.length)e.r=0;const r=rs[e.r];
  return `<h1>Routinen einstellen</h1>
  <div class="chips">${PEOPLE.filter(p=>p.role==='kid').map(p=>`<button class="chip" data-a="ekid" data-p="${p.id}" aria-pressed="${e.kid===p.id}">${av(p,30)}${p.name}</button>`).join('')}</div>
  <div class="chips">${rs.map((x,i)=>`<button class="chip" data-a="er" data-i="${i}" aria-pressed="${i===e.r}">${ic(x.icon)}${esc(x.name)}</button>`).join('')}<button class="chip" data-a="eaddr">+ Neue Routine</button></div>
  ${r?`<section class="panel">
    <div class="form"><input type="text" value="${esc(r.name)}" data-f="rname" aria-label="Name der Routine" placeholder="Name der Routine"><button type="button" data-a="edelr" style="background:var(--surface2);color:var(--ink)">Routine löschen</button></div>
    <p class="note">Feste Reihenfolge von oben nach unten. Uhrzeit ist optional. Ohne markierte Wochentage gilt ein Schritt jeden Tag.</p>
    ${r.steps.map((s,i)=>`<div class="erow">
      <button class="iconbtn" data-a="eicon" data-i="${i}" aria-label="Bild ändern">${ic(s.icon)}</button>
      <input type="text" value="${esc(s.label)}" data-f="slabel" data-i="${i}" aria-label="Name des Schritts">
      <input type="time" value="${s.time||''}" data-f="stime" data-i="${i}" aria-label="Uhrzeit (optional)">
      <div class="acts"><button data-a="eup" data-i="${i}" aria-label="Nach oben">↑</button><button data-a="edown" data-i="${i}" aria-label="Nach unten">↓</button><button data-a="edel" data-i="${i}" aria-label="Löschen">✕</button></div>
      <div class="days">${WD.map((d,j)=>`<button data-a="eday" data-i="${i}" data-j="${j}" aria-pressed="${(s.days||[]).includes(j)}">${d}</button>`).join('')}</div>
    </div>`).join('')}
    <button class="big ghost" data-a="eadd" style="align-self:flex-start">${ic('plus')}Schritt hinzufügen</button>
  </section>`:'<div class="empty">Noch keine Routine. Leg eine neue an.</div>'}`;
}
function iconPick(){
  const o=ui.ov,list=o.list==='rew'?REWICONS:RICONS;
  return `<div class="wiz"><div class="row"><button class="pill" data-a="closeov">${ic('nein')}<span class="lbl">Abbrechen</span></button></div><h1>Bild auswählen</h1>
  <div class="pick small">${list.map(k=>`<button class="pb" data-a="iconsel" data-k="${k}">${ic(k)}</button>`).join('')}</div></div>`;
}

/* ---------- stars ---------- */
function vStars(){
  const p=me(),par=isParent();
  if(!par){
    const n=S.stars[p.id]||0;
    return `<h1>Deine Sterne</h1>
    <section class="panel" style="align-items:center;text-align:center">${av(p,96)}<div class="scount" style="font-size:64px;--is:72px">${ic('stern')}${n}</div><p class="sub">Für jede fertige Routine gibt es 3 Sterne.</p></section>
    <h2>Dafür sparst du</h2><div class="rewards">${S.rewards.map(r=>rewRow(r,n,p)).join('')}</div>`;
  }
  return `<h1>Sterne</h1>
  <div class="scards">${PEOPLE.map(x=>`<div class="scard">${av(x,72)}<b>${x.name}</b><div class="scount">${ic('stern')}${S.stars[x.id]||0}</div>
    <div class="pm"><button data-a="star" data-p="${x.id}" data-d="-1" aria-label="Stern abziehen">−</button><button data-a="star" data-p="${x.id}" data-d="1" aria-label="Stern geben">+</button></div></div>`).join('')}</div>
  <section class="panel"><h2>Belohnungen</h2><div class="rewards">${S.rewards.map(r=>rewRow(r,null,null,true)).join('')}</div>
    <form class="form" id="rewf"><button type="button" data-a="rewicon" class="iconbtn" style="background:var(--surface2);width:50px;padding:0;display:grid;place-items:center;--is:36px" aria-label="Bild wählen">${ic(ui.newRewIcon||'geschenk')}</button>
      <input id="rewl" placeholder="Neue Belohnung, z. B. Pizzaabend" autocomplete="off"><input id="rewc" type="number" min="1" value="20" style="max-width:110px" aria-label="Sterne"><button type="submit">Dazu</button></form></section>`;
}
function rewRow(r,n,p,edit){
  const pct=n==null?0:Math.min(100,Math.round(n/r.cost*100));
  return `<div class="rw">${ic(r.icon)}<div class="info"><b>${esc(r.label)}</b>${n!=null?`<div class="bar"><i style="width:${pct}%"></i></div>`:''}</div>
    <span class="scount" style="font-size:24px;--is:30px">${ic('stern')}${r.cost}</span>
    ${edit?`<button class="no" data-a="delrew" data-id="${r.id}">${ic('nein')}</button>`:(n>=r.cost?`<span class="yes" style="cursor:default">${ic('pokal')}Geschafft! Zeig es Mama oder Papa</span>`:`<span class="sub">noch ${r.cost-n}</span>`)}</div>`;
}

/* ---------- settings ---------- */
function vSettings(){
  return `<h1>Einstellungen</h1>
  <section class="panel"><h2>Farbe</h2><div class="swatches">${swatches()}</div></section>
  <section class="panel"><h2>Profilfotos</h2><p class="note">Foto auswählen, es wird automatisch rund zugeschnitten.</p>
    <div class="profiles">${PEOPLE.map(p=>`<div class="ptile" style="cursor:default">${av(p,96)}${p.name}
      <label class="chip sm" style="cursor:pointer">Foto wählen<input type="file" accept="image/*" data-a="photo" data-p="${p.id}" hidden></label>
      ${S.photos[p.id]?`<button class="chip sm" data-a="rmphoto" data-p="${p.id}">Bild zurücksetzen</button>`:''}</div>`).join('')}</div></section>
  <div class="tiles"><button class="tile slim" data-a="go" data-v="redit">${ic('zaehne')}Routinen einstellen</button><button class="tile slim" data-a="go" data-v="stars">${ic('geschenk')}Sterne & Belohnungen</button><button class="tile slim" data-a="go" data-v="school">${ic('turnbeutel')}Mitnehmen-Sachen</button><button class="tile slim" data-a="reset">${ic('uhr')}Beispiel neu laden</button>${window.FPNative?`<button class="tile slim" data-a="native">${ic('zahnrad')}Tablet-Einstellungen</button>`:''}</div>`;
}
function alexaOv(){
  return `<div class="wiz" style="max-width:640px"><div class="row"><button class="pill" data-a="closeov">${ic('zurueck')}<span class="lbl">Zurück zum Planer</span></button></div>
  <div class="done" style="--is:120px">${ic('alexa')}<h1>Hier öffnet sich die Alexa-App</h1><p class="note" style="text-align:center">Im echten Planer startet dieser Knopf die Alexa-App mit euren Favoriten: Routinen, Gruppen, Lautstärke und Heizkörper. Mit dem Zurück-Knopf des Tablets kommt ihr wieder hierher. Die Kinder sehen diesen Knopf nicht.</p></div></div>`;
}

/* ---------- render ---------- */
const VIEWS={home:vHome,menu:vMenu,mytoday:vMyToday,cal:vCal,wishes:vWishes,meals:vMeals,mwish:vMWish,shop:vShop,school:vSchool,routine:vRoutine,stars:vStars,settings:vSettings,redit:vREdit};
const OVS={wiz:wizStep,pin:pinOv,meal:mealPick,wishday:dayPick,mit:mitPick,icon:iconPick,alexa:alexaOv};
let sbOn=false;
function render(){
  applyPalette();
  if(bathMode){renderBath();return}
  $app.innerHTML=top()+`<main class="main">${(VIEWS[ui.view]||vHome)()}</main>`;
  if(sbOn)return;
  if(ui.ov){const f=OVS[ui.ov.t];$layer.innerHTML=`<div class="overlay" role="dialog" aria-modal="true">${f()}</div>`}else $layer.innerHTML='';
}
function go(v){
  if(v==='newev'){startWiz();return}
  if(v==='alexa'){if(window.FPNative){FPNative.openAlexa();return}ui.ov={t:'alexa'};render();return}
  if(v==='meals')ui.mealTab='home';
  ui.view=v;window.scrollTo(0,0);render();
}
function toast(){}

/* ---------- events ---------- */
document.addEventListener('click',ev=>{
  poke();
  if(sbOn){stopSB();return}
  const b=ev.target.closest('[data-a]');if(!b)return;
  if(b.tagName==='INPUT'||b.tagName==='LABEL')return;
  const a=b.dataset.a,d=b.dataset;
  if(bathMode){bathClick(a,d);return}
  switch(a){
    case 'pick':{const p=P(d.id);if(p.role==='parent'){ui.ov={t:'pin',pid:p.id,v:''};render()}else{ui.person=p.id;ui.filter='mine';ui.view='menu';render()}break}
    case 'pinkey':{const o=ui.ov;o.err=false;if(d.k==='⌫')o.v=o.v.slice(0,-1);else if(o.v.length<4)o.v+=d.k;
      if(o.v.length===4){if(o.v===S.pin){ui.person=o.pid;ui.filter='mine';ui.view='menu';ui.ov=null}else{o.v='';o.err=true}}render();break}
    case 'home':ui.person=null;ui.view='home';ui.ov=null;render();break;
    case 'native':{if(window.FPNative)FPNative.adminMenu();break}
    case 'back':{const sub={redit:'settings'};ui.view=sub[ui.view]||(ui.person&&ui.view!=='menu'?'menu':'home');if(ui.view==='home')ui.person=null;render();break}
    case 'overview':ui.filter='all';ui.view='cal';render();break;
    case 'go':go(d.v);break;
    case 'palette':S.palette=d.p;save();render();break;
    case 'filter':ui.filter=d.f;render();break;
    case 'wk':ui.weekOff+=+d.d;render();break;
    case 'approve':{const e=S.events.find(x=>x.id===d.id);if(e)e.cal='p';save();render();break}
    case 'decline':{const e=S.events.find(x=>x.id===d.id);if(e)e.cal='n';save();render();break}
    case 'planwish':{const w=S.mwishes.find(x=>x.id===d.id);ui.ov={t:'wishday',k:w.k,w:w.id};render();break}
    case 'wishday':S.home[+d.i]=ui.ov.k;S.mwishes=S.mwishes.filter(x=>x.id!==ui.ov.w);ui.ov=null;save();render();break;
    case 'dropwish':S.mwishes=S.mwishes.filter(x=>x.id!==d.id);save();render();break;
    case 'closeov':ui.ov=null;render();break;
    case 'wwho':{const o=ui.ov.d;if(d.id==='alle')o.who=o.who.includes('alle')?[]:['alle'];else{o.who=o.who.filter(x=>x!=='alle');o.who=o.who.includes(d.id)?o.who.filter(x=>x!==d.id):o.who.concat(d.id)}render();break}
    case 'wnext':if(ui.ov.d.who.length)wizAdvance();break;
    case 'wback':{const o=ui.ov;o.i=Math.max(0,o.i-1);if(o.steps[o.i]==='friend'){o.steps.splice(o.i,1);o.i=Math.max(0,o.i-1)}render();break}
    case 'wact':{const o=ui.ov;o.d.act=d.k;o.d.friend=null;o.d.title=null;o.steps=o.steps.filter(s=>s!=='friend');if(d.k==='spielbesuch')o.steps.splice(o.i+1,0,'friend');wizAdvance();break}
    case 'wfriend':ui.ov.d.friend=d.k||null;ui.ov.d.title=d.n?'Spielbesuch bei '+d.n:null;wizAdvance();break;
    case 'wday':ui.ov.d.date=d.d;wizAdvance();break;
    case 'wtime':ui.ov.d.time=d.t;wizAdvance();break;
    case 'wrep':ui.ov.d.rep=d.f||null;wizAdvance();break;
    case 'additem':{const ex=S.shop.find(x=>x.k===d.k&&!x.got);if(ex)S.shop=S.shop.filter(x=>x!==ex);else S.shop.unshift({id:nid(),k:d.k,n:d.n,by:ui.person,got:false});save();render();break}
    case 'toggleitem':{const x=S.shop.find(y=>y.id===d.id);if(x)x.got=!x.got;save();render();break}
    case 'cleargot':S.shop=S.shop.filter(x=>!x.got);save();render();break;
    case 'mtab':ui.mealTab=d.t;render();break;
    case 'medit':ui.ov={t:'meal',i:+d.i,tab:ui.mealTab};render();break;
    case 'mpick':{const o=ui.ov;(o.tab==='frit'?S.frit:S.home)[o.i]=d.k;if(d.w)S.mwishes=S.mwishes.filter(x=>x.id!==d.w);ui.ov=null;save();render();break}
    case 'mwish':S.mwishes.push({id:nid(),k:d.k,by:ui.person});save();ui.ov={t:'wiz',steps:['done'],i:0,d:{}};render();break;
    case 'editmit':ui.ov={t:'mit',i:+d.i};render();break;
    case 'mittoggle':{const i=ui.ov.i,cur=S.mit[i]||[];S.mit[i]=cur.includes(d.k)?cur.filter(x=>x!==d.k):cur.concat(d.k);save();render();break}
    case 'rsel':ui.rsel[d.p]=+d.i;render();break;
    case 'rdone':rDone(d.p);render();break;
    case 'rreset':{const r=S.routines[d.p][rIndex(d.p)],dm=rDoneMap();dm[d.p+':'+r.id]=0;save();render();break}
    case 'star':S.stars[d.p]=Math.max(0,(S.stars[d.p]||0)+(+d.d));save();render();break;
    case 'delrew':S.rewards=S.rewards.filter(r=>r.id!==d.id);save();render();break;
    case 'rewicon':ui.ov={t:'icon',list:'rew',target:'rew'};render();break;
    case 'iconsel':{const o=ui.ov;if(o.target==='rew')ui.newRewIcon=d.k;else{const r=S.routines[ui.ered.kid][ui.ered.r];r.steps[o.i].icon=d.k;save()}ui.ov=null;render();break}
    case 'ekid':ui.ered={kid:d.p,r:0};render();break;
    case 'er':ui.ered.r=+d.i;render();break;
    case 'eaddr':{const rs=S.routines[ui.ered.kid];rs.push({id:nid(),name:'Neue Routine',icon:'uhr',steps:[]});ui.ered.r=rs.length-1;save();render();break}
    case 'edelr':{const rs=S.routines[ui.ered.kid];rs.splice(ui.ered.r,1);ui.ered.r=0;save();render();break}
    case 'eicon':ui.ov={t:'icon',list:'r',i:+d.i};render();break;
    case 'eadd':{S.routines[ui.ered.kid][ui.ered.r].steps.push({id:nid(),icon:'haende',label:'Neuer Schritt',time:'',days:[]});save();render();break}
    case 'edel':S.routines[ui.ered.kid][ui.ered.r].steps.splice(+d.i,1);save();render();break;
    case 'eup':case 'edown':{const st=S.routines[ui.ered.kid][ui.ered.r].steps,i=+d.i,j=a==='eup'?i-1:i+1;if(j>=0&&j<st.length){[st[i],st[j]]=[st[j],st[i]];save();render()}break}
    case 'eday':{const s=S.routines[ui.ered.kid][ui.ered.r].steps[+d.i],j=+d.j;s.days=s.days||[];s.days=s.days.includes(j)?s.days.filter(x=>x!==j):s.days.concat(j).sort();save();render();break}
    case 'rmphoto':delete S.photos[d.p];save();render();break;
    case 'reset':S=seed();save();ui.ov=null;render();break;
    case 'standby':startSB();break;
  }
});
document.addEventListener('input',ev=>{
  const t=ev.target,f=t.dataset.f;if(!f)return;
  const r=S.routines[ui.ered.kid]&&S.routines[ui.ered.kid][ui.ered.r];if(!r)return;
  if(f==='rname')r.name=t.value;
  if(f==='slabel')r.steps[+t.dataset.i].label=t.value;
  if(f==='stime')r.steps[+t.dataset.i].time=t.value;
  save();
});
document.addEventListener('change',ev=>{
  const t=ev.target;
  if(t.dataset.a==='photo'&&t.files&&t.files[0]){shrink(t.files[0],240,u=>{S.photos[t.dataset.p]=u;save();render()})}
  if(t.dataset.a==='fritfile'&&t.files&&t.files[0]){shrink(t.files[0],600,u=>{const el=document.getElementById('fritprev');if(el)el.innerHTML=`<img src="${u}" alt="Frit-Plan" style="max-width:100%;border-radius:16px"><p class="note">Bild ist da. Die Texterkennung kommt in der echten Version.</p>`})}
});
document.addEventListener('submit',ev=>{
  ev.preventDefault();
  if(ev.target.id==='addf'){const v=document.getElementById('addin').value.trim();if(v){S.shop.unshift({id:nid(),k:null,n:v,by:ui.person,got:false});save();render()}}
  if(ev.target.id==='rewf'){const l=document.getElementById('rewl').value.trim(),c=+document.getElementById('rewc').value||10;if(l){S.rewards.push({id:nid(),icon:ui.newRewIcon||'geschenk',label:l,cost:c});ui.newRewIcon=null;save();render()}}
});
function shrink(file,max,cb){
  const r=new FileReader();r.onload=()=>{const img=new Image();img.onload=()=>{
    const s=Math.min(1,max/Math.max(img.width,img.height)),c=document.createElement('canvas');c.width=Math.round(img.width*s);c.height=Math.round(img.height*s);
    c.getContext('2d').drawImage(img,0,0,c.width,c.height);cb(c.toDataURL('image/jpeg',.82))};img.src=r.result};r.readAsDataURL(file);
}

/* ---------- standby slideshow ---------- */
const SLIDES=[['ausflug','#C98B55','#7FA6A0'],['geburtstag','#C2577F','#E8B56A'],['zoo','#5E7F53','#D9C27A'],['spielplatz','#4A78C2','#9FC3D6'],['eis','#B8743A','#F0C9A0']];
let sbTimer=null,sbI=0,idle=null;
function startSB(){
  sbOn=true;ui.ov=null;
  const t=today(),nowS=nowStr();
  let next=null;for(let i=0;i<8&&!next;i++){const ds=iso(addD(new Date(),i));next=eventsOn(ds,e=>e.cal==='p'&&(i>0||e.time>=nowS))[0];if(next)next={e:next,ds}}
  $layer.innerHTML=`<div class="standby" aria-label="Bilderrahmen, tippen zum Aufwecken">
    ${SLIDES.map((s,i)=>`<div class="slide ${i===0?'on':''}" style="background:linear-gradient(135deg,${s[1]},${s[2]})">${ic(s[0],'width:min(40vw,320px);height:auto')}</div>`).join('')}
    <div class="sbinfo"><div><div class="sbclock" data-clock>${nowStr()}</div><div class="sbdate">${dateStr()} · ${WX.temp}° ${WX.text}</div></div>
      ${next?`<div class="sbnext">Als Nächstes: ${esc(evTitle(next.e))}<br>${next.ds===t?'heute':WDL[wdi(D(next.ds))]} um ${next.e.time}</div>`:''}</div>
    <div class="sbhint">Hier laufen später eure Familienfotos aus dem Fritzbox-Ordner. Tippen zum Aufwecken.</div></div>`;
  sbI=0;clearInterval(sbTimer);
  sbTimer=setInterval(()=>{const s=$layer.querySelectorAll('.slide');if(!s.length)return;s[sbI].classList.remove('on');sbI=(sbI+1)%s.length;s[sbI].classList.add('on')},6000);
}
function stopSB(){sbOn=false;clearInterval(sbTimer);$layer.innerHTML='';ui.person=null;ui.view='home';ui.ov=null;render()}
function poke(){clearTimeout(idle);idle=setTimeout(()=>{if(bathMode){bath.mode='standby';renderBath()}else if(!sbOn)startSB()},bathMode?180000:120000)}

/* ---------- bath ---------- */
const bath={mode:'standby',who:[]};
function renderBath(){
  document.body.style.overflow='hidden';
  if(bath.mode==='standby'){
    $app.innerHTML=`<div class="bath"><button class="bstandby" data-a="bwake" aria-label="Tippen zum Starten">
      <div class="bclock" data-clock>${nowStr()}</div><div class="date" style="font-size:22px">${dateStr()}</div>
      <div class="bwx">${ic(WX.icon)}<span>${WX.temp}°<small>${WX.text} · ${WX.lo}° bis ${WX.hi}°</small></span></div>
      <p class="sub" style="margin-top:18px">Tippen zum Starten</p><span class="demo">Wetter: Beispiel</span></button></div>`;
  }else if(bath.mode==='pick'){
    const kids=PEOPLE.filter(p=>p.role==='kid');
    $app.innerHTML=`<div class="bath"><div class="wiz"><div class="between"><h1>Wer ist im Bad?</h1><button class="pill" data-a="bsleep">${ic('mond')}<span class="lbl">Fertig</span></button></div>
      <div class="pick">${kids.map(p=>`<button class="pb" data-a="bwho" data-w="${p.id}">${av(p,110)}${p.name}</button>`).join('')}
      <button class="pb" data-a="bwho" data-w="both"><span class="row" style="gap:0">${av(kids[0],84)}${av(kids[1],84)}</span>Beide</button></div></div></div>`;
  }else{
    $app.innerHTML=`<div class="bath"><div class="between" style="margin-bottom:12px"><div class="clock" data-clock>${nowStr()}</div>
      <div class="row"><button class="pill" data-a="bpick">${ic('zurueck')}<span class="lbl">Wer?</span></button><button class="pill" data-a="bsleep">${ic('mond')}<span class="lbl">Fertig</span></button></div></div>
      <div class="bcols" style="--n:${bath.who.length}">${bath.who.map(pid=>{const p=P(pid);return `<div class="bcol"><div class="row">${av(p,52)}<h2>${p.name}</h2></div>${routineBlock(pid,true)}</div>`}).join('')}</div></div>`;
  }
}
function bathClick(a,d){
  switch(a){
    case 'bwake':bath.mode='pick';break;
    case 'bwho':bath.who=d.w==='both'?['gross','klein']:[d.w];bath.mode='run';break;
    case 'bpick':bath.mode='pick';break;
    case 'bsleep':bath.mode='standby';break;
    case 'rsel':ui.rsel[d.p]=+d.i;break;
    case 'rdone':rDone(d.p);break;
    case 'rreset':{const r=S.routines[d.p][rIndex(d.p)],dm=rDoneMap();dm[d.p+':'+r.id]=0;save();break}
  }
  renderBath();
}

setInterval(()=>{document.querySelectorAll('[data-clock]').forEach(c=>c.textContent=nowStr())},5000);
window.addEventListener('hashchange',()=>location.reload());
try{navigator.wakeLock&&navigator.wakeLock.request('screen').catch(()=>{})}catch(e){}
render();poke();
})();
