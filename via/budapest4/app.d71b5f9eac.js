
(function(){
var D=JSON.parse(document.getElementById('data').textContent);
var IMG='../budapest/images/';
var P={};D.places.forEach(function(p){P[p.id]=p});
var CAT={};D.categories.forEach(function(c){CAT[c.id]=c.label});
var COL={bath:'#2f7a52',arch:'#aab7ef',design:'#d6ae3c',cafe:'#e9dfc8',food:'#ea4a22',night:'#4b2620',move:'#cfc5ae'};
var DARKC={bath:1,night:1};
var DAYS=D.days,DATE={d25:'2026-12-25',d26:'2026-12-26',d27:'2026-12-27',d28:'2026-12-28'};
var $=function(s){return document.querySelector(s)};
var root=document.documentElement,stage=$('#stage'),sc=$('#scroller');
var esc=function(t){return String(t==null?'':t).replace(/[&<>"]/g,function(c){return{'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]})};
function dayOf(id){return DAYS.filter(function(d){return d.id===id})[0]}

/* 씨앗 난수 */
function seed(s){var h=2166136261;for(var i=0;i<s.length;i++)h=Math.imul(h^s.charCodeAt(i),16777619)>>>0;return function(){h=Math.imul(h^h>>>15,2246822507)>>>0;h=Math.imul(h^h>>>13,3266489909)>>>0;return((h^=h>>>16)>>>0)/4294967296}}
/* 사진 없는 카드의 그림: 일러스트 버전 7, 종이 오리기 도형 1~4개(한점 미술관 원리), 가장자리를 잘라 낸 꼴 */
var V7={cob:'#0626F0',lem:'#E8E351',fuc:'#F23CB8',red:'#F4502E',oli:'#84A350',for:'#4B5249',mag:'#B52680',hot:'#E0559A',
  orc:'#E0AACF',san:'#E0A96A',cre:'#E9E0D0',blu:'#0A12E0',sal:'#F0BFB2',grn:'#2C9A2E'};
function C(x,y,R,c){return '<circle cx="'+x.toFixed(1)+'" cy="'+y.toFixed(1)+'" r="'+R.toFixed(1)+'" fill="'+c+'"/>'}
function PGN(pts,c){return '<polygon points="'+pts.map(function(v){return v.toFixed(1)}).join(' ')+'" fill="'+c+'"/>'}
function HALF(x,y,R,c,rot){return '<path d="M'+(x-R)+' '+y+'a'+R+' '+R+' 0 0 1 '+(2*R)+' 0z" fill="'+c+'" transform="rotate('+rot+' '+x+' '+y+')"/>'}
var MOT={
 /* 온천: 돔 반원 + 둥근 천창 + 물 띠 / 큰 물 원과 반원 */
 bath:[function(j){return '<rect x="-10" y="'+(124+j(6))+'" width="320" height="50" fill="'+V7.sal+'"/>'+HALF(150+j(16),128,96,V7.lem,0)+C(150+j(10),74+j(6),17,V7.mag)},
  function(j){return C(92+j(14),70+j(8),62,V7.cob)+HALF(214+j(10),160,74,V7.lem,0)+C(250+j(8),34+j(6),13,V7.fuc)}],
 /* 건축: 긴 몸통 + 첨탑 삼각 + 해 / 다리 그릇 두 개와 상판 */
 arch:[function(j){return PGN([18,118+j(4),282,108+j(4),286,176,22,176],V7.cob)+PGN([136+j(8),112,162+j(6),10,184+j(8),110],V7.red)+C(58+j(10),56+j(6),26,V7.lem)},
  function(j){return '<rect x="-10" y="'+(58+j(4))+'" width="320" height="16" fill="'+V7.lem+'"/>'+HALF(88+j(8),74,62,V7.fuc,180)+HALF(222+j(8),74,62,V7.orc,180)}],
 /* 디자인: 사각 + 원 + 삼각 + 작은 네모 */
 design:[function(j){return PGN([20,150,30,58+j(6),118,48,124,160],V7.grn)+C(170+j(10),82+j(6),44,V7.fuc)+PGN([214,160,264+j(8),46,300,160],V7.cob)+PGN([92,22,118,20,120,44,94,46],V7.red)},
  function(j){return PGN([60+j(8),20,150,26,144,120,54,112],V7.red)+C(206+j(10),96+j(8),52,V7.cob)}],
 /* 카페: 잔 원 + 받침 띠 + 작은 원 */
 cafe:[function(j){return PGN([40,132+j(4),262,126+j(4),264,146,42,150],V7.for)+C(150+j(10),78+j(6),50,V7.san)+C(214+j(8),40+j(6),15,V7.hot)}],
 /* 음식: 접시 원 + 고추 삼각 + 반원 */
 food:[function(j){return C(132+j(10),84+j(6),58,V7.lem)+PGN([196,26+j(6),250,52,204,150],V7.for)+HALF(64,160,44,V7.orc,0)},
  function(j){return HALF(150+j(10),150,108,V7.lem,0)+C(150+j(10),64+j(6),20,V7.cob)}],
 /* 밤: 터지는 별 다각 + 삼각 + 원 + 조각 */
 night:[function(j){var c=[150+j(14),76+j(8)],pts=[];for(var i=0;i<14;i++){var a=Math.PI*2*i/14,R=i%2?26:62;pts.push(c[0]+Math.cos(a)*R,c[1]+Math.sin(a)*R)}
   return PGN(pts,V7.fuc)+PGN([30,150,70+j(6),96,104,150],V7.lem)+C(246+j(8),40+j(6),18,V7.san)+PGN([232,150,262,112,284,140],V7.orc)},
  function(j){return C(206+j(10),70+j(6),48,V7.lem)+'<circle cx="'+(226+j(10)).toFixed(1)+'" cy="'+(58+j(6)).toFixed(1)+'" r="40" style="fill:var(--c)"/>'+PGN([40,140,96+j(8),36,120,140],V7.fuc)}],
 /* 이동: 노란 차 + 바퀴 둘 + 강 띠 / 날개 삼각과 원 */
 move:[function(j){var x=56+j(10);return '<rect x="-10" y="132" width="320" height="40" fill="'+V7.blu+'"/>'+PGN([x,46,x+184,40,x+188,112,x+4,116],V7.lem)+C(x+44,118,15,V7.for)+C(x+144,116,15,V7.for)},
  function(j){return PGN([20,130,250+j(8),60,120,150],V7.cob)+C(236+j(8),118,22,V7.red)}],
 check:[function(j){return PGN([54+j(6),30,214,22,222,128,60+j(6),136],V7.red)+C(226+j(8),48+j(6),30,V7.lem)}],
 flight:[function(j){return PGN([10,140,280+j(8),40,130,158],V7.lem)+C(74+j(8),52+j(6),26,V7.fuc)+'<rect x="-10" y="150" width="320" height="20" fill="'+V7.cre+'"/>'}]
};
/* 그림 한 번 굽기: 거친 테두리 필터를 매 프레임 다시 그리지 않도록 그림 파일로 바꾼다 */
var V7F='<defs><filter id="v7cut" x="-5%" y="-5%" width="110%" height="110%"><feTurbulence type="fractalNoise" baseFrequency="0.02" numOctaves="2" seed="7" result="w"/><feDisplacementMap in="SourceGraphic" in2="w" scale="4" xChannelSelector="R" yChannelSelector="G"/></filter></defs>';
function v7img(svg){return '<img class="v7" alt="" aria-hidden="true" decoding="async" src="data:image/svg+xml;charset=utf-8,'+encodeURIComponent(svg.replace('<svg ','<svg xmlns="http://www.w3.org/2000/svg" ').replace(/(<svg[^>]*>)/,'$1'+V7F))+'">'}
function art(id,cat){var r=seed(id),L=MOT[cat]||MOT.move,f=L[Math.floor(r()*L.length)],j=function(n){return (r()-.5)*n},
  fl=r()<.5&&cat!=='move'&&cat!=='flight'?' transform="matrix(-1 0 0 1 300 0)"':'';
  return v7img('<svg viewBox="0 0 300 160" preserveAspectRatio="xMidYMid slice" aria-hidden="true"><g filter="url(#v7cut)"'+fl+'>'+f(j)+'</g></svg>')}
function quote(){var Q=D.quotes,last=-1,i;try{last=+localStorage.getItem('ph-q-last')}catch(e){}
  do{i=Math.floor(Math.random()*Q.length)}while(Q.length>1&&i===last);try{localStorage.setItem('ph-q-last',String(i))}catch(e){}return Q[i]}
var QT=quote();
function split(t){var m=String(t).match(/^(\d{1,2}):(\d{2})$/);return m?esc(m[1])+'<small>:'+m[2]+'</small>':esc(t)}
function two(t){t=String(t);var i=t.indexOf(' ');return i>0?'<b>'+esc(t.slice(0,i))+'</b>'+esc(t.slice(i)):'<b>'+esc(t)+'</b>'}
function huLines(t){return esc(t).split(' / ').join('<br>')}

/* 체크 */
var CK={};try{CK=JSON.parse(localStorage.getItem('bp2-check')||'{}')}catch(e){}
function ckN(){var n=0;D.checklist.forEach(function(c,i){if(CK[i])n++});return n}
function dday(){var z=function(d){return Math.floor((d.getTime()+36e5)/864e5)};return z(new Date('2026-12-25T12:00:00+01:00'))-z(new Date())}
function tripWhen(){var d=dday();return d>0?'D-'+d:d===0?'D-day':d>-4?'Day '+(1-d):'Done'}

/* 여행 덱: 여행마다 날짜별 카드와 아직 날을 안 정한 장소가 따로 남는다 */
var REV=0;
function emptyTrip(id,name){var d={};DAYS.forEach(function(x){d[x.id]=[]});return{id:id,name:name,arch:false,days:d,pool:[]}}
var TR=(function(){var s=null;try{s=JSON.parse(localStorage.getItem('bp2-trips')||'null')}catch(e){}
  if(!s||!s.list||!s.list.length){var old=[];try{old=JSON.parse(localStorage.getItem('bp2-mine')||'[]')}catch(e){}
    var t=emptyTrip('t1','Trip 1');t.pool=(old||[]).filter(function(id){return P[id]});s={cur:'t1',n:1,list:[t]}}
  s.list.forEach(function(t){t.days=t.days||{};DAYS.forEach(function(d){t.days[d.id]=(t.days[d.id]||[]).filter(function(it){return !it.place||P[it.place]})});t.pool=(t.pool||[]).filter(function(id){return P[id]})});
  if(!s.list.some(function(t){return t.id===s.cur&&!t.arch})){var a=s.list.filter(function(t){return !t.arch})[0];if(!a){s.n=(s.n||1)+1;a=emptyTrip('t'+Date.now().toString(36),'Trip '+s.n);s.list.push(a)}s.cur=a.id}
  return s})();
function T(){return TR.list.filter(function(t){return t.id===TR.cur})[0]}
/* 여러 탭이 같은 목록을 쓰므로, 저장 직전에 저장소의 최신 목록과 합친다. 이 탭이 마지막으로 읽거나 쓴 판(TRBASE)과
   비교해 이 탭이 바꾼 여행만 이 탭 것으로, 손대지 않은 여행은 저장소 것으로 둔다. 다른 탭이 만든 여행은 남기고 지운 여행은 뺀다 */
var TRBASE=null;
function trSnap(L){var m={};L.forEach(function(t){m[t.id]=JSON.stringify(t)});return m}
function saveTR(){REV++;try{var s=null;try{s=JSON.parse(localStorage.getItem('bp2-trips')||'null')}catch(e){}
  if(TRBASE&&s&&s.list){var mine=trSnap(TR.list),seen={},out=[];
    TR.list.forEach(function(t){seen[t.id]=1;if(TRBASE[t.id]!=null&&mine[t.id]===TRBASE[t.id]){var o=s.list.filter(function(x){return x.id===t.id})[0];if(o)out.push(o)}else out.push(t)});
    s.list.forEach(function(o){if(!seen[o.id]&&TRBASE[o.id]==null)out.push(o)});
    if(out.length){TR.list=out;TR.n=Math.max(TR.n||0,s.n||0)}}
  localStorage.setItem('bp2-trips',JSON.stringify(TR));TRBASE=trSnap(TR.list);return true}catch(e){return false}}
function placeDay(id,t){t=t||T();var r='';DAYS.forEach(function(d){if(!r&&t.days[d.id].some(function(it){return it.place===id}))r=d.id});return r}
function isMine(id){var t=T();return t.pool.indexOf(id)>=0||!!placeDay(id,t)}
function tripPlaces(t){t=t||T();var L=[];DAYS.forEach(function(d){t.days[d.id].forEach(function(it){if(it.place&&L.indexOf(it.place)<0)L.push(it.place)})});t.pool.forEach(function(id){if(L.indexOf(id)<0)L.push(id)});return L}
function addPlace(id){if(!isMine(id))T().pool.push(id);saveTR()}
function removePlace(id){var t=T();t.pool=t.pool.filter(function(x){return x!==id});DAYS.forEach(function(d){t.days[d.id]=t.days[d.id].filter(function(it){return it.place!==id})});saveTR()}
function setPlaceDay(id,day){var t=T(),keep=null;
  DAYS.forEach(function(d){t.days[d.id]=t.days[d.id].filter(function(it){if(it.place===id){if(!keep)keep=it;return false}return true})});
  t.pool=t.pool.filter(function(x){return x!==id});
  if(day)t.days[day].push(keep||{place:id});else t.pool.push(id);saveTR()}
function removeItem(day,j){var t=T(),it=t.days[day].splice(j,1)[0];if(it&&it.place&&!isMine(it.place))t.pool.push(it.place);saveTR()}
function tripRoot(){dialDraw()}
var mode='plan',cat='all',deck=[];
function buildDeck(){
  deck=[];
  if(mode==='plan'){
    var dd=dday();
    deck.push({k:'quote',day:'pre',c:'#e5e5ea',top:'<b>Today’s</b> line',tag:'Budapest',big:'',side:'<em>'+esc(QT.w)+'</em><span>'+esc(QT.a)+'</span>'});
    deck.push({k:'check',cat:'check',day:'pre',c:'#8db8e8',top:'<b>Bookings</b> to do',tag:'Check',big:ckN()+'<small>/'+D.checklist.length+'</small>',side:'<span>Stay · Dinners · Opera</span>'});
    deck.push({k:'flight',cat:'flight',day:'pre',c:'#2b4fc9',dark:1,top:'<b>Flights</b> Basel · Budapest',tag:'EZS1214',big:tripWhen(),side:'<em>12.25 14:50 out</em><span>12.28 21:40 back</span>'});
    var C=T();
    DAYS.forEach(function(d){var L=C.days[d.id]||[];
      if(!L.length)deck.push({k:'empty',cat:'cafe',day:d.id,c:'#e5e5ea',top:'<b>'+esc(d.short.slice(0,5))+'</b> Free day',tag:d.short.slice(6)||'',big:'',side:'<em>Nothing saved yet</em><span>Press and hold a place card to save it, then pick a day</span>',id:'empty'+d.id});
      L.forEach(function(it,j){var p=it.place&&P[it.place],ct=p?p.cat:(it.k==='free'?'cafe':'move');
      deck.push({k:'item',cat:ct,day:d.id,j:j,it:it,p:p,c:COL[ct]||'#ccc',dark:DARKC[ct],top:two(it.h||(p?p.ko:'')),tag:d.short.slice(0,5)+(tm(it.t)>=0?' · '+hm(tm(it.t)+durOf(it)).replace(/^/,'~'):''),big:it.t?split(it.t):String(j+1).padStart(2,'0')+'<small>/'+L.length+'</small>',
        side:p?'<em>'+esc(p.name)+'</em><span>'+esc(p.area||'')+'</span>':'<span>'+esc(String(it.p||'').slice(0,40))+'</span>',img:p&&p.photo?p.photo.f:'',id:(p?p.id:'x')+d.id+j})})});
  }else if(mode==='mine'){
    var MINE=tripPlaces();
    MINE.forEach(function(id,j){var p=P[id],pd=placeDay(id);
      deck.push({k:'place',cat:p.cat,day:'mine',p:p,c:COL[p.cat]||'#ccc',dark:DARKC[p.cat],top:two(p.ko),tag:pd?dayOf(pd).short.slice(0,5):'No date',big:String(j+1).padStart(2,'0')+'<small>/'+MINE.length+'</small>',
        side:'<em>'+esc(p.name)+'</em><span>'+esc(p.area||'')+'</span>',img:p.photo?p.photo.f:'',id:p.id})});
    if(!MINE.length)deck.push({k:'empty',cat:'cafe',day:'mine',c:'#e5e5ea',top:'<b>'+esc(T().name)+'</b>',tag:'0 places',big:'',side:'<em>Press and hold a place card to save it</em><span>Pick a day after saving and it joins that day’s plan</span>',id:'empty'});
  }else{
    D.places.filter(function(p){return cat==='all'||p.cat===cat}).forEach(function(p,j,arr){
      deck.push({k:'place',cat:p.cat,day:'place',p:p,c:COL[p.cat]||'#ccc',dark:DARKC[p.cat],top:two(p.ko),tag:CAT[p.cat]||'',big:String(j+1).padStart(2,'0')+'<small>/'+arr.length+'</small>',
        side:'<em>'+esc(p.name)+'</em><span>'+esc(p.area||'')+'</span>',img:p.photo?p.photo.f:'',id:p.id})});
  }
}
var KCOL={"andrassy-avenue.jpg":["85,98,119","115,132,87","222,231,208","186,197,217","199,215,172"],"buda-castle.jpg":["87,98,117","125,106,94","227,217,212","187,198,216","208,190,179"],"central-cafe.jpg":["114,99,90","125,106,94","227,217,212","213,199,190","208,190,179"],"chain-bridge.jpg":["127,108,77","144,118,75","237,224,202","225,207,178","226,202,161"],"dohany-synagogue.jpg":["86,98,118","114,127,92","221,228,211","186,198,217","198,210,177"],"fishermans-bastion.jpg":["84,98,120","125,121,94","227,225,212","185,197,218","208,205,179"],"gellert-baths.jpg":["74,95,130","125,113,94","227,221,212","175,195,228","208,197,179"],"geological-institute.jpg":["114,99,90","128,105,91","229,217,210","213,199,190","211,189,176"],"gerbeaud.jpg":["137,76,67","154,77,66","241,203,197","235,177,168","235,163,152"],"great-market-hall.jpg":["114,99,90","125,106,94","227,217,212","213,199,190","208,190,179"],"gresham-palace.jpg":["67,111,137","133,116,86","231,222,207","168,210,235","216,199,171"],"heroes-square.jpg":["82,97,122","125,113,94","227,221,212","182,197,221","208,197,179"],"house-of-music.jpg":["80,96,124","133,127,87","231,228,208","180,196,223","216,210,172"],"iroki-boltja.jpg":["117,106,87","125,114,94","227,221,211","216,205,187","209,198,179"],"kiraly-baths.jpg":["116,106,88","125,113,94","227,221,212","215,205,188","208,197,179"],"liszt-academy.jpg":["84,88,120","125,113,94","227,221,212","184,188,219","208,197,179"],"ludwig-museum-mupa.jpg":["90,105,114","94,113,125","212,221,227","190,204,213","179,197,208"],"lukacs-baths.jpg":["123,107,81","134,116,85","232,222,207","222,206,181","217,200,171"],"millennium-underground.jpg":["130,109,74","141,102,79","235,215,204","228,208,175","223,186,164"],"museum-of-applied-arts.jpg":["81,97,123","106,125,94","217,227,212","181,196,222","190,208,179"],"napraforgo-street.jpg":["86,114,118","94,125,106","212,227,217","186,213,217","179,208,190"],"new-york-cafe.jpg":["73,95,131","125,113,94","227,221,212","173,194,230","208,197,179"],"opera-house.jpg":["114,105,90","125,113,94","227,221,212","213,204,190","208,197,179"],"parliament.jpg":["74,109,130","125,113,94","227,221,212","175,208,228","208,197,179"],"postal-savings-bank.jpg":["114,111,90","130,115,90","229,222,209","213,210,190","213,199,175"],"rudas-baths.jpg":["112,116,88","125,114,94","227,221,211","211,215,188","209,198,179"],"szechenyi-baths.jpg":["78,96,126","131,115,88","230,222,208","178,196,225","214,199,173"],"szimpla-kert.jpg":["114,99,90","125,106,94","227,217,212","213,199,190","208,190,179"],"toldi-klub.jpg":["114,99,90","94,106,125","212,217,227","213,199,190","179,190,208"]};
/* 카드 = 사진과 글자. 위 가운데 글(작은 줄 · 제목 · 아랫줄), 아래에서 올라온 사진. 목록과 화면 가득은 같은 요소가 자리와 크기만 바꾼다 */
function kText(x){var pl=function(h){return String(h).replace(/<[^>]+>/g,'')},side=function(){return x.side.replace('</em><span>','</em> · <span>').replace(/ · <span><\/span>/,'')};
  if(x.k==='item'){var end=x.tag.split(' · ')[1]||'';return {e:x.it.t?'<b>'+esc(x.it.t)+'</b>'+esc(end.replace('~',' – ')):x.big,t:esc(x.it.h||(x.p?x.p.ko:'')),n:side()}}
  if(x.k==='place')return {e:esc(x.tag)+' · '+x.big,t:esc(x.p.ko),n:side()};
  if(x.k==='quote')return {e:pl(x.top),t:'<span lang="hu">“'+huLines(QT.hu)+'”</span>',n:esc(QT.ko)+'<br>'+esc(QT.a)+' · <i lang="hu">'+esc(QT.w)+'</i>'};
  if(x.k==='check')return {e:'<span class="c-big">'+x.big+'</span>',t:pl(x.top),n:x.side};
  if(x.k==='flight')return {e:x.big+' · '+esc(x.tag),t:pl(x.top),n:x.side.replace('</em><span>','</em><br><span>')};
  return {e:esc(x.tag),t:pl(x.top),n:x.side.replace('</em><span>','</em><br><span>')}}
/* 사진이 없으면 원래 카드의 갈래 색을 옅게 */
function kTint(h){var n=parseInt(h.slice(1),16),c=[n>>16,n>>8&255,n&255],mx=Math.max.apply(0,c),mn=Math.min.apply(0,c),d=mx-mn;if(d<30)return null;var f=function(l,s){return c.map(function(v){return Math.round(255*(l+s*((v-mn)/d-.5)))}).join(',')};return [f(.36,.14),f(.38,.17),f(.88,.12),f(.86,.14),f(.83,.2)]}
function kDot(o){for(var k in o)o[k]=o[k].split(' · ').join('\u00a0· ');return o}
function cardHTML(x,i){var T=kDot(kText(x)),q=x.img?KCOL[x.img]:/^#/.test(x.c)?kTint(x.c):null,st='--c:transparent'+(q?';--k1:'+q[0]+';--k2:'+q[1]+';--p1:'+q[3]+';--p2:'+q[4]:'');
  return '<div class="card kc k-'+x.k+(x.img?' ph':' np')+(q?' tn':'')+(x.k==='place'&&isMine(x.p.id)?' mine':'')+'" style="'+st+'"><i class="k-bg"></i><div class="k-c"><i class="k-l"></i><div class="k-in">'+(x.img?'<div class="k-p c-body"><img src="'+IMG+esc(x.img)+'" alt="" loading="'+(i<8?'eager':'lazy')+'" decoding="async" draggable="false"><i class="k-s"><img src="'+IMG+esc(x.img)+'" alt="" loading="'+(i<8?'eager':'lazy')+'" decoding="async" draggable="false"></i></div>':'')+
    '<div class="k-e">'+T.e+'</div><div class="k-t">'+T.t+'</div><div class="k-n">'+T.n+'</div><div class="k-d"></div></div></div>'+
    '<span class="c-mine" aria-hidden="true"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="3.2" stroke-linecap="round" stroke-linejoin="round"><path d="M5 12.5l4.5 4.5L19 7.5"/></svg></span></div>'}

var cards=[],JIT=[],SLOT=92,cur=-1;
/* 덱 원판 회전 */
var SPIN={on:0,ph:0,k:0,dir:1,TH:36,run:null,e:spr(1.15)},SEGI=0;
function render(){
  if(KZ.i>=0)kzReset();
  buildDeck();
  stage.innerHTML=deck.map(cardHTML).join('');
  cards=[].slice.call(stage.children);
  JIT=deck.map(function(x,i){var r=seed((x.id||x.k)+i);return (r()-.5)*3.4});
  sc.innerHTML='<div class="k-sp"></div>';GOI=-1;
  cur=-1;
}

/* 크기 */
var DOM={k:0,s:1},KTX={"close": "Back to cards"};function domSet(a,s){var k=Math.max(0,Math.min(1,a/78));if(k===DOM.k&&s===DOM.s)return;DOM.k=k;DOM.s=s;layout()}function domRot(a){return a}
var W,H,CY,TOPY,BOTY;
/* 카드셋의 자: 목록에서의 자리 Y·높이 h, 글과 사진의 [목록 자리, 목록 배율, 가득 찼을 때 자리] */
var KM={x:6,w:380,gap:6,top:90,bot:100,vw:0,vh:0,C:[]},GOI=-1,TWO=false;
function size(){var vw=innerWidth,vh=innerHeight,hd=$('header'),hb=hd.getBoundingClientRect().bottom,db=vh-$('.dock').getBoundingClientRect().top,sf=(parseFloat(getComputedStyle(hd).paddingTop)||14)-14,D=window.DOC||{t:0,b:0},wide=vw>=700;
  KM.vw=vw;KM.vh=vh;KM.hr=null;KM.w=W=wide?Math.min(vw-48,640):vw-12;KM.x=(vw-W)/2;KM.top=hb+14;KM.bot=db+14;KM.f0=vh-db+4;stage.style.setProperty('--kdb',D.b+'px');tsPlace();H=Math.round(Math.min(W*.62,Math.max(168,(vh-KM.top-KM.bot)*.86)));KM.dt=D.t;KM.db=D.b;CY=KM.top+(vh-KM.top-KM.bot)/2;
  root.style.setProperty('--W',W+'px');root.style.setProperty('--H',H+'px');root.style.setProperty('--cy',CY+'px');
  /* 모든 카드가 같은 규격(W x H). 글은 왼쪽 아래, 사진은 카드 전체. 가득 차면 사진은 화면 위를 끝까지 채우고 글은 그 아래로 */
  var fh=vh+D.t+D.b,cw=Math.min(vw-44,600),ph=Math.round(D.t+(wide?vh*.54:Math.min(vw*.88,vh*.5)+sf)),lx=KM.x+20,fx=(vw-cw)/2;
  stage.style.setProperty('--kv',vw+'px');stage.style.setProperty('--kh',fh+'px');stage.style.setProperty('--kc',cw+'px');stage.style.setProperty('--kx',(D.t+sf+12)+'px');stage.style.setProperty('--ke',(D.b+90)+'px');
  var M=cards.map(function(el){var q=el._q||(el._q=['e','t','n','p','d'].map(function(k){return el.querySelector('.k-'+k)}));return [q[0].offsetHeight,q[1].offsetHeight,q[2].offsetHeight]}),y=KM.top;
  KM.lx=lx;KM.fx=fx;KM.ph=ph;
  KM.C=M.map(function(m,i){var o={Y:y,h:H},T=m[0]*.87+4+m[1]*.68+5+m[2]*.87,k=Math.min(1,(H-34)/T),a=H-17-T*k,b=cards[i]._q[3]?ph+22:D.t+sf+66;
    o.e=[a,.87*k,b];a+=(m[0]*.87+4)*k;b+=m[0]+6;o.t=[a,.68*k,b];a+=(m[1]*.68+5)*k;b+=m[1]+8;o.n=[a,.87*k,b];b+=m[2]+22;o.s=Math.min(H,T*k+92);
    o.d=b;y+=H+KM.gap;return o});
  KM.max=Math.max(0,y-KM.gap+KM.bot-vh);var sp=sc.firstChild;if(sp)sp.style.height=(KM.max+tsMore()+sc.clientHeight)+'px';
  cards.forEach(function(el,i){if(i===KZ.i)return;kIdle(el,i)})}
/* 목록의 카드 한 장 */
function kIdle(el,i){el.style.width=W+'px';el.style.height=KM.C[i].h+'px';kClip(el,W,KM.C[i].h,27);kParts(el,i,0,0)}
/* 글과 사진의 자리. z 0 목록 … 1 화면 가득. sy는 읽던 만큼 내려간 거리 */
function kParts(el,i,z,sy){var o=KM.C[i],q=el._q,X=KM.lx+(KM.fx-KM.lx)*z,f=function(n,a){var s=a[1]+(1-a[1])*z;n.style.transform='translate3d('+X.toFixed(2)+'px,'+((a[0]+sy)*(1-z)+a[2]*z).toFixed(2)+'px,0) scale('+s.toFixed(4)+')'};
  f(q[0],o.e);f(q[1],o.t);f(q[2],o.n);var p=q[3];if(p){p.style.width=(W+(KM.vw-W)*z).toFixed(1)+'px';p.style.height=(H+(KM.ph-H)*z).toFixed(1)+'px';p.style.transform='translate3d('+(KM.x*(1-z)).toFixed(2)+'px,'+(sy*(1-z)).toFixed(2)+'px,0)';var u=p.lastChild;u.style.setProperty('--sh',o.s.toFixed(0)+'px');u.style.opacity=Math.max(0,1-z*1.8).toFixed(3);u.style.display=z>.55?'none':''}
  q[4].style.transform='translate3d('+KM.fx.toFixed(1)+'px,'+(o.d*(.7+.3*z)+sy*(1-z)).toFixed(2)+'px,0)';
  var d=z<.5?0:(z-.5)*2;q[4].style.opacity=d.toFixed(3);var x=el._x;if(x)x.style.opacity=d.toFixed(3);
  el.querySelector('.k-l').style.opacity=Math.min(1,z*1.7).toFixed(3);
  /* 글자색: 목록에서는 테마 색(스타일 시트), 가득 차면 밝은 바탕의 먹색 */
  if(z<=0||!KZ.c){el.style.color='';return}var t=Math.max(0,Math.min(1,(z-.2)/.25)),I=[27,26,31];el.style.color='rgb('+KZ.c.map(function(v,k){return Math.round(v+(I[k]-v)*t)}).join(',')+')'}
/* 애플 연속 곡률 모서리(UIBezierPath의 이어지는 곡선 계수). 원호가 아니라 변에서부터 서서히 휘며, clip-path라 사파리에서도 같은 꼴이다 */
function kSq(w,h,r){r=Math.max(0,Math.min(r,Math.min(w,h)/2/1.52866483));if(r<.5)return 'none';var P=[1.52866483,1.08849296,.86840694,.63149379,.37282383,.16905956,.07491139].map(function(k){return k*r}),n=function(v){return v.toFixed(2)};
  function c(fx,fy,sw){/* 모서리 하나: 가로변에서 세로변으로 */var L=[[P[0],0],[P[1],0,P[2],0,P[3],P[6]],[P[4],P[5],P[5],P[4],P[6],P[3]],[0,P[2],0,P[1],0,P[0]]];if(sw)L=[[0,P[0]],[0,P[1],0,P[2],P[6],P[3]],[P[5],P[4],P[4],P[5],P[3],P[6]],[P[2],0,P[1],0,P[0],0]];
    return L.map(function(a,i){return (i?'C':'L')+a.map(function(v,j){return n(j%2?(fy?h-v:v):(fx?w-v:v))}).join(' ')}).join('')}
  return 'path("M'+n(P[0])+' 0'+c(1,0,0)+c(1,1,1)+c(0,1,0)+c(0,0,1)+'Z")'}
function kClip(el,w,h,r){var k=w.toFixed(1)+'|'+h.toFixed(1)+'|'+r.toFixed(1);if(el._cl===k)return;el._cl=k;var c=el.children[1];c.style.webkitClipPath=c.style.clipPath=kSq(w,h,r);el.firstChild.style.borderRadius=r.toFixed(1)+'px'}
/* 카드 i를 화면 가운데(처음과 끝은 가장자리)에 두는 스크롤 */
function slotY(i){var o=KM.C[Math.max(0,Math.min(KM.C.length-1,i))];if(!o||i<=0)return 0;return Math.round(Math.max(0,Math.min(KM.max,o.Y-KM.top-Math.max(0,KM.vh-KM.top-KM.bot-o.h)/2)))}
function scTo(i){i=Math.max(0,Math.min(cards.length-1,i));sc.scrollTop=slotY(i);GOI=i}

/* 알림 막대가 떠 있는 동안: 카드는 다이얼 뒤로 들어갈 때처럼 막대 위에서 먼저 사라지고, 그만큼 더 내려 볼 수 있다. x 0 없음 … 1 떠 있음 */
var TS={x:0,on:false,a:null,fa:0,fl:58};
function tsPlace(){var t=$('#toast');if(TS.on){var vh=innerHeight,h=t.offsetHeight,sf=(parseFloat(getComputedStyle($('header')).paddingTop)||14)-14;TS.sd=vh<=480;/* 가로: 책장처럼 제목 맞은편. 올라온 카드는 막대 아래에서 사라진다 */root.classList.toggle('tsd',TS.sd);
    var sb=parseFloat(getComputedStyle($('.dock')).paddingBottom)||0;TS.fl=TS.sd?58:36;TS.fa=TS.sd?KM.f0:Math.min(KM.f0,vh-174-sb-h-4-TS.fl);TS.t=sf+14+h+4}
  if(!TS.on&&!TS.x){TS.fa=KM.f0;TS.fl=58;TS.sd=false}KM.fa=KM.f0+(TS.fa-KM.f0)*TS.x;KM.fl=58+(TS.fl-58)*TS.x}
function tsMore(){return Math.max(0,KM.f0-KM.fa)}
function tsRun(){var on=$('#toast').classList.contains('on');if(on===TS.on){if(on)tsPlace();return}TS.on=on;root.classList.toggle('tson',on);var x0=TS.x,x1=on?1:0;if(TS.a)TS.a.stop();
  TS.a=run(on?260:420,function(k){TS.x=x0+(x1-x0)*(k*k*(3-2*k));tsPlace();var sp=sc.firstChild;if(sp&&KM.max!=null)sp.style.height=(KM.max+tsMore()+sc.clientHeight)+'px';layout()},function(){TS.a=null;if(!TS.on)root.classList.remove('tsd')})}
new MutationObserver(tsRun).observe($('#toast'),{attributes:true,attributeFilter:['class'],childList:true});
function layout(){var st=sc.scrollTop,n=cards.length,a=KZ.i,z=KZ.z,vh=KM.vh,C=KM.C;if(!n||C.length!==n)return;
  /* 제목은 움직이지 않는다. 첫 카드가 덮은 만큼만 가려져, 유리 카드 너머나 카드 틈으로 글자가 비치지 않는다 */
  var hd=KM.hd||(KM.hd=document.querySelector('header .hd'));if(!(F.a||CF.a)){if(KM.hr==null){var hb0=hd.getBoundingClientRect(),h1b=hd.querySelector('h1').getBoundingClientRect();KM.hh=[hb0.top,hb0.bottom];KM.hr=h1b.right>KM.x}var cv=KM.hr?Math.max(0,KM.hh[1]-(C[0].Y-st)-5):0;if(a===0)cv=0;cv=Math.min(cv,KM.hh[1]-KM.hh[0]+60);if(KM.cv!==cv){KM.cv=cv;hd.style.webkitClipPath=hd.style.clipPath=cv?'inset(-60px -40px '+cv.toFixed(1)+'px -40px)':''}}
  /* 지금 카드: 눌렀거나 고른 카드, 아니면 내려간 만큼 옮겨 가는 눈금선에 걸린 카드 */
  var c=GOI;if(c<0||c>=n){var fy=st+KM.top+4+(KM.max?Math.min(1,Math.max(0,st/KM.max)):0)*(vh-KM.top-KM.bot-8);c=n-1;for(var j=0;j<n;j++)if(fy<C[j].Y+C[j].h+KM.gap){c=j;break}}
  /* 여행 바꾸기: 레버의 축을 함께 도는 듯 카드셋 전체가 아래 먼 축으로 돌아 나가고 들어온다 */
  var th=0,fo=1,pv=vh/2+Math.max(vh*1.05,700);if(SPIN.on){var k=SPIN.k,e=SPIN.ph?1-SPIN.e(k):k*k*(3-2*k);th=(SPIN.ph?SPIN.dir:-SPIN.dir)*SPIN.TH*e;fo=Math.max(0,Math.min(1,1.15-Math.abs(e)*1.15))}
  /* 오므리기: 이웃은 가득 찬 카드의 위아래 끝에 붙어 함께 작아진다 */
  var zc=Math.max(-.2,Math.min(1,z)),R=null,ns=1,s=KZ.s,pc=0;
  if(a>=0){var o=C[a],y0=o.Y-st;R={x:KM.x*(1-zc),y:y0*(1-zc)-KM.dt*zc+KZ.dy*4*zc*(1-zc),w:W+(KM.vw-W)*zc,h:o.h+(vh+KM.dt+KM.db-o.h)*zc};ns=1+.45*Math.max(0,zc);pc=R.y+R.h/2}
  /* 다이얼은 바탕이 없으므로, 그 뒤로 들어간 카드는 눈금 높이에서 투명해져 숫자와 겹치지 않는다 */
  var mo=!F.a&&!CF.a,ma=a>=0?Math.min(1,Math.max(0,zc)*3):0,mask=function(el,y,h,k){var m='',A=(KM.fa-y)/k,B=A+KM.fl/k;var ta=TS.sd&&TS.x?1-TS.x*(1-ma):1,tp=ta<1&&mo&&(TS.t-y)/k>-24,bt=mo&&ma<1&&B<h+24;if(tp||bt)m='linear-gradient(180deg,'+(tp?'rgba(0,0,0,'+ta.toFixed(2)+') '+((TS.t-y)/k).toFixed(1)+'px,#000 '+((TS.t+24-y)/k).toFixed(1)+'px':'#000 0')+(bt?',#000 '+A.toFixed(1)+'px,rgba(0,0,0,'+ma.toFixed(2)+') '+B.toFixed(1)+'px':'')+(tp||bt?')':'');if(el._mk!==m){el._mk=m;el.style.webkitMaskImage=el.style.maskImage=m}};
  for(var i=0;i<n;i++){var el=cards[i],q=C[i],y,sc1=1,x=KM.x;
    if(i===a){y=pc+(R.y-pc)*s;var A='translate3d('+R.x.toFixed(2)+'px,'+y.toFixed(2)+'px,0) scale('+s.toFixed(4)+')';el.style.visibility='';el._v=1;el.style.width=R.w.toFixed(1)+'px';el.style.height=R.h.toFixed(1)+'px';el.style.transform=A;el._tr=A;mask(el,y,R.h,s);kClip(el,R.w,R.h,zc>.97?30*(1-zc)/.03:27+16*zc);kParts(el,i,Math.max(0,zc),KZ.sy);continue}
    if(a>=0){y=i<a?R.y-(C[a].Y-q.Y)*ns:R.y+R.h+(q.Y-C[a].Y-C[a].h)*ns;y=pc+(y-pc)*s;sc1=ns*s}else y=q.Y-st;
    var off=y>vh+KM.db+30||y+q.h*sc1<-KM.dt-30||(a>=0&&zc>.995);
    if(off){if(el._v!==0){el.style.visibility='hidden';el._v=0}continue}if(el._v!==1){el.style.visibility='';el._v=1}
    if(i===c&&pressed){sc1*=.975;y+=q.h*.0125}
    var T='translate3d('+x.toFixed(2)+'px,'+y.toFixed(2)+'px,0)'+(sc1!==1?' scale('+sc1.toFixed(4)+')':'');
    if(th)T='translate3d('+x.toFixed(2)+'px,'+pv.toFixed(1)+'px,0) rotate('+th.toFixed(3)+'deg) translateY('+(y-pv).toFixed(2)+'px)';
    if(DOM.k>0){var dq=Math.max(0,Math.min(1,(DOM.k-Math.min(Math.abs(i-c),6)*.075)/.55)),de=dq*dq*(3-2*dq);if(de>0)T+=' translateY('+(q.h/2)+'px) rotateY('+(DOM.s*180*de).toFixed(2)+'deg) translateY('+(-q.h/2)+'px)';var dm=de>0,dbk=de>.5;if(el._dm!==dm){el.classList.toggle('dmA',dm);el._dm=dm}if(el._db!==dbk){el.classList.toggle('dmB',dbk);el._db=dbk}}else if(el._dm||el._db){el.classList.remove('dmA','dmB');el._dm=el._db=false}
    if(el._tr!==T){el.style.transform=T;el._tr=T}mask(el,y,q.h,sc1);
    var op=fo>=1?'':fo.toFixed(3);if(el._op!==op){el.style.opacity=op;el._op=op}
    var bl=a>=0?Math.round(Math.min(1,Math.max(0,zc)*(1-zc)*5)*3):0;if(el._bl!==bl){el._bl=bl;el.style.filter=bl?'blur('+bl+'px)':''}}
  if(DW)dwDeck(c);
  if(c!==cur){if(cards[cur])cards[cur].classList.remove('cur');cur=c;if(cards[cur]){cards[cur].classList.add('cur');onCur()}}
}
/* ---- 한 장이 화면을 가득 채움. z 1 가득 … 0 목록, s 오므린 손가락만큼 목록 전체가 더 작아지는 배율(놓으면 1로) */
var KZ={i:-1,z:0,s:1,dy:0,sy:0,v:0,raf:0,g:null,dirty:0};
function kzBusy(){return sheet.classList.contains('on')||F.on||F.a||CF.a||CAL.on||SPIN.on||$('#rflow').classList.contains('on')}
function kzBegin(i){if(KZ.i===i)return;if(KZ.i>=0)kzReset();var el=cards[i];lpDisarm();unpress();down=null;KZ.i=i;KZ.z=0;KZ.s=1;KZ.dy=KZ.sy=KZ.v=0;GOI=i;KZ.c=(getComputedStyle(el).color.match(/[\d.]+/g)||[27,26,31]).slice(0,3).map(Number);
  var d=el._q[4],x=deck[i];d.innerHTML=detail(i);d.querySelectorAll('h2,.hero,.qbig').forEach(function(n){n.remove()});if(x.k==='item'||x.k==='place'){var u=d.querySelector('.hu');if(u)u.remove()}var pb=d.querySelector('p.body');if(pb&&pb.textContent.trim()===el._q[2].textContent.replace(/\u00a0/g,' ').trim())pb.remove();
  var b=document.createElement('button');b.className='k-x';b.setAttribute('aria-label',KTX.close);b.innerHTML='<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.75" stroke-linecap="round"><path d="M6.5 6.5l11 11M17.5 6.5l-11 11"/></svg>';b.onclick=function(){haptic(6);kzTo(0)};el.appendChild(b);el._x=b;
  wireSheet(d);var gp=d.querySelector('#goPl');if(gp){var f=gp.onclick;gp.onclick=function(){kzTo(0,0,f)}}
  el.classList.add('zo');root.classList.add('kz')}
function kzReset(){cancelAnimationFrame(KZ.raf);var i=KZ.i,el=cards[i];KZ.i=-1;KZ.z=0;KZ.s=1;KZ.dy=KZ.sy=0;KZ.g=null;root.classList.remove('kz','kfull');stage.setAttribute('aria-hidden','true');sc.style.pointerEvents='';root.style.removeProperty('--kz');
  if(el){el.classList.remove('zo');el._q[2].parentNode.scrollTop=0;el._q[4].innerHTML='';if(el._x){el._x.remove();el._x=null}if(KM.C[i])kIdle(el,i)}}
function kzPaint(){root.style.setProperty('--kz',Math.max(0,1-Math.max(0,KZ.z)*3).toFixed(3));layout()}
function kzFull(on){if(on===root.classList.contains('kfull'))return;root.classList.toggle('kfull',on);sc.style.pointerEvents=on?'none':'';if(on)stage.removeAttribute('aria-hidden')}
/* 용수철: 손가락이 놓은 속도를 이어받아 0.4초 안에 자리 잡는다 */
function kzTo(to,v,done){cancelAnimationFrame(KZ.raf);if(KZ.i<0){if(done)done();return}
  var el=cards[KZ.i],inn=el._q[2].parentNode;if(to<1){if(KZ.z>=1)KZ.sy=inn.scrollTop;kzFull(false)}var w=to?14:15.5,zt=.88,lt=performance.now(),dy0=KZ.dy;KZ.v=v||0;KZ.to=to;
  (function st(n){var dt=Math.max(0,Math.min(.12,(n-lt)/1000)),N=Math.ceil(dt/.008)||1;lt=n;for(var j=0;j<N;j++){var h=dt/N;KZ.v+=(-w*w*(KZ.z-to)-2*zt*w*KZ.v)*h;KZ.z+=KZ.v*h}KZ.s+=(1-KZ.s)*(1-Math.exp(-dt*11));KZ.dy*=Math.exp(-dt*12);
    if(window.RMO||(Math.abs(KZ.z-to)<.0015&&Math.abs(KZ.v)<.03&&Math.abs(1-KZ.s)<.002)){KZ.z=to;KZ.s=1;KZ.dy=0;KZ.raf=0;if(to){KZ.v=0;kzPaint();kzFull(true);sc.scrollTop=slotY(KZ.i)}else{kzReset();layout();if(KZ.dirty){KZ.dirty=0;refresh()}}if(done)done();return}
    if(to&&KZ.z>.9)kzFull(true);kzPaint();KZ.raf=requestAnimationFrame(st)})(lt)}
function open(i){if(!deck[i]||KZ.i>=0||kzBusy())return;haptic(6);kzBegin(i);kzTo(1)}
var raf=0;function req(){if(!raf)raf=requestAnimationFrame(function(){raf=0;layout()})}
sc.addEventListener('scroll',req,{passive:true});

/* 머리 글·날짜 표시·바탕 빛이 가운데 카드를 따라간다 */
var SEG=[{id:'pre',t:'Prep'}].concat(DAYS.map(function(d){return{id:d.id,t:d.short.slice(3,5)}})).concat([{id:'place',t:'Places'},{id:'mine',t:'Saved'}]);
var seg=$('#seg'),pip=$('#pip');
seg.insertAdjacentHTML('beforeend',SEG.map(function(s){return '<button data-s="'+s.id+'" aria-pressed="false">'+s.t+'</button>'}).join(''));
var segB=[].slice.call(seg.querySelectorAll('button'));
function mineLabel(){var n=tripPlaces().length,b=seg.querySelector('[data-s=mine]');if(b)b.textContent=n?'Saved '+n:'Saved';tripRoot()}
mineLabel();
function setSeg(id){if(DW)dwSet(id);var si=SEG.findIndex(function(s){return s.id===id});if(si>=0)SEGI=si;segB.forEach(function(b){var on=b.dataset.s===id;b.setAttribute('aria-pressed',on);if(on){pip.style.width=b.offsetWidth+'px';pip.style.transform='translateX('+(b.offsetLeft)+'px)'}})}

/* v4 부제목: 「·」 대신 색과 간격. 남은 날은 주황(부제목 원판의 요일 색), 날 수는 진하게, 달은 옅게 */
var MON=['JAN','FEB','MAR','APR','MAY','JUN','JUL','AUG','SEP','OCT','NOV','DEC'];
function subRange(){var a=new Date(DATE[DAYS[0].id]+'T12:00:00'),b=new Date(DATE[DAYS[DAYS.length-1].id]+'T12:00:00');
  var n=function(d){return '<b>'+d.getDate()+'</b>'},m=function(d){return ' <em>'+MON[d.getMonth()]+'</em>'};
  return a.getMonth()===b.getMonth()?n(a)+' – '+n(b)+m(b):n(a)+m(a)+' – '+n(b)+m(b)}
var SUBKO={"추천": "Picks", "목욕": "Baths", "건축": "Architecture", "밤": "Night"};
function subEn(x){x=x.replace(/^여행 (\d+)/,'Trip $1').replace(/ 사본/g,' copy');return SUBKO[x]||x}
function subHTML(t){return String(t).split(' · ').map(function(x,i){x=subEn(String(x));
  if(/^\d{1,2}\.\d{1,2} ?[-–] ?\d{1,2}\.\d{1,2}$/.test(x))return subRange();
  if(i===0&&/^(D-\d+|D-day|Day \d+|Done)$/.test(x))return '<span class="sw">'+esc(x)+'</span>';
  return i?'<span class="s2">'+esc(x)+'</span>':esc(x)}).join('<i class="sg"></i>')}
var subT='';
function setSub(t){if(t===subT)return;subT=t;var s=$('#sub');s.classList.add('fade');setTimeout(function(){s.innerHTML=subHTML(t);s.classList.remove('fade')},200)}

var GLC={};
function glowSet(a,b){var g=$('#glow');g.style.setProperty('--g1',a);g.style.setProperty('--g2',b)}
function glowFrom(el,fb){var im=el&&el.querySelector('.c-body img:not(.v7)');if(!im){glowSet(fb,fb);return}
  var s=im.currentSrc||im.src;if(GLC[s]){glowSet(GLC[s][0],GLC[s][1]);return}glowSet(fb,fb);
  function go(){try{var c=document.createElement('canvas');c.width=12;c.height=12;var x=c.getContext('2d');x.drawImage(im,0,0,12,12);var d=x.getImageData(0,0,12,12).data;
    function avg(y0,y1){var r=0,g=0,b=0,n=0;for(var y=y0;y<y1;y++)for(var xx=0;xx<12;xx++){var k=(y*12+xx)*4,m=Math.max(d[k],d[k+1],d[k+2])-Math.min(d[k],d[k+1],d[k+2]),w=1+m/40;r+=d[k]*w;g+=d[k+1]*w;b+=d[k+2]*w;n+=w}
      r/=n;g/=n;b/=n;var m=(r+g+b)/3,k=1.9;r=m+(r-m)*k;g=m+(g-m)*k;b=m+(b-m)*k;var cl=function(v){return Math.max(0,Math.min(255,Math.round(v)))};
      return 'rgb('+cl(r)+','+cl(g)+','+cl(b)+')'}
    GLC[s]=[avg(0,6),avg(6,12)];if(cards[cur]===el)glowSet(GLC[s][0],GLC[s][1])}catch(e){}}
  if(im.complete&&im.naturalWidth)go();else im.addEventListener('load',go,{once:true})}
function onCur(){var x=deck[cur];if(!x)return;posSave();
  $('#glow').style.setProperty('--gc',x.c);glowFrom(cards[cur],x.c);
  if(mode==='place'){setSeg('place');setSub((cat==='all'?'Places · ':CAT[cat]+' · ')+deck.length)}
  else if(mode==='mine'){setSeg('mine');setSub(T().name+' · '+tripPlaces().length+(tripPlaces().length===1?' place':' places'))}
  else{setSeg(x.day);if(x.day==='pre')setSub(tripWhen()+' · 12.25 - 12.28');else{var dy=dayOf(x.day),tp=dy.title.split(' · ');setSub(dy.short+(tp[1]?' · '+tp[1]:''))}}
  if(F.on||F.a)mapSync(true);
}
function go(i,smooth){i=Math.max(0,Math.min(deck.length-1,i));GOI=i;sc.scrollTo({top:slotY(i),behavior:smooth===false||window.RMO?'auto':'smooth'});layout()}
segB.forEach(function(b){b.addEventListener('click',function(){var id=b.dataset.s;
  if(F.on)setTimeout(function(){if(F.on){mapBox();draw()}},480);
  if(id==='place'){if(mode!=='place'){mode='place';$('#chips').classList.add('on');swap(0)}return}
  if(id==='mine'){if(mode!=='mine'){mode='mine';$('#chips').classList.remove('on');swap(0)}return}
  if(mode!=='plan'){mode='plan';$('#chips').classList.remove('on');swap(-1,id);return}
  var i=deck.findIndex(function(x){return x.day===id});go(id==='pre'?0:i)})});

/* 더미를 바꿀 때: 옛 카드는 아래로 가라앉고 새 카드는 위에서 내려앉는다 */
function swap(start,dayId,fd){
  var nid=mode==='place'?'place':mode==='mine'?'mine':(dayId||'pre'),ni=SEG.findIndex(function(x){return x.id===nid});
  SPIN.dir=fd||(ni>=SEGI?1:-1);if(SPIN.run){SPIN.run.stop();SPIN.run=null}
  stage.style.transition='none';stage.style.opacity='1';stage.style.transform='none';haptic(6);
  SPIN.on=1;SPIN.ph=0;SPIN.k=0;
  SPIN.run=run(400,function(k){SPIN.k=k;layout()},function(){
    render();size();var i=start;
    if(dayId)i=dayId==='pre'?0:deck.findIndex(function(x){return x.day===dayId});
    if(i<0)i=nowIndex();
    scTo(i);SPIN.ph=1;SPIN.k=0;layout();haptic(4);
    SPIN.run=run(760,function(k){SPIN.k=k;layout()},function(){SPIN.on=0;SPIN.run=null;layout()})})}

/* 종류 */
var chips=$('#chips');
chips.innerHTML=[{id:'all',label:'All'}].concat(D.categories).map(function(c){return '<button class="glass" data-c="'+c.id+'" aria-pressed="'+(c.id==='all')+'">'+esc(c.label)+'</button>'}).join('');
chips.addEventListener('click',function(e){var b=e.target.closest('button');if(!b)return;cat=b.dataset.c;
  [].forEach.call(chips.children,function(x){x.setAttribute('aria-pressed',x===b)});swap(0)});

/* 지금: 여행 중이면 지금 다음 일정, 여행 전이면 첫 일정 */
function nowIndex(){if(mode!=='plan')return 0;var n=Date.now(),first=-1;
  for(var i=0;i<deck.length;i++){var x=deck[i];if(x.k!=='item')continue;if(first<0)first=i;
    var m=String(x.it.t).match(/^(\d{1,2}):(\d{2})$/);if(!m)continue;
    var t=new Date(DATE[x.day]+'T'+(m[1].length<2?'0':'')+m[1]+':'+m[2]+':00+01:00').getTime();if(t+45*60e3>=n)return n<new Date('2026-12-25T00:00:00+01:00').getTime()?first:i}
  return first<0?0:deck.length-1}
$('#bNow').addEventListener('click',function(){if(F.on)flipTo(0);if(mode!=='plan'){mode='plan';$('#chips').classList.remove('on');swap(-1);return}go(nowIndex())});


/* 누르기: 판 아래 카드를 찾아, 가운데면 열고 옆이면 가운데로 */
var down=null,pressed=false;
function hit(e){if(KZ.i>=0)return -1;var x=e.clientX-KM.x,y=e.clientY+sc.scrollTop;if(x<0||x>KM.w)return -1;for(var k=0;k<KM.C.length;k++)if(y>=KM.C[k].Y&&y<=KM.C[k].Y+KM.C[k].h)return k;return -1}
sc.addEventListener('pointerdown',function(e){down={x:e.clientX,y:e.clientY};LP.done=false;clearTimeout(LP.t);var hc=hit(e);if(hc>=0&&!TWO){GOI=hc;layout()}if(!TWO&&hc>=0&&hc===cur){pressed=true;cards[cur].style.transition='transform .18s';req();if(canPick(deck[cur]))lpStart()}});
sc.addEventListener('pointermove',function(e){if(down&&Math.hypot(e.clientX-down.x,e.clientY-down.y)>8)lpDisarm()},{passive:true});
sc.addEventListener('touchend',function(){if(LP.armed)longPick()});
function unpress(){lpCancel();if(pressed){pressed=false;req();var el=cards[cur];setTimeout(function(){if(el)el.style.transition=''},200)}}
sc.addEventListener('pointercancel',function(){lpDisarm();unpress();down=null});
sc.addEventListener('contextmenu',function(e){e.preventDefault()});
sc.addEventListener('scroll',function(){if(pressed){pressed=false;if(cards[cur])cards[cur].style.transition=''}},{passive:true});
sc.addEventListener('pointerup',function(e){var arm=LP.armed;unpress();if(!down)return;if(arm||LP.done){down=null;if(arm&&e.pointerType!=='touch')longPick();if(!arm)LP.done=false;return}var m=Math.hypot(e.clientX-down.x,e.clientY-down.y);down=null;if(m>8)return;
  var c=hit(e);if(c>=0){open(c);return}var h1=document.querySelector('header h1'),b=h1.getBoundingClientRect();if(KZ.i<0&&e.clientX>=b.left&&e.clientX<=b.right&&e.clientY>=b.top&&e.clientY<=b.bottom)h1.click()});
sc.addEventListener('pointercancel',function(){GOI=-1});sc.addEventListener('wheel',function(e){if(!e.ctrlKey)GOI=-1},{passive:true});
document.addEventListener('keydown',function(e){if(e.target&&e.target.closest&&e.target.closest('input,textarea,select,[contenteditable="true"]'))return;
  if((e.key==='Enter'||e.key===' ')&&(CAL.on||fan.classList.contains('on')||(e.target&&e.target.closest&&e.target.closest('button,a,[role="button"]'))))return;if(sheet.classList.contains('on')){if(e.key==='Escape')close();return}if(KZ.i>=0){if(e.key==='Escape')kzTo(0);return}
  if(e.key==='ArrowRight'&&!F.on){e.preventDefault();calOpen();return}
  if(e.key==='Enter'&&!F.on&&canPick(deck[cur])){e.preventDefault();longPick();return}
  if(e.key==='ArrowLeft'||(e.key==='ArrowRight'&&F.on)){e.preventDefault();if(!F.on)F.s=-1;flipTo(F.on?0:180);return}
  if(F.on){if(e.key==='Escape')flipTo(0);return}
  if(e.key==='ArrowDown'){e.preventDefault();go(cur+1)}else if(e.key==='ArrowUp'){e.preventDefault();go(cur-1)}else if(e.key==='Enter')open(cur)});

/* 시트 */
var sheet=$('#sheet'),sin=$('#sheetIn'),scrim=$('#scrim');
/* 읽기: 보고서 전문이 이 파일 안에 들어 있어 비행기에서도 열린다 */
var RD=D.read||{ch:[]},RS={ch:-1,y:{},done:{},fs:1};try{RS=Object.assign(RS,JSON.parse(localStorage.getItem('bp2-read')||'{}'))}catch(e){}
function saveRS(){try{localStorage.setItem('bp2-read',JSON.stringify(RS))}catch(e){}}
function mins(c){var n=c.ps.join('').length+(c.see||[]).join('').length;return Math.max(1,Math.round(n/550))}
function readCh(i){var c=RD.ch[i];if(!c)return;RS.ch=i;saveRS();
  var h='<div class="rd" style="--rs:'+RS.fs+'"><h2>'+esc(c.t)+'</h2><div class="rk">Ch. '+(i+1)+' / '+RD.ch.length+' · about '+mins(c)+' min</div><div class="asl" id="rfs"></div>'+
    c.ps.map(function(p){return /^### /.test(p)?'<h3>'+esc(p.slice(4))+'</h3>':'<p>'+esc(p)+'</p>'}).join('')+
    (c.see&&c.see.length?'<div class="see glass"><b>What to look for on site</b><ul>'+c.see.map(function(x){return '<li>'+esc(x)+'</li>'}).join('')+'</ul></div>':'')+
    '<div class="acts" style="margin-top:16px">'+(i>0?'<button class="glass" data-go="'+(i-1)+'">Previous</button>':'')+'<button class="glass" data-go="-1">Shelf</button>'+(i<RD.ch.length-1?'<button class="pri" data-go="'+(i+1)+'">Next chapter</button>':'<button class="pri" data-go="-1">Finished</button>')+'</div></div>';
  rbIn.innerHTML=h;fsMount($('#rfs'));rbIn.scrollTop=RS.y[i]||0;var tt=0;
  rbIn.onscroll=function(){clearTimeout(tt);tt=setTimeout(function(){RS.y[i]=rbIn.scrollTop;if(rbIn.scrollTop+rbIn.clientHeight>rbIn.scrollHeight-80)RS.done[i]=1;saveRS()},250)};
  rbIn.querySelectorAll('[data-go]').forEach(function(b){b.onclick=function(){var g=+b.dataset.go;if(g>i)RS.done[i]=1;saveRS();if(g<0)rbClose();else{RS.y[g]=RS.y[g]||0;rbSwap(g)}}})}
function openRead(){if(F.on)flipTo(0);rfOpen()}
/* 기록·실측: 이 기기에만 남는다 */
var NK=['Observe','Measure','Interpret','Senses','Photo','Next question'];
var NT=[];try{NT=JSON.parse(localStorage.getItem('bp2-notes')||'[]')}catch(e){}
(function(){if(localStorage.getItem('bp2-notes'))return;try{var o=JSON.parse(localStorage.getItem('forma:budapest-field:2027-01:v1')||'{}').notes||{};
  Object.keys(o).forEach(function(k){if(o[k]&&o[k].trim())NT.push({id:'old'+k,at:'',k:NK.indexOf(k)>=0?k:'Observe',place:'',text:o[k].trim()})})}catch(e){}})();
function saveNT(){try{localStorage.setItem('bp2-notes',JSON.stringify(NT))}catch(e){}}
var NS={k:'Observe'};
function fmtAt(a){if(!a)return 'Earlier note';var d=new Date(a);return (d.getMonth()+1)+'.'+d.getDate()+' '+String(d.getHours()).padStart(2,'0')+':'+String(d.getMinutes()).padStart(2,'0')}
function openNotes(keep){if(F.on)flipTo(0);sin.onscroll=null;var x=deck[cur]||{},pl=x.p?x.p:null;if(!keep)NS.place=pl?pl.id:'';
  var ph={'Observe':'What do you see?','Measure':'What · size · material (e.g. stair riser 15cm, handrail 90cm high)','Interpret':'Why was it built this way?','Senses':'Sound · temperature · smell · light','Photo':'A shot to take again, time and direction','Next question':'Something to look up back home'};
  var h='<h2>Collect</h2><p class="hu">Stays on this device only. Works on the plane too.</p>'+
    '<div class="seg2" id="nk">'+NK.map(function(k){return '<button class="glass" data-k="'+k+'" aria-pressed="'+(NS.k===k)+'">'+k+'</button>'}).join('')+'</div>'+
    '<div class="lbl">Place</div><div class="seg2" id="np"><button class="glass" data-p="" aria-pressed="'+(!NS.place)+'">No place</button>'+(pl?'<button class="glass" data-p="'+esc(pl.id)+'" aria-pressed="'+(NS.place===pl.id)+'">'+esc(pl.ko)+'</button>':'')+'</div>'+
    '<textarea class="nt" id="ntx" placeholder="'+esc(ph[NS.k])+'"></textarea>'+
    '<div class="acts"><button class="pri" id="nsv">Save note</button>'+(NT.length?'<button class="glass" id="ncp">Copy all</button>':'')+'</div>';
  if(NT.length){h+='<div class="lbl">'+NT.length+(NT.length===1?' note':' notes')+'</div>';
    NT.slice().reverse().forEach(function(n){var p=n.place&&P[n.place];h+='<div class="ent" data-id="'+esc(n.id)+'"><div class="h"><span class="k">'+esc(n.k)+'</span><span>'+fmtAt(n.at)+(p?' · '+esc(p.ko):'')+'</span><button class="x glass">Delete</button></div><p>'+esc(n.text)+'</p></div>'})}
  show(h);
  sin.querySelectorAll('#nk button').forEach(function(b){b.onclick=function(){NS.k=b.dataset.k;sin.querySelectorAll('#nk button').forEach(function(y){y.setAttribute('aria-pressed',y===b)});$('#ntx').placeholder=ph[NS.k]}});
  sin.querySelectorAll('#np button').forEach(function(b){b.onclick=function(){NS.place=b.dataset.p;sin.querySelectorAll('#np button').forEach(function(y){y.setAttribute('aria-pressed',y===b)})}});
  $('#nsv').onclick=function(){var v=$('#ntx').value.trim();if(!v){$('#ntx').focus();return}
    NT.push({id:'n'+Date.now().toString(36),at:new Date().toISOString(),k:NS.k,place:NS.place||'',text:v});saveNT();if(navigator.vibrate)navigator.vibrate(10);toast(NS.k+' note saved');openNotes(true)};
  var cp=$('#ncp');if(cp)cp.onclick=function(){var t=NT.map(function(n){var p=n.place&&P[n.place];return '['+n.k+'] '+fmtAt(n.at)+(p?' · '+p.ko:'')+'\n'+n.text}).join('\n\n');
    (navigator.clipboard?navigator.clipboard.writeText(t):Promise.reject()).then(function(){toast('Copied '+NT.length+(NT.length===1?' note':' notes'))},function(){toast('Could not copy')})};
  sin.querySelectorAll('.ent .x').forEach(function(b){b.onclick=function(){if(!b.classList.contains('warn')){b.classList.add('warn');b.textContent='Really delete?';return}
    var id=b.closest('.ent').dataset.id;NT=NT.filter(function(n){return n.id!==id});saveNT();var st=sin.scrollTop;openNotes(true);sin.scrollTop=st}})}
$('#bRead').addEventListener('click',openRead);
$('#bNote').addEventListener('click',function(){openNotes()});
var SHTOP=0;function show(html,fromCard){if(!sheet.classList.contains('on')){sheet.classList.add('drag');sheet.classList.toggle('top',!!SHTOP);sheet.offsetWidth;sheet.classList.remove('drag')}SHTOP=0;sin.innerHTML=html;sin.scrollTop=0;scrim.classList.add('on');sheet.classList.add('on');
  if(fromCard!=null){var hero=sin.querySelector('.hero');if(hero)fly(cards[fromCard],hero)}}
function close(){if(dialBack())return;dkTilt(0);flyBack();if(CAL.on&&sheet.classList.contains('on'))setTimeout(calDraw,0);sheet.classList.remove('on');scrim.classList.remove('on');$('#menuB').setAttribute('aria-expanded','false')}
scrim.addEventListener('click',close);
function flyBack(){var card=FL.card;FL.card=null;if(!card||!sheet.classList.contains('on')||!card.isConnected||card!==cards[cur])return;var hero=sin.querySelector('.hero'),cb=card.querySelector('.c-body');if(!hero||!cb)return;
  var a=hero.getBoundingClientRect(),b=cb.getBoundingClientRect();if(a.bottom<0||a.top>innerHeight)return;var f=document.createElement('div'),src=hero.querySelector('img,svg');f.className='fly2';
  f.style.cssText='left:'+a.left+'px;top:'+a.top+'px;width:'+a.width+'px;height:'+a.height+'px;border-radius:20px;background:'+(card.style.getPropertyValue('--c')||'#ddd');
  if(src){var c=src.cloneNode(true);c.removeAttribute('style');f.appendChild(c)}document.body.appendChild(f);hero.style.opacity='0';cb.style.visibility='hidden';
  var an=f.animate([{left:a.left+'px',top:a.top+'px',width:a.width+'px',height:a.height+'px',borderRadius:'20px'},{left:b.left+'px',top:b.top+'px',width:b.width+'px',height:b.height+'px',borderRadius:'12px'}],{duration:340,easing:'cubic-bezier(.4,0,.2,1)',fill:'forwards'});
  an.onfinish=function(){cb.style.visibility='';f.animate([{opacity:1},{opacity:0}],{duration:120,fill:'forwards'}).onfinish=function(){f.remove()}}}
var FL={card:null};
function fly(card,hero){var cb=card.querySelector('.c-body');if(!cb){return}FL.card=card;
  var a=cb.getBoundingClientRect(),f=document.createElement('div'),src=cb.querySelector('img,svg');f.className='fly2';
  f.style.cssText='left:'+a.left+'px;top:'+a.top+'px;width:'+a.width+'px;height:'+a.height+'px;background:'+(card.style.getPropertyValue('--c')||'#ddd');
  if(src){var c=src.cloneNode(true);c.removeAttribute('style');f.appendChild(c)}document.body.appendChild(f);
  hero.style.opacity='0';cb.style.visibility='hidden';
  var kids=[].slice.call(sin.children).filter(function(e){return e!==hero});
  kids.forEach(function(e,i){e.animate([{opacity:0,transform:'translateY(18px)'},{opacity:1,transform:'none'}],{duration:520,delay:180+Math.min(i,8)*45,easing:'cubic-bezier(.2,.8,.2,1)',fill:'backwards'})});
  requestAnimationFrame(function(){var b=hero.getBoundingClientRect(),sh=sheet.getBoundingClientRect();
    var y=b.top-(sh.top-(innerHeight-8-sh.height));
    var an=f.animate([{left:a.left+'px',top:a.top+'px',width:a.width+'px',height:a.height+'px',borderRadius:'12px'},
      {left:b.left+'px',top:y+'px',width:b.width+'px',height:b.height+'px',borderRadius:'20px'}],{duration:600,easing:'cubic-bezier(.22,1,.36,1)',fill:'forwards'});
    an.onfinish=function(){hero.style.transition='none';hero.style.opacity='1';cb.style.visibility='';
      f.animate([{opacity:1},{opacity:0}],{duration:160,fill:'forwards'}).onfinish=function(){f.remove()}}})}
/* 끌어내려 닫기 */
(function(){var y0=null,dy=0,g=$('#grab');
  g.addEventListener('pointerdown',function(e){g.setPointerCapture(e.pointerId);y0=e.clientY;dy=0;sheet.classList.add('drag')});
  g.addEventListener('pointermove',function(e){if(y0==null)return;var sg=sheet.classList.contains('top')?-1:1;dy=Math.max(0,(e.clientY-y0)*sg);sheet.style.transform='translateY('+(dy*sg)+'px)'});
  function end(){if(y0==null)return;y0=null;sheet.classList.remove('drag');sheet.style.transform='';if(dy>110)close()}
  g.addEventListener('pointerup',end);g.addEventListener('pointercancel',end);
  var ty=null,td=0;sin.addEventListener('touchstart',function(e){ty=sin.scrollTop<=0&&!sheet.classList.contains('top')?e.touches[0].clientY:null;td=0},{passive:true});
  sin.addEventListener('touchmove',function(e){if(ty==null)return;var d=e.touches[0].clientY-ty;if(d>0&&sin.scrollTop<=0){sheet.classList.add('drag');sheet.style.transform='translateY('+d+'px)';td=d}},{passive:true});
  sin.addEventListener('touchend',function(){if(ty==null)return;ty=null;sheet.classList.remove('drag');sheet.style.transform='';if(td>110)close();td=0})})();

function heroHTML(x){var inner=x.img?'<img src="'+IMG+esc(x.img)+'" alt="">':art(x.id||x.k,x.cat);return '<div class="hero" style="--c:'+x.c+'">'+inner+'</div>'}
function credit(p){if(!p||!p.photo)return '';var ph=p.photo;return '<p class="credit">Photo '+esc(ph.credit)+' · <a href="'+esc(ph.page)+'" target="_blank" rel="noopener">'+esc(ph.lic)+'</a></p>'}
function placeBlock(p){if(!p)return '';var kv='';
  if(p.hours)kv+='<div><dt>Hours</dt><dd>'+esc(p.hours)+'</dd></div>';
  if(p.area)kv+='<div><dt>Area</dt><dd>'+esc(p.area)+'</dd></div>';
  if(p.look)kv+='<div><dt>Look for</dt><dd>'+esc(p.look)+'</dd></div>';
  if(p.ask)kv+='<div><dt>Ask</dt><dd>'+esc(p.ask)+'</dd></div>';
  var s=(kv?'<dl class="kv glass">'+kv+'</dl>':'')+(p.desc?'<p class="body">'+esc(p.desc)+'</p>':'');
  var pd=placeDay(p.id),mn=isMine(p.id);
  s+='<div class="lbl">Day in '+esc(T().name)+'</div><div class="seg2 dsel" data-p="'+esc(p.id)+'">'+[{id:'',t:'No date'}].concat(DAYS.map(function(d){return{id:d.id,t:d.short.slice(0,5)}})).map(function(o){return '<button class="glass" data-d="'+o.id+'" aria-pressed="'+(mn&&pd===o.id)+'">'+o.t+'</button>'}).join('')+'</div>';
  s+='<div class="acts">'+(p.lat&&p.lng?'<a class="pri go" href="https://www.google.com/maps/dir/?api=1&destination='+p.lat+','+p.lng+'&travelmode=transit" target="_blank" rel="noopener"><svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><path d="M3 11.5l17-7.5-7.5 17-2.2-7.3z"/></svg>Directions</a>':'')+(p.gm?'<a class="glass" href="'+esc(p.gm)+'" target="_blank" rel="noopener">Map</a>':'')+'<button class="glass pkb'+(mn?' on':'')+'" data-p="'+esc(p.id)+'" aria-pressed="'+mn+'" aria-label="'+(mn?'Saved to trip, tap to remove':'Add to trip')+'">'+(mn?'Saved ✓':'Save +')+'</button>'+
    (p.src||[]).map(function(r){return '<a class="glass" href="'+esc(r.u)+'" target="_blank" rel="noopener">'+esc(r.t)+'</a>'}).join('')+'</div>';
  return s}
function quoteHTML(){return '<div class="qbig"><q lang="hu">'+huLines(QT.hu)+'</q><p>'+esc(QT.ko)+'</p><cite>- '+esc(QT.a)+' (<i lang="hu">'+esc(QT.w)+'</i>, '+esc(QT.y)+')</cite></div>'}
function refreshQuoteCard(){var qi=deck.findIndex(function(x){return x.k==='quote'});if(qi<0)return;var x=deck[qi];
  var T=kDot(kText(x)),el=cards[qi],q=el._q;[0,1,2].forEach(function(k){if(k)q[k].animate([{opacity:0},{opacity:1}],{duration:320});q[k].innerHTML=[T.e,T.t,T.n][k]});size();layout()}
function detail(i){var x=deck[i];if(!x)return '';var h='';
  if(x.k==='item'){var p=x.p,d=dayOf(x.day);
    h=heroHTML(x)+credit(p)+'<h2>'+esc(x.it.h||(p?p.ko:''))+(x.it.t?' · '+esc(x.it.t):'')+'</h2><p class="hu">'+esc(d.short)+(p?' · '+esc(p.name):'')+'</p>'+(x.it.p?'<p class="body">'+esc(x.it.p)+'</p>':'')+placeBlock(p)}
  else if(x.k==='place'){var p2=x.p;h=heroHTML(x)+credit(p2)+'<h2>'+esc(p2.ko)+'</h2><p class="hu">'+esc(p2.name)+' · '+esc(CAT[p2.cat]||'')+'</p>'+placeBlock(p2)}
  else if(x.k==='empty'){h='<h2>'+(x.day==='mine'?'Nothing saved in '+esc(T().name):esc(dayOf(x.day).title)+' · Free day')+'</h2><p class="hu">Press and hold a card in Places to save it to this trip. Then tap a date and it becomes a card for that day.</p><div class="acts"><button class="pri" id="goPl">See places</button><button class="glass" id="goTr">Switch trip</button></div>'}
  else if(x.k==='quote'){h=quoteHTML()+'<div class="acts" style="justify-content:center;margin-top:18px"><button class="glass" id="qNext">Another line</button></div>'}
  else if(x.k==='check'){h='<h2>Bookings to do</h2><p class="hu">Tap to tick. Stays on this device only.</p>'+D.checklist.map(function(c,j){return '<button class="ck" role="checkbox" aria-checked="'+(!!CK[j])+'" data-j="'+j+'"><i><svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"><path d="M5 12.5l4.5 4.5L19 7.5"/></svg></i><span><b>'+esc(c.h)+'</b><span class="p">'+esc(c.p)+'</span></span></button>'}).join('')}
  else if(x.k==='flight'){h='<h2>Flights</h2><p class="hu">One small bag each, under-seat size only.</p>'+
    '<div class="fl glass"><h3>Outbound · Fri, Dec 25</h3><div class="r"><span class="big">14:50</span><span class="mid">Basel → Budapest</span><span class="big">16:30</span></div><div class="r"><span class="sm">BSL</span><span class="sm">BUD</span></div></div>'+
    '<div class="fl glass"><h3>Return · Mon, Dec 28 · easyJet EZS1214</h3><div class="r"><span class="big">21:40</span><span class="mid">Budapest → Basel</span><span class="big">23:25</span></div><div class="r"><span class="sm">BUD</span><span class="sm">BSL</span></div><p class="note">The gate closes at 21:10. Leave the city at 19:00 on the 100E airport bus.</p></div>'}
  return h}
function wireSheet(sin){sin=sin||$('#sheetIn');
  var qn=document.getElementById('qNext');
  if(qn)qn.onclick=function(){QT=quote();refreshQuoteCard()};
  function syncPB(id){var mn=isMine(id),pd=placeDay(id);sin.querySelectorAll('.pkb').forEach(function(b){b.className='glass pkb'+(mn?' on':'');b.setAttribute('aria-pressed',mn);b.setAttribute('aria-label',mn?'Saved to trip, tap to remove':'Add to trip');b.textContent=mn?'Saved ✓':'Save +'});
    sin.querySelectorAll('.dsel button').forEach(function(y){y.setAttribute('aria-pressed',mn&&pd===y.dataset.d)})}
  sin.querySelectorAll('.pkb').forEach(function(b){b.onclick=function(){togglePick(b.dataset.p,true);syncPB(b.dataset.p)}});
  sin.querySelectorAll('.dsel button').forEach(function(y){y.onclick=function(){var id=y.parentNode.dataset.p,d=y.dataset.d;setPlaceDay(id,d);syncPB(id);refresh();
    toast(d?'Added to '+dayOf(d).short:'Saved with no date')}});
  var gp=document.getElementById('goPl');if(gp)gp.onclick=function(){close();setTimeout(function(){seg.querySelector('[data-s=place]').click()},160)};
  var gt=document.getElementById('goTr');if(gt)gt.onclick=function(){openTrips()};
  sin.querySelectorAll('.ck').forEach(function(b){b.onclick=function(){var j=+b.dataset.j;if(CK[j])delete CK[j];else CK[j]=1;try{localStorage.setItem('bp2-check',JSON.stringify(CK))}catch(e){}b.setAttribute('aria-checked',!!CK[j]);
    var ci=deck.findIndex(function(x){return x.k==='check'});if(ci>=0)cards[ci].querySelector('.c-big').innerHTML=ckN()+'<small>/'+D.checklist.length+'</small>'}})}

/* 목록 */
$('#bList').addEventListener('click',function(){if(F.on)flipTo(0);listOpen()});
function listOpen(){SHTOP=1;var h='<h2>'+(mode==='place'?'Places':esc(T().name))+'</h2>'+(mode!=='place'?'<p class="hu">Stays on this device only. Press and hold a card or tap × to remove it.</p>':''),g='';
  deck.forEach(function(x,i){var gr=(x.k==='item'||(x.k==='empty'&&dayOf(x.day)))?dayOf(x.day).title:(x.k==='place'||x.k==='empty'?'':'Prep');
    if(gr&&gr!==g){h+='<div class="grp">'+esc(gr)+'</div>';g=gr}
    var t=x.k==='item'?esc(x.it.t):(x.k==='place'?String(i+1).padStart(2,'0'):'');
    var n=x.k==='item'?esc(x.it.h||(x.p?x.p.ko:''))+(x.p?'<small>'+esc(x.p.name)+'</small>':''):(x.k==='place'?esc(x.p.ko)+'<small>'+esc(x.p.name)+(mode==='mine'?' · '+esc(x.tag):'')+'</small>':(x.k==='empty'?'<small>Nothing saved yet</small>':x.top.replace(/<[^>]+>/g,'')));
    var xb=x.k==='item'?'<span class="x" role="button" data-d="'+x.day+'" data-j="'+x.j+'" aria-label="Remove from this day">×</span>':(mode==='mine'&&x.p?'<span class="x" role="button" data-x="'+esc(x.p.id)+'" aria-label="Remove '+esc(x.p.ko)+'">×</span>':'');
    h+='<button class="row'+(i===cur?' now':'')+'" data-i="'+i+'"><span class="sw" style="--c:'+x.c+'"></span><span class="t">'+t+'</span><span class="n">'+n+'</span>'+xb+'</button>'});
  show(h);sin.querySelectorAll('.row').forEach(function(b){b.onclick=function(e){var x=e.target.closest('.x');
    if(x){e.stopPropagation();if(x.dataset.d)removeItem(x.dataset.d,+x.dataset.j);else removePlace(x.dataset.x);
      b.style.transition='opacity .3s,transform .4s var(--ease)';b.style.opacity='0';b.style.transform='translateX(-30px)';
      setTimeout(function(){var st=sin.scrollTop;refresh();listOpen();sin.scrollTop=st},320);return}
    close();setTimeout(function(){go(+b.dataset.i)},140)}});
  var nw=sin.querySelector('.row.now');if(nw)sin.scrollTop=Math.max(0,nw.offsetTop-160)}


/* 덱을 두 손가락으로 오므리면 목록 시트가 손가락을 따라 위에서 내려와 위에 붙는다. 트랙패드는 Ctrl 휠 */
/* 두 손가락: 목록에서 벌리면 손가락 사이 카드가 커지고, 가득 찬 카드를 오므리면 제자리로 줄어든다. 목록에서 오므리면 전처럼 목록 시트 */
(function(){var G=null,wt=0;function D(t){return Math.hypot(t[0].clientX-t[1].clientX,t[0].clientY-t[1].clientY)}
  function ts(e){TWO=e.touches.length>1;if(e.touches.length!==2)return;lpDisarm();unpress();down=null;if(KZ.i<0&&kzBusy())return;if(sheet.classList.contains('on'))return;var full=KZ.i>=0;
    if(full){cancelAnimationFrame(KZ.raf);KZ.raf=0;if(KZ.z>=1)KZ.sy=cards[KZ.i]._q[2].parentNode.scrollTop}
    G={d0:Math.max(40,D(e.touches)),y0:(e.touches[0].clientY+e.touches[1].clientY)/2,x0:(e.touches[0].clientX+e.touches[1].clientX)/2,z0:KZ.z,s0:KZ.s,on:full,full:full,t:performance.now(),v:0};KZ.g=G;if(e.cancelable)e.preventDefault()}
  function tm(e){if(!G||e.touches.length<2)return;if(e.cancelable)e.preventDefault();var r=D(e.touches)/G.d0,n=performance.now(),u;
    if(!G.on){if(r<.93){G=KZ.g=null;return}if(r<1.06||PQ)return;var i=hit({clientX:G.x0,clientY:G.y0});if(i<0){G=KZ.g=null;return}kzBegin(i);G.on=true;G.d0*=r;r=1}
    var z=G.full?G.z0-(1-r)/.62:(r-1)/1.15;u=-z;KZ.s=z<.45?1-.34*Math.min(1.2,(.45-z)/.75):1;if(!G.full)KZ.s=1;z=Math.max(0,z);if(z>1)z=1;
    G.v=G.v*.5+(z-KZ.z)/Math.max(4,n-G.t)*500;G.t=n;KZ.z=z;KZ.dy=(e.touches[0].clientY+e.touches[1].clientY)/2-G.y0;kzFull(z>=1);kzPaint()}
  function te(e){if(!e.touches.length)TWO=false;if(!G||e.touches.length>1)return;var g=G;G=KZ.g=null;if(!g.on)return;var v=performance.now()-g.t>90?0:Math.max(-9,Math.min(9,g.v)),to=g.full?(KZ.z<.66||v<-1.2?0:1):(KZ.z>.34||v>1.2?1:0);haptic(8);kzTo(to,v)}
  [sc,stage].forEach(function(n){n.addEventListener('touchstart',ts,{passive:false});n.addEventListener('touchmove',tm,{passive:false});n.addEventListener('touchend',te);n.addEventListener('touchcancel',te);
    n.addEventListener('wheel',function(e){if(!e.ctrlKey)return;e.preventDefault();if(PQ)return;if(KZ.i<0){if(e.deltaY>=0||kzBusy())return;var i=hit(e);if(i<0)return;kzBegin(i);n._w=0}else if(!wt&&KZ.z>=1)KZ.sy=cards[KZ.i]._q[2].parentNode.scrollTop;
      e.stopImmediatePropagation();cancelAnimationFrame(KZ.raf);KZ.wz=KZ.z>=1||KZ.z<=0||KZ.wz==null?KZ.z:KZ.wz;KZ.z=KZ.wz=Math.max(0,Math.min(1,KZ.z-e.deltaY/220));kzFull(KZ.z>=1);kzPaint();clearTimeout(wt);var dn=e.deltaY>0;wt=setTimeout(function(){wt=0;KZ.wz=null;kzTo(dn?(KZ.z<.7?0:1):(KZ.z>.3?1:0))},140)},{passive:false})})})();
var PQ=false;
(function(){var Q=null,TH=.62;
  function busy(){return KZ.i>=0||sheet.classList.contains('on')||F.on||F.a||CAL.on||$('#rflow').classList.contains('on')}
  function dist(t){return Math.hypot(t[0].clientX-t[1].clientX,t[0].clientY-t[1].clientY)}
  function begin(){PQ=true;if(F.on)flipTo(0);listOpen();sheet.classList.add('drag');scrim.style.transition='none';stage.style.transition='none';
    Q.h=sheet.getBoundingClientRect().bottom+24;paint(0)}
  function paint(p){Q.p=p;var e=p<0?0:p;sheet.style.transform='translateY('+(-(1-Math.min(1,e))*Q.h).toFixed(1)+'px)';scrim.style.opacity=Math.min(1,e).toFixed(3);
    stage.style.transform='scale('+(1-.14*Math.min(1,e)).toFixed(4)+')';stage.style.opacity=(1-.35*Math.min(1,e)).toFixed(3)}
  function end(){PQ=false;if(!Q)return;var q=Q;Q=null;var go=q.p>TH||(q.p>.4&&q.v<-.006);
    sheet.style.transform='';scrim.style.opacity='';scrim.style.transition='';stage.style.transition='transform .55s var(--spring),opacity .4s var(--ease)';stage.style.transform='';stage.style.opacity='';
    sheet.offsetWidth;sheet.classList.remove('drag');if(go)haptic(10);else close()}
  sc.addEventListener('touchstart',function(e){if(e.touches.length===2&&!busy()){Q={d0:dist(e.touches),p:0,v:0,t:performance.now(),started:false};e.preventDefault()}},{passive:false});
  sc.addEventListener('touchmove',function(e){if(KZ.i>=0){if(!Q||!Q.started)Q=null}if(!Q)return;if(e.touches.length!==2)return;e.preventDefault();var d=dist(e.touches),p=(1-d/Q.d0)/.6,t=performance.now();
    if(!Q.started){if(p<.06)return;Q.started=true;begin()}Q.v=(d-(Q.ld||d))/Math.max(1,t-Q.t)/Q.d0;Q.ld=d;Q.t=t;paint(Math.min(1.08,p))},{passive:false});
  function te(e){if(Q&&e.touches.length<2){if(Q.started)end();else Q=null}}
  sc.addEventListener('touchend',te);sc.addEventListener('touchcancel',te);
  var W=null,wt=0;sc.addEventListener('wheel',function(e){if(!e.ctrlKey)return;e.preventDefault();if(busy()&&!Q)return;
    if(!Q){if(e.deltaY<=0)return;Q={p:0,v:0,started:true};begin()}clearTimeout(wt);paint(Math.max(0,Math.min(1.08,Q.p+e.deltaY/140)));wt=setTimeout(end,160)},{passive:false})})();

function rpStage(){if(KZ.i>=0)return;requestAnimationFrame(function(){var d=stage.style.display;stage.style.display='none';stage.offsetHeight;stage.style.display=d;req()})}
(function(){var t=0;function sch(){clearTimeout(t);t=setTimeout(function(){if(!SPIN.on&&!(F&&F.a)&&!(typeof CF!=='undefined'&&CF.a))rpStage()},480)}
  document.addEventListener('touchend',sch,{passive:true});document.addEventListener('touchcancel',sch,{passive:true});
  document.addEventListener('visibilitychange',function(){if(!document.hidden)rpStage()})})();

/* 날짜 창: 손목시계처럼 숫자 · 요일 · 달이 각자 세로 바퀴에 감겨 가운데 창에 고정되어 있고, 카드 더미를 넘기는 만큼 굴러 바뀐다 */
var DW=null;
/* 빨간 날: 일요일과 스위스 공휴일(바젤 슈타트 기준: 새해, 성금요일, 부활절 월요일, 5.1, 승천일, 성령강림 월요일, 8.1, 성탄, 성 스테파노) */
function chHol(d){var y=d.getFullYear(),m=d.getMonth()+1,dd=d.getDate(),k=m*100+dd;if([101,501,801,1225,1226].indexOf(k)>=0)return true;
  var a=y%19,b=Math.floor(y/100),c=y%100,e=Math.floor(b/4),f=b%4,g=Math.floor((b+8)/25),h=Math.floor((b-g+1)/3),i=(19*a+b-e-h+15)%30,j=Math.floor(c/4),l=c%4,q=(32+2*f+2*j-i-l)%7,mm=Math.floor((a+11*i+22*q)/451),
    em=Math.floor((i+q-7*mm+114)/31),ed=((i+q-7*mm+114)%31)+1,E=new Date(y,em-1,ed,12),off=Math.round((new Date(y,m-1,dd,12)-E)/864e5);return [-2,1,39,50].indexOf(off)>=0}
function dwDate(id){var t=DATE[id];if(!t)return null;var d=new Date(t+'T12:00:00');return {red:d.getDay()===0||chHol(d),n:String(d.getDate()),w:['SUN','MON','TUE','WED','THU','FRI','SAT'][d.getDay()],m:['JAN','FEB','MAR','APR','MAY','JUN','JUL','AUG','SEP','OCT','NOV','DEC'][d.getMonth()]}}
function dwKnob(){var k=DW.knob,b=DW.bs.filter(function(x){return x.getAttribute('aria-pressed')==='true'})[0];if(!b){k.classList.add('off');return}
  k.style.transform='translateX('+(b.offsetLeft+(b.offsetWidth-34)/2)+'px)';k.classList.remove('off')}
function dwSet(id){if(!DW)return;DW.bs.forEach(function(b){b.setAttribute('aria-pressed',String(b.dataset.s===id))});dwKnob();
  var i=DAYS.findIndex(function(d){return d.id===id});if(mode==='plan'&&!DW.anim)return;DW.on=i>=0;if(i>=0)dwTo(i);else dwPaint()}
function dwBadge(){var sv=seg.querySelector('button[data-s=mine]:not(.dw-b)'),m=sv&&sv.textContent.match(/\d+/);DW.badge.textContent=m?m[0]:'';DW.badge.style.display=m?'':'none'}
function dwTo(i){cancelAnimationFrame(DW.raf);var o0=DW.o,d=i-o0,t0=performance.now(),e=spr(.5);if(Math.abs(d)<.001){DW.o=i;dwPaint();return}DW.anim=1;
  (function st(n){var k=Math.min(1,(n-t0)/620);DW.o=o0+d*e(k);dwPaint();if(k<1)DW.raf=requestAnimationFrame(st);else DW.anim=0})(t0)}
function dwDeck(p){if(!DW||mode!=='plan'||DW.anim)return;var n=deck.length;if(!n)return;
  function di(i){var x=deck[Math.max(0,Math.min(n-1,i))],k=x?DAYS.findIndex(function(d){return d.id===x.day}):-1;return k}
  var i0=Math.floor(p),f=p-i0,a=di(i0),b=di(i0+1),A=a<0?0:a,B=b<0?A:b;if(a<0&&b>=0)A=b;
  DW.o=A+(B-A)*f;var c=di(Math.round(p));DW.on=c>=0;dwPaint()}
function dwPaint(){var o=DW.o;DW.wh.forEach(function(w){var i0=Math.max(0,Math.min(DAYS.length-1,Math.floor(o))),i1=Math.min(DAYS.length-1,i0+1),f=Math.max(0,Math.min(1,o-i0)),
    pos=w.ri[i0]+(w.ri[i1]-w.ri[i0])*f;if(o<0)pos=w.ri[0]+o;if(o>DAYS.length-1)pos=w.ri[DAYS.length-1]+(o-DAYS.length+1);
    if(!w.Rd){var wn=w.its[0]&&w.its[0].parentNode;if(wn&&wn.offsetWidth){w.Rd=wn.offsetLeft+wn.offsetWidth/2+DW.hub}else w.Rd=80}
    var st=DW.gap/w.Rd;
    w.its.forEach(function(el,k){var d=k-pos;if(Math.abs(d)>1.2){if(el._v!==0){el.style.opacity='0';el._v=0}return}el._v=1;
      var a=(d*st*180/Math.PI).toFixed(3);el.style.transform='translate(-50%,-50%) translateX('+(-w.Rd)+'px) rotate('+a+'deg) translateX('+w.Rd+'px) rotate('+(-a*DW.up)+'deg)';
      el.style.opacity=Math.max(0,1-Math.max(0,Math.abs(d)-.55)*1.6).toFixed(3);if(el._b!=='none'){el.style.filter='none';el._b='none'}})});
  DW.box.classList.toggle('off',!DW.on);if(DW.h1)DW.h1.classList.toggle('dwon',!!DW.on)}
(function(){var I={pre:'<path d="M3.8 6.2l1.6 1.6 2.9-3.1"/><path d="M3.8 12.7l1.6 1.6 2.9-3.1"/><circle cx="5.6" cy="19" r="1.1" fill="currentColor" stroke="none"/><path d="M11.5 6.5h8.7M11.5 13h8.7M11.5 19h8.7"/>',place:'<circle cx="12" cy="8.2" r="4.6"/><path d="M12 12.8v8.4"/>',mine:'<path d="M6.8 3.6h10.4c.4 0 .7.3.7.7v16.1l-5.9-4.2-5.9 4.2V4.3c0-.4.3-.7.7-.7z"/>'};
  var lab={};SEG.forEach(function(x){lab[x.id]=x.t});
  function ib(id){return '<button class="dw-b" data-s="'+id+'" aria-label="'+esc(lab[id].replace(/\s*\d+$/,''))+'"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.75" stroke-linecap="round" stroke-linejoin="round">'+I[id]+'</svg>'+(id==='mine'?'<span class="dw-n"></span>':'')+'</button>'}
  var DSC=document.documentElement.classList.contains('disc');
  var V=DAYS.map(function(d){var v=dwDate(d.id)||{n:d.short.slice(3,5),w:'',m:''};v.t=(d.title||'').split(' · ').slice(1).join(' · ')||' ';return v});
  function wheel(key,cls){var runs=[],ri=[],rr=[];V.forEach(function(v,i){if(!runs.length||runs[runs.length-1]!==v[key]){runs.push(v[key]);rr.push(0)}ri.push(runs.length-1);if((key==='n'||key==='w')&&v.red)rr[runs.length-1]=1});
    return {cls:cls,runs:runs,ri:ri,rr:rr}}
  var W=[wheel('n','n'),wheel('w','w'),wheel('m','m')];if(DSC)W.push(wheel('t','t'));
  seg.classList.add('dw');
  seg.classList.remove('glass');
  seg.insertAdjacentHTML('beforeend','<div class="dw-l glass"><div class="dw-box" role="slider" tabindex="0" aria-label="Day">'+W.map(function(w){return '<div class="dw-win '+w.cls+'">'+w.runs.map(function(r,j){return '<span class="dw-it'+(w.rr[j]?' red':'')+'">'+esc(r)+'</span>'}).join('')+'<i class="dw-gl"></i></div>'}).join('')+'</div></div><div class="dw-sw glass"><i class="dw-k off"></i>'+ib('pre')+ib('place')+ib('mine')+'</div>');
  var box=seg.querySelector('.dw-box'),wins=[].slice.call(box.querySelectorAll('.dw-win'));
  DW={o:0,on:false,raf:0,anim:0,box:box,bs:[].slice.call(seg.querySelectorAll('.dw-b')),knob:seg.querySelector('.dw-k'),badge:seg.querySelector('.dw-n'),
    wh:W.map(function(w,k){return {ri:w.ri,its:[].slice.call(wins[k].querySelectorAll('.dw-it')),Rd:0}}),hub:46,gap:30,up:0};
  function orig(id){return seg.querySelector('button[data-s="'+id+'"]:not(.dw-b)')}
  DW.bs.forEach(function(b){b.addEventListener('click',function(){haptic(6);var o=orig(b.dataset.s);if(o)o.click()})});
  var mv=orig('mine');if(mv&&window.MutationObserver)new MutationObserver(dwBadge).observe(mv,{childList:true,characterData:true,subtree:true});dwBadge();
  function pick(i){i=Math.max(0,Math.min(DAYS.length-1,i));var o=orig(DAYS[i].id);if(o){if(mode!=='plan'){DW.on=true;dwTo(i)}o.click()}}
  var P=null;box.addEventListener('pointerdown',function(e){P={x:e.clientX,y:e.clientY}});
  box.addEventListener('pointerup',function(e){if(!P)return;var dx=e.clientX-P.x,dy=e.clientY-P.y,i=Math.round(DW.o);P=null;
    if(Math.abs(dx)<8&&Math.abs(dy)<8){pick(DW.on?i+1>DAYS.length-1?0:i+1:i)}else pick(i+((Math.abs(dx)>Math.abs(dy)?-dx:-dy)>0?1:-1));haptic(6)});
  box.addEventListener('keydown',function(e){var i=Math.round(DW.o);if(e.key==='ArrowRight'||e.key==='ArrowDown'){e.preventDefault();e.stopPropagation();pick(i+1)}else if(e.key==='ArrowLeft'||e.key==='ArrowUp'){e.preventDefault();e.stopPropagation();pick(i-1)}});
  var KO=document.documentElement.lang==='ko',SL={apple:KO?'애플 워치':'Apple Watch',swiss:KO?'스위스':'Swiss',rams:KO?'람스':'Rams'};
  addEventListener('resize',function(){DW.wh.forEach(function(w){w.Rd=0});dwPaint()});
  DW.st='apple';
  function stSet(v){DW.st=v;seg.classList.remove('st-swiss','st-rams','st-apple');seg.classList.add('st-'+v);document.documentElement.setAttribute('data-dw',v);DW.wh.forEach(function(w){w.Rd=0});try{localStorage.setItem('bp2-dw',v)}catch(_){}dwPaint()}
  stSet(DW.st);
  function addRow(){var th=sin.querySelector('#th');if(!th||sin.querySelector('#dws'))return;
    th.insertAdjacentHTML('afterend','<div class="lbl">'+(KO?'날짜 창':'Date window')+'</div><div class="seg2" id="dws">'+Object.keys(SL).map(function(k){return '<button class="glass" data-v="'+k+'" aria-pressed="'+(DW.st===k)+'">'+SL[k]+'</button>'}).join('')+'</div>');
    sin.querySelectorAll('#dws button').forEach(function(b){b.onclick=function(){stSet(b.dataset.v);haptic(6);sin.querySelectorAll('#dws button').forEach(function(x){x.setAttribute('aria-pressed',String(x===b))});
      var o=DW.o;DW.o=o+.5;dwTo(Math.round(o))}})}
  requestAnimationFrame(function(){DW.bs.forEach(function(b){var o=orig(b.dataset.s);b.setAttribute('aria-pressed',o&&o.getAttribute('aria-pressed')==='true'?'true':'false')});dwKnob()});
  if(DSC){var hr=document.querySelector('.hd-r'),sw=seg.querySelector('.dw-sw');if(hr&&sw){hr.appendChild(sw);requestAnimationFrame(dwKnob)}
    /* 부제목 = 원판 줄: 날짜 · 요일 · 월 · 그날 이름이 각자 원판으로 돈다. 날이 아닌 화면에서는 원래 부제목 글 */
    var h1=document.querySelector('header h1'),ds=document.createElement('span');ds.className='dsub';h1.appendChild(ds);ds.appendChild(box);DW.h1=h1;DW.gap=24;
    box.addEventListener('click',function(e){e.stopPropagation()});box.addEventListener('pointerup',function(e){e.stopPropagation()});
    requestAnimationFrame(function(){var tw=box.querySelector('.dw-win.t');if(tw){var mx=0;tw.querySelectorAll('.dw-it').forEach(function(e){e.style.width='max-content';mx=Math.max(mx,e.offsetWidth);e.style.width=''});tw.style.width=Math.ceil(mx+2)+'px'}DW.wh.forEach(function(w){w.Rd=0});dwPaint()})}
  window.__dwAt=function(o){cancelAnimationFrame(DW.raf);DW.anim=1;DW.on=true;DW.o=o;dwPaint()};
  requestAnimationFrame(dwPaint)})();

/* 다이얼을 누르면 설정 시트가 위쪽에 붙은 채 위에서 아래로 훑어 내려오고, 빈 곳을 누르면 위로 걷혀 올라간다 */
var DM={open:0,closing:0};
/* 원판 젖힘 = 용수철. 누르면 살짝 앞으로 까딱했다가 튕기듯 뒤로 젖혀지고, 손가락으로 끌면 그만큼 따라 젖혀진다 */
function dkW(){return DISC?(document.querySelector('#dayD .lv')||document.querySelector('#tripB .dk')):null}
function dkSet(w,k){w._k=k;w.style.transform='rotateX('+(k*68).toFixed(2)+'deg) translateY('+(Math.max(0,k)*4).toFixed(2)+'px)';w.style.opacity=Math.max(.25,Math.min(1,1-k*.7)).toFixed(3)}
function dkSpring(w,to,v){cancelAnimationFrame(w._r);var x=w._k||0,lt=performance.now(),K=to?230:430,C=to?15:21;
  function st(n){var dt=Math.min(.032,(n-lt)/1000);lt=n;var a=-K*(x-to)-C*v;v+=a*dt;x+=v*dt;
    if(Math.abs(x-to)<.002&&Math.abs(v)<.02){dkSet(w,to);return}dkSet(w,x);w._r=requestAnimationFrame(st)}
  w._r=requestAnimationFrame(st)}
function dkTilt(on){var w=dkW();if(!w)return;on=on?1:0;root.classList.toggle('dkt',!!on);if((w._t||0)===on&&!w._d)return;w._t=on;
  var v=w._d?w._v||0:(on?-2.2:2.4);w._d=0;dkSpring(w,on,v)}
function dkDrag(dy){var w=dkW();if(!w)return;cancelAnimationFrame(w._r);var n=performance.now(),k=Math.abs(dy)/80;if(k>1)k=1+(k-1)*.25;
  w._v=w._n?(k-(w._k||0))/Math.max(.008,(n-w._n)/1000):0;w._n=n;w._d=1;
  if((w._k||0)<.42&&k>=.42)haptic(8);dkSet(w,k)}
function dkRelease(){var w=dkW();if(!w)return;w._n=0;if((w._k||0)>.42||(w._v||0)>3){openTrips()}else{w._t=1;dkTilt(0)}}
function dialMorph(){var d=document.getElementById('tripB');if(!sheet.animate)return;
  DM.open=1;sheet.classList.add('drag');sheet.offsetWidth;
  var an=sheet.animate([{clipPath:'inset(0px 0px 100% 0px round 30px)',transform:'translateY(-10px)'},{clipPath:'inset(0px 0px 0% 0px round 30px)',transform:'none'}],{duration:520,easing:'cubic-bezier(.22,1,.36,1)'});
  an.onfinish=an.oncancel=function(){sheet.classList.remove('drag')};
  if(DISC)dkTilt(1);else if(d)d.animate([{transform:'scale(1)'},{transform:'scale(.92)',offset:.3},{transform:'scale(1)'}],{duration:420,easing:'cubic-bezier(.22,1,.36,1)'});
  [].slice.call(sin.children).forEach(function(e,i){e.animate([{opacity:0,transform:'translateY(-10px)'},{opacity:1,transform:'none'}],{duration:420,delay:60+Math.min(i,12)*30,easing:'cubic-bezier(.2,.8,.2,1)',fill:'backwards'})})}
function dialBack(){if(!DM.open||DM.closing)return false;
  if(!sheet.classList.contains('on')||sheet.style.transform||!sheet.animate){DM.open=0;return false}
  DM.closing=1;scrim.classList.remove('on');dkTilt(0);
  var an=sheet.animate([{clipPath:'inset(0px 0px 0% 0px round 30px)',transform:'none'},{clipPath:'inset(0px 0px 100% 0px round 30px)',transform:'translateY(-8px)'}],{duration:280,easing:'cubic-bezier(.4,0,.6,1)',fill:'forwards'});
  an.onfinish=function(){DM.open=0;sheet.classList.add('drag');close();sheet.offsetWidth;an.cancel();requestAnimationFrame(function(){sheet.classList.remove('drag');DM.closing=0})};
  return true}
/* 폰을 기울이면 카드 더미가 기운 쪽으로 미끄러지듯 펼쳐지고(뒤 카드일수록 더), 책장은 투명한 원형 회전 선반이다: 좌우 기울기는 선반 전체를 살짝 돌리고, 앞뒤 기울기는 선반 전체를 한 덩어리로 숙여 윗면·아랫면이 보인다(책마다 따로 돌리지 않는다).
   iOS는 첫 터치 때 동작 센서 허락을 한 번 묻는다. 가볍게: 2도 미만 변화는 무시, 손가락이 닿아 있거나
   카드가 날거나 뒤집히는 동안은 쉰다, 멈추면 루프도 멈춘다. 앞뒤 기울기는 평소 드는 각도를 천천히 따라가는 기준에서 잰다 */
var GY={x:0,t:0,y:0,ty:0,r:0,on:0,td:0};
function gyShelf(){return rflow.classList.contains('on')}
function gyBusy(){if(GY.td||document.hidden)return true;
  if(gyShelf())return BK.open>=0||!!BK.inA||!!BK.outing||!BK.W||!BK.ie||BK.ii<1;
  return SPIN.on||(typeof F!=='undefined'&&(F.a||F.on))||sheet.classList.contains('on')}
function gyStep(){GY.r=0;if(gyBusy())return;
  GY.x+=(GY.t-GY.x)*.18;if(Math.abs(GY.t-GY.x)<.008)GY.x=GY.t;GY.y+=(GY.ty-GY.y)*.18;if(Math.abs(GY.ty-GY.y)<.008)GY.y=GY.ty;
  if(gyShelf())bkPaint();else{stage.style.perspectiveOrigin=(50+GY.x*26).toFixed(1)+'% 50%';layout()}
  if(GY.x!==GY.t||GY.y!==GY.ty)GY.r=requestAnimationFrame(gyStep)}
function gyOn(){if(GY.on)return;GY.on=1;
  addEventListener('touchstart',function(){GY.td=1},{passive:true});
  var up=function(e){if(!e.touches||!e.touches.length)GY.td=0};addEventListener('touchend',up,{passive:true});addEventListener('touchcancel',up,{passive:true});
  addEventListener('deviceorientation',function(e){if(e.gamma==null)return;
    var g=e.gamma,b=e.beta||0,an=((screen.orientation&&screen.orientation.angle!=null?screen.orientation.angle:window.orientation||0)+360)%360;if(Math.abs(b)>90)g=-g;
    if(an===90||an===270){var bt=Math.asin(Math.sin(b*Math.PI/180))*180/Math.PI;b=Math.abs(e.gamma);g=an===90?bt:-bt}if(GY.an!==an){GY.an=an;GY.b0=null}
    if(GY.b0==null)GY.b0=b;GY.b0+=(b-GY.b0)*.004;
    if(gyBusy())return;var ch=0;
    if(Math.abs(g-(GY.g||0))>=2){GY.g=g;GY.t=Math.max(-1,Math.min(1,g/22));ch=1}
    var db=b-GY.b0;if(Math.abs(db-(GY.db||0))>=2){GY.db=db;GY.ty=Math.max(-1,Math.min(1,db/18));ch=1}
    if(ch&&!GY.r)GY.r=requestAnimationFrame(gyStep)})}
(function(){var D=window.DeviceOrientationEvent;if(!D||!matchMedia('(hover:none)').matches||matchMedia('(prefers-reduced-motion:reduce)').matches)return;
  if(typeof D.requestPermission!=='function'){gyOn();return}
  var ask=function(){removeEventListener('touchend',ask);try{D.requestPermission().then(function(r){if(r==='granted')gyOn()}).catch(function(){})}catch(e){}};
  addEventListener('touchend',ask)})();
/* 책이 위에서 떨어져 바닥에 놓인다: 떨어진 뒤 낮게 한 번만 들썩이고 가라앉는다 */
function bkB(t){var a=.7;if(t<a){var q=t/a;return q*q}var u=(t-a)/(1-a);return 1-.028*4*u*(1-u)*(1-u*.5)}
/* 설정 */
$('#menuB').addEventListener('click',function(){openTrips()});
function tripSum(t){var n=tripPlaces(t).length,ds=DAYS.map(function(d){return t.days[d.id].length}),tot=ds.reduce(function(a,b){return a+b},0);
  return n+(n===1?' place · ':' places · ')+(tot?DAYS.map(function(d,k){return d.short.slice(3,5)+': '+ds[k]}).join(' · '):'no days planned')}
function switchTrip(id,fd){/* 다이얼 방향 */if(!fd){var Lq=dialList(),a0=Lq.findIndex(function(t){return t.id===TR.cur}),a1=Lq.findIndex(function(t){return t.id===id});fd=a1>=a0?1:-1}TR.cur=id;saveTR();mineLabel();close();if(mode==='place')refresh();else swap(mode==='plan'?-1:0,0,fd)}
function openTrips(){$('#menuB').setAttribute('aria-expanded','true');
  var act=TR.list.filter(function(t){return !t.arch}),arc=TR.list.filter(function(t){return t.arch});
  var h='<h2>Trips</h2><p class="hu">Each trip keeps its own day-by-day cards. Saved on this device only.</p>'+
    act.map(function(t){return '<div class="trow'+(t.id===TR.cur?' now':'')+'" data-t="'+t.id+'"><button class="tsel"><b>'+esc(t.name)+'</b><small>'+esc(tripSum(t))+'</small></button><span class="ta"><button class="glass" data-a="ren">Rename</button><button class="glass" data-a="dup">Duplicate</button>'+(t.id==='cloud'&&localStorage.getItem('bp2-cloud-prev')?'<button class="glass" data-a="prev">Previous version</button>':'')+'<button class="glass" data-a="arc">Archive</button></span></div>'}).join('')+
    '<div class="lbl">New trip</div><div class="seg2" id="tnew"><button class="glass" data-c="">Empty trip +</button>'+D.courses.map(function(c){return '<button class="glass" data-c="'+c.id+'">From '+esc(c.label)+'</button>'}).join('')+'</div>'+
    (arc.length?'<div class="lbl">Archive</div>'+arc.map(function(t){return '<div class="trow" data-t="'+t.id+'"><span class="tsel"><b>'+esc(t.name)+'</b><small>'+esc(tripSum(t))+'</small></span><span class="ta"><button class="glass" data-a="res">Restore</button><button class="glass" data-a="del">Delete</button></span></div>'}).join(''):'')+
    '<div class="lbl">Theme</div><div class="tsw glass" id="th"></div><div class="lbl">Reading text size</div><div class="asl" id="fsl2"></div><div class="lbl">Offline</div><div class="offr"><button class="glass" id="offB">Save photos</button><small id="offS" role="status"></small></div><div class="lbl">Language</div><div class="tsw glass" id="lgS" data-cur="en"><span class="th"></span><button data-l="ko" lang="ko" aria-pressed="false">한국어</button><button data-l="en" lang="en" aria-pressed="true">English</button></div>'+
    '<div class="lbl">Lock screen alerts</div><div class="offr"><button class="glass" id="pushB">Turn on alerts</button><small id="pushS" role="status"></small></div><textarea id="pushT" readonly hidden></textarea>';
  var st=sheet.classList.contains('on')?sin.scrollTop:0,wasOn=sheet.classList.contains('on');if(!wasOn&&DISC)root.classList.add('dkt');SHTOP=1;show(h);sin.scrollTop=st;if(!wasOn)dialMorph();
  sin.querySelectorAll('.trow').forEach(function(r){var id=r.dataset.t,t=TR.list.filter(function(x){return x.id===id})[0];
    var ts=r.querySelector('button.tsel');if(ts)ts.onclick=function(){switchTrip(id)};
    r.querySelectorAll('.ta button').forEach(function(b){b.onclick=function(){var a=b.dataset.a;t=TR.list.filter(function(x){return x.id===id})[0];if(!t){openTrips();return}
      if(a==='ren'){var tsel=r.querySelector('.tsel'),inp=document.createElement('input');inp.value=t.name;inp.maxLength=24;inp.setAttribute('aria-label','Trip name');r.replaceChild(inp,tsel);inp.focus();inp.select();
        var done=function(){var v=inp.value.trim(),tt=TR.list.filter(function(x){return x.id===id})[0];if(v&&tt){tt.name=v;saveTR()}mineLabel();openTrips()};inp.onkeydown=function(e){if(e.key==='Enter')inp.blur()};inp.onblur=done;return}
      if(a==='dup'){var c=JSON.parse(JSON.stringify(t));c.id='t'+Date.now().toString(36);c.name=t.name+' copy';c.arch=false;TR.list.splice(TR.list.indexOf(t)+1,0,c);saveTR();toast('Created '+c.name);openTrips();return}
      if(a==='prev'){if(cloudSwap()){haptic();toast(SNK.undone)}openTrips();return}
      if(a==='arc'){t.arch=true;if(t.id===TR.cur){var o=TR.list.filter(function(x){return !x.arch})[0];if(!o){TR.n=(TR.n||1)+1;o=emptyTrip('t'+Date.now().toString(36),'Trip '+TR.n);TR.list.push(o)}TR.cur=o.id;saveTR();mineLabel();if(mode==='place')refresh();else swap(mode==='plan'?-1:0)}else saveTR();
        toast('Archived '+t.name);openTrips();return}
      if(a==='res'){t.arch=false;saveTR();toast('Restored '+t.name);openTrips();return}
      if(a==='del'){if(!b.classList.contains('warn')){b.classList.add('warn');b.textContent='Really delete?';return}
        if(t.id==='cloud')try{localStorage.setItem('bp2-cloud-rev',String(Math.max(+(localStorage.getItem('bp2-cloud-rev')||0),t.rev||0)))}catch(e){}
        TR.list.splice(TR.list.indexOf(t),1);saveTR();toast('Deleted '+t.name);openTrips()}}})});
  sin.querySelectorAll('#tnew button').forEach(function(b){b.onclick=function(){TR.n=(TR.n||TR.list.length)+1;var t=emptyTrip('t'+Date.now().toString(36),'Trip '+TR.n),c=D.courses.filter(function(x){return x.id===b.dataset.c})[0];
    if(c){DAYS.forEach(function(d){t.days[d.id]=JSON.parse(JSON.stringify(c.days[d.id]||[]))});t.name+=' · '+c.label}
    TR.list.push(t);toast('Created '+t.name);switchTrip(t.id)}});
  tswMount($('#th'));fsMount($('#fsl2'));pushMount()}
var THM=[{t:'light',n:'Light',c:'#f2f2f7'},{t:'dark',n:'Dark',c:'#1d1613'},{t:'cobalt',n:'Cobalt',c:'#16246e'},{t:'pink',n:'Pink',c:'#f3c6d3'}];
setTheme(root.dataset.theme,true);

/* 지도: 더미를 좌우로 넘기면 손가락을 따라 뒤집히고, 뒷면에 그날 갈 곳이 찍힌 지도가 나온다 */
var F={a:0,s:-1,on:false,anim:0,p:0,g:0};
var mf=$('#mapF'),mT=$('#mTiles'),mR=$('#mRoute'),mP=$('#mPins'),mS=$('#mStrip');
var M={x:.5,y:.5,z:14,l:0,t:0,w:0,h:0,pins:[],sel:-1,key:'',pan:0},TILE={};
function nx(l){return(l+180)/360}
function ny(a){var r=a*Math.PI/180;return(1-Math.log(Math.tan(r)+1/Math.cos(r))/Math.PI)/2}
function frameBox(){var hb=$('header').getBoundingClientRect().bottom,db=innerHeight-$('.dock').getBoundingClientRect().top;
  var w=Math.min(innerWidth-20,620),h=Math.max(260,innerHeight-hb-db-16);return{l:Math.round((innerWidth-w)/2),t:Math.round(hb+8),w:w,h:h}}
var FB=null;
function mapBox(keep){var f=FB&&keep?FB:(FB=frameBox()),p=F.p,S=256*Math.pow(2,M.z),
  ox=M.x-(M.l+M.w/2)/S,oy=M.y-(M.t+M.h/2)/S,
  l=f.l*(1-p),t=f.t*(1-p)-(window.DOC?DOC.t*Math.max(0,p):0),w=f.w+(innerWidth-f.w)*p,h=f.h+(innerHeight-f.h)*p+(window.DOC?(DOC.t+DOC.b)*Math.max(0,p):0);
  mf.style.left=l.toFixed(1)+'px';mf.style.top=t.toFixed(1)+'px';mf.style.width=w.toFixed(1)+'px';mf.style.height=h.toFixed(1)+'px';
  mf.style.borderRadius=(24*(1-Math.min(1,Math.max(0,p)))).toFixed(1)+'px';mf.style.setProperty('--p',Math.max(0,p).toFixed(3));
  if(keep&&M.w){M.x=ox+(l+w/2)/S;M.y=oy+(t+h/2)/S}M.l=l;M.t=t;M.w=w;M.h=h}
/* 커지기·줄어들기: 용수철처럼 살짝 넘쳤다 붙는다 */
function grow(to,done){cancelAnimationFrame(F.g);var p0=F.p,t0=performance.now(),dur=to?560:400,c=to?.9:.4;
  if(to)root.classList.add('mapfull');else root.classList.remove('mapfull');
  function ease(k){return 1+(c+1)*Math.pow(k-1,3)+c*Math.pow(k-1,2)}
  (function st(n){var k=Math.min(1,(n-t0)/dur);F.p=p0+(to-p0)*ease(k);mapBox(true);draw();
    if(k<1)F.g=requestAnimationFrame(st);else{F.p=to;mapBox(true);draw();if(done)done()}})(t0)}
function mapDay(){var x=deck[cur]||{};return !x.day||x.day==='pre'?'d25':x.day}
function mapPins(){var L=[];
  if(mode!=='plan')deck.forEach(function(d,i){if(d.p&&d.p.lat)L.push({i:i,p:d.p,n:i+1})});
  else{var day=mapDay(),n=0;deck.forEach(function(d,i){if(d.k==='item'&&d.day===day&&d.p&&d.p.lat){n++;L.push({i:i,p:d.p,n:n,t:d.it.t})}})}
  L.forEach(function(o){o.x=nx(+o.p.lng);o.y=ny(+o.p.lat)});return L}
function fit(){var L=M.pins;if(!L.length){M.x=nx(19.05);M.y=ny(47.5);M.z=13;return}
  var a=1,b=0,c=1,d=0;L.forEach(function(o){a=Math.min(a,o.x);b=Math.max(b,o.x);c=Math.min(c,o.y);d=Math.max(d,o.y)});
  var zx=Math.log2((M.w-110)/(256*Math.max(b-a,1e-7))),zy=Math.log2((M.h-210)/(256*Math.max(d-c,1e-7)));
  M.z=Math.max(11,Math.min(16,zx,zy));var S=256*Math.pow(2,M.z);M.x=(a+b)/2;M.y=(c+d)/2+18/S}
function mapSync(keep){if(!deck.length)return;var key=mode+cat+TR.cur+REV+(mode==='plan'?mapDay():'');
  if(key!==M.key){M.key=key;M.pins=mapPins();mapBox();fit();
    mP.innerHTML=M.pins.map(function(o,k){return '<button class="m-pin" data-k="'+k+'" style="--c:'+(COL[o.p.cat]||'#ccc')+'" aria-label="'+esc(o.p.ko)+'">'+o.n+'</button>'}).join('');
    var lab=mode==='place'?(cat==='all'?'Places · ':CAT[cat]+' · ')+M.pins.length:mode==='mine'?'My route · '+M.pins.length:dayOf(mapDay()).short+' · '+M.pins.length+(M.pins.length===1?' place':' places');$('#mLab').textContent=lab;keep=false}
  var k=-1;M.pins.forEach(function(o,j){if(o.i===cur&&k<0)k=j});
  if(k>=0)select(k,!!keep);else if(!M.pins[M.sel]||!keep)select(0,false);else draw()}
function mapPx(){var S=256*Math.pow(2,M.z);return{S:S,x0:M.x*S-M.w/2,y0:M.y*S-M.h/2}}
function draw(){var q=mapPx(),S=q.S,x0=q.x0,y0=q.y0,tz=Math.max(0,Math.min(19,Math.round(M.z))),N=Math.pow(2,tz),ts=S/N,need={},all=true;
  for(var ty=Math.floor(y0/ts);ty<=Math.floor((y0+M.h)/ts);ty++){if(ty<0||ty>=N)continue;
    for(var tx=Math.floor(x0/ts);tx<=Math.floor((x0+M.w)/ts);tx++){var wx=((tx%N)+N)%N,k=tz+'/'+wx+'/'+ty,im=TILE[k];
      if(!im){im=new Image();im.alt='';im.draggable=false;im.decoding='async';im.dataset.k=k;im.onload=function(){this.classList.add('on');mreq()};
        im.src='https://tile.openstreetmap.org/'+k+'.png';TILE[k]=im}
      need[k]=1;if(!im.classList.contains('on'))all=false;if(im.parentNode!==mT)mT.appendChild(im);
      im.style.zIndex='1';im.style.width=im.style.height=(ts+.6).toFixed(1)+'px';im.style.transform='translate3d('+(tx*ts-x0).toFixed(1)+'px,'+(ty*ts-y0).toFixed(1)+'px,0)'}}
  /* 다른 배율의 옛 타일은 새 타일이 다 올 때까지 밑에 깔아 둔다 */
  [].slice.call(mT.children).forEach(function(im){var k=im.dataset.k;if(need[k])return;var s=k.split('/'),L=+s[0];
    if(L===tz||all||Math.abs(L-tz)>2){mT.removeChild(im);return}
    var t=S/Math.pow(2,L);im.style.zIndex='0';im.style.width=im.style.height=(t+.6).toFixed(1)+'px';im.style.transform='translate3d('+(s[1]*t-x0).toFixed(1)+'px,'+(s[2]*t-y0).toFixed(1)+'px,0)'});
  [].forEach.call(mP.children,function(b,k){var o=M.pins[k];b.classList.toggle('sel',k===M.sel);
    b.style.transform='translate3d('+(o.x*S-x0).toFixed(1)+'px,'+(o.y*S-y0).toFixed(1)+'px,0)'+(k===M.sel?' scale(1.2)':'')});
  mR.setAttribute('viewBox','0 0 '+M.w+' '+M.h);
  mR.innerHTML=mode!=='place'&&M.pins.length>1?'<polyline points="'+M.pins.map(function(o){return (o.x*S-x0).toFixed(1)+','+(o.y*S-y0).toFixed(1)}).join(' ')+'"/>':''}
var mraf=0;function mreq(){if(!mraf)mraf=requestAnimationFrame(function(){mraf=0;draw()})}
function select(k,anim){var o=M.pins[k];
  if(!o){M.sel=-1;mS.innerHTML='<span class="m-empty">Nothing to pin on the map for this day</span>';draw();return}
  M.sel=k;var p=o.p;
  mS.innerHTML='<span class="m-n" style="--c:'+(COL[p.cat]||'#ccc')+'">'+o.n+'</span><span class="m-t"><b>'+esc(p.ko)+'</b><small>'+(o.t?esc(o.t)+' · ':'')+esc(p.name)+'</small></span>'+
    '<button class="m-go" id="mCard">Card</button>'+(p.gm?'<a class="m-go pri" href="'+esc(p.gm)+'" target="_blank" rel="noopener">Directions</a>':'');
  $('#mCard').onclick=function(){go(o.i,false);setTimeout(function(){flipTo(0)},30)};
  if(anim)panTo(o.x,o.y+18/(256*Math.pow(2,M.z)));else draw()}
function anim(dur,fn,done){cancelAnimationFrame(M.pan);var t0=performance.now();
  (function st(n){var k=Math.min(1,(n-t0)/dur),e=1-Math.pow(1-k,3);fn(e);draw();if(k<1)M.pan=requestAnimationFrame(st);else if(done)done()})(t0)}
function panTo(x,y){var x0=M.x,y0=M.y;anim(480,function(e){M.x=x0+(x-x0)*e;M.y=y0+(y-y0)*e})}
function zoomAt(nz,px,py){nz=Math.max(11,Math.min(18,nz));var S0=256*Math.pow(2,M.z),S1=256*Math.pow(2,nz),wx=M.x+(px-M.w/2)/S0,wy=M.y+(py-M.h/2)/S0;
  M.z=nz;M.x=wx-(px-M.w/2)/S1;M.y=wy-(py-M.h/2)/S1}
function zoomBy(d){var z0=M.z,t=Math.max(11,Math.min(18,Math.round(z0+d)));anim(380,function(e){zoomAt(z0+(t-z0)*e,M.w/2,M.h/2)})}
$('#mIn').onclick=function(){zoomBy(1)};$('#mOut').onclick=function(){zoomBy(-1)};
$('#mBack').onclick=function(){flipTo(0)};
/* 지도 끌기·두 손가락 확대·바퀴. 세 손가락으로 오므리면 지도가 손을 따라 줄고, 놓으면 카드로 돌아간다 */
(function(){var PT={},pd=null;
  function spread(){var k=Object.keys(PT),cx=0,cy=0,d=0;k.forEach(function(i){cx+=PT[i].x;cy+=PT[i].y});cx/=k.length;cy/=k.length;
    k.forEach(function(i){d+=Math.hypot(PT[i].x-cx,PT[i].y-cy)});return d/k.length}
  mf.addEventListener('pointerdown',function(e){if(e.target.closest('.m-top,.m-zoom,.m-strip,.m-attr'))return;
    try{mf.setPointerCapture(e.pointerId)}catch(_){}PT[e.pointerId]={x:e.clientX,y:e.clientY};cancelAnimationFrame(M.pan);
    var n=Object.keys(PT).length;
    if(n===1)pd={pin:e.target.closest('.m-pin'),mv:0};else if(pd){pd.mv=99;if(n===3&&!pd.done){pd.tri=spread();cancelAnimationFrame(F.g);cancelAnimationFrame(M.pan)}}});
  mf.addEventListener('pointermove',function(e){var q=PT[e.pointerId];if(!q)return;
    if(pd&&(pd.tri||pd.done)){q.x=e.clientX;q.y=e.clientY;
      if(pd.tri&&Object.keys(PT).length>=3){var r=spread()/pd.tri;F.p=Math.max(0,Math.min(1,1-(1-r)/.5));mapBox(true);mreq()}return}
    var ids=Object.keys(PT),S=256*Math.pow(2,M.z),dx=e.clientX-q.x,dy=e.clientY-q.y;
    if(ids.length===1){M.x-=dx/S;M.y-=dy/S;if(pd)pd.mv+=Math.abs(dx)+Math.abs(dy)}
    else{var o=PT[ids[0]==String(e.pointerId)?ids[1]:ids[0]],d0=Math.hypot(q.x-o.x,q.y-o.y),d1=Math.hypot(e.clientX-o.x,e.clientY-o.y),r=mf.getBoundingClientRect();
      M.x-=dx/2/S;M.y-=dy/2/S;if(d0>0)zoomAt(M.z+Math.log2(d1/d0),(e.clientX+o.x)/2-r.left,(e.clientY+o.y)/2-r.top)}
    q.x=e.clientX;q.y=e.clientY;mreq()});
  function up(e){if(!PT[e.pointerId])return;
    if(pd&&pd.tri){pd.tri=0;pd.done=1;if(F.p<.82)flipTo(0);else grow(1)}
    delete PT[e.pointerId];
    if(!Object.keys(PT).length&&pd){if(pd.mv<8&&pd.pin)select(+pd.pin.dataset.k,true);pd=null}}
  mf.addEventListener('pointerup',up);mf.addEventListener('pointercancel',up);
  mf.addEventListener('wheel',function(e){e.preventDefault();var r=mf.getBoundingClientRect();cancelAnimationFrame(M.pan);
    zoomAt(M.z-e.deltaY*(e.ctrlKey?.012:.0025),e.clientX-r.left,e.clientY-r.top);mreq()},{passive:false})})();

/* 뒤집기: 90도 전에는 카드 더미가, 넘으면 지도가 보인다. 놓으면 용수철처럼 붙는다 */
function setFlip(a){F.a=a;stage.classList.toggle('nf',Math.abs(a)>.05);if(a===0)rpStage();var s=F.s,k=Math.abs(Math.sin(a*Math.PI/180)),z=(1-.08*k).toFixed(4);
  if(a<90){domSet(0,s);var dr=domRot(a);stage.style.visibility='';stage.style.transform=dr>.05?'perspective(1100px) rotateY('+(s*dr).toFixed(2)+'deg) scale('+z+')':'';mf.style.visibility='hidden';if(F.p){F.p=0;mapBox(true)}}
  else{stage.style.visibility='hidden';mf.style.visibility='visible';F.p=(a-90)/90;root.classList.toggle('mapfull',F.p>.999);mapBox(true);draw();mf.style.transform='perspective(1600px) rotateY('+(s*(a-180)).toFixed(2)+'deg) scale('+z+')'}}
function flipTo(t,v){cancelAnimationFrame(F.anim);cancelAnimationFrame(F.g);if(t===0)root.classList.remove('mapfull');stage.style.transition='none';
  if(t===180){mapSync(false);sc.style.pointerEvents='none';mf.style.pointerEvents='auto';mf.setAttribute('aria-hidden','false')}
  else{sc.style.pointerEvents='';mf.style.pointerEvents='none';mf.setAttribute('aria-hidden','true');F.on=false}
  var a0=F.a,t0=performance.now(),dur=window.RMO?1:Math.max(240,Math.min(460,Math.abs(t-a0)*2.6));
  function ease(k){return 1-Math.pow(1-k,3)}
  (function st(n){var k=Math.min(1,(n-t0)/dur);setFlip(a0+(t-a0)*ease(k));
    if(k<1)F.anim=requestAnimationFrame(st);else{setFlip(t);F.on=t===180;if(!F.on){stage.style.transform='';stage.style.visibility=''}else{mf.style.transform='';F.p=1;root.classList.add('mapfull');mapBox(true);draw()}}})(t0)}
/* 더미 위에서 옆으로 끌면 뒤집기가 손가락을 따라온다 */
(function(){var fd=null;
  sc.addEventListener('pointerdown',function(e){if(F.on)return;fd={x:e.clientX,y:e.clientY,lock:0,px:e.clientX,pt:performance.now(),v:0}});
  sc.addEventListener('pointermove',function(e){if(TWO&&fd&&!fd.lock)fd=null;if(!fd)return;var dx=e.clientX-fd.x,dy=e.clientY-fd.y;
    if(!fd.lock){if(Math.abs(dx)>12&&Math.abs(dx)>Math.abs(dy)*1.3){fd.x=e.clientX;unpress();down=null;
        if(dx>0){fd.lock=3;calDragStart()}
        else{fd.lock=1;F.s=-1;cancelAnimationFrame(F.anim);stage.style.transition='none';mapSync(false)}}
      else if(Math.abs(dy)>12)fd=null;return}
    var n=performance.now();fd.v=(e.clientX-fd.px)/Math.max(1,n-fd.pt);fd.px=e.clientX;fd.pt=n;
    if(fd.lock===3){calDragMove(e.clientX-fd.x);return}
    var d=(e.clientX-fd.x)*F.s;setFlip(Math.max(0,Math.min(180,d/Math.min(innerWidth*.8,420)*180)))});
  function end(){if(!fd)return;var f=fd;fd=null;if(!f.lock)return;
    if(f.lock===3){calDragEnd(f.v);return}
    var fl=f.v*F.s;flipTo(fl>.45||(F.a>70&&fl>-.3)?180:0)}
  sc.addEventListener('pointerup',end);sc.addEventListener('pointercancel',end)})();

/* 담기: 카드가 손가락을 따라 왼쪽으로 밀리고, 오른쪽에 드러난 알약이 문턱을 넘으면 색이 바뀐다. 놓으면 용수철처럼 돌아온다 */
var PK={el:null,t:0,arm:false,R:null,out:false},pkEl=$('#pk'),toastEl=$('#toast'),toastT=0;
function pkTh(){return Math.min(120,W*.34)}
function canPick(x){return !!x&&(x.k==='item'||(x.k==='place'&&!!x.p))}
function pickStart(){var el=cards[cur],x=deck[cur];if(!el)return;PK.el=el;PK.t=0;PK.arm=false;PK.R=el.getBoundingClientRect();PK.out=x.k==='item'||isMine(x.p.id);
  el.style.transition='none';pkEl.className=PK.out?'out':'';pkEl.textContent=x.k==='item'?'Remove from day':(PK.out?'Remove':'Save +');pickMove(0)}
function pickMove(t){if(!PK.el)return;t=Math.max(0,t);var th=pkTh(),s=t<th?t:th+(t-th)*.3;PK.t=t;
  PK.el.style.translate=(-s).toFixed(1)+'px 0';PK.el.style.rotate=(-s*.018).toFixed(2)+'deg';
  var k=Math.min(1,t/th),arm=t>=th;
  if(arm!==PK.arm){PK.arm=arm;pkEl.classList.toggle('arm',arm);if(arm&&navigator.vibrate)navigator.vibrate(8)}
  pkEl.style.left=(PK.R.right-s/2).toFixed(1)+'px';pkEl.style.top=(PK.R.top+PK.R.height/2).toFixed(1)+'px';
  pkEl.style.opacity=Math.min(1,k*1.4).toFixed(3);pkEl.style.transform='translate(-50%,-50%) scale('+(.6+.4*k+(arm?.06:0)).toFixed(3)+')'}
function pickEnd(fast){var el=PK.el;if(!el)return;PK.el=null;var go2=PK.arm||(fast&&PK.t>pkTh()*.45),i=cur;
  var x=deck[i],gone=go2&&mode!=='place'&&PK.out;
  if(gone){el.style.transition='translate .42s var(--ease),rotate .42s var(--ease),opacity .36s';el.style.translate=(-W*1.1).toFixed(0)+'px 0';el.style.rotate='-9deg';el.style.opacity='0'}
  else{el.style.transition='translate .6s var(--spring),rotate .6s var(--spring)';el.style.translate='0px 0';el.style.rotate='0deg'}
  pkEl.style.transition='opacity .35s,transform .5s var(--spring),background .25s';
  if(go2){pkEl.style.transform='translate(-50%,-50%) scale(1.12)';
    if(x.k==='item'){removeItem(x.day,x.j);if(navigator.vibrate)navigator.vibrate(12);toast('Removed from '+dayOf(x.day).short.slice(0,5)+(x.p?' · still in Saved':''));setTimeout(refresh,400)}
    else togglePick(x.p.id)}
  pkEl.style.opacity='0';setTimeout(function(){pkEl.style.transition='';el.style.transition='';el.style.translate='';el.style.rotate='';el.style.opacity=''},620)}
function nudgePick(){pickStart();var t0=performance.now(),th=pkTh();
  (function st(n){var k=Math.min(1,(n-t0)/260);pickMove(th*1.05*(1-Math.pow(1-k,3)));if(k<1)requestAnimationFrame(st);else setTimeout(function(){pickEnd(false)},90)})(t0)}
function toast(t){toastEl.classList.remove('ask');toastEl.textContent=t;toastEl.classList.add('on');clearTimeout(toastT);toastT=setTimeout(function(){toastEl.classList.remove('on')},1700)}
/* 담은 뒤 날을 바로 고르는 알약 */
function askDay(id){toastEl.innerHTML='<span>Saved · day</span>'+DAYS.map(function(d){return '<button class="tb" data-d="'+d.id+'">'+d.short.slice(3,5)+'</button>'}).join('');
  toastEl.classList.add('on','ask');clearTimeout(toastT);toastT=setTimeout(function(){toastEl.classList.remove('on','ask')},3600);
  toastEl.querySelectorAll('.tb').forEach(function(b){b.onclick=function(){setPlaceDay(id,b.dataset.d);refresh();toast('Added to '+dayOf(b.dataset.d).short)}})}
function refresh(){mineLabel();if(KZ.i>=0){KZ.dirty=1;return}
  if(mode==='place'){cards.forEach(function(el,i){var x=deck[i];if(x.p)el.classList.toggle('mine',isMine(x.p.id))});return}
  var c=cur;render();size();scTo(Math.min(c,deck.length-1));layout();onCur()}
function togglePick(id,quiet){var on=!isMine(id);if(on)addPlace(id);else removePlace(id);
  if(navigator.vibrate)navigator.vibrate(on?[10,40,14]:12);
  if(on&&!quiet)askDay(id);else toast(on?'Saved to '+esc(T().name):'Removed from '+T().name+' · '+tripPlaces().length+(tripPlaces().length===1?' place':' places'));
  if(mode==='place')refresh();else setTimeout(refresh,on?0:400);
  return on}

/* 큰 화면에서는 마우스를 따라 더미가 살짝 기운다 */
if(matchMedia('(hover:hover)').matches)addEventListener('pointermove',function(e){var nx=e.clientX/innerWidth-.5,ny=e.clientY/innerHeight-.5;stage.style.perspectiveOrigin=(50+nx*14)+'% '+(50+ny*10)+'%'});


/* 달력 */
var HR=54,H0=7,H1=25,DUR={bath:120,arch:60,design:60,cafe:45,food:90,night:90,move:30};
var FLY=/EZS|바젤|Basel/i,FIX={d25:[{s:14*60+50,e:16*60+30,h:'Basel → Budapest',c:'#2b4fc9'}],d28:[{s:21*60+40,e:23*60+25,h:'Budapest → Basel',c:'#2b4fc9'}]};
function tm(t){var m=String(t||'').match(/^(\d{1,2}):(\d{2})$/);return m?(+m[1])*60+(+m[2]):-1}
function hm(n){n=Math.round(n);return String(Math.floor(n/60)).padStart(2,'0')+':'+String(n%60).padStart(2,'0')}
function durOf(it){if(it.d)return it.d;var p=it.place&&P[it.place];return DUR[p?p.cat:(it.k==='free'?'cafe':'move')]||60}
function sortDay(L){return L.map(function(it,k){return{it:it,k:k,m:tm(it.t)}}).sort(function(a,b){if(a.m<0&&b.m<0)return a.k-b.k;if(a.m<0)return 1;if(b.m<0)return -1;return a.m-b.m||a.k-b.k}).map(function(a){return a.it})}
function sortAll(){var t=T();DAYS.forEach(function(d){t.days[d.id]=sortDay(t.days[d.id])})}
var calEl=$('#cal'),cG=$('#calGrid'),cS=$('#calSc'),fan=$('#fan'),cScr=$('#calScrim'),CAL={on:false,ghost:null,tap:null};
calEl.style.setProperty('--hr',HR+'px');
function evName(it){var p=it.place&&P[it.place];return it.h||(p?p.ko:'Plan')}
function evCol(it){var p=it.place&&P[it.place],c=p?p.cat:(it.k==='free'?'cafe':'move');return{c:COL[c]||'#ccc',dark:!!DARKC[c]}}
function yOf(m){return (m-H0*60)/60*HR}
function yC(m){return 'calc(var(--hr) * '+((m-H0*60)/60).toFixed(4)+')'}
function calDraw(){var t=T(),tod=new Date(),todS=tod.getFullYear()+'-'+String(tod.getMonth()+1).padStart(2,'0')+'-'+String(tod.getDate()).padStart(2,'0');
  if(!CAL.edit)$('#calName').textContent=t.name;$('#calSub').textContent='12.25 - 12.28';calTrips();
  $('#calDays').innerHTML='<span></span>'+DAYS.map(function(d){return '<div class="cal-dh'+(DATE[d.id]===todS?' today':'')+'"><b>'+d.short.slice(3,5)+'</b>'+d.short.slice(6)+'</div>'}).join('');
  $('#calFree').innerHTML='<i>No<br>time</i>'+DAYS.map(function(d){return '<div class="cal-fc" data-d="'+d.id+'">'+t.days[d.id].map(function(it,j){if(tm(it.t)>=0)return '';var c=evCol(it);
    return '<div class="chip-ev'+(c.dark?' dark':'')+'" style="--c:'+c.c+'" data-d="'+d.id+'" data-j="'+j+'">'+esc(evName(it))+'</div>'}).join('')+'</div>'}).join('');
  var g='<div class="cal-cols"><div class="cal-gut">';
  for(var h=H0;h<=H1;h++)g+='<span class="cal-h" style="top:'+yC(h*60)+'">'+String(h%24).padStart(2,'0')+':00</span>';
  g+='</div>';
  DAYS.forEach(function(d){g+='<div class="cal-col" data-d="'+d.id+'">';
    var fj={};(FIX[d.id]||[]).forEach(function(f){var j=-1;t.days[d.id].forEach(function(it,k){if(j<0&&!fj[k]&&tm(it.t)>=0&&FLY.test(it.h||''))j=k});
      var s0=j>=0?tm(t.days[d.id][j].t):f.s,e0=s0+(f.e-f.s);if(j>=0)fj[j]=1;
      g+='<div class="ev fix" style="--c:'+f.c+';top:'+yC(s0)+';height:max(22px,calc(var(--hr) * '+((e0-s0)/60).toFixed(4)+' - 2px))">'+esc(f.h)+'<small>'+hm(s0)+'-'+hm(e0)+'</small></div>'});
    t.days[d.id].forEach(function(it,j){var m=tm(it.t);if(m<0||fj[j])return;var c=evCol(it),du=durOf(it);
      g+='<div class="ev'+(c.dark?' dark':'')+'" style="--c:'+c.c+';top:'+yC(m)+';height:max(20px,calc(var(--hr) * '+(du/60).toFixed(4)+' - 2px))" data-d="'+d.id+'" data-j="'+j+'">'+esc(evName(it))+'<small>'+hm(m)+'-'+hm(m+du)+'</small><span class="rs" aria-hidden="true"></span></div>'});
    if(DATE[d.id]===todS){var nm=tod.getHours()*60+tod.getMinutes();if(nm>=H0*60)g+='<div class="nowl" style="top:'+yC(nm)+'"></div>'}
    g+='</div>'});
  cG.innerHTML=g+'</div>';CAL.ghost=null}
function calPrep(){close();sortAll();saveTR();calDraw();
  var first=99*60;DAYS.forEach(function(d){T().days[d.id].forEach(function(it){var m=tm(it.t);if(m>=0&&m<first)first=m})});
  cS.scrollTop=Math.max(0,yOf(first<99*60?first-60:9*60))}
$('#bCal').addEventListener('click',function(){calOpen()});$('#calX').addEventListener('click',function(){calClose()});
function colAt(x){var cs=cG.querySelectorAll('.cal-col'),best=null;cs.forEach(function(c){var r=c.getBoundingClientRect();if(x>=r.left&&x<r.right)best=c});
  if(!best){var r0=cs[0].getBoundingClientRect();best=x<r0.left?cs[0]:cs[cs.length-1]}return best}
function minAt(y,off){var r=cG.querySelector('.cal-col').getBoundingClientRect();var m=(y-off-r.top)/HR*60+H0*60;return Math.max(H0*60,Math.min(H1*60-15,Math.round(m/15)*15))}
function freeAt(x,y){var f=$('#calFree').getBoundingClientRect();if(y<f.top||y>f.bottom)return null;var hit=null;
  $('#calFree').querySelectorAll('.cal-fc').forEach(function(c){var r=c.getBoundingClientRect();if(x>=r.left&&x<r.right)hit=c});return hit}
/* 끌기: 마우스는 바로, 손가락은 꾹 누른 뒤 */
var DR=null;
function drStart(e){if(e.button>0)return;var ev=e.target.closest('.ev:not(.fix),.chip-ev');
  if(!ev){emptyTap(e);return}
  DR={src:ev,chip:ev.classList.contains('chip-ev'),d:ev.dataset.d,j:+ev.dataset.j,rs:!!e.target.closest('.rs'),x0:e.clientX,y0:e.clientY,x:e.clientX,y:e.clientY,live:false,id:e.pointerId,touch:e.pointerType!=='mouse'};
  if(DR.rs&&!DR.touch){lift()}
  else if(DR.touch)DR.tmr=setTimeout(lift,DR.rs?120:300)}
function lift(){if(!DR||DR.live)return;DR.live=true;if(navigator.vibrate)navigator.vibrate(12);
  var it=T().days[DR.d][DR.j];DR.it=it;DR.du=durOf(it);
  if(DR.chip){DR.src.style.opacity='.3';var c=evCol(it),el=document.createElement('div');el.className='ev lift'+(c.dark?' dark':'');el.style.setProperty('--c',c.c);
    el.style.height=Math.max(20,DR.du/60*HR-2)+'px';el.innerHTML=esc(evName(it))+'<small></small>';DR.el=el;DR.off=12;DR.m=minAt(DR.y,DR.off);colAt(DR.x).appendChild(el);el.style.top=yOf(DR.m)+'px'}
  else{DR.el=DR.src;DR.el.classList.add('lift');var r=DR.el.getBoundingClientRect();DR.off=DR.y0-r.top;DR.m=tm(it.t)}
  drMove({clientX:DR.x,clientY:DR.y});auto()}
function drLabel(){var s=DR.el.querySelector('small');if(s)s.textContent=hm(DR.m)+'-'+hm(DR.m+DR.du)}
function drMove(e){if(!DR)return;DR.x=e.clientX;DR.y=e.clientY;
  if(!DR.live){if(Math.abs(DR.x-DR.x0)+Math.abs(DR.y-DR.y0)>8){if(DR.touch){clearTimeout(DR.tmr);DR=null}else lift()}return}
  if(DR.rs){var top=parseFloat(DR.el.style.top),r=DR.el.parentNode.getBoundingClientRect(),endM=Math.round(((DR.y-r.top)/HR*60+H0*60)/15)*15;
    DR.du=Math.max(15,Math.min(H1*60-DR.m,endM-DR.m));DR.el.style.height=Math.max(20,DR.du/60*HR-2)+'px';drLabel();return}
  var fc=freeAt(DR.x,DR.y);$('#calFree').querySelectorAll('.cal-fc').forEach(function(c){c.classList.toggle('over',c===fc)});DR.el.style.opacity=fc?'.35':'';
  var col=colAt(DR.x);if(DR.el.parentNode!==col)col.appendChild(DR.el);DR.m=minAt(DR.y,DR.off);DR.el.style.top=yOf(DR.m)+'px';drLabel()}
function auto(){if(!DR||!DR.live)return;var r=cS.getBoundingClientRect(),v=0;if(DR.y<r.top+36&&DR.y>r.top-80)v=-9;else if(DR.y>r.bottom-36)v=9;
  if(v&&!DR.rs){cS.scrollTop+=v;drMove({clientX:DR.x,clientY:DR.y})}requestAnimationFrame(auto)}
function drEnd(e){if(!DR)return;var d=DR;DR=null;clearTimeout(d.tmr);
  if(!d.live){if(e.type!=='pointercancel')evPop(d.d,d.j);return}
  var t=T(),it=d.it,fc=freeAt(d.x,d.y),to=fc?fc.dataset.d:d.el.parentNode.dataset.d;
  t.days[d.d].splice(d.j,1);
  if(fc){delete it.t}else{it.t=hm(d.m);it.d=d.du}
  t.days[to].push(it);sortAll();saveTR();if(navigator.vibrate)navigator.vibrate(8);calDraw()}
cS.addEventListener('pointerdown',drStart);$('#calFree').addEventListener('pointerdown',drStart);
addEventListener('pointermove',function(e){if(DR&&e.pointerId===DR.id)drMove(e)},{passive:true});
addEventListener('pointerup',function(e){if(DR&&e.pointerId===DR.id)drEnd(e)});
addEventListener('pointercancel',function(e){if(DR&&e.pointerId===DR.id){if(DR.live)drEnd(e);else{clearTimeout(DR.tmr);DR=null}}});
calEl.addEventListener('touchmove',function(e){if(DR&&DR.live)e.preventDefault()},{passive:false});
calEl.addEventListener('contextmenu',function(e){if(e.target.closest('.ev,.chip-ev'))e.preventDefault()});
/* 빈 칸: 두 번 누르면 새 자리와 카드 묶음 */
function emptyTap(e){var col=e.target.closest('.cal-col');if(!col)return;var n=Date.now(),L=CAL.tap;
  if(e.target.closest('.ghost')){fanOpen(col.dataset.d,CAL.ghost.m);return}
  if(L&&n-L.t<360&&Math.abs(L.x-e.clientX)<30&&Math.abs(L.y-e.clientY)<30){CAL.tap=null;var r=col.getBoundingClientRect(),m=Math.floor(((e.clientY-r.top)/HR*60+H0*60)/30)*30;
    m=Math.max(H0*60,Math.min(H1*60-60,m));ghost(col,m);fanOpen(col.dataset.d,m);return}
  CAL.tap={t:n,x:e.clientX,y:e.clientY};if(CAL.ghost){CAL.ghost.el.remove();CAL.ghost=null}}
function ghost(col,m){if(CAL.ghost)CAL.ghost.el.remove();var g=document.createElement('div');g.className='ghost';g.style.top=yOf(m)+'px';g.style.height=(HR-2)+'px';g.textContent='+';col.appendChild(g);CAL.ghost={el:g,m:m,d:col.dataset.d};
  if(navigator.vibrate)navigator.vibrate(10)}
var FAN={d:'',m:0,f:''};
function fanOpen(d,m){FAN.d=d;FAN.m=m;FAN.draft='';FAN.du=60;FAN.trip=TR.cur;var pool=T().pool;FAN.f=FAN.f||(pool.length?'pool':'all');if(FAN.f==='pool'&&!pool.length)FAN.f='all';fanDraw();
  cScr.classList.add('on');void fan.offsetWidth;fan.classList.add('on');fanDeal()}
function fanClose(){fan.classList.remove('on');cScr.classList.remove('on');if(CAL.ghost){CAL.ghost.el.remove();CAL.ghost=null}}
cScr.addEventListener('click',fanClose);
function fanDraw(){var pool=T().pool,L=FAN.f==='pool'?pool.map(function(id){return P[id]}):D.places.filter(function(p){return FAN.f==='all'||p.cat===FAN.f});
  var ch=(pool.length?[{id:'pool',label:'Saved '+pool.length}]:[]).concat([{id:'all',label:'All'}]).concat(D.categories);
  fan.innerHTML='<h3>'+esc(dayOf(FAN.d).short)+' · '+hm(FAN.m)+'</h3><p class="hu">Tap a card to add it. You can drag it afterwards.</p>'+
    '<div class="fan-ch">'+ch.map(function(c){return '<button class="glass" data-f="'+c.id+'" aria-pressed="'+(c.id===FAN.f)+'">'+esc(c.label)+'</button>'}).join('')+'</div>'+
    '<div class="fan-row">'+L.map(function(p){var on=isMine(p.id);return '<button class="mc'+(DARKC[p.cat]?' dark':'')+'" style="--c:'+(COL[p.cat]||'#ccc')+'" data-p="'+esc(p.id)+'"><span class="im">'+(p.photo?'<img src="'+IMG+esc(p.photo.f)+'" alt="" loading="lazy">':art(p.id,p.cat))+'</span>'+(on?'<i>✓</i>':'')+'<b>'+esc(p.ko)+'</b><span>'+esc(CAT[p.cat]||'')+' · '+esc(p.area||'')+'</span></button>'}).join('')+'</div>'+
    '<div class="fan-free"><input id="fanT" maxlength="40" enterkeyhint="done" aria-label="Write your own" placeholder="Write your own · e.g. café with a book" value="'+esc(FAN.draft||'')+'"><select id="fanDu" aria-label="Length">'+[[30,'30 min'],[60,'1 h'],[90,'1.5 h'],[120,'2 h'],[180,'3 h']].map(function(o){return '<option value="'+o[0]+'"'+(o[0]===(FAN.du||60)?' selected':'')+'>'+o[1]+'</option>'}).join('')+'</select><button id="fanW">Add</button></div>'+
    '<div class="acts"><button class="glass" id="fanX">Close</button></div>';
  fan.querySelectorAll('.fan-ch button').forEach(function(b){b.onclick=function(){FAN.f=b.dataset.f;fanDraw();fanDeal()}});
  fan.querySelectorAll('.mc').forEach(function(b){b.onclick=function(){fanPut(b.dataset.p)}});
  $('#fanX').onclick=fanClose;
  var fw=function(){var v=$('#fanT').value.trim();if(!v){$('#fanT').focus();return}fanWrite(v,+$('#fanDu').value)};
  $('#fanW').onclick=fw;$('#fanT').oninput=function(){FAN.draft=this.value};$('#fanDu').onchange=function(){FAN.du=+this.value};
  $('#fanT').onkeydown=function(e){e.stopPropagation();if(e.key==='Escape'){fanClose();return}if(e.key==='Enter'){if(e.isComposing||e.keyCode===229)return;e.preventDefault();fw()}}}
function fanWrite(h,du){if(FAN.trip&&FAN.trip!==TR.cur){fanClose();return}FAN.draft='';T().days[FAN.d].push({k:'free',h:h,t:hm(FAN.m),d:du||60});sortAll();saveTR();if(navigator.vibrate)navigator.vibrate([10,40,14]);
  fanClose();calDraw();toast(h+' · '+dayOf(FAN.d).short.slice(0,5)+' '+hm(FAN.m))}
function fanDeal(){var cs=fan.querySelectorAll('.mc');void fan.offsetWidth;cs.forEach(function(c,i){c.style.transitionDelay=Math.min(i,10)*38+'ms';c.classList.add('in')});
  setTimeout(function(){fan.querySelectorAll('.mc').forEach(function(c){c.style.transitionDelay=''})},900)}
function fanPut(id){if(FAN.trip&&FAN.trip!==TR.cur){fanClose();return}var t=T(),p=P[id];t.pool=t.pool.filter(function(x){return x!==id});
  t.days[FAN.d].push({place:id,t:hm(FAN.m),d:DUR[p.cat]||60});sortAll();saveTR();if(navigator.vibrate)navigator.vibrate([10,40,14]);
  fanClose();calDraw();toast(esc(p.ko)+' · '+dayOf(FAN.d).short.slice(0,5)+' '+hm(FAN.m))}
/* 칸을 누르면: 카드 보기·시간 지우기·빼기 */
function evPop(d,j){var it=T().days[d][j];if(!it)return;var p=it.place&&P[it.place],ct=p?p.cat:(it.k==='free'?'cafe':'move'),m=tm(it.t),du=durOf(it),dd=dayOf(d);
  var x={k:'item',cat:ct,day:d,j:j,it:it,p:p,c:COL[ct]||'#ccc',dark:DARKC[ct],img:p&&p.photo?p.photo.f:'',id:(p?p.id:'x')+d+j};
  var h=heroHTML(x)+credit(p)+'<h2>'+esc(it.h||(p?p.ko:''))+(it.t?' · '+esc(it.t):'')+'</h2><p class="hu">'+esc(dd.short)+(p?' · '+esc(p.name):'')+(m>=0?' · '+hm(m)+' - '+hm(m+du):' · no time')+'</p>'+
    (it.p?'<p class="body">'+esc(it.p)+'</p>':'')+placeBlock(p)+
    '<div class="acts">'+(m>=0?'<button class="glass" id="epFree">Clear time</button>':'')+'<button class="glass" id="epDel">Remove from plan</button></div>';
  fanClose();show(h);wireSheet();
  $('#epDel').onclick=function(){var sn=snapTrip();removeItem(d,j);close();calDraw();undoToast('Removed from plan',sn)};
  var fr=$('#epFree');if(fr)fr.onclick=function(){delete it.t;sortAll();saveTR();close();calDraw()}}

/* 손짓 v2 */
/* 달력 2차 */
/* 달력은 지도와 같은 꼴: 카드가 오른쪽으로 뒤집히면 뒷면에 달력이 있고, 놓으면 화면 가득 커진다 */
function run(dur,f,done){if(window.RMO)dur=1;var t0=performance.now(),fin=false,id=0,to=0;
  function end(){if(fin)return;fin=true;cancelAnimationFrame(id);clearTimeout(to);f(1);if(done)done()}
  (function st(n){if(fin)return;var k=Math.min(1,(n-t0)/dur);if(k>=1){end();return}f(k);id=requestAnimationFrame(st)})(t0);
  to=setTimeout(end,dur+80);return{stop:function(){fin=true;cancelAnimationFrame(id);clearTimeout(to)}}}
function spr(c){return function(k){return 1+(c+1)*Math.pow(k-1,3)+c*Math.pow(k-1,2)}}
var CF={a:0,p:0,anim:null,g:null};
function calBox(p){if(p>=1){calEl.style.left=calEl.style.top=calEl.style.width=calEl.style.height=calEl.style.borderRadius='';return}
  var f=FB||(FB=frameBox()),q=Math.max(0,p),l=f.l*(1-q),t=f.t*(1-q),w=f.w+(innerWidth-f.w)*q,h=f.h+(innerHeight-f.h)*q;
  calEl.style.left=l.toFixed(1)+'px';calEl.style.top=t.toFixed(1)+'px';calEl.style.width=w.toFixed(1)+'px';calEl.style.height=h.toFixed(1)+'px';
  calEl.style.borderRadius=(24*(1-q)).toFixed(1)+'px'}
function setCalFlip(a){CF.a=a;stage.classList.toggle('nf',Math.abs(a)>.05);if(a===0)rpStage();var k=Math.abs(Math.sin(a*Math.PI/180)),z=(1-.08*k).toFixed(4);stage.style.transformOrigin='';stage.style.opacity='';
  if(a<90){domSet(0,1);if(CF.p){CF.p=0;calBox(0)}var dr=domRot(a);stage.style.visibility='';stage.style.transform=dr>.05?'perspective(1100px) rotateY('+dr.toFixed(2)+'deg) scale('+z+')':'';calEl.classList.remove('show');calEl.style.transform=''}
  else{stage.style.visibility='hidden';calEl.classList.add('show');CF.p=(a-90)/90;root.classList.toggle('calfull',CF.p>.999);calBox(CF.p);calEl.style.transform=Math.abs(a-180)>.05?'perspective(1600px) rotateY('+(a-180).toFixed(2)+'deg) scale('+z+')':''}}
function calFlipTo(t,done){if(CF.anim)CF.anim.stop();stage.style.transition='none';var a0=CF.a,e=function(k){return 1-Math.pow(1-k,3)};
  CF.anim=run(Math.max(240,Math.min(460,Math.abs(t-a0)*2.6)),function(k){setCalFlip(k>=1?t:a0+(t-a0)*e(k))},done)}
function calGrow(to,done){if(CF.g)CF.g.stop();var p0=CF.p,e=spr(to?.9:.4);
  if(to)root.classList.add('calfull');else root.classList.remove('calfull');
  CF.g=run(to?560:400,function(k){CF.p=k>=1?to:p0+(to-p0)*e(k);calBox(CF.p)},done)}
function calShow(){CAL.on=true;calEl.classList.add('on');sc.style.pointerEvents='none';calFlipTo(180,function(){CF.p=1;calBox(1);root.classList.add('calfull')})}
function calOpen(){if(CAL.on)return;if(F.on)flipTo(0);calPrep();FB=null;CF.p=0;calBox(0);setCalFlip(0);calShow()}
function calClose(){if(!CAL.on)return;fanClose();CAL.on=false;calEl.classList.remove('on');sortAll();saveTR();
  if(CF.g)CF.g.stop();root.classList.remove('calfull');refresh();(function(){calFlipTo(0,function(){calEl.classList.remove('show');stage.style.transform='';stage.style.visibility='';sc.style.pointerEvents=''})})()}
function calDragStart(){unpress();down=null;calPrep();FB=null;CF.p=0;calBox(0);setCalFlip(0)}
function calDragMove(dx){setCalFlip(Math.max(0,Math.min(180,dx/Math.min(innerWidth*.8,560)*180)))}
function calDragEnd(v){if(CF.a>90||v>.45){haptic();calShow()}else calFlipTo(0,function(){calEl.classList.remove('show');stage.style.transform=''})}
/* 계획 바꾸기 알약 */
function calTrips(){var act=TR.list.filter(function(t){return !t.arch}),el=$('#calTrips');el.style.display=act.length>1?'':'none';
  el.innerHTML=act.map(function(t){return '<button class="'+(t.id===TR.cur?'on':'')+'" data-id="'+t.id+'">'+esc(t.name)+'</button>'}).join('')}
/* 「+ 일정」: 여행 중이면 오늘의 다음 30분 칸, 아니면 첫날 10:00 에 카드 묶음을 열고 직접 쓰기 칸에 초점 */
$('#calAdd').addEventListener('click',function(){var n=new Date(),ds=n.getFullYear()+'-'+String(n.getMonth()+1).padStart(2,'0')+'-'+String(n.getDate()).padStart(2,'0'),d=DAYS[0].id,m=10*60;
  DAYS.forEach(function(x){if(DATE[x.id]===ds){d=x.id;m=Math.ceil((n.getHours()*60+n.getMinutes()+1)/30)*30}});m=Math.max(H0*60,Math.min(H1*60-60,m));
  fanOpen(d,m);setTimeout(function(){var i=$('#fanT');if(i)i.focus()},350)});
$('#calTrips').addEventListener('click',function(e){var b=e.target.closest('button');if(!b||b.dataset.id===TR.cur)return;
  sortAll();saveTR();TR.cur=b.dataset.id;saveTR();mineLabel();calPrep();haptic()});
/* 제목을 두 번 누르거나 꾹 누르면 계획 이름을 고친다. 바깥 이름도 같이 바뀐다 */
(function(){var h=$('#calH'),lt=0,tmr=0,armed=false;
  function edit(){if(CAL.edit)return;CAL.edit=true;var t=T(),b=$('#calName'),i=document.createElement('input');
    i.className='cal-name-in';i.value=t.name;i.setAttribute('enterkeyhint','done');i.setAttribute('aria-label','Plan name');b.style.display='none';h.insertBefore(i,b);i.focus();i.select();
    function done(ok){if(!CAL.edit)return;CAL.edit=false;var v=i.value.trim();if(ok&&v&&v!==t.name){t.name=v;saveTR();mineLabel();toast('Renamed')}
      if(i.parentNode)i.remove();b.style.display='';calDraw()}
    i.addEventListener('keydown',function(e){if(e.key==='Enter'){e.preventDefault();done(true)}else if(e.key==='Escape'){e.preventDefault();done(false)}});
    i.addEventListener('blur',function(){done(true)})}
  h.addEventListener('dblclick',function(e){if(!e.target.closest('input'))edit()});
  h.addEventListener('touchstart',function(e){if(CAL.edit||e.touches.length>1)return;armed=false;clearTimeout(tmr);
    tmr=setTimeout(function(){armed=true;h.classList.add('hold')},480)},{passive:true});
  h.addEventListener('touchmove',function(){clearTimeout(tmr);armed=false;h.classList.remove('hold')},{passive:true});
  h.addEventListener('touchend',function(e){clearTimeout(tmr);h.classList.remove('hold');if(CAL.edit)return;if(CAL.pull){armed=false;return}var n=Date.now(),dbl=n-lt<380;lt=n;
    if(armed||dbl){armed=false;lt=0;e.preventDefault();haptic();edit()}})})();
/* 두 손가락으로 벌리고 오므리면 시간 칸이 커지고 작아진다. 손가락 사이 시각은 제자리에. 하루 전체가 한 화면에 드는 데서 한 시간이 화면 반쯤 되는 데까지 */
(function(){var HMAX=300;function lo(){return Math.max(14,(cS.clientHeight-40)/18)}
  try{var v=+localStorage.getItem('bp2-hr');if(v>=14&&v<=HMAX){HR=v;calEl.style.setProperty('--hr',HR+'px')}}catch(e){}
  var Z=null,raf=0,want=0;
  function mid(t){return{y:(t[0].clientY+t[1].clientY)/2,d:Math.hypot(t[0].clientX-t[1].clientX,t[0].clientY-t[1].clientY)}}
  function apply(){raf=0;if(!Z)return;HR=want;calEl.style.setProperty('--hr',HR.toFixed(2)+'px');cS.scrollTop=Z.c0+yOf(Z.fm)-Z.my}
  cS.addEventListener('touchstart',function(e){if(e.touches.length===2){var col=cG.querySelector('.cal-col');if(!col)return;var m=mid(e.touches),r=col.getBoundingClientRect(),sr=cS.getBoundingClientRect();
      if(DR){clearTimeout(DR.tmr);var live=DR.live;DR=null;if(live)calDraw()}CAL.tap=null;
      Z={d0:Math.max(30,m.d),h0:HR,fm:(m.y-r.top)/HR*60+H0*60,c0:r.top-sr.top+cS.scrollTop,my:m.y-sr.top,top:sr.top,lo:lo()};e.preventDefault()}
    else if(e.touches.length>2)Z=null},{passive:false});
  cS.addEventListener('touchmove',function(e){if(!Z||e.touches.length!==2)return;e.preventDefault();var m=mid(e.touches),h=Z.h0*Math.pow(m.d/Z.d0,1.7);
    if(h<Z.lo)h=Z.lo-(Z.lo-h)*.18;if(h>HMAX)h=HMAX+(h-HMAX)*.18;h=Math.max(Z.lo*.8,Math.min(HMAX*1.12,h));
    want=h;Z.my=m.y-Z.top;if(!raf)raf=requestAnimationFrame(apply)},{passive:false});
  function end(e){if(!Z||e.touches.length>=2)return;var z=Z;Z=null;if(raf){cancelAnimationFrame(raf);raf=0}
    var t=Math.max(z.lo,Math.min(HMAX,HR));if(Math.abs(t-HR)>.5){var h0=HR,fm=z.fm,my=z.my,c0=z.c0;
      run(320,function(k){var e2=1-Math.pow(1-k,3);HR=h0+(t-h0)*e2;calEl.style.setProperty('--hr',HR.toFixed(2)+'px');cS.scrollTop=c0+yOf(fm)-my},function(){try{localStorage.setItem('bp2-hr',HR.toFixed(1))}catch(_){}})}
    else try{localStorage.setItem('bp2-hr',HR.toFixed(1))}catch(_){}}
  cS.addEventListener('touchend',end);cS.addEventListener('touchcancel',end)})();
/* 되돌리기 */
function snapTrip(){var t=T();return{id:t.id,s:JSON.stringify(t)}}
function undoToast(msg,sn){toastEl.innerHTML='<span>'+esc(msg)+'</span><button class="tb">Undo</button>';
  toastEl.classList.add('on','ask');clearTimeout(toastT);toastT=setTimeout(function(){toastEl.classList.remove('on','ask')},4500);
  toastEl.querySelector('.tb').onclick=function(){var t=TR.list.filter(function(x){return x.id===sn.id})[0];if(!t)return;var o=JSON.parse(sn.s);
    Object.keys(o).forEach(function(k){if(k!=='name'&&k!=='rev')t[k]=o[k]});saveTR();haptic();toast('Undone');if(CAL.on)calDraw();refresh()}}
/* 세네카(집사)의 일정: 같은 폴더의 plan.json(공개 저장소, 클라우드 Claude가 고침)을 「세네카의 일정」(id 'cloud') 여행으로 받는다.
   rev 가 기기에 받은 판보다 크면 그 여행의 날짜별 일정을 통째로 새 여행 객체로 바꾼다(모양이 하나라도 틀리면 아무것도 바꾸지 않는다).
   바로 전 판은 'bp2-cloud-prev' 에 남기고, 알림의 「되돌리기」로 어느 여행을 보고 있든 살린다. 보관한 상태는 그대로 둔다.
   지운 세네카 여행은 'bp2-cloud-rev' 보다 새 판이 올 때만 다시 생긴다. 다른 탭이 저장한 목록은 먼저 받아들인다. */
var SNK={who:'Seneca',name:"Seneca's plan",ready:'Your plan is ready',fixed:'I have adjusted your plan',view:'View',undo:'Undo',undone:'Restored',stale:'A newer version has arrived, so nothing was undone',off:'Lock screen alerts stopped. Turn them on again in Settings'};
TRBASE=trSnap(TR.list);var SN_NAMES=['Claude 일정','Claude plan','세네카의 일정',"Seneca's plan"],PUSHOFF=false;
function trSync(){try{var s=JSON.parse(localStorage.getItem('bp2-trips')||'null');if(!s||!s.list||!s.list.length)return false;
    s.list.forEach(function(t){t.days=t.days||{};DAYS.forEach(function(d){t.days[d.id]=(t.days[d.id]||[]).filter(function(it){return !it.place||P[it.place]})});t.pool=(t.pool||[]).filter(function(id){return P[id]})});
    var ok=function(id){return s.list.some(function(t){return t.id===id&&!t.arch})},a=s.list.filter(function(t){return !t.arch})[0]||s.list[0];
    TR.list=s.list;TR.n=s.n;TR.cur=ok(TR.cur)?TR.cur:ok(s.cur)?s.cur:a.id;TRBASE=trSnap(TR.list);REV++;return true}catch(e){return false}}
function editStop(){DR=null;if(fan.classList.contains('on'))fanClose();if(sheet.classList.contains('on')){if(sin.querySelector('.trow'))openTrips();else close()}}
addEventListener('storage',function(e){if(e.key!=='bp2-trips'||!e.newValue)return;if(trSync()){editStop();if(CAL.on)calDraw();mineLabel();refresh()}});
/* 「직전 판」: 세네카의 일정과 바로 전 판을 맞바꾼다. 메뉴와 알림의 「되돌리기」가 같은 함수를 쓴다 */
function cloudSwap(){var t=TR.list.filter(function(x){return x.id==='cloud'})[0],o=null;try{o=JSON.parse(localStorage.getItem('bp2-cloud-prev')||'null')}catch(e){}
  if(!t||!o||!o.days)return false;var keep=JSON.stringify(t);
  t.days={};DAYS.forEach(function(d){t.days[d.id]=o.days[d.id]||[]});t.pool=o.pool||[];
  if(!saveTR())return false;try{localStorage.setItem('bp2-cloud-prev',keep)}catch(e){}
  if(t.id===TR.cur){if(CAL.on)calDraw();refresh()}return true}
function cleanIt(it){if(!it||typeof it!=='object')return null;var o={};
  if(typeof it.h==='string'&&it.h)o.h=it.h.slice(0,80);if(typeof it.p==='string'&&it.p)o.p=it.p.slice(0,400);
  if(typeof it.t==='string'&&/^([01]\d|2[0-3]):[0-5]\d$/.test(it.t))o.t=it.t;
  if(it.place!=null){if(typeof it.place!=='string'||!P[it.place])return null;o.place=it.place}
  if(typeof it.d==='number'&&it.d>=5&&it.d<=1440)o.d=Math.round(it.d);if(it.k==='free')o.k='free';
  return o.h||o.place?o:null}
function cloudPull(){if(!window.fetch)return;
  fetch('../budapest/plan.json?r='+Date.now(),{cache:'no-store'}).then(function(r){return r.ok?r.json():null}).then(function(j){
    if(!j||typeof j!=='object'||!j.days||typeof j.days!=='object'||!(j.rev>0))return;
    var nd={},drop=0;for(var i=0;i<DAYS.length;i++){var L=j.days[DAYS[i].id];if(!Array.isArray(L))return;var V=L.map(cleanIt).filter(Boolean);drop+=L.length-V.length;nd[DAYS[i].id]=sortDay(V)}
    /* 옛 화면이 모르는 장소를 빼고 받은 판은, 그 장소를 아는 새 화면이 같은 rev 로 한 번 다시 받는다 */
    var dk=(localStorage.getItem('bp2-cloud-drop')||'').split(':'),lost=+dk[0]===j.rev?+dk[1]:Infinity;
    var pool=Array.isArray(j.pool)?j.pool.filter(function(id){return typeof id==='string'&&P[id]}):[];
    trSync();
    var t=TR.list.filter(function(x){return x.id==='cloud'})[0],fresh=!t,seen=+(localStorage.getItem('bp2-cloud-rev')||0);
    if(t&&(t.rev||0)>seen)try{localStorage.setItem('bp2-cloud-rev',String(t.rev));seen=t.rev}catch(e){}
    if(t&&SN_NAMES.indexOf(t.name)>=0&&t.name!==SNK.name){t.name=SNK.name;saveTR();mineLabel()}
    var again=!!t&&t.rev===j.rev&&drop<lost;
    if(t?(t.rev||0)>=j.rev&&!again:seen>=j.rev)return;
    var nt=emptyTrip('cloud',t?t.name:SNK.name);nt.arch=t?!!t.arch:false;nt.rev=j.rev;nt.days=nd;nt.pool=pool;
    var at=t?TR.list.indexOf(t):-1;if(t)TR.list[at]=nt;else TR.list.unshift(nt);
    if(!saveTR()){if(t)TR.list[TR.list.indexOf(nt)]=t;else TR.list.splice(TR.list.indexOf(nt),1);return}
    try{localStorage.setItem('bp2-cloud-drop',j.rev+':'+drop)}catch(e){}
    var sn=t&&!again?{rev:j.rev}:null;if(sn)try{localStorage.setItem('bp2-cloud-prev',JSON.stringify(t))}catch(e){sn=null}
    if(TR.cur==='cloud')editStop();
    try{localStorage.setItem('bp2-cloud-rev',String(j.rev))}catch(e){}
    var msg=SNK.who+' · '+(fresh?SNK.ready:(typeof j.note==='string'&&j.note?j.note.slice(0,120):SNK.fixed));
    if(TR.cur==='cloud'){if(CAL.on)calDraw();refresh()}else mineLabel();cloudToast(msg,sn)
  }).catch(function(){});
  fetch('../budapest/push-status.json?r='+Date.now(),{cache:'no-store'}).then(function(r){return r.ok?r.json():null}).then(function(st){
    PUSHOFF=!!(st&&st.ok===false);if(!PUSHOFF||!st.at||localStorage.getItem('bp2-push-warn')===st.at)return;
    setTimeout(function(){if(document.hidden||localStorage.getItem('bp2-push-warn')===st.at)return;try{localStorage.setItem('bp2-push-warn',st.at)}catch(e){}cloudToast(SNK.who+' · '+SNK.off,null,true)},6500)}).catch(function(){})}
/* 알림은 6초 머문다. 「보기」는 세네카의 일정으로(달력이 열려 있으면 달력 안에서 바꾼다), 「되돌리기」는 바로 전 판으로 */
function cloudToast(msg,sn,noView){var t=TR.list.filter(function(x){return x.id==='cloud'})[0],b='';
  if(!noView&&t&&!t.arch&&TR.cur!=='cloud')b+='<button class="tb" data-a="v">'+SNK.view+'</button>';
  if(sn)b+='<button class="tb" data-a="u">'+SNK.undo+'</button>';
  toastEl.innerHTML='<span>'+esc(msg)+'</span>'+b;toastEl.classList.add('on','ask');
  toastEl.querySelectorAll('.tb').forEach(function(x){x.onclick=function(){toastEl.classList.remove('on','ask');
    if(x.dataset.a==='v'){fanClose();FAN.draft='';if(CAL.on){sortAll();saveTR();TR.cur='cloud';saveTR();mineLabel();calPrep();haptic()}else switchTrip('cloud');return}
    trSync();var c=TR.list.filter(function(y){return y.id==='cloud'})[0];if(!c||c.rev!==sn.rev){toast(SNK.stale);return}
    if(cloudSwap()){haptic();toast(SNK.undone)}}});
  clearTimeout(toastT);toastT=setTimeout(function(){toastEl.classList.remove('on','ask')},6000)}
setTimeout(cloudPull,1800);
document.addEventListener('visibilitychange',function(){if(!document.hidden)cloudPull()});
/* 잠금화면 알림을 눌러 이미 열린 창으로 돌아오면 서비스 워커가 알려 준다 */
if(navigator.serviceWorker)navigator.serviceWorker.addEventListener('message',function(e){if(e.data&&e.data.t==='via-pull')cloudPull()});
if(/[?&]t=1\b/.test(location.search))window.__via={pull:cloudPull,sw:switchTrip,fan:function(d,m){FAN.d=d;FAN.m=m;fanOpen(d,m)},cal:function(){return CAL.on},toast:function(){return toastEl.textContent},tr:function(){return TR},save:saveTR,draw:calDraw,menu:openTrips,pop:evPop};
/* 잠금화면 알림(웹 푸시): 홈 화면 아이콘으로 연 앱에서만 켤 수 있다. 구독 글자를 GitHub Secrets PUSH_SUB 에 넣으면
   클라우드 Claude 가 plan.json 을 고칠 때 .github/workflows/claude-plan.yml 이 알림을 보낸다 */
var VAPID='BDnd4KHzHAsb1Yt3KoC4Z9QTo6R6RUocxfrvjSZmzSZW45upT9vekDbcpjuoI4PtDm677jNgIlPKVOStEJfKGBo';
function u8(k){var s=atob(k.replace(/-/g,'+').replace(/_/g,'/')+'='.repeat((4-k.length%4)%4)),a=new Uint8Array(s.length);for(var i=0;i<s.length;i++)a[i]=s.charCodeAt(i);return a}
function pushMount(){var b=$('#pushB'),s=$('#pushS'),ta=$('#pushT');if(!b)return;
  var sa=navigator.standalone||matchMedia('(display-mode: standalone)').matches;
  if(!('serviceWorker' in navigator)||!('PushManager' in window)||!window.Notification){b.disabled=true;s.textContent=sa?'This device does not support web alerts':'Open VIA from the Home Screen icon to turn this on';return}
  function show(sub,fresh){var j=JSON.stringify(sub);ta.value=j;ta.hidden=false;b.textContent=PUSHOFF&&!fresh?'Turn on again':'Copy subscription';s.textContent=PUSHOFF&&!fresh?SNK.off:'On · copy this into GitHub Secrets PUSH_SUB';
    if(PUSHOFF&&!fresh){b.onclick=function(){s.textContent='Renewing…';sub.unsubscribe().then(on,on)};return}
    b.onclick=function(){(navigator.clipboard?navigator.clipboard.writeText(j):Promise.reject()).then(function(){toast('Copied')},function(){ta.focus();ta.select();toast('Press and hold the text to copy')})}}
  navigator.serviceWorker.ready.then(function(r){return r.pushManager.getSubscription()}).then(function(x){if(x)show(x)}).catch(function(){});
  function on(){s.textContent='Asking for permission…';
    Notification.requestPermission().then(function(p){if(p!=='granted')throw new Error('Alerts are off. Turn them on in iPhone Settings › Notifications');return navigator.serviceWorker.ready})
    .then(function(r){return r.pushManager.subscribe({userVisibleOnly:true,applicationServerKey:u8(VAPID)}).then(function(sub){r.showNotification('VIA Budapest',{body:'Alerts are on',icon:'icon-180.png'});return sub})})
    .then(function(x){show(x,true)}).catch(function(e){s.textContent=String(e&&e.message||e)})}
  b.onclick=on}
/* 세 손가락 이상으로 오므리면 달력·지도를 닫는다 */
(function(){var P3=null;
  function spread(t){var x=0,y=0,n=t.length,i;for(i=0;i<n;i++){x+=t[i].clientX;y+=t[i].clientY}x/=n;y/=n;var d=0;for(i=0;i<n;i++)d+=Math.hypot(t[i].clientX-x,t[i].clientY-y);return d/n}
  function target(){return CAL.on?'cal':(F.on?'map':'')}
  document.addEventListener('touchstart',function(e){if(e.touches.length>=3&&target()){P3={d0:spread(e.touches),k:1,w:target()};DR=null;e.preventDefault()}},{passive:false});
  document.addEventListener('touchmove',function(e){if(!P3)return;e.preventDefault();if(e.touches.length<3)return;var k=Math.max(.45,Math.min(1.08,spread(e.touches)/P3.d0));P3.k=k;
    if(P3.w==='cal'){CF.p=Math.max(0,Math.min(1,1-(1-k)/.5));calBox(CF.p);return}var el=mf;el.style.transition='none';el.style.transform='scale('+k.toFixed(3)+')';el.style.borderRadius=((1-Math.min(1,k))*60).toFixed(1)+'px'},{passive:false});
  function end(e){if(!P3||(e.touches&&e.touches.length>=3))return;var w=P3.w,k=P3.k;P3=null;var el=w==='cal'?calEl:mf;
    if(w==='cal'){if(k<.82){haptic();calClose()}else calGrow(1);return}
    if(k<.82){haptic();if(w==='cal'){calClose()}else{el.style.transition='';el.style.borderRadius='';flipTo(0)}}
    else{el.style.transition='transform .5s var(--spring),border-radius .4s';el.style.transform=w==='cal'?'':'';el.style.borderRadius='';setTimeout(function(){el.style.transition=''},520)}}
  document.addEventListener('touchend',end);document.addEventListener('touchcancel',end);
  document.addEventListener('gesturestart',function(e){if(target())e.preventDefault()})})();
/* 달력 끌어내려 닫기 */
(function(){var D=null;
  calEl.addEventListener('touchstart',function(e){var inSc=cS.contains(e.target);if(!CAL.on||CAL.edit||e.touches.length!==1||(inSc&&cS.scrollTop>1)||e.target.closest('input')||sheet.classList.contains('on'))return;
    var t=e.touches[0];D={x:t.clientX,y:t.clientY,t:performance.now(),on:false,dy:0,ly:t.clientY,lt:performance.now(),v:0,sc:inSc}},{passive:true});
  calEl.addEventListener('touchmove',function(e){if(!D)return;if(e.touches.length!==1){D=null;return}var t=e.touches[0],dx=t.clientX-D.x,dy=t.clientY-D.y;
    if(!D.on){if(Math.abs(dx)>10&&Math.abs(dx)>dy){D=null;return}if(D.sc&&(dy<-3||(DR&&DR.live))){D=null;return}if(dy<8)return;if(DR){clearTimeout(DR.tmr);DR=null}D.on=true;CAL.pull=true;if(CF.g)CF.g.stop();$('#calH').classList.remove('hold')}
    e.preventDefault();var n=performance.now();D.v=(t.clientY-D.ly)/Math.max(1,n-D.lt);D.ly=t.clientY;D.lt=n;D.dy=Math.max(0,dy);
    CF.p=Math.max(0,1-D.dy/(innerHeight*.75));calBox(CF.p)},{passive:false});
  function end(e){if(!D)return;var d=D;D=null;if(!d.on)return;if(e&&e.cancelable)e.preventDefault();CAL.pull=false;
    if(d.dy>110||d.v>.5){haptic();calClose()}else calGrow(1)}
  calEl.addEventListener('touchend',end,{passive:false});calEl.addEventListener('touchcancel',end)})();
/* 홈 3차 */
/* 당겨서 새로고침은 어디서도 일어나지 않게: 첫 움직임에서 그 방향으로 굴러갈 칸이 없으면 막는다 */
(function(){var G=null;
  function canScroll(el,dy){for(;el&&el.nodeType===1&&el!==document.body;el=el.parentElement){var o=getComputedStyle(el).overflowY;
      if((o==='auto'||o==='scroll')&&el.scrollHeight>el.clientHeight+1){if(dy>0?el.scrollTop>0:el.scrollTop+el.clientHeight<el.scrollHeight-1)return true}}return false}
  document.addEventListener('touchstart',function(e){G=e.touches.length===1?{x:e.touches[0].clientX,y:e.touches[0].clientY,t:e.target,k:0}:null},{passive:true,capture:true});
  document.addEventListener('touchmove',function(e){if(!G||e.touches.length!==1)return;var t=e.touches[0],dx=t.clientX-G.x,dy=t.clientY-G.y;
    if(!G.k){if(!dx&&!dy)return;G.k=Math.abs(dx)>Math.abs(dy)?2:(canScroll(G.t,dy)?2:1)}
    if(G.k===1&&e.cancelable)e.preventDefault()},{passive:false,capture:true});
  document.addEventListener('touchend',function(){G=null},{passive:true,capture:true})})();

/* 힘주어 휙 넘기면 맨 처음이나 맨 끝 카드까지 가속해서 간다 */
(function(){var S=null;
  sc.addEventListener('touchstart',function(e){S=e.touches.length===1?{y0:e.touches[0].clientY,x0:e.touches[0].clientX,pts:[{y:e.touches[0].clientY,t:performance.now()}]}:null},{passive:true});
  sc.addEventListener('touchmove',function(e){if(!S)return;if(e.touches.length!==1){S=null;return}var n=performance.now();S.pts.push({y:e.touches[0].clientY,x:e.touches[0].clientX,t:n});if(S.pts.length>8)S.pts.shift()},{passive:true});
  sc.addEventListener('touchend',function(e){var s0=S;S=null;if(!s0||F.on||F.a||CAL.on||LP.armed||LP.done||s0.pts.length<3)return;
    var L=s0.pts[s0.pts.length-1],k=s0.pts.length-1;while(k>0&&L.t-s0.pts[k-1].t<90)k--;var A=s0.pts[k],dt=L.t-A.t;if(dt<12)return;
    var v=(L.y-A.y)/dt,ty=L.y-s0.y0,tx=(L.x||s0.x0)-s0.x0;if(TWO||Math.abs(v)<4||Math.abs(ty)<50||Math.abs(tx)>Math.abs(ty)*.6)return;
    var to=v<0?deck.length-1:0;if(Math.abs(to-cur)<3)return;haptic();flingTo(to,Math.abs(v))},{passive:true});
  window.flingTo=flingTo;
  function flingTo(i,v0){var from=sc.scrollTop,to=slotY(i),D0=to-from,dur=Math.max(460,Math.min(950,Math.abs(D0)*.32)),m0=Math.sign(D0)*Math.min(Math.abs(D0)*1.2,v0*dur*.9);
    sc.style.overflowY='hidden';sc.style.scrollSnapType='none';
    run(dur,function(k){var k2=k*k,k3=k2*k;sc.scrollTop=from+(k3-2*k2+k)*m0+(-2*k3+3*k2)*D0},function(){sc.scrollTop=to;GOI=i;layout();sc.style.overflowY='';sc.style.scrollSnapType='';haptic()})}})();

/* 여행 다이얼: 좌우나 위아래로 훑어 돌리고, 놓으면 그 여행으로 바뀐다. 가볍게 누르면 여행 목록 */
var DL={o:0,drag:false,anim:null};
function dialList(){return TR.list.filter(function(t){return !t.arch})}
function dialDraw(){if(!DL)return;var L=dialList(),i=Math.max(0,L.findIndex(function(t){return t.id===TR.cur})),box=$('#dlIn');if(!box)return;
  box.innerHTML=L.map(function(t){return '<span class="dl-it">'+esc(t.name)+'</span>'}).join('');if(!DL.drag){if(DL.anim)DL.anim.stop();DL.o=i}dialPaint()}
var DS={s:null,raf:0,lt:0},DISC=document.documentElement.classList.contains('disc');
/* 람스 원판: 다이얼 자리에 반쯤 드러난 납작한 원판. 손가락으로 밀면 원판이 그만큼 돈다(가장자리 속도 = 손가락 속도) */
var DK={st:40,R:130,rl:100};
addEventListener('resize',function(){if(DISC&&typeof DL!=='undefined'&&DL)discPaint()});
function discPaint(){var el=document.getElementById('tripB');if(!el)return;var L=dialList(),key=L.map(function(t){return t.name}).join('|');
  if(!el._f||el._k!==key){el._k=key;var old=el.querySelector('.dk');if(old)old.remove();var w=document.createElement('div');w.className='dk';
    w.innerHTML='<div class="dk-face"><i class="dk-tk"></i><i class="dk-tm"></i>'+L.map(function(t,i){return '<span class="dk-lb" style="transform:translate(-50%,-50%) rotate('+(i*DK.st)+'deg) translateY(-'+DK.rl+'px)">'+esc(t.name)+'</span>'}).join('')+'</div><i class="dk-bl"></i><i class="dk-bl2"></i><i class="dk-pt"></i>';
    el.appendChild(w);el._f=w.querySelector('.dk-face');el._lb=[].slice.call(w.querySelectorAll('.dk-lb'))}
  el._f.style.transform='rotate('+(-DL.o*DK.st).toFixed(2)+'deg)';
  /* 원판이 화면 아래 끝(주소창 바로 위)에서 다 흐려져 사라지도록, 다이얼 위 끝부터 화면 끝까지의 길이를 잰다 */
  var dk=el.closest('.dock'),hh=Math.round((dk?dk.getBoundingClientRect().bottom:innerHeight)-el.getBoundingClientRect().top)+(window.DOC?110:0);if(hh>20&&hh!==el._h){el._h=hh;el.querySelector('.dk').style.setProperty('--dkh',hh+'px')}
  el._lb.forEach(function(s,k){var d=Math.abs(k-DL.o);s.style.opacity=Math.max(0,1-d*.62).toFixed(3);s.classList.toggle('on',d<.5)})}
function dialDeck(){if(!DL||mode==='place')return;var L=dialList();if(L.length<2)return;
  if(!DL.drag&&DS.s==null)return;
  if(DS.s==null){if(SPIN.run){SPIN.run.stop();SPIN.run=null}DS.s=Math.max(0,L.findIndex(function(t){return t.id===TR.cur}))}
  if(!DS.raf){DS.lt=performance.now();DS.raf=requestAnimationFrame(dsStep)}}
function dsStep(n){DS.raf=0;if(DS.s==null)return;var L=dialList(),nn=L.length,dt=Math.min(50,Math.max(1,n-DS.lt));DS.lt=n;
  var t=DL.o;DS.s+=(t-DS.s)*(1-Math.exp(-dt/150));var done=!DL.drag&&Math.abs(t-DS.s)<.004;if(done)DS.s=t;
  var r=Math.max(0,Math.min(nn-1,Math.round(DS.s))),g=Math.max(-.5,Math.min(.5,DS.s-r));
  if(L[r]&&L[r].id!==TR.cur){TR.cur=L[r].id;saveTR();mineLabel();render();size();var i=mode==='plan'?nowIndex():0;scTo(i)}
  if(done){DS.s=null;SPIN.dl=0;SPIN.on=0;layout();return}
  SPIN.dl=1;SPIN.on=1;SPIN.ph=0;SPIN.dir=g>=0?1:-1;SPIN.k=Math.min(1,Math.abs(g)*1.7);layout();DS.raf=requestAnimationFrame(dsStep)}
function dialPaint(){if(!DL)return;if(DISC){discPaint();dialDeck();return}var its=document.querySelectorAll('#dlIn .dl-it');
  its.forEach(function(el,k){var d=k-DL.o,a=d*64,r=a*Math.PI/180;if(Math.abs(a)>89||(!DL.drag&&Math.abs(d)>.5)){el.style.opacity='0';return}
    var c=Math.cos(r);el.style.opacity=Math.pow(Math.max(0,c),3).toFixed(3);
    el.style.transform='translate(-50%,-50%) translateX('+(Math.sin(r)*96).toFixed(1)+'px) scale('+(.55+.45*c).toFixed(3)+','+(.85+.15*c).toFixed(3)+')';
    var bl=Math.abs(d)>.3?'blur('+Math.min(1.4,Math.abs(d)*1.1).toFixed(2)+'px)':'none';if(el._b!==bl){el.style.filter=bl;el._b=bl}});
  var tk=$('#dlTk');if(!tk)return;if(!tk._n){tk._n=41;var h='';for(var j=0;j<41;j++)h+='<i></i>';tk.innerHTML=h}
  var ti=tk.children,n=ti.length,w=tk.offsetWidth/2||61,sh=DL.o*5;
  for(var j=0;j<n;j++){var u=((j-sh)%n+n)%n-(n-1)/2,th=u/((n-1)/2)*Math.PI/2,c2=Math.cos(th),iM=(j%5===0);
    if(ti[j]._m!==iM){ti[j].className=iM?'M':'';ti[j]._m=iM}
    ti[j].style.transform='translateX('+(Math.sin(th)*w).toFixed(2)+'px) scale('+Math.max(.25,c2).toFixed(3)+','+(.45+.55*c2).toFixed(3)+')';ti[j].style.opacity=(Math.pow(Math.max(0,c2),1.6)*(iM?.7:.38)).toFixed(3)}
  dialDeck()}
(function(){var el=$('#tripB'),P0=null;
  el.addEventListener('pointerdown',function(e){if(DL.anim)DL.anim.stop();el.setPointerCapture(e.pointerId);P0={x:e.clientX,y:e.clientY,o:DL.o,ax:0,moved:false,lv:0,lx:e.clientX,ly:e.clientY,lt:performance.now(),last:Math.round(DL.o)};DL.drag=true;el.classList.add('drag')});
  el.addEventListener('pointermove',function(e){if(!P0)return;var dx=e.clientX-P0.x,dy=e.clientY-P0.y;if(!P0.moved){if(Math.hypot(dx,dy)<6)return;P0.moved=true;P0.ax=Math.abs(dx)>=Math.abs(dy)?1:2}
    if(DISC&&P0.ax===2){dkDrag(dy);return}
    var d=P0.ax===1?dx:dy,n=dialList().length,o=P0.o-d/(DISC?DK.R*DK.st*Math.PI/180:40);if(o<0)o=o*.3;if(o>n-1)o=n-1+(o-n+1)*.3;var b=Math.floor(o),t=o-b;DL.o=b+(t<.5?4*t*t*t:1-4*Math.pow(1-t,3));
    var t=performance.now(),dd=P0.ax===1?e.clientX-P0.lx:e.clientY-P0.ly;P0.lv=dd/Math.max(1,t-P0.lt);P0.lx=e.clientX;P0.ly=e.clientY;P0.lt=t;
    var r=Math.round(o);if(r!==P0.last){P0.last=r;haptic(7)}dialPaint()});
  function up(e){if(!P0)return;var p0=P0;P0=null;el.classList.remove('drag');
    if(DISC&&p0.moved&&p0.ax===2){DL.drag=false;dkRelease();return}
    if(!p0.moved){DL.drag=false;openTrips();return}
    var L=dialList(),tgt=Math.max(0,Math.min(L.length-1,Math.round(DL.o-p0.lv*5))),o0=DL.o,e2=spr(1.7);haptic(10);
    DL.anim=run(Math.abs(tgt-o0)<.02?60:300,function(k){DL.o=o0+(tgt-o0)*e2(k);dialPaint()},function(){DL.drag=false;DL.o=tgt;dialPaint();var t=L[tgt],ci=L.findIndex(function(q){return q.id===TR.cur});if(t&&t.id!==TR.cur&&mode==='place'){sortAll();saveTR();switchTrip(t.id,tgt>ci?1:-1)}})}
  el.addEventListener('pointerup',up);el.addEventListener('pointercancel',up);
  el.addEventListener('keydown',function(e){var L=dialList(),i=L.findIndex(function(t){return t.id===TR.cur});
    if(e.key==='ArrowRight'||e.key==='ArrowDown'){e.preventDefault();e.stopPropagation();if(L[i+1])switchTrip(L[i+1].id)}
    else if(e.key==='ArrowLeft'||e.key==='ArrowUp'){e.preventDefault();e.stopPropagation();if(L[i-1])switchTrip(L[i-1].id)}
    else if(e.key==='Enter'){openTrips()}})})();
dialDraw();

/* 애플식 슬라이더 */
function slider(el,o){if(!el)return;var v=o.v;
  el.innerHTML='<span class="a s">A</span><span class="tr"><span class="fi"></span><span class="kn"></span></span><span class="a l">A</span>';
  var tr=el.querySelector('.tr'),fi=el.querySelector('.fi'),kn=el.querySelector('.kn');
  function paint(){var k=(v-o.min)/(o.max-o.min);fi.style.width=(k*100)+'%';kn.style.left=(k*100)+'%'}
  function at(x){var r=tr.getBoundingClientRect(),k=Math.max(0,Math.min(1,(x-r.left)/r.width)),n=o.min+k*(o.max-o.min);return Math.round(n/o.step)*o.step}
  var on=false,lastT=0;
  el.addEventListener('pointerdown',function(e){on=true;el.setPointerCapture(e.pointerId);el.classList.add('drag');v=at(e.clientX);paint();o.on(v)});
  el.addEventListener('pointermove',function(e){if(!on)return;var n=at(e.clientX);if(n!==v){v=n;paint();o.on(v);var t=performance.now();if(navigator.vibrate&&t-lastT>60){lastT=t;try{navigator.vibrate(4)}catch(_){}}}});
  function up(){if(!on)return;on=false;el.classList.remove('drag');haptic();if(o.done)o.done(v)}
  el.addEventListener('pointerup',up);el.addEventListener('pointercancel',up);paint()}
function fsMount(el){slider(el,{min:.8,max:1.5,step:.02,v:RS.fs||1,on:function(v){RS.fs=+v.toFixed(2);document.querySelectorAll('.rd').forEach(function(r){r.style.setProperty('--rs',RS.fs)})},done:function(){saveRS()}})}

/* 화면 색 */
function setTheme(t,quiet){var m=THM.filter(function(x){return x.t===t})[0]||THM[0];root.dataset.theme=m.t;$('#tc').content=(m.t==='cobalt'||m.t==='dark')?'#000000':m.c;
  if(!quiet)try{localStorage.setItem('bp2-theme',m.t)}catch(e){}}
function tswMount(el){if(!el)return;var n=THM.length;
  el.innerHTML='<span class="th"></span>'+THM.map(function(x){return '<button data-t="'+x.t+'" aria-pressed="'+(root.dataset.theme===x.t)+'"><i style="--sw:'+x.c+'"></i>'+x.n+'</button>'}).join('');
  var th=el.querySelector('.th'),bs=el.querySelectorAll('button');
  function idx(){var i=THM.findIndex(function(x){return x.t===root.dataset.theme});return i<0?0:i}
  function put(i,px){var w=(el.clientWidth-8)/n;th.style.transform='translateX('+(px!=null?px:i*w)+'px)'+(px!=null?' scale(1.05)':'')}
  function mark(i){bs.forEach(function(b,k){b.setAttribute('aria-pressed',k===i)})}
  put(idx());var D=null;
  el.addEventListener('pointerdown',function(e){el.setPointerCapture(e.pointerId);var r=el.getBoundingClientRect(),w=(r.width-8)/n;D={x:e.clientX,r:r,w:w,moved:false,start:idx(),cur:idx(),grab:Math.floor((e.clientX-r.left-4)/w)===idx()}});
  el.addEventListener('pointermove',function(e){if(!D)return;if(!D.moved&&Math.abs(e.clientX-D.x)<5)return;
    if(!D.moved){D.moved=true;if(D.grab)el.classList.add('drag')}
    if(D.grab){var px=Math.max(0,Math.min(D.w*(n-1),D.start*D.w+(e.clientX-D.x)));put(0,px);var i=Math.round(px/D.w)}
    else var i=Math.max(0,Math.min(n-1,Math.floor((e.clientX-D.r.left-4)/D.w)));
    if(i!==D.cur){D.cur=i;mark(i);setTheme(THM[i].t);if(navigator.vibrate)try{navigator.vibrate(5)}catch(_){}}});
  function up(e){if(!D)return;var d=D;D=null;el.classList.remove('drag');
    var i=d.moved?d.cur:Math.max(0,Math.min(n-1,Math.floor((e.clientX-d.r.left-4)/d.w)));mark(i);setTheme(THM[i].t);put(i);haptic()}
  el.addEventListener('pointerup',up);el.addEventListener('pointercancel',up)}

/* 책장 3D: 가운데 책만 책등, 왼쪽은 앞표지·오른쪽은 뒤표지가 가운데를 보고 멀수록 흐려진다.
   가운데 책등을 누르면 책이 앞으로 돌며 커지고 표지가 젖혀 열리며 그 쪽에서 글 판이 튀어 나온다 */
var RFC=[['#87a8bb','#17120f'],['#d5b487','#17120f'],['#bc403e','#17120f'],['#c3d2d7','#17120f'],['#7a8a66','#17120f'],['#fcf4b5','#17120f'],['#a38aa7','#17120f'],['#ecdfce','#17120f'],['#8da8a3','#17120f'],['#daa685','#17120f'],['#b3b4af','#17120f'],['#66886f','#17120f'],['#c2b39e','#17120f'],['#a4a1c0','#17120f']];
var BK={o:0,els:[],built:false,open:-1,pr:0,pc:0,busy:false,anim:null,last:-1,W:240,H:370,T:56,O:150,S:40,step:72};
var rflow=$('#rflow'),rfSt=$('#rfSt'),rb=$('#rb'),rbIn=$('#rbIn');
/* 책장 5차: 천으로 싼 얇은 양장. 글자는 BKD의 윤곽선이라 글꼴을 받지 않는다. 책등 312 x 두께, 표지 206 x 312 */
function bkWd(w,x,y,s){var h='',L=w[2];if(w[1])h+='<path d="'+w[1]+'"/>';for(var j=0;j<L.length;j+=2)h+='<path transform="translate('+L[j+1]+')" d="'+BKD.g[L[j]]+'"/>';return '<g transform="translate('+x.toFixed(2)+' '+y.toFixed(2)+') scale('+s.toFixed(4)+')">'+h+'</g>'}
function bkLn(ws,sz,max){var s=sz/200,sp=BKD.sp[0]*s;function cut(m){var R=[],l=[],w=0;ws.forEach(function(a){var n=a[0]*s;if(l.length&&w+sp+n>m){R.push([l,w]);l=[];w=0}w+=(l.length?sp:0)+n;l.push(a)});if(l.length)R.push([l,w]);return R}
  var R=cut(max),n=R.length,m=max;while(n>1&&m>40&&cut(m-3).length===n)m-=3;return n>1?cut(m):R}/* 줄 수를 지키며 줄 길이를 고르게 */
function bkTx(R,sz,x,y,lh,mid){var s=sz/200,sp=BKD.sp[0]*s,h='';R.forEach(function(r,k){var X=mid?x-r[1]/2:x;r[0].forEach(function(w){h+=bkWd(w,X,y+k*lh,s);X+=w[0]*s+sp})});return h}
function bkThk(){var ms=RD.ch.map(mins),lo=Math.min.apply(0,ms),hi=Math.max.apply(0,ms);return ms.map(function(m){return 20+8*(m-lo)/Math.max(1,hi-lo)})}
function bkSvg(w,h,b){return v7img('<svg viewBox="0 0 '+w+' '+h.toFixed(2)+'" fill="#17120f">'+b+'</svg>')}
function spine(i,t){var b=BKD.b[i],u=t/24,sz=(BKD.ko?11.4:12.2)*u,s=b.s.slice(0,b.e?b.n-1:b.n).concat(b.e?[b.e]:[]),R=bkLn(b.t,sz,999),q=s.length?bkLn(s,sz,999):[],wd=BKD.num[i],A=BKD.a[i],ns=.055*u,ph,pw,y0,h,L=176-wd[0]*ns,w=R[0][1];
  if(w>L){sz*=L/w;R=bkLn(b.t,sz,999);w=R[0][1]}
  y0=t/2+sz*.34;h=bkTx(R,sz,12,y0,sz);if(q.length&&w+sz*.8+q[0][1]<=L)h+=bkTx(q,sz,12+w+sz*.8,y0,sz);
  h+=bkWd(wd,197-wd[0]*ns/2,t/2+3.6*u,ns);
  ph=Math.min(t*.84,96/A[1]);pw=ph*A[1];
  return bkSvg(312,t,h)+'<img class="eg" alt="" src="data:image/webp;base64,'+A[0]+'" style="right:'+(6/3.12).toFixed(2)+'%;width:'+(pw/3.12).toFixed(2)+'%;height:'+(ph/t*100).toFixed(1)+'%;top:'+((1-ph/t)*50).toFixed(1)+'%">'}
function cover(i){var b=BKD.b[i],z=BKD.ko?21:23,T=bkLn(b.t,z,158),S=b.s.length?bkLn(b.s,BKD.ko?11:13,150):[],y=52,h=bkTx(T,z,108,y,z*1.14,1),m=BKD.m,s=.046,g=BKD.sp[0]*s,w=(m[0][0]+m[1][0])*s+g;
  h+=bkTx(S,BKD.ko?11:13,108,y+T.length*z*1.14+8,BKD.ko?16:16,1);h+=bkWd(m[0],108-w/2,288,s)+bkWd(m[1],108-w/2+m[0][0]*s+g,288,s);return bkSvg(206,312,h)}
function rfBuild(){if(BK.built)return;BK.built=true;
  var TH=bkThk();rfSt.innerHTML=RD.ch.map(function(c,i){var k=RFC[i%RFC.length];
    return '<div class="bk" data-i="'+i+'"><div class="bx" style="--c:'+k[0]+';--fc:'+k[1]+'">'+
      '<div class="fc b wv"></div><div class="fc e"></div><div class="fc tp"></div><div class="fc un"></div><div class="fc p"><div class="pg"><small>Ch. '+(i+1)+' · about '+mins(c)+' min</small><h4>'+esc(c.t)+'</h4>'+c.ps.filter(function(x){return !/^### /.test(x)}).slice(0,3).map(function(x){return '<p>'+esc(x.length>220?x.slice(0,220):x)+'</p>'}).join('')+'</div></div>'+
      '<div class="fc f"><i class="o wv">'+cover(i)+'</i><i class="n"></i></div>'+
      '<button class="fc s wv" aria-label="Ch. '+(i+1)+' '+esc(c.t)+', about '+mins(c)+' min"><span class="bkp">'+spine(i,TH[i])+'<span class="no"></span></span></button></div></div>'}).join('');
  BK.els=[].slice.call(rfSt.querySelectorAll('.bk'));rfSt.style.setProperty('--wv',getComputedStyle(rfSt.querySelector('.fc.s.wv'),'::before').backgroundImage);bkGesture();
  addEventListener('resize',function(){if(!rflow.classList.contains('on'))return;var a=innerWidth>innerHeight,t=a!==BK.ls;rfMeasure();if(t&&BK.open<0&&BK.ii>=1)bkFan()})}
/* 화면을 돌리면 가운데 책은 제자리에 있고 양옆 책이 모였다가 펼쳐진다 */
function bkFan(){if(BK.fa1)BK.fa1.stop();var e=spr(.35);BK.fan=.25;bkPaint();BK.fa1=run(900,function(k){k=Math.max(0,(k-.12)/.88);BK.fan=.25+.75*e(k);bkPaint()},function(){BK.fan=1;BK.fa1=null;bkPaint()})}
/* 책장 6차: 책을 세워 좌우로 넘긴다. 가운데 책은 책등, 왼쪽으로 넘어간 책은 앞표지, 오른쪽에서 올 책은 뒤표지가 돌아 보인다. 두께는 읽는 시간 */
function rfMeasure(){var r=rfSt.getBoundingClientRect(),ls=innerWidth>innerHeight,H=2*Math.round((ls?Math.min(r.height*.62,innerHeight*.49,r.width*.3,430):Math.min(r.height*.5,innerHeight*.42,r.width*.8,400))/2),W=2*Math.round(H*.33),k=H/312,th=bkThk();
  BK.H=H;BK.W=W;BK.Ts=th.map(function(t){return Math.round(t*k)});BK.T=Math.round(25*k);if(BK.ii==null)BK.ii=1;if(!BK.ie)BK.ie=spr(1.05);BK.gap=11*k;BK.sS=1;BK.sZ=1;BK.zx=0;BK.zy=0;BK.pz=BK.pz||0;BK.hw=r.width/2;BK.ls=ls;if(BK.fan==null)BK.fan=1;BK.P=1900;BK.gap=ls?Math.max(60,56*k):44*k;BK.st=W/2+BK.gap+W*.12;BK.PS=H*3.4;BK.hh=r.height/2;BK.fy=H/2;if(!BK.u||(!BK.anim&&!BK.dg&&BK.open<0))bkSet(Math.round(BK.o));
  rfSt.style.setProperty('--H',H+'px');rfSt.style.setProperty('--W',W+'px');BK.els.forEach(function(el,i){if(i!==BK.fi)el.firstChild.style.setProperty('--T',BK.Ts[i]+'px')});bkPaint()}
function bkSs(t){t=Math.max(0,Math.min(1,t));return t*t*(3-2*t)}
/* 시안 4: 책은 모두 같은 크기로 곧게 선다. u는 0 책등 … 1 표지 정면 */
function bkSet(i){i=Math.max(0,Math.min(BK.els.length-1,i));BK.o=i;BK.rf=null;bkTilt(0)}
/* 책장의 책은 모두 책등을 앞으로 하고 나란히 선다(90도). 고른 책만 돌아 표지를 보인다. 옆면이 보이는 것은 카메라 하나의 원근 때문이다: 왼쪽 책은 앞표지, 오른쪽 책은 뒤표지 */
function bkTilt(gx){BK.u=[];BK.A=BK.els.map(function(_,i){var k=Math.max(0,1-Math.abs(i-BK.o)),e=k*.5+k*k*(3-2*k)*.5;BK.u[i]=k;return 90+(12-gx*15-90)*e})}
/* 책이 바닥에서 차지하는 네모만큼 자리를 준다. 그래서 돌아가는 동안에도 책끼리 뚫고 지나가지 않는다. 가장 앞으로 나온 모서리는 늘 z=0 */
function bkLay(ui){var W=BK.W,g=BK.gap+(1-Math.min(1,BK.fan))*26,x=0,R=Math.PI/180;
  BK.S=BK.els.map(function(_,i){var T=BK.Ts[i],ry=90+(BK.A[i]-90)*ui,s=Math.abs(Math.sin(ry*R)),c=Math.abs(Math.cos(ry*R)),hx=(W*c+T*s)/2,q={ry:ry,hx:hx,z:-(W*s+T*c)/2};
    if(i)x+=g;q.m=x+hx;x+=hx*2;return q});return BK.S}
/* 줄 위의 자리: 책 번호(실수) <-> 가로 좌표 */
function bkRef(o){var S=BK.S,n=S.length;if(o<=0)return S[0].m+o*40;if(o>=n-1)return S[n-1].m+(o-n+1)*40;var a=Math.floor(o);return S[a].m+(S[a+1].m-S[a].m)*(o-a)}
function bkPaint(){var W=BK.W,H=BK.H,TS=BK.Ts,op=BK.open,n=BK.els.length,o=BK.o;if(!n||!W||!BK.u)return;if(op<0&&BK.fi>=0)bkWipe();
  var gk=op>=0?Math.max(0,1-BK.pr*3):1;bkTilt(GY.x*gk);
  /* 카메라: 책보다 조금 위. 폰을 기울이면 눈이 움직인다 */
  var S=bkLay(BK.ii<1&&!BK.outing?bkE((BK.ii-.56)/.44):1),rf=bkRef(o),fst=-1,ex=GY.x*H*.45*gk,ey=-H*(.74+GY.y*.4*gk),gl=bkGL(),D=[],R=Math.PI/180;BK.eye=[ex,ey];
  BK.els.forEach(function(el,i){var Q=S[i],bx=el.firstChild,T=TS[i],x=Q.m-rf,y=0,z=Q.z,ry=Q.ry,sc=1,sy1=1,fz=1,cv=0,bz=0,P=BK.PS,px=ex,py=ey;Q.x=x;
    var off=Math.abs(x)-Q.hx>BK.hw*1.6+60&&i!==op;
    if(!off&&fst<0)fst=i;
    if(i===op){var A=BK.pr,B=BK.pc,Z=BK.pz,A1=Math.max(0,Math.min(1,A)),Tf=Math.max(.8,T*(1-.985*bkSs((Z-.45)/.55))),Tl=BK.fa?Math.max(.3,Math.min(Tf-.3,Tf*BK.fa)):0,zs=Tf/2-Tl;/* 줄에서 앞으로 나와 가운데로 떠오르고, 표지가 열리며 읽는 쪽이 된다. 닫을 때는 되돌린다 */
      ry=Q.ry*(1-A1);sc=1+(BK.sS-1)*B;sc+=(BK.sZ-sc)*Z;cv=180*B;
      var rr=ry*R,hw=W/2*sc,cx=x*(1-A),cz=z*(1-A)+40*A,sx=BK.zx*Z,sy=BK.zy*Z,sz=(40-hw)*(1-B),tx=sx+hw*Math.cos(rr),tz=sz-hw*Math.sin(rr);
      sy1=sc*(1+((PB.H+2*PB.R)/(H*BK.sZ)-1)*Z);P+=(BK.P-P)*A1;px*=1-A1;py*=1-A1;
      x=cx*(1-B)+tx*B;y=sy;z=cz*(1-B)+tz*B-zs*B*Z;bkOpenFaces(bx,Tf,Tl,zs,cv,A,B,Z,x,y,z,sc,sy1,Math.cos(rr))}
    else if(op>=0)fz=Math.max(0,1-BK.pr*1.4);
    if(BK.ii<1){/* 입장: 왼쪽 책부터 차례로 내려와 꽂히고, 다 꽂히면 고른 책이 돌아선다 */var rk=Math.min(i-Math.max(0,fst),14),kk=BK.outing?Math.max(0,Math.min(1,(BK.ii-rk*.02)/.72)):Math.max(0,Math.min(1,(BK.ii-rk*(BK.ls?.018:.034))/.36)),u=1-kk*kk*(3-2*kk);
      if(BK.outing){y+=260*u;fz*=Math.min(1,kk*2.2)}else{var bo=1-bkB(kk);y-=(innerHeight*.7+160)*bo;bz=3*bo;fz*=Math.min(1,kk*6)}}
    if(gl&&i!==op){if(!off&&fz>0)D.push({i:i,x:x,y:y,z:z,ry:ry,rz:bz,a:fz});if(el._v!==0){el.style.visibility='hidden';el._v=0}return}
    if(off){if(el._v!==0){el.style.visibility='hidden';el._v=0}return}if(el._v!==1){el.style.visibility='';el._v=1}
    if(i!==op){var s=Math.sin(ry*R),c=Math.cos(ry*R),f=(ex-x)*s+(P-z)*c,vs=(f>T/2?' vf':f<-T/2?' vb':'')+' vt';if(bx._vs!==vs){bx._vs=vs;bx.className='bx'+vs}}else bx._vs=null;
    var pe=P.toFixed(1)+'px',po=(BK.hw+px).toFixed(2)+'px '+(BK.hh+py).toFixed(2)+'px';if(el._pe!==pe){el.style.webkitPerspective=el.style.perspective=pe;el._pe=pe}if(el._po!==po){el.style.webkitPerspectiveOrigin=el.style.perspectiveOrigin=po;el._po=po}
    bx.style.transform='translate3d('+x.toFixed(2)+'px,'+y.toFixed(2)+'px,'+z.toFixed(2)+'px) rotateZ('+bz.toFixed(2)+'deg) scale3d('+sc.toFixed(5)+','+sy1.toFixed(5)+',1) rotateY('+ry.toFixed(2)+'deg)';
    var op1=fz.toFixed(3);if(el._o!==op1){el.style.opacity=op1;el._o=op1}
    var zi=String(i===op?200:100+Math.round(BK.u[i]*20));if(el._z!==zi){el.style.zIndex=zi;el._z=zi}});
  if(gl)bkDraw(gl,D,ex,ey);
  bkTint(Math.max(0,Math.min(n-1,o)),n);var r=Math.max(0,Math.min(n-1,Math.round(o)));if(r!==BK.last){if(BK.last>=0)haptic(5);BK.last=r}}
function bkShade(Z,tx,ty,sx,sy){var b=BK.shb,e=bkSh.style;if(Z>=1||!BG){BK.sh=null;e.display='';e.opacity=bkSs((Z-.3)/.7).toFixed(3);e.transform='translate('+tx.toFixed(1)+'px,'+ty.toFixed(1)+'px) scale('+sx.toFixed(4)+','+sy.toFixed(4)+')';return}
  if(e.display==='none'||!b){e.display='';BK.shb=b={x:bkSh.offsetLeft+bkSh.offsetWidth/2,y:bkSh.offsetTop+bkSh.offsetHeight/2,w:bkSh.offsetWidth/2,h:bkSh.offsetHeight/2}}e.display='none';var a=bkSs((Z-.3)/.7);
  BK.sh=a>0?{x:b.x+tx,y:b.y+ty+rflow.getBoundingClientRect().top,w:b.w*sx,h:b.h*sy,s:sy,a:a}:null}
/* ---- 입체 책 */
var BG=null;
function bkGL(){if(BG!==null)return BG;BG=false;var c=document.createElement('canvas'),g=c.getContext('webgl2',{alpha:true,antialias:true,premultipliedAlpha:true});if(!g)return BG;
  c.id='bkG';c.setAttribute('aria-hidden','true');rfSt.insertBefore(c,rfSt.firstChild);
  c.addEventListener('webglcontextlost',function(e){e.preventDefault();if(BG)BG.dead=true});
  c.addEventListener('webglcontextrestored',function(){bkGLset(BG);bkPaint()});
  BG={c:c,g:g,B:[],q:[]};if(!bkGLset(BG)){c.remove();BG=false}return BG}
function bkGLset(X){var g=X.g;X.dead=false;X.B=[];X.q=[];X.key='';
  function pr(v,f){var p=g.createProgram();[[g.VERTEX_SHADER,v],[g.FRAGMENT_SHADER,f]].forEach(function(a){var s=g.createShader(a[0]);g.shaderSource(s,'#version 300 es\nprecision highp float;\n'+a[1]);g.compileShader(s);if(!g.getShaderParameter(s,g.COMPILE_STATUS))console.error(g.getShaderInfoLog(s));g.attachShader(p,s)});g.bindAttribLocation(p,0,'p');g.bindAttribLocation(p,1,'m');g.bindAttribLocation(p,2,'k');g.linkProgram(p);if(!g.getProgramParameter(p,g.LINK_STATUS))return null;
    var u={};for(var i=0,n=g.getProgramParameter(p,g.ACTIVE_UNIFORMS);i<n;i++){var a=g.getActiveUniform(p,i).name;u[a]=g.getUniformLocation(p,a)}return {p:p,u:u}}
  /* 좌표는 CSS와 같다: x 오른쪽, y 아래, z 앞. 눈은 (E.x,E.y,P)에 있고 z=0인 면은 화면에 제 크기로 놓인다 */
  var cam='uniform vec3 E;uniform vec4 V;vec4 cam(vec3 w){float d=E.z-w.z,q=d/E.z,f=E.z*5.,n=E.z*.15;vec2 s=V.xy*q+E.xy*q+(w.xy-E.xy);return vec4(s.x*2./V.z-q,q-s.y*2./V.w,(d*(f+n)-2.*f*n)/(f-n)/E.z,q);}\n';
  X.bk=pr('in vec3 p;in vec3 m;in float k;uniform vec3 O;uniform vec4 R;uniform vec3 D;'+cam+'out vec2 t;out vec3 l;out vec3 w;out vec3 N;flat out int K;vec3 ro(vec3 a){a=vec3(a.x*R.x+a.z*R.y,a.y,a.z*R.x-a.x*R.y);return vec3(a.x*R.z-a.y*R.w,a.x*R.w+a.y*R.z,a.z);}\nvoid main(){l=p;K=int(k+.5);N=ro(m);w=ro(p)+O;t=K==2?vec2(p.z/D.z+.5,p.y/D.y+.5):vec2(p.x/D.x+.5,p.y/D.y+.5);gl_Position=cam(w);}',
    'in vec2 t;in vec3 l;in vec3 w;in vec3 N;flat in int K;uniform sampler2D F,S,B;uniform vec3 C;uniform vec3 D;uniform float a;out vec4 o;\nvoid main(){vec3 c;float ao=1.;if(K==0)c=texture(F,t).rgb;else if(K==1)c=texture(B,t).rgb;else if(K==2)c=texture(S,t).rgb;else if(K==3)c=C*1.03;else if(K==5)c=C*.72;else{float h=D.z*.5-D.z*.02,e=h-abs(l.z);float r=l.z*2.6,fw=clamp(1.6-fwidth(r)*1.1,0.,1.);c=vec3(.955,.925,.85)*(1.-.09*fw*(.5+.5*sin(r))*(.7+.3*sin(l.z*7.3)));ao=mix(.62,1.,smoothstep(0.,3.,e));}\n'+
    'vec3 n=normalize(N);float s=.64+.36*clamp(dot(n,normalize(vec3(.2,-.5,.84)))/.84,0.,1.15);ao*=1.-.3*abs(n.x)*smoothstep(0.,1.,-w.z/D.x);o=vec4(min(c*s*ao,1.)*a,a);}');
  X.sh=pr('in vec3 p;in vec3 m;in float k;uniform vec3 O;uniform vec4 R;uniform vec3 D;'+cam+'out vec2 q;void main(){vec3 a=vec3(p.x*(D.x*.5+34.),D.y*.5,p.z*(D.z*.5+34.));q=a.xz;gl_Position=cam(vec3(a.x*R.x+a.z*R.y,a.y,a.z*R.x-a.x*R.y)+O);}',
    'in vec2 q;uniform vec3 D;uniform float a;out vec4 o;void main(){vec2 d=abs(q)-D.xz*.5;float r=length(max(d,0.))+min(max(d.x,d.y),0.);o=vec4(0.,0.,0.,a*pow(1.-smoothstep(-6.,30.,r),1.7));}');
  var fv='uniform vec2 V;out vec2 s;void main(){vec2 c=vec2(gl_VertexID==1?3.:-1.,gl_VertexID==2?3.:-1.);s=vec2(c.x*.5+.5,.5-c.y*.5)*V;gl_Position=vec4(c,0.,1.);}';
  X.bl=pr(fv,'in vec2 s;uniform vec2 V;uniform vec2 d;uniform vec4 A;uniform sampler2D F;out vec4 o;void main(){float r=A.w*smoothstep(A.y,A.z,abs(s.x-A.x));vec2 t=vec2(s.x,V.y-s.y)/V;vec4 c=vec4(0.);float w=0.;for(int i=-8;i<=8;i++){float q=float(i)/8.,k=exp(-2.*q*q);c+=k*texture(F,t+d*q*r/V);w+=k;}o=c/w;}');
  X.bs=pr(fv,'in vec2 s;uniform vec4 Q;uniform vec2 a;out vec4 o;float e(float x){float t=tanh(1.2*x);return t;}void main(){vec2 p=s-Q.xy;float g=a.y*1.414;vec2 u=vec2(e((p.x+Q.z)/g)-e((p.x-Q.z)/g),e((p.y+Q.w)/g)-e((p.y-Q.w)/g))*.5;o=vec4(0.,0.,0.,a.x*u.x*u.y);}');
  X.ev=g.createVertexArray();X.T=null;
  if(!X.bk||!X.sh||!X.bl||!X.bs)return false;
  X.qv=g.createVertexArray();g.bindVertexArray(X.qv);g.bindBuffer(g.ARRAY_BUFFER,g.createBuffer());g.bufferData(g.ARRAY_BUFFER,new Float32Array([-1,0,-1,1,0,-1,-1,0,1,-1,0,1,1,0,-1,1,0,1]),g.STATIC_DRAW);g.enableVertexAttribArray(0);g.vertexAttribPointer(0,3,g.FLOAT,false,0,0);
  X.an=g.getExtension('EXT_texture_filter_anisotropic');g.enable(g.BLEND);g.blendFunc(g.ONE,g.ONE_MINUS_SRC_ALPHA);return true}
/* 판의 두께와 종이가 들어간 깊이: 실제 양장 비례(판 약 2.5mm, 띠 약 3mm)보다 조금 도톰하게 */
function bkMesh(X,W,H,T){var g=X.g,b=Math.max(2,H*.0105),e=Math.max(2.4,H*.014),v=[],N=[[-1,0,0],[1,0,0],[0,-1,0],[0,1,0],[0,0,-1],[0,0,1]];
  function box(x0,x1,y0,y1,z0,z1,K){[[[x0,y0,z0],[x0,y1,z0],[x0,y0,z1],[x0,y1,z1]],[[x1,y0,z0],[x1,y1,z0],[x1,y0,z1],[x1,y1,z1]],[[x0,y0,z0],[x1,y0,z0],[x0,y0,z1],[x1,y0,z1]],[[x0,y1,z0],[x1,y1,z0],[x0,y1,z1],[x1,y1,z1]],[[x0,y0,z0],[x1,y0,z0],[x0,y1,z0],[x1,y1,z0]],[[x0,y0,z1],[x1,y0,z1],[x0,y1,z1],[x1,y1,z1]]].forEach(function(q,i){if(K[i]==null)return;[0,1,2,2,1,3].forEach(function(j){v.push.apply(v,q[j].concat(N[i],K[i]))})})}
  var x=W/2,y=H/2,z=T/2;
  box(-x,-x+b,-y,y,-z,z,[2,5,3,3,1,0]);/* 책등판 */box(-x+b,x,-y,y,z-b,z,[null,3,3,3,5,0]);/* 앞표지판 */box(-x+b,x,-y,y,-z,-z+b,[null,3,3,3,1,5]);/* 뒤표지판 */
  box(-x+b,x-e,-y+e,y-e,-z+b,z-b,[null,4,4,4,null,null]);/* 종이 뭉치 */
  var a=g.createVertexArray(),f=g.createBuffer();g.bindVertexArray(a);g.bindBuffer(g.ARRAY_BUFFER,f);g.bufferData(g.ARRAY_BUFFER,new Float32Array(v),g.STATIC_DRAW);[[0,3,0],[1,3,12],[2,1,24]].forEach(function(q){g.enableVertexAttribArray(q[0]);g.vertexAttribPointer(q[0],q[1],g.FLOAT,false,28,q[2])});return {a:a,f:f,n:v.length/7}}
function bkImg(s,w,h){return new Promise(function(ok){var m=new Image();m.onload=function(){ok(m)};m.onerror=function(){ok(null)};if(w&&/^data:image\/svg/.test(s))s=s.replace('%3Csvg%20','%3Csvg%20width%3D%22'+Math.round(w)+'%22%20height%3D%22'+Math.round(h)+'%22%20');m.src=s})}
function bkTex(X,c,old){var g=X.g,t=old||g.createTexture();g.bindTexture(g.TEXTURE_2D,t);g.pixelStorei(g.UNPACK_FLIP_Y_WEBGL,false);g.texImage2D(g.TEXTURE_2D,0,g.RGBA,g.RGBA,g.UNSIGNED_BYTE,c);g.generateMipmap(g.TEXTURE_2D);g.texParameteri(g.TEXTURE_2D,g.TEXTURE_MIN_FILTER,g.LINEAR_MIPMAP_LINEAR);g.texParameteri(g.TEXTURE_2D,g.TEXTURE_WRAP_S,g.CLAMP_TO_EDGE);g.texParameteri(g.TEXTURE_2D,g.TEXTURE_WRAP_T,g.CLAMP_TO_EDGE);if(X.an)g.texParameterf(g.TEXTURE_2D,X.an.TEXTURE_MAX_ANISOTROPY_EXT,8);return t}
function bkFace(w,h,k,col,f){var c=document.createElement('canvas'),g;c.width=Math.max(1,Math.round(w*k));c.height=Math.round(h*k);g=c.getContext('2d');g.scale(c.width/w,c.height/h);g.fillStyle=col;g.fillRect(0,0,w,h);if(f)f(g);return c}
function bkGrad(g,w,h,S,rv){var q=rv?g.createLinearGradient(w,0,0,0):g.createLinearGradient(0,0,w,0);S.forEach(function(s){q.addColorStop(s[0],s[1])});g.fillStyle=q;g.fillRect(0,0,w,h)}
var BKH=[[0,'rgba(0,0,0,.1)'],[.014,'rgba(255,255,255,.12)'],[.034,'rgba(255,255,255,0)'],[.0341,'rgba(0,0,0,0)'],[.048,'rgba(0,0,0,.2)'],[.058,'rgba(0,0,0,.1)'],[.0581,'rgba(0,0,0,.08)'],[.066,'rgba(255,255,255,0)'],[.072,'rgba(255,255,255,.2)'],[.095,'rgba(255,255,255,0)'],[1,'rgba(255,255,255,0)']];
/* 면 그림: 천 무늬 + 글자 + 제본 홈. 책 한 권씩, 가운데 책부터 */
function bkBake(X,i){var el=BK.els[i],W=BK.W,H=BK.H,T=BK.Ts[i],k=Math.min(3,devicePixelRatio||1)*(BK.H<260?1.25:1),dn=el.classList.contains('done'),col=el.firstChild.style.getPropertyValue('--c').trim(),b=el.querySelector('.bkp'),eg=b.querySelector('.eg'),key=X.key;
  if(!X.wv)X.wv=bkImg((/url\(["']?([^"')]+)/.exec(rfSt.style.getPropertyValue('--wv'))||[])[1]||'').then(function(m){if(!m)return null;/* 사파리는 그림으로 만든 무늬를 외부 그림으로 보고 WebGL에 못 올리게 막는다: 캔버스에 옮겨 쓴다 */var c=document.createElement('canvas');c.width=m.width;c.height=m.height;c.getContext('2d').drawImage(m,0,0);return c});
  return Promise.all([X.wv,bkImg(el.querySelector('.fc.f>.o img').src,W*k,H*k),bkImg(b.querySelector('.v7').src,H*k,T*k),eg?bkImg(eg.src):null]).then(function(m){if(X.key!==key||X.dead)return;
    function wv(g,w,h){if(!m[0])return;var p=g.createPattern(m[0],'repeat');g.save();g.scale(47/m[0].width,47/m[0].height);g.fillStyle=p;g.fillRect(0,0,w*m[0].width/47,h*m[0].height/47);g.restore()}
    var f=bkFace(W,H,k,col,function(g){wv(g,W,H);if(m[1])g.drawImage(m[1],0,0,W,H);bkGrad(g,W,H,BKH)}),r=bkFace(W,H,k,col,function(g){wv(g,W,H);bkGrad(g,W,H,BKH)}),
      s=bkFace(T,H,k,col,function(g){g.save();g.translate(T,0);g.rotate(Math.PI/2);if(m[2])g.drawImage(m[2],0,0,H,T);if(m[3]){var y=eg.style,w=parseFloat(y.width)/100*H;g.drawImage(m[3],H-parseFloat(y.right)/100*H-w,parseFloat(y.top)/100*T,w,parseFloat(y.height)/100*T)}
        if(dn){g.fillStyle='#17120f';g.beginPath();g.arc(H*.66+2,T/2,2,0,7);g.fill()}g.restore();wv(g,T,H);bkGrad(g,T,H,[[0,'rgba(0,0,0,.2)'],[.08,'rgba(0,0,0,.08)'],[.3,'rgba(0,0,0,0)'],[.45,'rgba(255,255,255,0)'],[.7,'rgba(255,255,255,.07)'],[.93,'rgba(255,255,255,.1)'],[1,'rgba(255,255,255,.2)']])});
    var o=X.B[i]||(X.B[i]={});o.F=bkTex(X,f,o.F);o.R=bkTex(X,r,o.R);o.S=bkTex(X,s,o.S);o.dn=dn;o.ok=true})}
function bkSync(X){var k=[BK.W,BK.H,BK.Ts.join(),Math.min(3,devicePixelRatio||1)].join('|');
  if(X.key!==k){X.key=k;BK.els.forEach(function(el,i){var o=X.B[i]||(X.B[i]={}),q=bkMesh(X,BK.W,BK.H,BK.Ts[i]),c=el.firstChild.style.getPropertyValue('--c').trim();if(o.M){X.g.deleteVertexArray(o.M.a);X.g.deleteBuffer(o.M.f)}o.M=q;o.C=[1,3,5].map(function(j){return parseInt(c.substr(j,2),16)/255});
      if(!o.F){var one=bkFace(1,1,1,c);o.F=bkTex(X,one);o.R=bkTex(X,one);o.S=bkTex(X,one)}});
    X.q=BK.els.map(function(_,i){return i}).sort(function(a,b){return Math.abs(a-BK.o)-Math.abs(b-BK.o)})}
  BK.els.forEach(function(el,i){var o=X.B[i];if(o.ok&&o.dn!==el.classList.contains('done')&&X.q.indexOf(i)<0)X.q.push(i)});
  if(X.q.length&&!X.w){X.w=true;(function nx(){if(X.dead||!X.q.length){X.w=false;return}bkBake(X,X.q.shift()).catch(function(e){console.warn('책 그림',e&&e.message)}).then(function(){if(!BK.anim&&!BK.dg&&!BK.inA)bkPaint();setTimeout(nx,0)})})()}}
function bkDraw(X,D,ex,ey){if(X.dead)return;bkSync(X);var g=X.g,c=X.c,k=Math.min(3,devicePixelRatio||1),r=rfSt.getBoundingClientRect(),vw=r.width,vh=innerHeight,top=-Math.round(r.top),dk=/dark|cobalt/.test(document.documentElement.getAttribute('data-theme')||'');
  if(X.vw!==vw||X.vh!==vh||X.k!==k||X.top!==top){X.vw=vw;X.vh=vh;X.k=k;X.top=top;c.width=Math.round(vw*k);c.height=Math.round(vh*k);c.style.cssText='position:absolute;left:0;top:'+top+'px;width:'+vw+'px;height:'+vh+'px;pointer-events:none;z-index:50'}
  g.viewport(0,0,c.width,c.height);g.clearColor(0,0,0,0);g.depthMask(true);g.clear(g.COLOR_BUFFER_BIT|g.DEPTH_BUFFER_BIT);
  function each(P,sh){g.useProgram(P.p);g.uniform3f(P.u.E,ex,ey,BK.PS);g.uniform4f(P.u.V,BK.hw,BK.hh-top,vw,vh);
    D.forEach(function(d){var o=X.B[d.i],a=d.ry*Math.PI/180,z=d.rz*Math.PI/180;g.uniform3f(P.u.O,d.x,sh?0:d.y,d.z);g.uniform4f(P.u.R,Math.cos(a),Math.sin(a),Math.cos(z),Math.sin(z));g.uniform3f(P.u.D,BK.W,BK.H,BK.Ts[d.i]);
      if(sh){var f=d.a*Math.max(0,1-Math.abs(d.y)/160);if(f<=0)return;g.uniform1f(P.u.a,f*(dk?.5:.26));g.bindVertexArray(X.qv);g.drawArrays(g.TRIANGLES,0,6);return}
      g.uniform1f(P.u.a,d.a);g.uniform3fv(P.u.C,o.C);[['F',o.F],['S',o.S],['B',o.R]].forEach(function(t,i){g.activeTexture(g.TEXTURE0+i);g.bindTexture(g.TEXTURE_2D,t[1]);g.uniform1i(P.u[t[0]],i)});g.bindVertexArray(o.M.a);g.drawArrays(g.TRIANGLES,0,o.M.n)});g.activeTexture(g.TEXTURE0)}
  g.disable(g.DEPTH_TEST);each(X.sh,true);
  if(BK.sh){/* 읽는 책의 그림자 */var h=BK.sh;g.useProgram(X.bs.p);g.uniform2f(X.bs.u.V,vw,vh);g.uniform4f(X.bs.u.Q,h.x,h.y+16*h.s,h.w,h.h);g.uniform2f(X.bs.u.a,h.a*(dk?.5:.26),17*h.s);g.bindVertexArray(X.ev);g.drawArrays(g.TRIANGLES,0,3)}
  g.enable(g.DEPTH_TEST);each(X.bk,false);if(D.length)bkBlur(X,vw,vh)}
/* 초점은 가운데 책: 화면 양옆으로 갈수록 흐려진다. 양옆 띠만 가로·세로로 한 번씩 */
function bkBlur(X,vw,vh){var g=X.g,w=X.c.width,h=X.c.height,a=BK.W/2+BK.gap*.45,b=Math.max(a+60,Math.min(BK.hw,a+BK.W*1.9)),P=X.bl,k=w/vw,q=Math.max(0,Math.floor((BK.hw-a)*k)),R=BK.ls?5:7;if(q<2)return;
  if(!X.T||X.T.w!==w||X.T.h!==h){if(X.T){g.deleteTexture(X.T.a);g.deleteTexture(X.T.b);g.deleteFramebuffer(X.T.f)}var mk=function(){var t=g.createTexture();g.bindTexture(g.TEXTURE_2D,t);g.texStorage2D(g.TEXTURE_2D,1,g.RGBA8,w,h);[[g.TEXTURE_MIN_FILTER,g.LINEAR],[g.TEXTURE_MAG_FILTER,g.LINEAR],[g.TEXTURE_WRAP_S,g.CLAMP_TO_EDGE],[g.TEXTURE_WRAP_T,g.CLAMP_TO_EDGE]].forEach(function(p){g.texParameteri(g.TEXTURE_2D,p[0],p[1])});return t};
    X.T={w:w,h:h,a:mk(),b:mk(),f:g.createFramebuffer()};g.bindFramebuffer(g.FRAMEBUFFER,X.T.f);g.framebufferTexture2D(g.FRAMEBUFFER,g.COLOR_ATTACHMENT0,g.TEXTURE_2D,X.T.b,0);g.bindFramebuffer(g.FRAMEBUFFER,null)}
  g.activeTexture(g.TEXTURE0);g.bindTexture(g.TEXTURE_2D,X.T.a);g.copyTexSubImage2D(g.TEXTURE_2D,0,0,0,0,0,w,h);
  g.disable(g.DEPTH_TEST);g.disable(g.BLEND);g.enable(g.SCISSOR_TEST);g.useProgram(P.p);g.uniform1i(P.u.F,0);g.uniform2f(P.u.V,vw,vh);g.uniform4f(P.u.A,BK.hw,a,b,R);g.bindVertexArray(X.ev);
  [[X.T.f,X.T.a,1,0],[null,X.T.b,0,1]].forEach(function(p){g.bindFramebuffer(g.FRAMEBUFFER,p[0]);g.bindTexture(g.TEXTURE_2D,p[1]);g.uniform2f(P.u.d,p[2],p[3]);[0,w-q].forEach(function(x){g.scissor(x,0,q,h);g.drawArrays(g.TRIANGLES,0,3)})});
  g.disable(g.SCISSOR_TEST);g.enable(g.BLEND)}
function bkE(k){k=Math.max(0,Math.min(1,k));return k<.5?4*k*k*k:1-Math.pow(2-2*k,3)/2}
/* 연 책의 면들: 두께·접힌 각·그늘. 표지판이 종이 뭉치 절반을 안고 제본선에서 접힌다. 다 펼쳐 머리 위에서 볼 때는 두께가 눌려 읽기 화면과 같은 평면이 된다 */
function bkOpenFaces(bx,Tf,Tl,zs,cv,A,B,Z,x,y,z,sc,sy,co){var st=bx.style,F=bx._F;if(!F)return;st.setProperty('--T',Tf.toFixed(2)+'px');st.setProperty('--Tl',Tl.toFixed(2)+'px');st.setProperty('--sd',(.36*Math.pow(1-B,1.4)).toFixed(3));
  F.f.style.transform='translateZ('+zs.toFixed(2)+'px) rotateY('+(-cv).toFixed(2)+'deg)';F.p.style.transform='translateZ('+zs.toFixed(2)+'px)';
  F.s.style.visibility=(BK.cm?cv>.5:A>.56)?'hidden':'';F.o.style.visibility=cv>100?'hidden':'';F.b.style.visibility=B>.5?'hidden':'';
  /* 표지판은 종이보다 두께만큼 아래에 있어 원근 때문에 작아 보인다. 펼친 동안 테두리 폭이 그대로 보이게 그만큼 키운다 */
  var W=BK.W,D=BK.P-z-zs,w=bkSs(B*2-1),kr=(zs+Tf/2-.15)/D*w,kl=Tl/D*w;
  F.bi.style.transform='translate3d('+(kr*x/sc).toFixed(2)+'px,'+(kr*y/sy).toFixed(2)+'px,'+(.15-Tf/2).toFixed(2)+'px) scale('+(1+kr).toFixed(5)+')';
  F.n.style.transform='translate3d('+(kl*(W-x/sc)).toFixed(2)+'px,'+(kl*y/sy).toFixed(2)+'px,'+Tl.toFixed(2)+'px) rotateY(180deg) scale('+(1+kl).toFixed(5)+')';
  var q=BK.P/D,mo=bkSs((.82-sc*q/BK.sZ)/.24).toFixed(3);if(BK.mo!==mo||BK.mi!==BK.mp){BK.mo=mo;BK.mi=BK.mp;BK.mp.forEach(function(c){c.style.opacity=mo})}bkShade(Z,(x-sc*W/2*co)*q-BK.zx,y*q-BK.zy,sc*q/BK.sZ*Math.max(.02,co)*(.98+.02*Z),sc*q/BK.sZ*(.98+.02*Z));
  /* 책등 천: 두 표지판의 제본선 끝을 잇는다. 닫혔을 때는 책등 그 자리, 다 펼치면 종이 아래로 눕는다 */
  var c=cv*Math.PI/180,lx=-Tl*Math.sin(c),lz=zs+Tl*Math.cos(c),dz=lz+Tf/2;
  F.sb.style.visibility=F.s.style.visibility==='hidden'?'visible':'hidden';F.sb.style.transform='translate3d('+(lx/2-W/2).toFixed(2)+'px,0,'+((lz-Tf/2)/2).toFixed(2)+'px) rotateY('+(Math.atan2(-dz,lx)*180/Math.PI).toFixed(2)+'deg) scaleX('+((Math.sqrt(lx*lx+dz*dz)+1)/10).toFixed(4)+')'}
function bkWipe(){var bx=BK.els[BK.fi].firstChild,F=bx._F;BK.fi=-1;bx._F=null;bx.classList.remove('opn');[].forEach.call(bx.querySelectorAll('.ox'),function(e){e.parentNode.removeChild(e)});BK.mp.forEach(function(c){[c,c.previousSibling].forEach(function(e){if(e)e.width=e.height=0})});BK.mp=[];
  F.p.innerHTML='';F.n.innerHTML='';[F.f,F.p,F.s,F.o,F.b,F.n].forEach(function(e){e.style.transform='';e.style.visibility=''});
  bx.style.setProperty('--T',BK.Ts[BK.els.indexOf(bx.parentNode)]+'px');bx.style.removeProperty('--Tl');bkSh.style.display='none';BK.sh=null}
function bkTint(o,n){var a=Math.max(0,Math.min(n-1,Math.floor(o))),b=Math.min(n-1,a+1),f=Math.max(0,Math.min(1,o-a));function hx(h){return [1,3,5].map(function(k){return parseInt(h.substr(k,2),16)})}var A=hx(RFC[a%RFC.length][0]),B=hx(RFC[b%RFC.length][0]),c='rgb('+A.map(function(v,k){return Math.round(v+(B[k]-v)*f)}).join(',')+')';if(BK._sc!==c){rflow.style.setProperty('--sc',c);BK._sc=c}var sx=(50-(o-Math.round(o))*24).toFixed(1)+'%';if(BK._sx!==sx){rflow.style.setProperty('--sx',sx);BK._sx=sx}}
/* 자석: 끄는 동안 책은 가운데 자리 근처에서 붙들려 있다가 절반을 넘으면 다음 책으로 끌려간다. raw는 손가락, 값은 책 */
function bkMag(r){var c=Math.round(r),f=(r-c)*2;return c+(f<0?-.5:.5)*Math.pow(Math.abs(f),1.55)}
function bkRaw(o){var c=Math.round(o),f=(o-c)*2;return c+(f<0?-.5:.5)*Math.pow(Math.abs(f),1/1.55)}
/* 고르기: 용수철이 책을 가운데로 당겨 살짝 지나쳤다 탁 붙는다. 끌다 놓으면(v: 줄의 속도 px/ms) 그 속도를 이어받는다 */
function bkGo(t,v){t=Math.max(0,Math.min(BK.els.length-1,t));if(BK.anim){BK.anim.stop();BK.anim=null}
  var o0=BK.o,D=t-o0,n=Math.abs(D);if(n<.002){bkSet(t);bkPaint();return}
  var w=(v!=null?17:13)/(1+.13*Math.max(0,n-1)),z=.74,wd=w*Math.sqrt(1-z*z),v0=v!=null?Math.max(0,Math.min(w,v*1000/BK.st/D)):0,q=(z*w-v0)/wd,ms=6.5/(z*w)*1000;BK.rf={t:t};
  BK.anim=run(ms,function(k){var s=k*ms/1000;BK.o=t-D*Math.exp(-z*w*s)*(Math.cos(wd*s)+q*Math.sin(wd*s));bkPaint()},function(){BK.anim=null;bkSet(t);bkPaint()})}
function bkAt(cx,cy){var b=rfSt.getBoundingClientRect(),E=BK.eye,P=BK.PS,dx=cx-b.left-BK.hw-E[0],dy=cy-b.top-BK.hh-E[1],best=1e9,hit=-1;
  BK.S.forEach(function(Q,i){var a=Q.ry*Math.PI/180,c=Math.cos(a),s=Math.sin(a),ox=E[0]-Q.x,oz=P-Q.z,o=[ox*c-oz*s,E[1],ox*s+oz*c],d=[dx*c+P*s,dy,dx*s-P*c],h=[BK.W/2+4,BK.H/2+4,BK.Ts[i]/2+4],t0=0,t1=1e9;for(var j=0;j<3;j++){if(Math.abs(d[j])<1e-6){if(Math.abs(o[j])>h[j])return;continue}var u=(-h[j]-o[j])/d[j],v=(h[j]-o[j])/d[j];t0=Math.max(t0,Math.min(u,v));t1=Math.min(t1,Math.max(u,v))}if(t0<=t1&&t0<best){best=t0;hit=i}});return hit}
function bkGesture(){var G=null,acc=0,at=0;
  rfSt.addEventListener('pointerdown',function(e){if(BK.open>=0||BK.busy||G||BK.ii<1)return;try{rfSt.setPointerCapture(e.pointerId)}catch(_){}
    G={id:e.pointerId,x:e.clientX,y:e.clientY,s:BK.rf?BK.rf.t:Math.round(BK.o),moved:false,lx:e.clientX,lt:performance.now(),v:0}});
  /* 끄는 동안 손가락 거리만큼 가운데 책은 젖혀지며 닫히고 옆 책은 젖혀지며 열린다 */
  rfSt.addEventListener('pointermove',function(e){if(!G||e.pointerId!==G.id)return;var n=BK.els.length;
    if(!G.moved){if(Math.hypot(e.clientX-G.x,e.clientY-G.y)<5)return;G.moved=true;BK.dg=true;G.lx=e.clientX;G.lt=performance.now();
      if(BK.anim){BK.anim.stop();BK.anim=null}BK.rf=null;G.r=bkRaw(BK.o);return}
    var dx=e.clientX-G.lx,t=performance.now(),dt=Math.max(1,t-G.lt);G.v=G.v*.4+dx/dt*.6;G.lx=e.clientX;G.lt=t;if(BK.o<0&&dx>0||BK.o>n-1&&dx<0)dx*=.3;
    G.r=Math.max(-.45,Math.min(n-.55,G.r-dx/BK.st));BK.o=bkMag(G.r);bkPaint()});
  function up(e){if(!G||e.pointerId!==G.id)return;var g=G;G=null;BK.dg=false;
    if(!g.moved){if(e.type==='pointercancel')return;var hi=bkAt(g.x,g.y);if(hi>=0){if(hi===g.s)bkOpen(hi);else{haptic(8);bkGo(hi)}}return}
    var v=performance.now()-g.lt>70?0:-g.v,t=Math.round(g.r+v*170/BK.st),tx=e.clientX-g.x;if(t===g.s&&Math.abs(tx)>24&&v*tx<=0)t=g.s+(tx<0?1:-1);bkGo(t,v)}
  rfSt.addEventListener('pointerup',up);rfSt.addEventListener('pointercancel',up);
  rfSt.addEventListener('wheel',function(e){e.preventDefault();if(BK.open>=0||BK.busy)return;var n=performance.now();if(n-at<160)return;acc+=Math.abs(e.deltaX)>Math.abs(e.deltaY)?e.deltaX:e.deltaY;
    if(Math.abs(acc)>30){at=n;var t=Math.round(BK.o)+(acc>0?1:-1);acc=0;bkGo((BK.rf?BK.rf.t:Math.round(BK.o))+(t>Math.round(BK.o)?1:-1))}},{passive:false})}
/* 책장 3차: 책이 돌아 앞마구리를 보이고, 등을 축으로 양쪽이 활짝 열린 뒤(왼쪽 표지 안, 오른쪽 첫 쪽) 오른쪽 쪽으로 다가가 읽는 쪽이 된다.
   읽기는 장을 쪽으로 나눠 넘긴다. 넘김 계산은 2628 언어 앱(더만타 대본 접힘)과 같은 식을 한 쪽 보기로 옮겼다 */
var PB={i:-1,v:0,n:1,W:300,H:460,x:0,y:0,iw:250,ih:380,cg:40,tpl:null,drag:null,anim:0,token:0,pend:null,pd:null};
var pb=$('#pb'),pbBook=$('#pbBook'),pbS=$('#pbS'),pbR=$('#pbR'),pbM=$('#pbM'),pbL=$('#pbL'),pbE=$('#pbE'),pbP=$('#pbP');
RS.pg=RS.pg||{};
var PCP='clipPath' in document.body.style?'clipPath':'webkitClipPath',PNONE='polygon(0px 0px,0px 0px,0px 0px)',PLIFT=.1,PMARG=40,PFLICK=.45;
function pr1(v){return Math.round(v*10)/10}function pr4(v){return Math.round(v*1e4)/1e4}function pcl(v,a,b){return v<a?a:v>b?b:v}
function eio(t){return t<.5?4*t*t*t:1-Math.pow(-2*t+2,3)/2}
function pdv(c){var d=document.createElement('div');d.className=c;return d}
function pbDark(){return /^(dark|cobalt)$/.test(document.documentElement.getAttribute('data-theme')||'')}
/* 읽기 2차: 펼친 양장본. 세로 화면은 한쪽, 가로 화면은 두쪽. 종이·표지·그늘은 #pbC(2D), 넘어가는 장은 #pbG(WebGL 그물)로 그리고 글은 DOM이다.
   펼침 번호 s: 한쪽이면 s쪽, 두쪽이면 왼쪽 2s-1·오른쪽 2s. s=0의 왼쪽은 색지 */
var bkSh=document.createElement('div');bkSh.className='bk-sh';rflow.insertBefore(bkSh,rfSt);BK.fi=-1;
var pbC=document.createElement('canvas'),pbG=document.createElement('canvas'),pbCx=pbC.getContext('2d'),pbMx=document.createElement('canvas').getContext('2d',{willReadFrequently:true});
pbC.className='pb-c';pbG.className='pb-g';pbBook.insertBefore(pbC,pbBook.firstChild);pbBook.appendChild(pbG);RS.pa=RS.pa||{};
var PBL=.042,PNC=44,PNR=10;
function pbLayout(){var SW=innerWidth,SH=innerHeight,pr=$('#pbProbe').getBoundingClientRect(),D=SW>SH,low=D&&SH<600,A,top,bot,pw,ph,x,y,m;PB.D=D;PB.low=low;
  if(D){top=pr.top+(low?15:26);bot=pr.bottom-(low?15:122);A=low?.8:.68;pw=Math.floor(Math.min(620,(pr.right-pr.left-2*(low?74:44))/2,(bot-top)*A));ph=Math.round(Math.min(bot-top,pw/(low?.7:.68)));x=Math.round((pr.left+pr.right)/2)}
  else{A=.6532;top=pr.top+18;bot=pr.bottom-(window.DOC?76:94);m=Math.max(24,Math.round(SW*.068));pw=Math.round(Math.min(SW-m-15,620,(bot-top)*A));ph=Math.round(pw/A);x=pw>=SW-m-16?m:Math.round((SW-pw)/2)+6}
  y=Math.round(top+Math.max(0,(bot-top-ph)/2));var dq=Math.min(3,window.devicePixelRatio||1),sn=function(v){return Math.round(v*dq)/dq};pw=sn(pw);ph=sn(ph);x=sn(x);y=sn(y);
  var pl=Math.round(pw*.09),pt=Math.round(ph*(low?.07:.075)),pbm=Math.round(low?Math.max(30,ph*.09):ph*.09);
  PB.W=pw;PB.H=ph;PB.x=x;PB.y=y;PB.iw=pw-pl*2;PB.ih=ph-pt-pbm;PB.cg=pl*2;PB.pl=pl;PB.pt=pt;PB.SW=SW;PB.SH=SH;PB.dpr=Math.min(3,window.devicePixelRatio||1);
  PB.F=Math.max(1500,pw*5.5);PB.cx=D?0:pw/2;PB.dip=22;PB.lam=pw*.05;
  var st=rflow.style;st.setProperty('--pw',pw+'px');st.setProperty('--ph',ph+'px');st.setProperty('--px0',x+'px');st.setProperty('--py0',y+'px');
  st.setProperty('--pl',pl+'px');st.setProperty('--pt',pt+'px');st.setProperty('--iw',PB.iw+'px');st.setProperty('--ih',PB.ih+'px');st.setProperty('--cg',PB.cg+'px');
  pb.classList.toggle('dbl',D);pb.classList.toggle('low',low);
  [pbC,pbG].forEach(function(c){var w=Math.round(SW*PB.dpr),h=Math.round(SH*PB.dpr);if(c.width!==w||c.height!==h){c.width=w;c.height=h}c.style.width=SW+'px';c.style.height=SH+'px'})}
function pbTpl(i){var c=RD.ch[i],n=RD.ch.length,col=document.createElement('div');col.className='pb-col';col.style.fontSize=((PB.low?15:16)*(RS.fs||1)).toFixed(2)+'px';
  col.innerHTML='<div class="pb-hd"><small>Ch. '+(i+1)+' / '+n+' · about '+mins(c)+' min</small><h2>'+esc(c.t)+'</h2></div>'+
    c.ps.map(function(p){return /^### /.test(p)?'<h3>'+esc(p.slice(4))+'</h3>':'<p>'+esc(p)+'</p>'}).join('')+
    (c.see&&c.see.length?'<div class="pb-see"><b>What to look for on site</b><ul>'+c.see.map(function(x){return '<li>'+esc(x)+'</li>'}).join('')+'</ul></div>':'')+
    '<i class="pb-z"></i>';return col}
function pbPage(k){var pg=pdv('pb-pg'),inn=pdv('pb-in'),col=PB.tpl.cloneNode(true),f=pdv('pb-fo');
  col.style.transform='translate3d('+(-k*(PB.iw+PB.cg))+'px,0,0)';inn.appendChild(col);pg.appendChild(inn);f.textContent=(k+1)+' / '+PB.n;if(PB.D&&k%2)pg.classList.add('lf');pg.appendChild(f);return pg}
function pbS2(v){return PB.D?Math.floor((v+1)/2):v}
function pbV2(s){return PB.D?(s?2*s-1:0):s}
function pbRt(s){var k=PB.D?2*s:s;return k>=0&&k<PB.n?k:-1}
function pbLt(s){var k=PB.D&&s>0?2*s-1:-1;return k<PB.n?k:-1}
function pbSn(){return PB.D?Math.floor(PB.n/2)+1:PB.n}
/* 글자 자리: 한 번 짠 장에서 낱말마다 자리와 글꼴을 읽어 둔다. 넘어가는 장의 그림과 뒷면 비침에 쓴다 */
function pbRuns(col,fo){var o=col.getBoundingClientRect(),st=PB.iw+PB.cg,R=[],rg=document.createRange(),w=document.createTreeWalker(col,4),nd,C=new Map();
  function sty(el){var q=C.get(el);if(!q){var cs=getComputedStyle(el);q={f:cs.fontStyle+' '+cs.fontWeight+' '+cs.fontSize+' '+cs.fontFamily,c:cs.color,l:parseFloat(cs.letterSpacing)||0};pbMx.font=q.f;var m=pbMx.measureText('가g');q.a=m.fontBoundingBoxAscent||parseFloat(cs.fontSize)*.93;q.d=m.fontBoundingBoxDescent||parseFloat(cs.fontSize)*.25;C.set(el,q)}return q}
  function add(t,r,q){var k=Math.floor((r.left-o.left+1)/st);(R[k]||(R[k]=[])).push({t:t,x:r.left-o.left-k*st+PB.pl,y:r.top-o.top+PB.pt+(r.height-q.a-q.d)/2+q.a,q:q})}
  while(nd=w.nextNode()){var t=nd.nodeValue,re=/\S+/g,m,q=sty(nd.parentNode);while(m=re.exec(t)){rg.setStart(nd,m.index);rg.setEnd(nd,m.index+m[0].length);var L=rg.getClientRects();
    if(L.length===1&&q.l>-.2)add(m[0],L[0],q);else for(var j=0;j<m[0].length;j++){rg.setStart(nd,m.index+j);rg.setEnd(nd,m.index+j+1);var z=rg.getClientRects()[0];if(z)add(m[0][j],z,q)}}}
  [].forEach.call(col.querySelectorAll('li'),function(li){var q=sty(li);if(li.firstChild&&li.firstChild.nodeType===3){rg.setStart(li.firstChild,0);rg.setEnd(li.firstChild,1);var z=rg.getClientRects()[0];if(z)add('•',{left:z.left-.98*parseFloat(getComputedStyle(li).fontSize),top:z.top,height:z.height},q)}});
  var se=col.querySelector('.pb-see');if(se){var r=se.getClientRects()[0],k=Math.floor((r.left-o.left+1)/st);(R[k]||(R[k]=[])).push({ln:1,x:r.left-o.left-k*st+PB.pl,y:r.top-o.top+PB.pt,w:PB.iw,c:getComputedStyle(se).borderTopColor})}
  rg.selectNodeContents(fo);var fr=rg.getClientRects()[0],po=fo.parentNode.getBoundingClientRect(),fq=sty(fo);PB.fo={y:fr.top-po.top+(fr.height-fq.a-fq.d)/2+fq.a,q:fq};PB.runs=R;PB.ras=new Map()}
function pbInk(k){var c=PB.ras.get(k);if(c)return c;c=document.createElement('canvas');c.width=Math.round(PB.W*PB.dpr);c.height=Math.round(PB.H*PB.dpr);var g=c.getContext('2d');g.scale(c.width/PB.W,c.height/PB.H);g.textBaseline='alphabetic';
  (PB.runs[k]||[]).forEach(function(r){if(r.ln){g.fillStyle=r.c;g.fillRect(r.x,r.y,r.w,1);return}g.font=r.q.f;g.fillStyle=r.q.c;if('letterSpacing' in g)g.letterSpacing=r.t.length>1?r.q.l+'px':'0px';g.fillText(r.t,r.x,r.y)});
  var f=PB.fo,t=(k+1)+' / '+PB.n;g.font=f.q.f;g.fillStyle=f.q.c;if('letterSpacing' in g)g.letterSpacing=f.q.l+'px';g.fillText(t,PB.D&&k%2?PB.pl:PB.W-PB.pl-g.measureText(t).width,f.y);
  PB.ras.set(k,c);if(PB.ras.size>6)PB.ras.delete(PB.ras.keys().next().value);return c}
function pbRgb(c){pbMx.canvas.width=1;pbMx.fillStyle='#fff';pbMx.fillStyle=c;pbMx.fillRect(0,0,1,1);var d=pbMx.getImageData(0,0,1,1).data;return [d[0],d[1],d[2]]}
function pbMix(a,b,t){return a.map(function(v,i){return Math.round(v+(b[i]-v)*t)})}
function pbCss(a){return 'rgb('+a.join(',')+')'}
/* 그 책 천 색의 색지: 천보다 조금 밝고 결이 없다 */
function pbEp(i){return pbMix(pbRgb(RFC[i%RFC.length][0]),[255,250,242],.2)}
function pbWv(){if(PB.wv===undefined){PB.wv=null;var w=rfSt.querySelector('.fc.s.wv'),u=w&&/url\(["']?([^"')]+)/.exec(getComputedStyle(w,'::before').backgroundImage);if(u){var im=new Image();im.onload=function(){PB.wv=im;PB.cv=new Map();if(BK.open>=0)pfShow(pbS2(PB.v))};im.src=u[1]}}}
function pbTone(){PB.cv=new Map();var s=pbTone.e;if(!s){s=pbTone.e=pdv('pb-sw');pb.appendChild(s)}PB.pap=pbRgb(getComputedStyle(s).backgroundColor);PB.clo=pbRgb(RFC[PB.i%RFC.length][0]);PB.ep=pbEp(PB.i);PB.dk=pbDark();if(PB.dk){PB.clo=pbMix(PB.clo,[0,0,0],.3);PB.ep=pbMix(PB.ep,[0,0,0],.34)}
  pbWv()}
/* 가만히 있을 때의 꼴: 제본선 쪽이 살짝 꺼진다. 넘어가는 장도 같은 식으로 시작하고 끝난다 */
function pbZ(u){return u<PB.pl?-PB.dip*Math.pow(1-u/PB.pl,1.8):0}
function pbGut(u){return .36*Math.exp(-u/(PB.W*.036))+.07*Math.exp(-u/(PB.W*.2))}
function pbPath(g,sd,w,gr){var U=[0,.05,.11,.18,.27,.38,.5,.64,.8,1].map(function(t){return t*PB.pl}).concat(w),c=PB.H/2,T=U.map(function(u){var q=1-pbZ(u)/PB.F;return [PB.cx+(sd*u-PB.cx)/q,c/q]});g.beginPath();
  T.forEach(function(p,i){g[i?'lineTo':'moveTo'](p[0],c-p[1]-(gr||0))});T.reverse().forEach(function(p){g.lineTo(p[0],c+p[1]+(gr||0))});g.closePath()}
/* 바탕 그림은 미리 그려 두고 넘길 때는 옮겨 찍기만 한다 */
function pbBack(a,b){var k=a+'/'+b,c=PB.cv.get(k);if(c){PB.cv.delete(k);PB.cv.set(k,c);return c}
  c=PB.cv.size>4?PB.cv.get(PB.cv.keys().next().value):document.createElement('canvas');if(PB.cv.size>4)PB.cv.delete(PB.cv.keys().next().value);if(c.width!==pbC.width||c.height!==pbC.height){c.width=pbC.width;c.height=pbC.height}
  pbPaint(c.getContext('2d'),a,b);PB.cv.set(k,c);return c}
function pbDraw(a,b){var c=pbBack(a,b);pbCx.setTransform(1,0,0,1,0,0);pbCx.clearRect(0,0,pbC.width,pbC.height);pbCx.drawImage(c,0,0)}
/* o가 있으면 한쪽 면만 따로: o.k 'b' 표지판과 색지, 'p' 종이. o.x는 왼쪽 끝 */
function pbPaint(g,a,b,o){var d=PB.dpr,W=PB.W,H=PB.H,N=pbSn(),fa=N>1?a/(N-1):0,fb=N>1?b/(N-1):0,TH=PB.TH,BW=PB.BW,fb0=!o||o.k==='b',fp0=!o||o.k==='p',el=a?Math.max(1.5,TH*fa):0,er=pbRt(b)<0?0:Math.max(1.2,TH*(1-fb)),R=PB.R,pap=PB.pap,ep=PB.ep,x0=-BW,x1=BW;
  g.setTransform(1,0,0,1,0,0);g.clearRect(0,0,g.canvas.width,g.canvas.height);if(o){var kx=g.canvas.width/(o.w||BW),ky=g.canvas.height/(H+2*R);g.setTransform(kx,0,0,ky,-o.x*kx,R*ky)}else g.setTransform(d,0,0,d,PB.x*d,PB.y*d);
  function rr(x,y,w,h,r){g.beginPath();if(g.roundRect)g.roundRect(x,y,w,h,r);else g.rect(x,y,w,h)}
  if(fb0){/* 표지판 */
  rr(x0,-R,x1-x0,H+2*R,3.5);g.fillStyle=pbCss(PB.clo);g.fill();
  g.save();rr(x0,-R,x1-x0,H+2*R,3.5);g.clip();if(PB.wv){g.save();g.scale(.5,.5);g.globalAlpha=.8;g.fillStyle=g.createPattern(PB.wv,'repeat');g.fillRect(x0*2,-R*2,(x1-x0)*2,(H+2*R)*2);g.restore()}
  g.fillStyle='rgba(255,255,255,.22)';g.fillRect(x0,-R,x1-x0,.7);g.fillStyle='rgba(0,0,0,.24)';g.fillRect(x0,H+R-.9,x1-x0,.9);g.fillRect(x1-.8,-R,.8,H+2*R);
  g.fillRect(x0,-R,.8,H+2*R);var hg=g.createLinearGradient(-9,0,9,0);[[0,0],[.3,.1],[.44,.24],[.5,.34],[.56,.24],[.7,.1],[1,0]].forEach(function(t){hg.addColorStop(t[0],'rgba(0,0,0,'+t[1]+')')});g.fillStyle=hg;g.fillRect(-9,-R,18,H+2*R);g.restore()}
  function sx(sd,u){return PB.cx+(sd*u-PB.cx)/(1-pbZ(u)/PB.F)}
  function shade(sd,w){var xa=sx(sd,0),xb=sx(sd,w),q=g.createLinearGradient(xa,0,xb,0);[0,.004,.008,.013,.018,.024,.032,.04,.05,.06,.075,.09,.11,.13,.16,.2,.26,.32,.4,.5,.7,1].forEach(function(t){q.addColorStop(pcl((sx(sd,t*w)-xa)/(xb-xa),0,1),'rgba(0,0,0,'+pbGut(t*w).toFixed(4)+')')});g.fillStyle=q;g.fill()}
  function side(sd,on,ex,own){
    if(!on){if(!fb0)return;pbPath(g,sd,BW-R,.6);g.fillStyle=pbCss(ep);g.fill();g.save();g.clip();var s=7;for(var i=0;i<900;i++){s=(s*16807)%2147483647;var fx=s%997/997,fy=(s>>10)%991/991;g.fillStyle=i%2?'rgba(255,255,255,.1)':'rgba(0,0,0,.06)';g.fillRect(sd*fx*(BW-R),fy*H,1+(s%5)*.5,.6)}g.restore();pbPath(g,sd,BW-R,.6);shade(sd,W);return}
    if(fb0){pbPath(g,sd,BW-R,.6);g.fillStyle=pbCss(ep);g.fill()}if(!fp0)return;
    /* 책배: 쌓인 종이 */
    g.save();var gx0=sx(1,0);g.beginPath();g.rect(sd>0?gx0:gx0-W*2,-H,W*2,H*3);g.clip();g.shadowColor='rgba(0,0,0,.35)';g.shadowBlur=3*d;pbPath(g,sd,W+ex);g.fillStyle=pbCss(pbMix(pap,[0,0,0],.12));g.fill();g.restore();
    for(var e=ex,j=0;e>0;e-=.8,j++){pbPath(g,sd,W+e);g.fillStyle=pbCss(pbMix(pap,[40,30,20],j%2?.05:.2));g.fill()}
    pbPath(g,sd,W);g.fillStyle=pbCss(pap);g.fill();
    if(own>=0&&own<PB.n){g.save();pbPath(g,sd,W);g.clip();g.globalAlpha=PBL;if(sd>0){g.translate(W,0);}g.scale(-1,1);g.drawImage(pbInk(own),0,0,W,H);g.restore()}
    var tk=sd>0?pbRt(b):pbLt(a);if(tk>=0)g.drawImage(pbInk(tk),sd>0?0:-W,0,W,H);
    pbPath(g,sd,W);shade(sd,W)}
  side(-1,a>0,PB.D?el:3,a>0?(PB.D?2*a-2:a-1):-1);
  side(1,pbRt(b)>=0,er,PB.D?2*b+1:b+1);
  if(!fp0)return;
  g.fillStyle='rgba(0,0,0,.3)';var q0=1+PB.dip/PB.F,gx=PB.cx-PB.cx/q0;g.fillRect(gx-.5,H/2-H/2/q0,1,H/q0)}
function pfShow(a,b){if(b===undefined)b=a;pbR.innerHTML='';var r=pbRt(b),l=pbLt(a);if(r>=0)pbR.appendChild(pbPage(r));if(l>=0){var e=pbPage(l);e.style.left=-PB.W+'px';pbR.appendChild(e)}pbDraw(a,b)}
function pbAnc(v){var B=PB.bk,j=0;while(j<B.length-2&&B[j+1]<=v+.001)j++;return [j,Math.max(0,(v-B[j])/Math.max(.01,B[j+1]-B[j]))]}
function pbLoad(i,frac){var c=RD.ch[i];if(!c)return;PB.i=i;RS.ch=i;pb.classList.add('on');pbLayout();
  var col=pbTpl(i),pg=pdv('pb-pg'),inn=pdv('pb-in'),fo=pdv('pb-fo');fo.textContent='1 / 1';inn.appendChild(col);pg.appendChild(inn);pg.appendChild(fo);pbM.innerHTML='';pbM.appendChild(pg);
  var cr=col.getBoundingClientRect(),zr=col.querySelector('.pb-z').getBoundingClientRect(),st=PB.iw+PB.cg;
  PB.n=Math.max(1,Math.floor((zr.left-cr.left+2)/st)+1);PB.bk=[].filter.call(col.children,function(e){return !e.classList.contains('pb-z')}).map(function(e){var r=e.getClientRects()[0];return Math.floor((r.left-cr.left+2)/st)+Math.min(.999,Math.max(0,(r.top-cr.top)/PB.ih))});PB.bk[0]=0;PB.bk.push(PB.n);
  pbRuns(col,fo);PB.tpl=col;pbM.innerHTML='';
  /* 읽던 자리: 몇 번째 문단의 어디쯤인지로 기억해 화면을 돌리거나 글자를 키워도 그 글이 보이게 한다 */
  var an=RS.pa[i],v;if(frac!=null&&frac!=='a')v=Math.round(frac*(PB.n-1));else if(an&&an[0]<PB.bk.length-1)v=Math.floor(PB.bk[an[0]]+an[1]*(PB.bk[an[0]+1]-PB.bk[an[0]])+.02);else v=RS.pg[i]||0;
  v=Math.max(0,Math.min(PB.n-1,v));PB.v=pbV2(pbS2(v));if(!an||(frac!=null&&frac!=='a'))RS.pa[i]=pbAnc(PB.v);
  PB.R=PB.low?4:4.5;PB.TH=Math.min(9,3+PB.n*.5);PB.BW=PB.W+PB.TH+PB.R;rflow.style.setProperty('--bw',PB.BW+'px');rflow.style.setProperty('--br',PB.R+'px');$('#pbT').textContent=c.t;pbTone();pfShow(pbS2(PB.v));pbUI();saveRS();pbWarm()}
function pbWarm(){clearTimeout(PB.wm);PB.wm=setTimeout(function(){if(PB.drag||PB.i<0)return;var s=pbS2(PB.v);[pbRt(s),pbLt(s+1),pbRt(s+1)].forEach(function(k){if(k>=0)pbInk(k)});pgInit();var q=[];if(s<pbSn()-1)q.push([s,s+1],[s+1,s+1]);if(s>0)q.push([s-1,s],[s-1,s-1]);(function nx(){if(PB.drag||PB.i<0||!q.length||s!==pbS2(PB.v))return;var t=q.shift();pbBack(t[0],t[1]);PB.wm=setTimeout(nx,40)})()},260)}
function pbUI(){pbP.style.width=(PB.n<2?100:PB.v/(PB.n-1)*100).toFixed(1)+'%'}
function pfCommit(s){PB.v=pbV2(s);pfShow(s);pbUI();RS.pg[PB.i]=PB.v;RS.pa[PB.i]=pbAnc(PB.v);if(s>=pbSn()-1)RS.done[PB.i]=1;saveRS();haptic(5);pbWarm()}
function pfCan(dir){var t=pbS2(PB.v)+dir;return t>=0&&t<pbSn()}
/* 넘어가는 장: 제본선에 물린 종이 한 장을 그물로 휜다. 끝이 먼저 들리고 뿌리가 따라온다 */
var PG=null;
function pgInit(){if(PG)return PG.ok;PG={ok:false};var g=pbG.getContext('webgl',{alpha:true,antialias:true,premultipliedAlpha:true});if(!g)return false;
  pbG.addEventListener('webglcontextlost',function(e){e.preventDefault();PG.ok=false});pbG.addEventListener('webglcontextrestored',function(){pgMake(g)});return pgMake(g)}
function pgMake(g){function sh(t,s){var o=g.createShader(t);g.shaderSource(o,s);g.compileShader(o);return o}var p=g.createProgram();
  g.attachShader(p,sh(g.VERTEX_SHADER,'attribute vec3 p;attribute vec2 t;attribute vec2 s;uniform vec4 v;uniform vec2 o;uniform float f;varying vec2 T;varying vec2 S;void main(){float w=1.-p.z/f;vec2 q=v.xy*w+p.xy-o;gl_Position=vec4(q.x*v.z-w,w-q.y*v.w,0.,w);T=t;S=s;}'));
  g.attachShader(p,sh(g.FRAGMENT_SHADER,'precision highp float;varying vec2 T;varying vec2 S;uniform sampler2D A;uniform sampler2D B;uniform vec3 P;uniform float m;uniform vec2 h;void main(){if(m>.5){gl_FragColor=vec4(0.,0.,0.,S.x);return;}vec3 a=texture2D(A,T).rgb,b=texture2D(B,vec2(1.-T.x,T.y)).rgb;float n=sin(S.x),c=cos(S.x),d;vec3 k;if(gl_FrontFacing){k=a+(b-P)*.12*n;d=.42*n+.9*c;}else{k=b+(a-P)*.12*n;d=-.42*n-.9*c;}d=clamp(mix(1.,d/.9,.5),.6,1.03);float y=.36*exp(-T.x/.036)+.07*exp(-T.x/.2);gl_FragColor=vec4(k*d*(1.-y)*(1.-.3*clamp((h.x-T.x)*h.y+.5,0.,1.)),1.);}'));
  g.linkProgram(p);if(!g.getProgramParameter(p,g.LINK_STATUS))return PG.ok=false;g.useProgram(p);
  var N=(PNC+1)*(PNR+1),ix=[],c,r;for(c=0;c<PNC;c++)for(r=0;r<PNR;r++){var a=c*(PNR+1)+r,b=a+PNR+1;ix.push(a,a+1,b,b,a+1,b+1)}
  PG={ok:true,g:g,n:ix.length,L:new Float32Array(N*7),D:new Float32Array(N*7),b:g.createBuffer(),X:new Float32Array(PNC+1),Z:new Float32Array(PNC+1),u:{}};
  g.bindBuffer(g.ELEMENT_ARRAY_BUFFER,g.createBuffer());g.bufferData(g.ELEMENT_ARRAY_BUFFER,new Uint16Array(ix),g.STATIC_DRAW);g.bindBuffer(g.ARRAY_BUFFER,PG.b);
  [['p',3,0],['t',2,12],['s',2,20]].forEach(function(q){var l=g.getAttribLocation(p,q[0]);g.enableVertexAttribArray(l);g.vertexAttribPointer(l,q[1],g.FLOAT,false,28,q[2])});
  ['v','o','f','P','m','h','A','B'].forEach(function(k){PG.u[k]=g.getUniformLocation(p,k)});g.uniform1i(PG.u.A,0);g.uniform1i(PG.u.B,1);
  PG.tx=[0,1].map(function(i){var t=g.createTexture();g.activeTexture(g.TEXTURE0+i);g.bindTexture(g.TEXTURE_2D,t);g.texParameteri(g.TEXTURE_2D,g.TEXTURE_WRAP_S,g.CLAMP_TO_EDGE);g.texParameteri(g.TEXTURE_2D,g.TEXTURE_WRAP_T,g.CLAMP_TO_EDGE);g.texParameteri(g.TEXTURE_2D,g.TEXTURE_MIN_FILTER,g.LINEAR);return t});
  g.enable(g.BLEND);g.blendFunc(g.ONE,g.ONE_MINUS_SRC_ALPHA);g.frontFace(g.CCW);return true}
function pgTex(i,own,th){var g=PG.g,c=pgTex.c||(pgTex.c=document.createElement('canvas')),x;c.width=Math.round(PB.W*PB.dpr);c.height=Math.round(PB.H*PB.dpr);x=c.getContext('2d');x.fillStyle=pbCss(PB.pap);x.fillRect(0,0,c.width,c.height);
  if(th>=0&&th<PB.n){x.save();x.globalAlpha=PBL;x.translate(c.width,0);x.scale(-1,1);x.drawImage(pbInk(th),0,0);x.restore()}if(own>=0)x.drawImage(pbInk(own),0,0);
  g.activeTexture(g.TEXTURE0+i);g.bindTexture(g.TEXTURE_2D,PG.tx[i]);g.texImage2D(g.TEXTURE_2D,0,g.RGBA,g.RGBA,g.UNSIGNED_BYTE,c)}
function pgTh(p,s){var t=pcl(p*1.85-.85*(1-s),0,1);return Math.PI*t*t*(3-2*t)}
function pgEdge(p){var a=0;for(var i=0;i<24;i++)a+=Math.cos(pgTh(p,(i+.5)/24));return a/24}
function pgInv(e){var a=0,b=1;for(var i=0;i<15;i++){var m=(a+b)/2;if(pgEdge(m)>e)a=m;else b=m}return (a+b)/2}
function pfRim(d,p){var l=d.dir>0?d.s:d.s-1,q=PB.dpr,base=pbBack(l,l+1);
  function strip(sd,t,o){if(d['r'+sd]===t)return;d['r'+sd]=t;var x=Math.round((PB.x+(sd>0?PB.W:-PB.BW-6))*q),w=Math.round((PB.BW-PB.W+6)*q),y=Math.max(0,Math.round((PB.y-PB.R-4)*q)),h=Math.round((PB.H+2*PB.R+14)*q),g=pbCx;if(x<0){w+=x;x=0}w=Math.min(w,pbC.width-x);h=Math.min(h,pbC.height-y);if(w<1||h<1)return;
    g.setTransform(1,0,0,1,0,0);g.clearRect(x,y,w,h);g.globalAlpha=1-t;g.drawImage(base,x,y,w,h,x,y,w,h);if(t>0){g.globalCompositeOperation='lighter';g.globalAlpha=t;g.drawImage(pbBack(o,o),x,y,w,h,x,y,w,h);g.globalCompositeOperation='source-over'}g.globalAlpha=1}
  strip(1,1-pcl(p/.35,0,1),l);if(PB.D)strip(-1,pcl((p-.65)/.35,0,1),l+1)}
function pfFrame(d,p){d.p=p;if(d.gl)pfRim(d,p);if(!d.gl||!PG.ok)return;var g=PG.g,u=PG.u,W=PB.W,H=PB.H,L=PG.L,D=PG.D,X=PG.X,Z=PG.Z,ds=W/PNC,lift=Math.pow(Math.sin(Math.PI*pcl(p,0,1)),.7)*(PB.dk?.62:.4),r,c,k,i;
  for(r=0;r<=PNR;r++){var yn=r/PNR,q=pcl(p+d.tw*(yn-.5)*Math.sin(Math.PI*p),0,1),x=0,z=0;
    for(c=0;c<=PNC;c++){var s=c/PNC,th=pgTh(q,s);if(c){var tm=pgTh(q,s-.5/PNC);x+=Math.cos(tm)*ds;z+=Math.sin(tm)*ds}X[c]=x;Z[c]=z;k=(c*(PNR+1)+r)*7;L[k]=x;L[k+1]=yn*H;L[k+2]=z+pbZ(s*W);L[k+3]=s;L[k+4]=yn;L[k+5]=th;L[k+6]=pbGut(s*W)}
    /* 바닥에 지는 그늘: 장이 낮을수록 짙고 좁다 */
    for(c=0;c<=PNC;c++){var gx=-W+2*W*c/PNC,m=0;for(i=2;i<=PNC;i+=2){var sg=5+Z[i]*.42,dx=(gx-X[i]-Z[i]*.12)/sg;if(dx<3&&dx>-3){var al=Math.exp(-Z[i]/(W*.3)-dx*dx*.5);if(al>m)m=al}}
      k=(c*(PNR+1)+r)*7;D[k]=gx;D[k+1]=yn*H;D[k+2]=pbZ(Math.abs(gx));D[k+5]=m*lift}}
  g.viewport(0,0,pbG.width,pbG.height);g.clearColor(0,0,0,0);g.clear(g.COLOR_BUFFER_BIT);
  g.uniform4f(u.v,PB.x+PB.cx,PB.y+H/2,2/PB.SW,2/PB.SH);g.uniform2f(u.o,PB.cx,H/2);g.uniform1f(u.f,PB.F);g.uniform2f(u.h,.5/W,W*PB.dpr);g.uniform3f(u.P,PB.pap[0]/255,PB.pap[1]/255,PB.pap[2]/255);
  g.uniform1f(u.m,1);g.bufferData(g.ARRAY_BUFFER,D,g.DYNAMIC_DRAW);g.drawElements(g.TRIANGLES,PG.n,g.UNSIGNED_SHORT,0);
  g.uniform1f(u.m,0);g.bufferData(g.ARRAY_BUFFER,L,g.DYNAMIC_DRAW);g.drawElements(g.TRIANGLES,PG.n,g.UNSIGNED_SHORT,0)}
function pfTear(d){pbG.style.display='none'}
function pfBegin(dir,x,y){if(!pfCan(dir))return null;var s=pbS2(PB.v),l=dir>0?s:s-1,d={dir:dir,p:dir>0?0:1,pp:0,x0:x,y0:y,hist:[],s:s,tw:pcl((y/PB.H-.5)*2,-1,1)*.16*(dir>0?1:-1),gl:pgInit()};
  if(d.gl){var f=pbRt(l),b=pbLt(l+1);pgTex(0,f,PB.D?b:f+1);pgTex(1,b,f);pbG.style.display='block'}
  if(dir>0)pfShow(s,s+1);else pfShow(s-1,s);pfFrame(d,d.p);return d}
function pfDrag(d,pp){d.pp=pp;var q=pp/PB.W,e=PB.D?q:(d.dir>0?q+q*q:2*q);e=pcl(e,0,2);pfFrame(d,pgInv(d.dir>0?1-e:-1+e))}
function pfTween(from,to,ms,ease,step){var my=++PB.token;return new Promise(function(res){var t0=0;PB.pend=res;
  function f(ts){if(my!==PB.token)return;if(!t0)t0=ts;var t=Math.min(1,(ts-t0)/ms),e=ease(t);step(from+(to-from)*e,e);
    if(t<1)PB.anim=requestAnimationFrame(f);else{PB.anim=0;PB.pend=null;res(true)}}
  PB.anim=requestAnimationFrame(f)})}
function pfSettle(d,go,full){var to=(d.dir>0)===go?1:0,ms=full?(d.gl?820:1):Math.max(200,Math.min(720,Math.abs(to-d.p)*900));d.target=to;d.go=go;
  return pfTween(d.p,to,ms,full?function(t){return t<.5?2*t*t:1-Math.pow(-2*t+2,2)/2}:function(t){return 1-Math.pow(1-t,2.4)},function(v){pfFrame(d,v)}).then(function(done){if(!done)return;
    if(PB.drag===d)PB.drag=null;if(go)pfCommit(d.s+d.dir);else pfShow(d.s);pfTear(d)})}
function pfFinishNow(){if(!PB.drag)return;var d=PB.drag,go=d.go===true;PB.token++;if(PB.anim)cancelAnimationFrame(PB.anim);PB.anim=0;
  var r=PB.pend;PB.pend=null;if(r)r(false);PB.drag=null;if(go)pfCommit(d.s+d.dir);else pfShow(d.s);pfTear(d)}
function pfEdge(dir){if(dir>0&&PB.i>=0){RS.done[PB.i]=1;saveRS()}bkClose()}
function pfTurn(dir,y){pfFinishNow();if(!pfCan(dir)){pfEdge(dir);return}var d=pfBegin(dir,0,y==null?PB.H*.85:y);if(!d)return;PB.drag=d;pfSettle(d,true,true)}
function pfLocal(e){var r=pbS.getBoundingClientRect();return {x:e.clientX-r.left,y:e.clientY-r.top}}
pb.addEventListener('pointerdown',function(e){if(!BK.full||e.button>0||e.target.closest('button'))return;var pt=pfLocal(e);
  PB.pd={id:e.pointerId,x0:pt.x,y0:pt.y,cx:e.clientX,cy:e.clientY,moved:false};try{pb.setPointerCapture(e.pointerId)}catch(_){}});
pb.addEventListener('pointermove',function(e){var q=PB.pd;if(!q||e.pointerId!==q.id)return;var dx=e.clientX-q.cx,dy=e.clientY-q.cy;
  if(!q.moved){if(dx*dx+dy*dy<64)return;q.moved=true;var dir=dx<0?1:-1;pfFinishNow();if(!pfCan(dir)){PB.pd=null;try{pb.releasePointerCapture(e.pointerId)}catch(_){}pfEdge(dir);return}PB.drag=pfBegin(dir,q.x0,q.y0)}
  var d=PB.drag;if(!d||d.target!==undefined)return;var pt=pfLocal(e),pp=d.dir>0?d.x0-pt.x:pt.x-d.x0;d.hist.push({t:e.timeStamp,pp:pp});if(d.hist.length>12)d.hist.shift();
  pfDrag(d,pp)});
function pfRelease(e){var q=PB.pd;if(!q||e.pointerId!==q.id)return;PB.pd=null;try{pb.releasePointerCapture(e.pointerId)}catch(_){}
  var d=PB.drag;if(e.type==='pointercancel'){if(d&&d.target===undefined)pfSettle(d,false,false);return}
  if(!q.moved){var x=pfLocal(e);pfTurn(x.x<(PB.D?0:PB.W*.3)?-1:1,x.y);return}
  if(!d||d.target!==undefined)return;var h=d.hist,v=0;
  if(h.length>1&&e.timeStamp-h[h.length-1].t<100){var L=h[h.length-1],j=h.length-2;while(j>0&&L.t-h[j].t<80)j--;var dt=L.t-h[j].t;if(dt>0)v=(L.pp-h[j].pp)/dt}
  pfSettle(d,v>PFLICK||(d.pp>PB.W*(PB.D?.6:.34)&&v>-PFLICK),false)}
pb.addEventListener('pointerup',pfRelease);pb.addEventListener('pointercancel',pfRelease);
pb.addEventListener('wheel',function(e){e.preventDefault();if(!BK.full||PB.drag)return;var n=performance.now();if(n-(PB.wt||0)<380)return;
  var v=Math.abs(e.deltaX)>Math.abs(e.deltaY)?e.deltaX:e.deltaY;if(Math.abs(v)<8)return;PB.wt=n;pfTurn(v>0?1:-1)},{passive:false});
pb.addEventListener('click',function(e){var b=e.target.closest('[data-go]');if(!b||!BK.full)return;var g=+b.dataset.go,i=PB.i;if(g>i)RS.done[i]=1;saveRS();if(g<0)bkClose();else pbSwap(g)});
$('#pbX').addEventListener('click',function(){bkClose()});
$('#pbA').addEventListener('click',function(){var L=[.9,1,1.12,1.26],k=L.indexOf(RS.fs);RS.fs=L[(k+1)%L.length];pfFinishNow();
  pbLoad(PB.i,'a');haptic(6)});
addEventListener('resize',function(){if(BK.full&&PB.i>=0){pfFinishNow();pbLoad(PB.i,'a');bkAim()}});
function bkFill(i){if(BK.fi>=0)bkWipe();var bx=BK.els[i].firstChild,s=pbS2(PB.v),N=pbSn(),L=s>0,r=pbRt(s),l=pbLt(s),q=function(c){return bx.querySelector(c)},F={f:q('.fc.f'),p:q('.fc.p'),s:q('.fc.s'),o:q('.fc.f>.o'),n:q('.fc.f>.n'),b:q('.fc.b')};
  function add(h,c,b){var e=pdv(c+' ox');h.insertBefore(e,b||null);return e}
  function cv(h,k,x,ink){var c=document.createElement('canvas'),g=c.getContext('2d');var lw=k==='b'&&x===0?2:0;c.width=Math.round((PB.BW+lw)*PB.dpr);c.height=Math.round((PB.H+2*PB.R)*PB.dpr);pbPaint(g,s,s,{k:k,x:x-lw,w:PB.BW+lw});if(lw){h.style.left=-lw/PB.BW*100+'%';h.style.width=(1+lw/PB.BW)*100+'%'}var cw=Math.round(PB.BW+lw),ch=Math.round(PB.H+2*PB.R);c.style.cssText='width:'+cw+'px;height:'+ch+'px;transform:scale('+BK.W/PB.BW*(PB.BW+lw)/cw+','+BK.H/ch+')';h.innerHTML='';h.appendChild(c);
    /* 작게 보일 때 쓰는 절반 크기 그림: 큰 그림을 그대로 줄이면 기울 때 글자가 깨진다 */
    var m=document.createElement('canvas'),mg=m.getContext('2d');m.width=c.width>>1;m.height=c.height>>1;mg.imageSmoothingQuality='high';mg.drawImage(c,0,0,m.width,m.height);m.style.cssText=c.style.cssText+';opacity:1';m.style.transform='translateZ(.04px) '+c.style.transform;h.appendChild(m);BK.mp.push(m)}
  BK.fi=i;BK.mp=[];bx._F=F;bx.classList.add('opn');BK.fa=r<0?1:L?Math.max(.05,Math.min(.95,s/(N-1))):0;
  (F.sb=add(bx,'fc sb',F.p)).style.background=pbCss(PB.clo);cv(F.bi=add(bx,'fc bi',F.p),'b',0,-1);cv(F.n,'b',-PB.BW,-1);if(r>=0)cv(F.p,'p',0,r);else F.p.innerHTML='';
  if(L){cv(add(F.f,'ff q'),'p',-PB.BW,l);add(F.f,'ff le');add(F.f,'ff lt');add(F.f,'ff lu')}}
function bkAim(){var r=rfSt.getBoundingClientRect(),cx=r.left+r.width/2,cy=r.top+r.height/2,W=BK.W;
  BK.sS=Math.min(1.08,(innerWidth-24)/(2*W));BK.sZ=PB.BW/W;BK.zx=PB.x-cx;BK.zy=PB.y+PB.H/2-cy}
function bkOpen(i){if(BK.busy)return;if(Math.abs(BK.o-i)>.03){bkGo(i);return}bkSet(i);if(BK.anim){BK.anim.stop();BK.anim=null}BK.busy=true;rflow.classList.add('hdoff');haptic(14);if(BK.anim){BK.anim.stop();BK.anim=null}var o0=BK.o;BK.open=i;BK.pr=BK.pc=BK.pz=0;BK.cm=1;BK.full=false;
  pbLoad(i);pb.classList.add('hid');bkFill(i);bkAim();var eA=spr(.7);
  run(560,function(k){BK.pr=eA(k);BK.o=o0+(i-o0)*eio(k);bkPaint()},function(){BK.pr=1;BK.o=i;bkPaint()});
  setTimeout(function(){haptic(6);run(760,function(k){BK.pc=BK.pz=eio(k);bkPaint()},function(){BK.pc=BK.pz=1;bkPaint();
      pb.classList.remove('hid');rflow.classList.add('rd-on','rd-full');BK.full=true;BK.busy=false;haptic(8)})},430)}
function bkClose(){if(BK.busy||BK.open<0)return;pfFinishNow();BK.busy=true;BK.full=false;BK.cm=1;var i=BK.open;haptic(8);bkFill(i);bkAim();
  rflow.classList.remove('rd-full');BK.pr=BK.pc=BK.pz=1;bkPaint();requestAnimationFrame(function(){requestAnimationFrame(function(){if(BK.open!==i)return;pb.classList.add('hid');
  run(420,function(k){BK.pz=1-eio(k);bkPaint()},function(){BK.pz=0;
    run(520,function(k){BK.pc=1-eio(k);bkPaint()},function(){BK.pc=0;rflow.classList.remove('rd-on');var e=spr(.7);
      run(620,function(k){BK.pr=1-e(k);bkPaint()},function(){BK.pr=0;BK.cm=0;BK.open=-1;BK.busy=false;rflow.classList.remove('hdoff');pb.classList.remove('on','hid');bkPaint()})})})})})}
function pbSwap(g){if(BK.busy)return;pfFinishNow();pbBook.style.opacity='0';
  setTimeout(function(){BK.open=-1;BK.pr=BK.pc=BK.pz=0;bkPaint();bkSet(g);BK.open=g;BK.last=g;BK.pr=BK.pc=BK.pz=1;pbLoad(g,0);bkFill(g);bkAim();bkPaint();
    pbBook.style.opacity='';haptic(6)},170)}
function rbClose(){bkClose()}
window.BPB={BK:BK,PB:PB};
if(document.fonts&&document.fonts.addEventListener)document.fonts.addEventListener('loadingdone',function(){clearTimeout(PB.ft);(function go(){if(BK.open<0||PB.i<0)return;if(!BK.full||PB.drag||BK.busy){PB.ft=setTimeout(go,200);return}pbLoad(PB.i,'a')})()});
function rfOpen(){close();rfBuild();rflow.classList.add('on');rflow.classList.remove('rd-on','rd-full','hdoff');BK.open=-1;BK.pr=BK.pc=BK.pz=0;BK.full=false;pb.classList.remove('on');
  BK.els.forEach(function(el,i){el.classList.toggle('done',!!RS.done[i])});
  var s=RS.ch>=0&&RD.ch[RS.ch]?RS.ch:Math.max(0,RD.ch.findIndex(function(c,i){return !RS.done[i]}));if(BK.anim){BK.anim.stop();BK.anim=null}bkSet(s);BK.last=s;BK.ii=0;var h2=rflow.querySelector('.rf-hd h2');h2.style.transition='none';h2.style.transform='translateY(-26px)';h2.style.opacity='0';
  requestAnimationFrame(function(){rfMeasure();pbWv();h2.offsetWidth;h2.style.transition='transform .7s var(--spring),opacity .45s var(--ease) .08s';h2.style.transform='';h2.style.opacity='';if(BK.inA)BK.inA.stop();BK.inA=run(1900,function(k){BK.ii=k;bkPaint()},function(){BK.ii=1;BK.inA=null;bkPaint()})})}
function rfClose(){if(BK.outing)return;if(BK.open<0&&rflow.classList.contains('on')){BK.outing=1;if(BK.inA)BK.inA.stop();var i0=BK.ii;haptic(6);rflow.querySelector('.rf-hd h2').style.transform='translateY(-26px)';rflow.querySelector('.rf-hd h2').style.opacity='0';
    BK.inA=run(520,function(k){BK.ii=i0*(1-k*k);bkPaint()},function(){BK.inA=null;BK.outing=0;rflow.classList.remove('on');setTimeout(function(){BK.ii=1;var h=rflow.querySelector('.rf-hd h2');h.style.transform='';h.style.opacity=''},420)});return}
  pfFinishNow();BK.full=false;rflow.classList.remove('rd-on','rd-full');if(BK.open>=0){pb.classList.remove('on','hid');BK.open=-1;BK.pr=BK.pc=BK.pz=0;BK.cm=0;BK.busy=false;bkPaint()}rflow.classList.remove('on')}
$('#rfX').addEventListener('click',rfClose);$('#rbX').addEventListener('click',rbClose);
document.addEventListener('keydown',function(e){if(!rflow.classList.contains('on'))return;
  if(e.key==='Escape'){e.preventDefault();if(BK.open>=0)bkClose();else rfClose();return}if(BK.open>=0){if(BK.full&&(e.key==='ArrowRight'||e.key==='ArrowLeft'||e.key===' ')){e.preventDefault();e.stopImmediatePropagation();pfTurn(e.key==='ArrowLeft'?-1:1)}return}
  if(e.key==='ArrowRight'||e.key==='ArrowDown'){e.preventDefault();e.stopImmediatePropagation();bkGo((BK.rf?BK.rf.t:BK.o)+1)}
  else if(e.key==='ArrowLeft'||e.key==='ArrowUp'){e.preventDefault();e.stopImmediatePropagation();bkGo((BK.rf?BK.rf.t:BK.o)-1)}else if(e.key==='Enter'){bkOpen(Math.round(BK.o))}},true);
/* 확대 막기: 두 손가락 확대·두 번 누르기 확대·Ctrl 휠 확대. 달력·지도의 자체 손짓은 그대로 */
document.addEventListener('gesturestart',function(e){e.preventDefault()},{passive:false});
document.addEventListener('gesturechange',function(e){e.preventDefault()},{passive:false});
document.addEventListener('dblclick',function(e){e.preventDefault()},{passive:false});
document.addEventListener('wheel',function(e){if(e.ctrlKey)e.preventDefault()},{passive:false});
document.addEventListener('keydown',function(e){if((e.ctrlKey||e.metaKey)&&/^(=|\+|-|0)$/.test(e.key))e.preventDefault()});
/* 진동: 안드로이드는 vibrate, 아이폰 사파리(18 이상)는 스위치 체크박스를 눌러 햅틱을 낸다 */
function haptic(p){if(navigator.vibrate){try{navigator.vibrate(p||12)}catch(e){}return}
  try{var l=document.createElement('label'),i=document.createElement('input');l.setAttribute('aria-hidden','true');l.style.display='none';i.type='checkbox';i.setAttribute('switch','');
    l.appendChild(i);document.head.appendChild(l);l.click();document.head.removeChild(l)}catch(e){}}
/* 꾹 누르기: 0.45초 동안 카드 위 알약이 차오르고, 다 차면 진동과 함께 담기·빼기 */
var LP={t:0,t2:0,done:false,armed:false,a:0};
function lpStart(){var x=deck[cur],el=cards[cur];if(!el)return;var out=x.k==='item'||isMine(x.p.id),R=el.getBoundingClientRect();
  pkEl.className='hold'+(out?' out':'');pkEl.textContent=x.k==='item'?'Remove from day':(out?'Remove':'Save +');
  pkEl.style.left=(R.left+R.width/2)+'px';pkEl.style.top=(R.top-4)+'px';pkEl.style.transition='opacity .25s,transform .45s var(--spring)';
  LP.t=setTimeout(function(){pkEl.style.opacity='1';pkEl.style.transform='translate(-50%,-100%) scale(1)';pkEl.style.setProperty('--fill','0%');
    var t0=performance.now();(function st(n){var k=Math.min(1,(n-t0)/330);pkEl.style.setProperty('--fill',(k*100).toFixed(1)+'%');if(k<1)LP.a=requestAnimationFrame(st)})(t0)},140);LP.armed=false;LP.t2=setTimeout(lpArm,480)}
function lpArm(){if(!canPick(deck[cur]))return;LP.armed=true;cancelAnimationFrame(LP.a);pkEl.style.opacity='1';pkEl.style.setProperty('--fill','100%');pkEl.classList.add('arm');
  pkEl.style.transform='translate(-50%,-100%) scale(1.1)';if(navigator.vibrate)navigator.vibrate(10)}
function lpDisarm(){LP.armed=false;lpCancel()}
function lpCancel(){clearTimeout(LP.t);clearTimeout(LP.t2);cancelAnimationFrame(LP.a);if(!LP.done&&!LP.armed&&pkEl.classList.contains('hold')){pkEl.style.opacity='0';pkEl.style.transform='translate(-50%,-100%) scale(.7)'}}
function longPick(){var x=deck[cur],el=cards[cur];if(!canPick(x)||LP.done)return;LP.done=true;LP.armed=false;cancelAnimationFrame(LP.a);pkEl.style.setProperty('--fill','100%');haptic([10,40,14]);
  pkEl.classList.add('arm');pkEl.style.transform='translate(-50%,-100%) scale(1.12)';
  if(el){el.style.transition='transform .5s var(--spring)';el.animate([{translate:'0 0'},{translate:'0 -10px'},{translate:'0 0'}],{duration:420,easing:'cubic-bezier(.22,1.28,.36,1)'})}
  setTimeout(function(){pkEl.style.opacity='0';pkEl.style.transform='translate(-50%,-100%) scale(.8)'},520);
  if(x.k==='item'){var sn=snapTrip();removeItem(x.day,x.j);undoToast('Removed from '+dayOf(x.day).short.slice(0,5),sn);setTimeout(refresh,450)}
  else if(isMine(x.p.id)){var sn2=snapTrip();togglePick(x.p.id,true);undoToast('Removed from '+T().name,sn2);if(mode==='mine')setTimeout(refresh,450)}
  else{togglePick(x.p.id,false);if(mode==='mine')setTimeout(refresh,450)}}
render();
var POSOK=0;function posSave(){if(!POSOK)return;try{sessionStorage.setItem('bp1-pos',JSON.stringify({m:mode,c:cat,i:(typeof ddFull==='function'?ddFull():cur),pid:(deck[cur]&&deck[cur].p?deck[cur].p.id:''),tr:TR.cur,t:Date.now()}))}catch(e){}}
document.addEventListener('visibilitychange',function(){if(document.hidden)posSave()});
function boot(){size();var i=nowIndex(),s=window.__pos0;
  if(s&&Date.now()-s.t<18e5&&s.tr===TR.cur&&(s.m==='plan'||s.m==='place'||s.m==='mine')){
    if(s.m!=='plan'){mode=s.m;if(mode==='place'){cat=(s.c==='all'||CAT[s.c])?s.c:'all';chips.classList.add('on');chips.querySelectorAll('button').forEach(function(b){b.setAttribute('aria-pressed',String(b.dataset.c===cat))})}
      render();size();if(!deck.length){mode='plan';cat='all';chips.classList.remove('on');render();size();s.i=nowIndex()}}
    i=Math.max(0,Math.min(deck.length-1,s.i|0));if(s.pid&&mode!=='plan'){var q=deck.findIndex(function(x){return x.p&&x.p.id===s.pid});if(q>=0)i=q}}
  POSOK=1;scTo(i);layout();if(mode!=='plan')onCur();setSeg(mode==='place'?'place':mode==='mine'?'mine':deck[cur].day)}
addEventListener('resize',function(){var c=Math.max(cur,0);size();scTo(c);layout();setSeg(mode==='place'?'place':mode==='mine'?'mine':deck[cur].day);if(F.on||F.p){FB=null;mapBox(true);draw()}});

/* v4 원판 하나, 고리 하나 */
var DD={el:null,day:'',o:0,st:40,drag:false,anim:null,L:[]};
var bd0=buildDeck;buildDeck=function(){bd0();if(mode==='plan'&&DD.day){var f=deck.filter(function(x){return x.day===DD.day});if(f.length)deck=f}};
function ddToday(){var s=new Date(Date.now()+36e5).toISOString().slice(0,10);for(var k in DATE)if(DATE[k]===s)return k;return 'pre'}
function ddStops(){return [{id:'all',t:'All'},{id:'mine',t:'Saved'},{id:'pre',t:'Prep'}].concat(DAYS.map(function(d){var w=dwDate(d.id);
  return {id:d.id,t:w?w.n+' '+w.w:d.short,red:!!(w&&w.red)}}))}
function ddCurId(){return mode==='place'?'all':mode==='mine'?'mine':(DD.day||'pre')}
function ddIdx(){var id=ddCurId();return Math.max(0,DD.L.findIndex(function(x){return x.id===id}))}
/* 조그 다이얼: 바탕 없이 눈금만 온전한 원을 두른다. 3.6도마다 하나, 한 더미는 여덟 눈금. 아래로 갈수록 흐려지며 사라진다
   (같은 그림 세 장: 또렷한 것, 조금 흐린 것, 많이 흐린 것을 높이에 따라 이어 붙인다). 바늘과 글자는 따로 그려 흐려지지 않는다 */
var LV={w:0,h:0,st:28.8,c:null,g:null,col:null,raf:0,lt:0};
function lvSize(){var c=LV.c;if(!c)return;var w=c.offsetWidth,h=c.offsetHeight,k=Math.min(3,window.devicePixelRatio||1),th=root.dataset.theme||'';if(!w||(LV.w===w&&LV.h===h&&LV.k===k&&LV.th===th))return;LV.w=w;LV.h=h;LV.k=k;LV.th=th;LV.all.forEach(function(n){n.width=Math.round(w*k);n.height=Math.round(h*k)});
  var g=LV.g,R=w*.467,q=g.createLinearGradient(w/2-R,0,w/2+R,0),D=th==='dark'||th==='cobalt',P=th==='cobalt'?['#8fa4ff','#a9b9ff','#c3cdf5','#e4e4e8','#dfd3a8','#e8c65c','#f0c23c']:D?['#6c86ea','#86a0ee','#a9b8e2','#d2d2d2','#d0c190','#dcbb55','#e2b43c']:['#3f59d6','#5a76e0','#7d8cc0','#85858b','#a39466','#bd9330','#c98f0a'];
  [0,.16,.34,.5,.66,.84,1].forEach(function(o,i){q.addColorStop(o,P[i])});LV.ink=q;LV.fg=getComputedStyle(root).getPropertyValue('--ink').trim()||(D?'#fff':'#1c1c1e');LV.red=D?'#ff6b60':'#e0352b';
  LV.fs=Math.round(w*.1);var f=getComputedStyle(root).getPropertyValue('--font');LV.F1='500 '+LV.fs+'px -apple-system,"SF Pro Display",'+f;LV.F2='600 '+Math.round(LV.fs*.54)+'px -apple-system,"SF Pro Text",'+f;LV.col=null}
/* 글자 자리: 자리마다 더미 순서대로 세로 띠. 이웃 더미와 글자가 같으면 구르지 않는다 */
function lvCols(){var S=DD.L.map(function(x){var p=String(x.t).split(' ');return /^\d/.test(p[0])?[Array.from(p[0]),p[1]||'',x.red]:[Array.from(x.t),'',0]}),n=Math.max.apply(0,S.map(function(s){return s[0].length})),g=LV.g,L=[];
  function col(get,F){g.font=F;var r=[],ri=[];S.forEach(function(s){var t=get(s),q=r[r.length-1];if(!q||q.t!==t[0]||q.red!==t[1])r.push({t:t[0],red:t[1],w:t[0]?g.measureText(t[0]).width+(F===LV.F2?LV.fs*.24:0):0});ri.push(r.length-1)});L.push({r:r,ri:ri,F:F,p:0,v:0})}
  for(var c=0;c<n;c++)(function(c){col(function(s){return [s[0][c]||'',0]},LV.F1)})(c);col(function(s){return [s[1],s[2]]},LV.F2);
  var i=Math.max(0,Math.min(DD.L.length-1,Math.round(DD.o)));L.forEach(function(q){q.p=q.ri[i]});LV.col=L}
function lvStep(n){LV.raf=0;if(!LV.col)lvCols();var dt=Math.min(.12,Math.max(.001,(n-LV.lt)/1000)),N=Math.ceil(dt/.008),h=dt/N,i=Math.max(0,Math.min(DD.L.length-1,Math.round(DD.o))),mv=false;LV.lt=n;
  LV.col.forEach(function(q,c){var t=q.ri[i],w=c===LV.col.length-1?17:24-c*3.5;/* 앞자리와 뒷자리가 서로 다른 때에 닿는다 */for(var j=0;j<N;j++){q.v+=(-w*w*(q.p-t)-1.7*w*q.v)*h;q.p+=q.v*h}if(Math.abs(q.p-t)<.002&&Math.abs(q.v)<.03){q.p=t;q.v=0}else mv=true});lvDraw();if(mv)LV.raf=requestAnimationFrame(lvStep)}
function lvDraw(){var g=LV.g,w=LV.w,h=LV.h,k=LV.k,R=w*.467,cy=w*.5,cx=w/2,li=w*.0797,ST=3.6,rot=-DD.o*LV.st;g.setTransform(k,0,0,k,0,0);g.clearRect(0,0,w,h);
  g.strokeStyle=LV.ink;g.lineWidth=Math.max(1,w*.0054);g.beginPath();for(var j=Math.ceil((-180-rot)/ST);;j++){var a=j*ST+rot;if(a>=180)break;var r=a*Math.PI/180,s=Math.sin(r),c=Math.cos(r);if(cy-c*R>h+4)continue;g.moveTo(cx+s*R,cy-c*R);g.lineTo(cx+s*(R-li),cy-c*(R-li))}g.stroke();
  for(var n=1;n<3;n++){var b=LV.all[n].getContext('2d');b.setTransform(1,0,0,1,0,0);b.clearRect(0,0,LV.all[n].width,LV.all[n].height);b.drawImage(LV.c,0,0)}
  g=LV.t;g.setTransform(k,0,0,k,0,0);g.clearRect(0,0,w,h);var nw=w*.0125,n0=cy-R-w*.022,n1=n0+w*.17,ng=g.createLinearGradient(0,n0,0,n1);g.fillStyle=LV.fg;g.save();g.beginPath();g.arc(cx,n0+nw/2,nw/2,Math.PI,0);g.lineTo(cx+nw/2,n1);g.lineTo(cx-nw/2,n1);g.closePath();g.fill();g.globalCompositeOperation='destination-out';ng.addColorStop(.6,'rgba(0,0,0,0)');ng.addColorStop(1,'#000');g.fillStyle=ng;g.fillRect(cx-nw,n0,nw*2,n1-n0+1);g.restore();
  var W=LV.col.map(function(q){var a=Math.max(0,Math.min(q.r.length-1,Math.floor(q.p))),b=Math.min(q.r.length-1,a+1),f=Math.max(0,Math.min(1,q.p-a));return q.r[a].w+(q.r[b].w-q.r[a].w)*f}),x=cx-W.reduce(function(a,b){return a+b},0)/2,ly=w*.345,lh=LV.fs*1.22;
  g.save();g.beginPath();g.rect(0,ly-LV.fs*.86,w,LV.fs*1.72);g.clip();g.textBaseline='alphabetic';g.textAlign='center';
  LV.col.forEach(function(q,c){g.font=q.F;var sm=q.F===LV.F2,m=x+W[c]/2+(sm?LV.fs*.12:0);for(var j=Math.max(0,Math.floor(q.p-1));j<=Math.min(q.r.length-1,Math.ceil(q.p+1));j++){var d=j-q.p,al=1-Math.max(0,Math.abs(d)-.12)*1.25;if(al<=0||!q.r[j].t)continue;g.globalAlpha=al*(sm?.72+(q.r[j].red?.28:0):1);g.fillStyle=q.r[j].red?LV.red:LV.fg;g.fillText(q.r[j].t,m,ly+LV.fs*.35+d*lh)}x+=W[c]});g.restore();g.globalAlpha=1}
function ddPaint(){var el=DD.el;if(!el||!LV.c)return;lvSize();if(!LV.w)return;if(!LV.col)lvCols();
  var i=Math.max(0,Math.min(DD.L.length-1,Math.round(DD.o)));el.setAttribute('aria-valuenow',i);el.setAttribute('aria-valuetext',DD.L[i]?DD.L[i].t:'');
  if(!LV.raf){LV.lt=performance.now()-16;lvStep(LV.lt+16)}}
function ddSync(){if(!DD.el||DD.drag||DD.live)return;var t=ddIdx();if(DD.anim){if(DD.tgt!==t)ddTo(t);return}if(Math.abs(DD.o-t)>.01)ddTo(t);else ddPaint()}
/* 더미 고르기: 모두 앱 원래의 swap 전환으로 */
/* 원판과 더미를 한 몸으로: 돌리는 만큼 더미가 기울며 함께 돌고(공용 틀 여행 원판과 같은 SPIN), 반 칸을 넘는 순간 그 더미로 바뀐다 */
function ddApply(i){var x=DD.L[i];if(!x||x.id===ddCurId())return;if(SPIN.run){SPIN.run.stop();SPIN.run=null}if(F.on)flipTo(0);
  if(x.id==='all'){if(cat!=='all'){cat='all';[].forEach.call(chips.children,function(b){b.setAttribute('aria-pressed',String(b.dataset.c==='all'))})}mode='place';chips.classList.add('on')}
  else if(x.id==='mine'){mode='mine';chips.classList.remove('on')}
  else{DD.day=x.id;mode='plan';chips.classList.remove('on')}
  render();size();scTo(mode==='plan'?Math.max(0,nowIndex()):0);haptic(6);
  if(typeof DW!=='undefined'&&DW){var di=DAYS.findIndex(function(d){return d.id===x.id});if(di>=0){DW.on=true;dwTo(di)}else{DW.on=false;dwPaint()}}}
function ddLive(o){var n=DD.L.length,c=Math.max(0,Math.min(n-1,o)),r=Math.round(c),g=Math.max(-.5,Math.min(.5,o-r));ddApply(r);
  SPIN.dl=1;SPIN.on=1;SPIN.ph=0;SPIN.dir=g>=0?1:-1;SPIN.k=Math.pow(Math.min(1,Math.abs(g)*2),1.6);layout();onCur()}
function ddLiveEnd(){DD.live=0;SPIN.dl=0;SPIN.on=0;SPIN.k=0;layout();onCur()}
/* 놓으면 손가락 속도로 미끄러지다 눈금 하나에 멎는다: 임계 감쇠라 지나치거나 떨지 않는다. v는 더미/ms */
function ddTo(t,ms,live,v){if(DD.anim)DD.anim.stop();DD.tgt=t;var A=DD.o-t,w=v?9.5:13,B=(v||0)*1000+w*A,T=v?1.05:.7;if(live)DD.live=1;
  DD.anim=run(T*1000,function(k){var s=k*T;DD.o=k>=1?t:t+(A+B*s)*Math.exp(-w*s);if(live)ddLive(DD.o);ddPaint()},function(){DD.anim=null;DD.o=t;if(live){ddLive(t);ddLiveEnd()}ddPaint()})}
function ddGo(i){ddTo(Math.max(0,Math.min(DD.L.length-1,i)),320,true)}
function ddMount(){var dk=document.querySelector('.dock'),bar=dk&&dk.querySelector('.dbar'),tb=document.getElementById('tripB');if(!bar||!tb||!DISC)return;
  var el=document.createElement('div');el.className='dial';el.id='dayD';el.setAttribute('role','slider');el.tabIndex=0;el.setAttribute('aria-label','Choose a stack. Tap the centre for settings');
  DD.L=ddStops();el.innerHTML='<div class="lv"><canvas class="lv-c"></canvas><canvas class="lv-c lv-1"></canvas><canvas class="lv-c lv-2"></canvas><canvas class="lv-c lv-t"></canvas></div>';0&&('<div class="dk"><div class="dk-face"><i class="dk-tk"></i><i class="dk-tm"></i>'+'<span class="dk-lb"></span>'.repeat(7)+'</div><i class="dk-bl"></i><i class="dk-bl2"></i><i class="dk-pt"></i></div>');
  el.setAttribute('aria-valuemin',0);el.setAttribute('aria-valuemax',DD.L.length-1);bar.insertBefore(el,tb);DD.el=el;LV.all=el.querySelectorAll('canvas');LV.c=LV.all[0];LV.g=LV.c.getContext('2d');LV.t=LV.all[3].getContext('2d');new MutationObserver(function(){ddPaint()}).observe(root,{attributes:true,attributeFilter:['data-theme']});if(document.fonts&&document.fonts.ready)document.fonts.ready.then(function(){LV.col=null;ddPaint()});
  /* 처음 더미: 일정이면 그날(여행 전에는 준비) 하나만. 장소는 전체로 */
  if(mode==='place'&&cat!=='all'){cat='all';[].forEach.call(chips.children,function(x){x.setAttribute('aria-pressed',String(x.dataset.c==='all'))})}
  var at=-1;if(mode==='plan'){var keep=deck[cur]?deck[cur].day:'';DD.day=window.__pos0&&keep?keep:ddToday();if(keep===DD.day)at=deck.slice(0,cur).filter(function(x){return x.day===DD.day}).length}else DD.day=ddToday();
  var c0=(mode==='mine'||(mode==='place'&&window.__pos0&&window.__pos0.m==='place'))?Math.max(0,cur):0;render();size();var i0=mode==='plan'?(at>=0?at:nowIndex()):c0;scTo(Math.max(0,Math.min(deck.length-1,i0)));layout();onCur();
  DD.o=ddIdx();ddPaint();
  /* 부제목 날짜 원판을 누르거나 다른 곳에서 날짜 단추가 눌려도 같은 고리를 따른다 */
  seg.addEventListener('click',function(e){var b=e.target.closest&&e.target.closest('button[data-s]');if(!b||b.classList.contains('dw-b'))return;var id=b.dataset.s;if(id==='place'||id==='mine')return;
    var i=DD.L.findIndex(function(x){return x.id===id});if(i<0)return;if(mode==='plan'){e.stopImmediatePropagation();e.preventDefault();ddGo(i)}else DD.day=id},true);
  var P=null;
  el.addEventListener('pointerdown',function(e){if(DD.anim){DD.anim.stop();DD.anim=null}el.setPointerCapture(e.pointerId);P={x:e.clientX,o:DD.o,u:DD.o,moved:false,v:0,lx:e.clientX,lt:performance.now(),last:Math.round(DD.o)};DD.drag=true;DD.live=1});
  el.addEventListener('pointermove',function(e){if(!P)return;var dx=e.clientX-P.x;if(!P.moved){if(Math.abs(dx)<7)return;P.moved=true}
    var n=DD.L.length,t=performance.now(),di=e.clientX-P.lx,dt=Math.max(1,t-P.lt),u=di/(LV.w*.467*LV.st*Math.PI/180);
    P.v=P.v*.35+u/dt*.65;P.lx=e.clientX;P.lt=t;P.u=Math.max(-.7,Math.min(n-.3,P.u-u));var o=P.u;if(o<0)o*=.35;if(o>n-1)o=n-1+(o-n+1)*.35;DD.o=o;ddLive(o);ddPaint()});
  function up(e){if(!P)return;var p=P;P=null;DD.drag=false;var i0=ddIdx();
    if(!p.moved){var r=el.getBoundingClientRect(),k=(e.clientX-r.left)/r.width;if(k<.3)ddGo(i0-1);else if(k>.7)ddGo(i0+1);else{haptic(6);ddTo(i0,200,true);openTrips()}return}
    var v=performance.now()-p.lt>80?0:-p.v,g=DD.o+v*230,t=Math.max(0,Math.min(DD.L.length-1,Math.round(g)));if(DD.o<0||DD.o>DD.L.length-1)v=0;haptic(5);ddTo(t,0,true,v||1e-9)}
  ['pointerdown','pointermove','pointerup','pointercancel','touchstart','touchmove','touchend','wheel','click','dblclick'].forEach(function(t){el.addEventListener(t,function(e){e.stopPropagation()},t.indexOf('touch')===0||t==='wheel'?{passive:true}:false)});
  el.addEventListener('pointerup',up);el.addEventListener('pointercancel',function(){if(P){P=null;DD.drag=false;ddGo(ddIdx())}});
  el.addEventListener('keydown',function(e){var i=ddIdx(),K=e.key;if(K==='ArrowRight'||K==='ArrowDown'){e.preventDefault();e.stopPropagation();ddGo(i+1)}
    else if(K==='ArrowLeft'||K==='ArrowUp'){e.preventDefault();e.stopPropagation();ddGo(i-1)}else if(K==='Enter'||K===' '){e.preventDefault();openTrips()}});
  addEventListener('resize',function(){ddPaint()});
  var oc=onCur;onCur=function(){oc.apply(this,arguments);ddSync()}}
if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',ddMount);else setTimeout(ddMount,0);

/* 자리 기억은 하루 더미로 걸러지기 전 전체 일정에서의 자리로: 다시 열 때(언어를 바꿀 때도) 같은 카드로 */
function ddFull(){if(mode!=='plan'||!DD.day)return cur;var s=deck;bd0();var f=deck;deck=s;var k=f.findIndex(function(x){return x.day===DD.day});return k<0?cur:k+Math.max(0,cur)}
/* 설정 맨 아래 언어 칸: 손잡이가 옮겨 간 뒤 같은 자리(보던 더미·카드)로 다른 언어 판을 연다 */
document.addEventListener('click',function(e){var b=e.target.closest&&e.target.closest('#lgS button');if(!b)return;var w=document.getElementById('lgS'),l=b.dataset.l;if(!w||!l||l===w.dataset.cur||w.classList.contains('go'))return;
  w.querySelectorAll('button').forEach(function(x){x.setAttribute('aria-pressed',String(x===b))});w.classList.add('go');haptic(6);
  var ok=POSOK;POSOK=1;posSave();POSOK=ok;
  setTimeout(function(){localStorage.setItem('bp2-lang',b.getAttribute('data-l'));location.reload()},window.RMO?0:340)});

/* v4e X 자리: 책장 X·책 X·-/+를 흐림 층 위 한 자리(#xDock)에 */
var FA=0;
function xdMount(){var rf=document.getElementById('rflow'),rx=document.getElementById('rfX'),px=document.getElementById('pbX');if(!rf||!rx||!px||document.getElementById('xDock'))return;
  var d=document.createElement('div');d.id='xDock';document.body.appendChild(d);
  var M=document.createElement('button'),P=document.createElement('button');M.id='pbM';P.id='pbP';M.type=P.type='button';M.innerHTML='<svg viewBox="0 0 24 24"><path d="M5.5 12h13"/></svg>';P.innerHTML='<svg viewBox="0 0 24 24"><path d="M5.5 12h13M12 5.5v13"/></svg>';M.setAttribute('aria-label','Smaller text');P.setAttribute('aria-label','Larger text');
  d.appendChild(rx);d.appendChild(M);d.appendChild(P);d.appendChild(px);
  var L=[.9,1,1.12,1.26];function lim(){var k=L.indexOf(RS.fs);M.disabled=k<=0;P.disabled=k<0||k>=L.length-1}
  function fs(dir){var k=L.indexOf(RS.fs);if(k<0)k=1;var n=Math.max(0,Math.min(L.length-1,k+dir));if(n===k){haptic(4);return}RS.fs=L[n];pfFinishNow();pbLoad(PB.i,'a');haptic(6);lim()}
  M.addEventListener('click',function(){fs(-1)});P.addEventListener('click',function(){fs(1)});
  var st='',tm=0,RM=matchMedia('(prefers-reduced-motion: reduce)').matches,EZ='cubic-bezier(.3,.7,.2,1)';
  function an(b,k,o){if(b._an)b._an.cancel();if(RM||!b.animate)return null;b._an=b.animate(k,o);return b._an}
  function off(b){b.classList.remove('sh');if(b._an){b._an.cancel();b._an=null}}
  /* 쏙 들어감: 살짝 부풀었다가 한 점으로 */
  function suck(b,done){if(!b.classList.contains('sh')){if(done)done();return}var a=an(b,[{transform:'none',opacity:1},{transform:'scale(1.1)',opacity:1,offset:.3},{transform:'scale(0)',opacity:0}],{duration:280,easing:'cubic-bezier(.5,0,.75,0)',fill:'forwards'});
    if(!a){off(b);if(done)done();return}a.onfinish=function(){off(b);if(done)done()}}
  /* 쏙 나옴: 한 점에서 튀어나와 출렁이며 자리 */
  function pop(b,delay){b.classList.add('sh');an(b,[{transform:'scale(0)',opacity:0},{transform:'scale(1.14)',opacity:1,offset:.5},{transform:'scale(.94)',offset:.72},{transform:'scale(1.02)',offset:.88},{transform:'none',opacity:1}],{duration:520,delay:delay||0,easing:EZ,fill:'backwards'})}
  /* 물방울 갈라짐: X 밑에서 늘어나며 떨어져 나와 둥글게 맺힌다. X는 그 순간 옆으로 눌린다 */
  function drop(b,dx,delay){b.classList.add('sh');an(b,[{transform:'translateX('+dx+'px) scale(.5)',opacity:1},{transform:'translateX('+(dx*.62).toFixed(0)+'px) scale(1.32,.74)',offset:.32},{transform:'translateX('+(dx*-.08).toFixed(0)+'px) scale(.88,1.1)',offset:.58},{transform:'translateX('+(dx*.03).toFixed(0)+'px) scale(1.04,.97)',offset:.78},{transform:'none',opacity:1}],{duration:620,delay:delay||0,easing:EZ,fill:'backwards'})}
  function squish(b,delay){if(RM||!b.animate)return;b.animate([{transform:'none'},{transform:'scale(1.16,.86)',offset:.3},{transform:'scale(.95,1.05)',offset:.6},{transform:'none'}],{duration:520,delay:delay||0,easing:EZ,composite:'replace'})}
  /* 물방울 합쳐짐: -/+가 X 쪽으로 늘어나며 빨려 든다 */
  function merge(b,dx,done){if(!b.classList.contains('sh')){if(done)done();return}var a=an(b,[{transform:'none',opacity:1},{transform:'translateX('+(dx*.4).toFixed(0)+'px) scale(1.25,.78)',offset:.45},{transform:'translateX('+dx+'px) scale(.4)',opacity:1}],{duration:300,easing:'cubic-bezier(.5,0,.8,.3)',fill:'forwards'});
    if(!a){off(b);if(done)done();return}a.onfinish=function(){off(b);if(done)done()}}
  function go(n){if(n===st)return;var was=st;st=n;clearTimeout(tm);
    if(n==='opening'){suck(rx);return}
    if(n==='book'){[rx].forEach(off);lim();pop(px);squish(px,560);drop(M,66,560);drop(P,-66,560);return}
    if(n==='closing'||n==='busy'){var k=0;function d(){if(++k===2)suck(px)}merge(M,66,d);merge(P,-66,d);suck(rx);return}
    [px,M,P].forEach(off);if(n!=='shelf'){off(rx);return}
    if(!rx.classList.contains('sh'))tm=setTimeout(function(){pop(rx)},was==='busy'||was==='closing'?560:720)}
  function sync(){var c=rf.classList;go(!c.contains('on')?'':c.contains('rd-full')?'book':c.contains('rd-on')?'busy':(st==='opening'&&BK.busy)?'opening':'shelf')}
  var bo=bkOpen;bkOpen=function(i){var b=BK.busy;bo.apply(this,arguments);if(!b&&BK.busy)go('opening')};
  new MutationObserver(sync).observe(rf,{attributes:true,attributeFilter:['class']});sync()}
document.readyState==='loading'?addEventListener('DOMContentLoaded',function(){setTimeout(xdMount,0)}):setTimeout(xdMount,0);
boot();if(document.fonts&&document.fonts.ready)document.fonts.ready.then(function(){size();layout();setSeg(mode==='place'?'place':mode==='mine'?'mine':deck[cur].day)});
})();

(function(){var dk=document.querySelector('.dock'),g=dk&&dk.querySelector('.dgrp'),r=document.getElementById('bRead'),n=document.getElementById('bNote'),l=document.getElementById('bList'),d=document.getElementById('tripB');if(!g||!r||!n||!d)return;
  var B=document.createElement('div');B.className='dbar glass';d.classList.remove('glass');B.appendChild(r);B.appendChild(d);B.appendChild(n);
  if(l)l.remove();g.remove();dk.insertBefore(B,dk.firstChild)})();
/* SF 결 아이콘: book · tray */
(function(){var A='<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.75" stroke-linecap="round" stroke-linejoin="round">',
  r=document.getElementById('bRead'),n=document.getElementById('bNote');
  if(r){var o=r.querySelector('svg');if(o)o.outerHTML=A+'<path d="M12 6.6C9.8 5.1 6.9 4.6 3.5 5.1v13.2c3.4-.5 6.3 0 8.5 1.5 2.2-1.5 5.1-2 8.5-1.5V5.1C17.1 4.6 14.2 5.1 12 6.6z"/><path d="M12 6.6v13.2"/></svg>'}
  if(n){var o2=n.querySelector('svg');if(o2)o2.outerHTML=A+'<path d="M3.5 13.5l2.6-7.2A2 2 0 0 1 8 5h8a2 2 0 0 1 1.9 1.3l2.6 7.2V18a2 2 0 0 1-2 2h-13a2 2 0 0 1-2-2z"/><path d="M3.5 13.5H8a4 4 0 0 0 8 0h4.5"/></svg>'}})();
/* 제목 → VIA 메뉴: 앱이 카드 크기로 줄어들며 넘어간다 */
(function(){var h=document.querySelector('header h1');if(!h)return;var A=null;
  h.addEventListener('click',function(){if(A)return;try{haptic(8)}catch(_){}var b=document.body,dk=matchMedia('(prefers-color-scheme: dark)').matches;
    document.documentElement.style.background=dk?'#000':'#d8d8de';b.style.transformOrigin='50% 46%';
    A=b.animate([{transform:'scale(1)',borderRadius:'0px'},{transform:'scale(.86)',borderRadius:'44px',opacity:1,offset:.75},{transform:'scale(.82)',borderRadius:'48px',opacity:.85}],{duration:420,easing:'cubic-bezier(.4,0,.2,1)',fill:'forwards'});
    A.onfinish=function(){location.href='/via/?from=budapest'}});
  addEventListener('pageshow',function(){if(A){A.cancel();A=null;document.documentElement.style.background=''}})})();
