
(function(){
var D=JSON.parse(document.getElementById('data').textContent);
var IMG='../budapest/images/';
var P={};D.places.forEach(function(p){P[p.id]=p});
var CAT={};D.categories.forEach(function(c){CAT[c.id]=c.label});
var COL={bath:'#2f7a52',arch:'#aab7ef',design:'#d6ae3c',cafe:'#e9dfc8',food:'#ea4a22',night:'#4b2620',move:'#cfc5ae'};
var DARKC={bath:1,night:1};
var DAYS=D.days,DATE={d25:'2026-12-25',d26:'2026-12-26',d27:'2026-12-27',d28:'2026-12-28'};
var DEMO=Math.min(120,+((location.search.match(/[?&]days=(\d{1,3})(?:&|$)/)||[])[1]||0));
if(DEMO){(function(){var B=DAYS.slice(),en=document.documentElement.lang==='en',w=en?['Sun','Mon','Tue','Wed','Thu','Fri','Sat']:['일','월','화','수','목','금','토'],p=function(n){return String(n).padStart(2,'0')};
  if(DEMO===1)DAYS=[B[2]];else DAYS=B.slice(0,DEMO);
  for(var i=DAYS.length;i<DEMO;i++){var q=new Date(Date.UTC(2026,11,25+i,12)),id='x'+i,s=p(q.getUTCMonth()+1)+'.'+p(q.getUTCDate())+' '+w[q.getUTCDay()];DATE[id]=q.toISOString().slice(0,10);DAYS.push({id:id,short:s,title:s,note:''});
    D.courses.forEach(function(c){c.days[id]=i%6===5?[]:JSON.parse(JSON.stringify(c.days[B[1+i%2].id]))})}
  D.days=DAYS;window.__pos0=null})()}
var NDAY=DAYS.length,localStorage=window.localStorage,sessionStorage=window.sessionStorage;
if(DEMO)(function(){var S=function(m){return {getItem:function(k){return k in m?m[k]:null},setItem:function(k,v){m[k]=String(v)},removeItem:function(k){delete m[k]}}},t={id:'demo',name:(document.documentElement.lang==='en'?'Sample · ':'견본 · ')+DEMO,arch:false,days:{},pool:[]};
  DAYS.forEach(function(d){t.days[d.id]=JSON.parse(JSON.stringify(D.courses[0].days[d.id]||[]))});localStorage=S({'bp2-trips':JSON.stringify({cur:'demo',n:1,list:[t]}),'bp5-wx':window.localStorage.getItem('bp5-wx')||'null','bp5-wx-on':window.localStorage.getItem('bp5-wx-on')||'1'});sessionStorage=S({})})();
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
function PG5(pts,c){return '<polygon points="'+pts.map(function(v){return v.toFixed(1)}).join(' ')+'" fill="'+c+'"/>'}
function HALF(x,y,R,c,rot){return '<path d="M'+(x-R)+' '+y+'a'+R+' '+R+' 0 0 1 '+(2*R)+' 0z" fill="'+c+'" transform="rotate('+rot+' '+x+' '+y+')"/>'}
var MOT={
 /* 온천: 돔 반원 + 둥근 천창 + 물 띠 / 큰 물 원과 반원 */
 bath:[function(j){return '<rect x="-10" y="'+(124+j(6))+'" width="320" height="50" fill="'+V7.sal+'"/>'+HALF(150+j(16),128,96,V7.lem,0)+C(150+j(10),74+j(6),17,V7.mag)},
  function(j){return C(92+j(14),70+j(8),62,V7.cob)+HALF(214+j(10),160,74,V7.lem,0)+C(250+j(8),34+j(6),13,V7.fuc)}],
 /* 건축: 긴 몸통 + 첨탑 삼각 + 해 / 다리 그릇 두 개와 상판 */
 arch:[function(j){return PG5([18,118+j(4),282,108+j(4),286,176,22,176],V7.cob)+PG5([136+j(8),112,162+j(6),10,184+j(8),110],V7.red)+C(58+j(10),56+j(6),26,V7.lem)},
  function(j){return '<rect x="-10" y="'+(58+j(4))+'" width="320" height="16" fill="'+V7.lem+'"/>'+HALF(88+j(8),74,62,V7.fuc,180)+HALF(222+j(8),74,62,V7.orc,180)}],
 /* 디자인: 사각 + 원 + 삼각 + 작은 네모 */
 design:[function(j){return PG5([20,150,30,58+j(6),118,48,124,160],V7.grn)+C(170+j(10),82+j(6),44,V7.fuc)+PG5([214,160,264+j(8),46,300,160],V7.cob)+PG5([92,22,118,20,120,44,94,46],V7.red)},
  function(j){return PG5([60+j(8),20,150,26,144,120,54,112],V7.red)+C(206+j(10),96+j(8),52,V7.cob)}],
 /* 카페: 잔 원 + 받침 띠 + 작은 원 */
 cafe:[function(j){return PG5([40,132+j(4),262,126+j(4),264,146,42,150],V7.for)+C(150+j(10),78+j(6),50,V7.san)+C(214+j(8),40+j(6),15,V7.hot)}],
 /* 음식: 접시 원 + 고추 삼각 + 반원 */
 food:[function(j){return C(132+j(10),84+j(6),58,V7.lem)+PG5([196,26+j(6),250,52,204,150],V7.for)+HALF(64,160,44,V7.orc,0)},
  function(j){return HALF(150+j(10),150,108,V7.lem,0)+C(150+j(10),64+j(6),20,V7.cob)}],
 /* 밤: 터지는 별 다각 + 삼각 + 원 + 조각 */
 night:[function(j){var c=[150+j(14),76+j(8)],pts=[];for(var i=0;i<14;i++){var a=Math.PI*2*i/14,R=i%2?26:62;pts.push(c[0]+Math.cos(a)*R,c[1]+Math.sin(a)*R)}
   return PG5(pts,V7.fuc)+PG5([30,150,70+j(6),96,104,150],V7.lem)+C(246+j(8),40+j(6),18,V7.san)+PG5([232,150,262,112,284,140],V7.orc)},
  function(j){return C(206+j(10),70+j(6),48,V7.lem)+'<circle cx="'+(226+j(10)).toFixed(1)+'" cy="'+(58+j(6)).toFixed(1)+'" r="40" style="fill:var(--c)"/>'+PG5([40,140,96+j(8),36,120,140],V7.fuc)}],
 /* 이동: 노란 차 + 바퀴 둘 + 강 띠 / 날개 삼각과 원 */
 move:[function(j){var x=56+j(10);return '<rect x="-10" y="132" width="320" height="40" fill="'+V7.blu+'"/>'+PG5([x,46,x+184,40,x+188,112,x+4,116],V7.lem)+C(x+44,118,15,V7.for)+C(x+144,116,15,V7.for)},
  function(j){return PG5([20,130,250+j(8),60,120,150],V7.cob)+C(236+j(8),118,22,V7.red)}],
 check:[function(j){return PG5([54+j(6),30,214,22,222,128,60+j(6),136],V7.red)+C(226+j(8),48+j(6),30,V7.lem)}],
 flight:[function(j){return PG5([10,140,280+j(8),40,130,158],V7.lem)+C(74+j(8),52+j(6),26,V7.fuc)+'<rect x="-10" y="150" width="320" height="20" fill="'+V7.cre+'"/>'}]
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
function dday(){var z=function(d){return Math.floor((d.getTime()+36e5)/864e5)};return z(new Date(DATE[DAYS[0].id]+'T12:00:00+01:00'))-z(new Date())}
function tripWhen(){var d=dday();return d>0?'D-'+d:d===0?'D-day':d>-NDAY?'Day '+(1-d):'Done'}

/* 여행 덱: 여행마다 날짜별 카드와 아직 날을 안 정한 장소가 따로 남는다 */
var REV=0;
function emptyTrip(id,name){var d={};DAYS.forEach(function(x){d[x.id]=[]});return{id:id,name:name,arch:false,days:d,pool:[]}}
var TR=(function(){var s=null;try{s=JSON.parse(localStorage.getItem('bp2-trips')||'null')}catch(e){}
  if(!s||!s.list||!s.list.length){var old=[];try{old=JSON.parse(localStorage.getItem('bp2-mine')||'[]')}catch(e){}
    var t=emptyTrip('t1','Trip 1');t.pool=(old||[]).filter(function(id){return P[id]});s={cur:'t1',n:1,list:[t]}}
  s.list.forEach(function(t){t.days=t.days||{};DAYS.forEach(function(d){t.days[d.id]=(t.days[d.id]||[]).filter(function(it){return !it.place||P[it.place]})});t.pool=(t.pool||[]).filter(function(id){return P[id]})});
  if(!s.list.some(function(t){return t.id===s.cur&&!t.arch})){var a=s.list.filter(function(t){return !t.arch})[0];if(!a){s.n=(s.n||1)+1;a=emptyTrip('t'+Date.now().toString(36),'Trip '+s.n);s.list.push(a)}s.cur=a.id}
  var c1=s.list.filter(function(t){return t.id==='cloud'&&!t.arch})[0];if(c1&&idle1(s.list.filter(function(t){return t.id===s.cur})[0]))s.cur='cloud';
  return s})();
function idle1(t){return !!t&&t.id==='t1'&&!t.pool.length&&DAYS.every(function(d){return !t.days[d.id].length})}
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
function buildFull(){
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
      deck.push({k:'item',cat:ct,day:d.id,j:j,it:it,p:p,c:COL[ct]||'#ccc',dark:DARKC[ct],top:two(e5(it.h)||(p?p.ko:'')),tag:d.short.slice(0,5)+(tm(it.t)>=0?' · '+hm(tm(it.t)+durOf(it)).replace(/^/,'~'):''),big:it.t?split(it.t):String(j+1).padStart(2,'0')+'<small>/'+L.length+'</small>',
        side:p?'<em>'+esc(p.name)+'</em><span>'+esc(p.area||'')+'</span>':'<span>'+esc(String(e5(it.p)||'').slice(0,40))+'</span>',img:img5(it,p),id:(p?p.id:'x')+d.id+j})})});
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
/* 카드 가장자리에 비치는 흐린 사진(작은 그림) */
var BL5={"veli-bej-baths": "UklGRpoBAABXRUJQVlA4II4BAAAwCQCdASo4ACAAPxF4tVMsJyUirBVbMYAiCUAZMd5+t66kXSoTZg8F+7dFtjVqihNHsB5ij2wLuMtIA/n6cZgxlLkC8WAt7UaLjYKvbT0ntPK4AP6NzJYF2tXSC2P0UgSLs1kbfqq7pnnpwzxGIeYkfcdjGPseiEvr28yd8KW7uS2cElZpJO4PN9bdSlmyyNNj87cNTCOCgiKjX0qvZPbDZ+BJCt4xUfYDi+Zg+z8gA1goBpoRhTeIKXx0W05xUgb5YMrSMBBPglapuP3oxXw+dMEYKjCvS8tKo8fL3kRrwWhk6QObNz4BNDrtx8jzjR3smp0yID/WFtqWAnarjW3FMfAqFVqrCaCJIYRoXzbnKLMfUbGsAmyf4hUJN80XUJmfJ8n0x3qXEiPWcKjU0O8g7JTfJhxej++W+zb8Ps2kxPW6jOKktbynbQIsb7eTotkC5sLBjUPawb5zf70dH4JE77BZkAAf+m9CLoFQhJC0tudVm1CN6OYNTDy4PoxbJon1TZq59Z9C1nhaeEAAAA==", "airport": "UklGRu4AAABXRUJQVlA4IOIAAAAwCQCdASo4ACgAPrlMokqnJCOhsrkrMOAXCUAYg4KCJfHeH8hjy12z3JLPjpdIJFy4ZFQYrhYO5bL1ujJPN6vAlP43emD54JcCF0oJ9ia58ZiAAPnWgwbms2pPep/klvwHpAfr+vU3fS419yYGhR8+N/1y6qmw5ToCWNl5Ti80RFtyU/buEbGnC6xQFDdnqZU0/nUdbwRvh6Oart7kPjnVJZIJR0gqLj7Lk3EsKW2OASSrSFDIBr139zFSOziPHpUUGZpzewZwwX7ffGap2uo+7p/4pHb7uV+grKuvYG0iAAAA", "andrassy-avenue": "UklGRhwBAABXRUJQVlA4IBABAACwCgCdASo4ACgAPr1QnkqnJSKhsBqsAOAXiWMAqSg4SKMI1d5SfFGaBNPh8jDA3XwLhdnBuFJhT5f2Tt/vt0cXWEHmqVwZOa8T7wPqeNiLvfDNqdwgaycG4yKCKDJQAP6wpuT2d8CYbjql3XTYqStULabzWNEVFkB9BH/9KEu1DXcVA9K4E2qakcT97okDJ70oksIQP1Yfm3TRCaWyyISNNxL39yxG0JoO0tr8SMyc7lSu7kfcTgNE+P42NsGUGqjqjownzBBig4hnEorFRGKQqSVuhRyws/rlWef88PoDem9lNrC6zbJwbmf9G3Mh//M9yaQxmanHjS2h3RcReOJ8YrXAUO3Mv86P0qQ3hiAAAA==", "basel-airport": "UklGRhABAABXRUJQVlA4IAQBAADwCQCdASo4ACgAPsFWokunpKMhqrgM+PAYCUAX3pAZ/Bu7YoFBDImWw4FLCOSixuzjuM3tqw4zrcxECeHRmQJt4e5Ncmk1M6aLUzZmfpe1phaK+/jHVRpAAP0NblmDwfLUNB9JZ7svRjxLyxcJp8M5kRMFJ5FkXyEG5UZLC5X2iELw7suOOaz2seXeHe9SmEGMqX/qFj6+CPSeeiAFXXU5F0Q/sy6qii16XCLlmQG1Ztkll7Q++L5czrYCxY8wOAL1u9TmYvKujBZtk0bsBHOMA3fkZEZw38OT72pC1NI0woVg0T44qQSGe6RpWeVPSpnWJQaDkyCczx0ZErC+OX1sfGoAAA==", "buda-castle": "UklGRhoBAABXRUJQVlA4IA4BAAAQCQCdASo4ACYAPr1Sn0qnJSKhsrSbMOAXiWMAtdBIBLXA7NMn7LUp4gKV+YCbbLM8QNS/3sKmeLD23tup4A2TuHuqPyWo7HgTsooJS6LqcgAA2daNxghnzIsUx1gLkQXHq0z51NjZ/ieinSWUEMnezQHhcS/aGmmyfH3YBN7f2yK5JQnzWQZYEgaOCn7AtKcfmJ8yb5pRIdsUEAUsJ39TNMNS2Bcnvnq5ANXo6hoLLAg6tL/8h10GWBLq+UgF6DwSQSbAvP4drT5uJLEPQ6eh/wgRyxfa13eiqIFWQDHAEwcJbgNYgh/tQNx0dke6/1gPi3OcL2pDb/u8KYyUKTXKhpj/CC93SqfTqfI28AA=", "bus-100e-city": "UklGRgQBAABXRUJQVlA4IPgAAACQCQCdASo4ACUAPsFMn0qnpCKuMrScycAYCWMAxQwECJxw+nvMzZz5y8LyqqcsYJ25mO9Dc1pV14et0nEboygefW4FaLltaVJUwSMIJ7AtQym4N0AAAP7DupjxcxlQ2uOJnvtIym2GQuHAkG72/Dvst44mueyICQ0Jl8mNGZxGUFz2XGLofEYOJNptxkCdEYTn7ZtHzMO3+p5OiQIwkbc1I975MoYVoylsPb9Hx5JeFTsX5Y12EUxFLF3fcyTEgSPrTYyARkIh0O+bOVqgLkRHadjjhyxNYfn9NOS78JuiJcLf2AIn1gahShM7Hg509JJ/vtg4It6AAA==", "bus-100e": "UklGRvQAAABXRUJQVlA4IOgAAABwCACdASo4ACUAPr1QoEqnJSMhsBVdUOAXiWMAxQw+hE8DzVEAh6npSRhD0k83KYVxKzHLE1RNGEwiVDhMYoo8UMYn9Yt9VH4UYkJ0AP7sUe+Udw1S3Euv68iUwjhlAyjH4O+a0uY8DaTY0NRIXcAwieZ/3CZrkUe0SLy+v7X21s45kXXfysB+V/nxk1FJzZS50S8rrf18fhPSgYROvWWcUAOvTtXQBoFFyg/TaLhRYCJngbSfOWFLwth9HceIfg9It3AFaqYcgsQLnq0nVMSQ1crBXQPxFd1RyL/nestivyddBVflAAAA", "central-cafe": "UklGRhwBAABXRUJQVlA4IBABAACwCQCdASo4ACUAPr1SnUqnJSKhsBgOqOAXiWUAv+RMxMHbeH+uqFZGxhwqCGyCJLwHTZ6QBGtW2ddOd2gD+U1XTFqXpp1cVTMmtzr7Sl4m+AC95IYd3gD+t0YLtCAgZ5ymqBO1uudVJu4WUIcZGdrrgnrv4/HnWbaY0gojJ3yAbzz0LefHN7fJBUH7cfXoI17tb1eAejAWvV1Ddm9ZK/ERxvMrQDkOovjpKiqT/RHqtZkN82j8ZqTs1mcQoQY8OlDDdBQhiEYan97xAxF1WP5lQWiKjPBRaJXzJbYCsBL+HqbtdvTBS09lWcM+P5CV0I4jVpfiQxq5wVdjyH0AUjNIyy/V5ABdtQhbuCxwbIGAAA==", "chain-bridge": "UklGRtoAAABXRUJQVlA4IM4AAADQBwCdASo4AB8APsFSp06npCOiKBgJWPAYCWMArk9RANahZ51dH9oT0u47mIeG9vCeBhxMRIJbU8YYVQTV9S7F50XeAEMsgAD+9CQZSVTCau8YUWrqY1HM3xbFrQFjprJGHB+1y6zdIHg8TOk0AhrK2lAdPYFEspKMFkdVoR3yW1VG3mP8v4qmE1o+8UXv0s95foMr3V+pN6kcO+iXhguNxC8U7AArTbN5lu4VgR8rBJrZDV9MY4QxjJM6fXbbnExxZ4eQeHWHuRilVcAAAA==", "costes": "UklGRigBAABXRUJQVlA4IBwBAACQCgCdASo4ACgAPrVMnkqnJKMhsrkuYOAWiWUAvz+EQDYWFLYgeQL3uIri1M494KD3W3Ezs9KsW4g4cHzoZ6WxXGcFOKxmlxO9B7tkX5rRQTO0FVy5LMc9hGSrXgAA/eyUnC5TvHR1KbFXDOLEsKoP79Mga+ZtWB6pBu1256jdtSUk5Lbu0upFMeAdfbwbd18uL+XbClaZ0TtsyreWMa2jgYCo91zAnEr1MUbjCh29bYCMqq7y36srtFg9JyfaEz1W9fPg54hf1gRVaWu65nhAaMlgdbu2XpH7FuIITEwetO7rIuwTdIo6HDMpwWz7fBEHbpoJ5YGCPAkcr3NoViFnfDH22H6DooMLOoB72q0amlcmMfDw/q+z7j5AAA==", "dohany-synagogue": "UklGRiQBAABXRUJQVlA4IBgBAAAwCwCdASo4ACgAPrFGmUqnI6IhurZsAOAWCUAW33xZC+DK+CDttjtfKrf9uUZTxTDbEaCfY40P63mN+x9R37qwoQl/Fq1lXaXBkzuA+1L0xdFqBnb73aaNNLgon7MtntaAAAD5O+/3BwWaoo3YoyzG+6RSCs6H/7Xf14Dq49iyHowKOZ2sc1+1ZXwxuqAvph/yzEC20F1G+Z/3hFH1BSbMYtgCcMHBYOqAjjant7jL7p0TB1KZYpKPN5zBaSoW9MS75AmJ9Y3gucy5om7XwCGw+Etui/4/0Fjh/mYJLR0RvvCFQLsVFsJG9rHwXCHCTXESytOfkuoCHaEjM0MXb4gsfxtVQs4UZF7X9hXFvF++HCznoCeWAAAA", "easyjet-bud": "UklGRjgBAABXRUJQVlA4ICwBAADwCgCdASo4ACgAPrlKmUqnJDMhtVgMAmAXCWoAtG3RO6/tP2Ne5DnRoz29xYvJZk0IQM/CL8oTLcs8XT+0jtxgDvj8fpySZD75vua1v+QhSYAl2OtNMRcgMNKP7e8kF4AA/qukuby9fsi9U+4tr+5CHaaMTJB7KpymoPL9zie/33ss1QWdSOIWCL++rkoGZ9gNMEglY8Eaffdt8ZnvhJS+lYq9MHrqfsHhHIyhrbwkdnZvlaBLbne0yZFxFWKOwjiUjRUUGDtGoTvJfsfZY5uzlOOvW3x3lokTJoBxRkze+unt3rkNw2GAdT310Oik9JQE2rV3/BEH+ZjE8uhXLahyfjYrzeftU22LcQDi7lx2Fq1Jvz07wmx4b6Cz0PI4GQrunJuclTRsJPeAAAA=", "essencia": "UklGRugAAABXRUJQVlA4INwAAACwCACdASo4ACgAPqlAlUqmI6Iht/46qMAVCWcAyYgfo7c/JC5L3jXUtK+gZEkThG6GX1hNimDnuPz/R8klruwllur7iOwJvlgr7qUjOaQA/ar2qWtnsceFiugRASgf5sr3rlY5fThSa5KRdro4hdcQeaPRuG2w168ouXGBDLq+Bta4xZCqsdmVt3/mJnQPQP+DzuyVLZUd6iZO9V4gN6UqUMio2V/Z9D9ix49IvawZNoP5mF5TD5Ljn9HYmPU8FA7OF6PEgpH3LX9C2Bjr1TkyjMFZlbSRWcXiMAAA", "fishermans-bastion": "UklGRu4AAABXRUJQVlA4IOIAAADQCACdASo4ACgAPqFGnkqmLyMhurs8AeAUCWMAuzAQLAK+xFzjLQS7IS5JTWMfoy4IL8m/V/4uzT6k4Fda0oCe/Nx4zdZN//79DB/xF/ygAP7v+bfV6C2tQ2iEKWSvIHsYl9r2vl95weu1h6FqrSo8ZjXAOD3enmhMeaBGpTuBeHxazscciP2WXCblwx8Sj2mYPwL15OyHMMWifTCIs3j4MvdxC9uOVT42RORJOYueDZP3vo7OJ9S38bQdNTMff8OjlhSY6CPwFZQP9UpZd+n1EbMzW4SMeZfdqa8+mn9mIAAA", "fuga": "UklGRkQBAABXRUJQVlA4IDgBAABwCgCdASo4ACgAPrlMoUqnJCOhsBVeqOAXCUAXz39QLuC2JCsmyyddj92mhECCFHxQmr5gvoyvDkXOIRGWxcgMYv9p0XnAY3cIzF45B/JXkRYsu5dizgj0soQxMAD+jw6rjNpTkVJZ6TIFlI/px9hgA6uRpdxJtGRss4ibFCYy6wv4yi8KGSluTV7xebiaEZ3gEJdORTnUgpomaN4j1FZv74pALw59iBbGCmcCIx7ZOAdkkBAmPFcWKcc6BgJpCu7CxOJPb+ORXtdg1+Rwo65Zpmg2lypOgnGKBdbmmuFAlGJOblB1Sf+0RUDKxdCOshUr2sjX/TNFXRiq4tbkAsWU8cgLwf7h3i9GuqQtAi97PFxpEMQIF3sFW3yAOMS6AdbRUwQZEqvzvT7T4uKSmR6uvWF6UHgAAAA=", "gellert-baths": "UklGRhQBAABXRUJQVlA4IAgBAACwCACdASo4ACgAPq1Gn0qmJCMiN/cdUMAViWIAwywdQYUfJX1N3urU9ZZ3NNf6IZN5S2btfyJFgy1xYAX4cFqCg1CLnBzk1d7ayu4tqAAA+bTKJRRdLlDqUxmsI/bPBkRjd9fUhNzmgkZVJiK0rOyTF3Tes2itstBG5l6nrg1MKbqWx5wzUS3kn4HlSxPkTAC8ZLfl9m1Lke1AOO6TschC0b9hCJaaXo+LZ5yJvkMdlW968F2DQ72cMDOsZk4/3Z8A7xPXzI8kRrGKkccob01ATYmMUBysPuQWBzAIfKFpg22OjNM8uKUfl/lPu0ToK0EPI++4SODAEErivBqBDuabmJrWwvANkAA=", "geological-institute": "UklGRvwAAABXRUJQVlA4IPAAAACQCACdASo4ACgAPqVImUqmJSKht/49UMAUiWVpZVT+2OHuiUaDQ/yB1SirlHXcH8QSbR2xTMij/ccBooK+YtaS/Yc3O+dJHXWvGDh+AAD+g9c7rA4KzbY962RYZkKMbvan3vuQzM25o6hygrbq6OBC17jLxTUDzVIxYZqLvAOM0Bz4BMgafaKnlXFlEaBrU0Fldw+wB9TLTt9l9doNRlADK3Z6Jns031VgNKJABaH4kSJOmaH/6VAjngeDTHo8r5mi5dOzlHvbqHRIM3RGhdLxCH0Ima/mO7tQf23SqMzLuEEhsQIEJkOmJ4APStKF2AA=", "gerbeaud": "UklGRnwAAABXRUJQVlA4IHAAAABwBACdASo4ACAAPsFgqVAvJSOmpAgB4BgJZQC4refAhdnyRaSTgVqmk3SMIAD+5h/LFXF3w73ZzcJ/6u/j772Ln8K3f12ULwb1RBK/mJigL3nkohBYuuFytfysR0hDuyhae1zhBKHyFPYFkWWDYgAA", "goli": "UklGRs4AAABXRUJQVlA4IMIAAAAwCQCdASo4ACUAPrVImkqnJCIhsr28yOAWiWcA0YNSTOooMLYaq4+p4Aw+02vsLkCSlP+ugv3I19dcoGpiMTtIboKerOEC7AUrdaQBMdaQclagAP5rCvQZWMBDSOQ0er/wc3sanK+ZR5EDyvBsDj+/kUMufydFZh+yCmPIw9yqUDPFyN3s9LbCElU+W97r8xTRgssoVecfB/r4r4/sWbRtqKE9DiNoFG7Scp+Sp9mAKw+5nMnZEz5MMi03IYhn8wAAAA==", "great-market-hall": "UklGRtIAAABXRUJQVlA4IMYAAAAwCACdASo4ACAAPsFMoUsnpCMhsBQN+PAYCWUAxchgaKHZS957nVF7bsK1gh4JfSLc72clQTNDYs872fRe4qHpxxz1LKOCAQxBqAD+/NYE3NjInTjvgZ4j6nvOG+G8w6+G3Q/tOV1Cc8v1Xmi874sLJRL63ZMAZ7XMKRtTnUNkAKgRdRkUBS6qE9R35V0omjiSFNXWonZzLLHKFHC9tGNG5ySZIkx/4mvxa+clm/vmFmEMz8hxQEuYyMCvdFkEgLC116iAAAA=", "gresham-palace": "UklGRhQBAABXRUJQVlA4IAgBAACwCACdASo4ACUAPq1InEqmJKKhtVv8AMAViWIAvj+YQplUB6hcmUlKWyyxQEN4y3BW+nuq566lHZov5oDriW+3G5oinde5+2mOANi7qwAA9wbG6IqjUw79QJkBGT/FDfUKGlQ3/r7rG/lFNkXKflqXYIUmVEP9W5ZDbDEQvMdE5Fs92SyXqHcDfPkLiQdxjqK1gFWBtpP9OVcJrvluWp3DRVSOuUm/+3SpMS/oXfBVsnb4PyQZV7J8fODFrRqOLDH0MSixC8jrzM1V3usmirdl9BXwsTc7G9kqqIGrL5I+BWTwwGOHkWQzlcegoe8lSjBzSKk8+yeV9hnzpiy0uzt87dOHyy4AgAA=", "heroes-square": "UklGRq4AAABXRUJQVlA4IKIAAACwBQCdASo4ACAAPrFKmkq/pKIhs+qr8BYJYwDAH8MFeErcD/DJ19BTROhbsG450cm1xHI8gcAA/tnKeaONfltQZdStz9tI5XMdnMRKzADvEWXRcOlhDKkfDs8WBDNdKJVN4bBPuRinig72bFcob2Wz8R17pVKFmJzSkwT+Go3Ps++0EGDXEve4jWn/5Z515WOr8/DhrHQFZJHyuY/565gAAAA=", "house-of-music": "UklGRgABAABXRUJQVlA4IPQAAADQCACdASo4ACgAPq1AmUqmI6Iht/xqqMAViUATpneS/oFbHlUfuXVahOoaUwosf07aN17LzFyWxf6JtTkmObTX3eDjDcHxoj9C5nAkdeoAAPkY5nViedcXALtzV73jmxgqcYUaYB3YbDJ+oLlzblbjhVRazTD/QZKmky/NWn1MPxIjRGy+NEh20nMvBIGytvsel6OvjBrMnJxQj08/7M7hhh3VZkQWKm0rHsoDQ3kQQD6raVXfb3e/ndfOTSxT8JPkNb/EbglYoABwrydQAZ3VrKE5U+zjogcDCK2VORd0af7cgPeVgGBS7y/DwH1AHbxVAAAA", "iroki-boltja": "UklGRgwBAABXRUJQVlA4IAABAACQCQCdASo4ACgAPqVClUqmJCIhurzMAMAUiWMAtc/pUS+oGvpDrk3cx6o4xI5kGsL/3F/GOwuUl3GHnj1fcLGmjCQJOm+WU7wYrlzyKi0NrPnizPEAAPckjB2xq6x/Y6TdFcbqglQ3pP3ycQZ6BBvyUQZmDDGqooGD1Htq/COyXWjm/lmQjj2dNFFM74EjPKQ4Yrd+FmVcbmMprKyzuCAS+LqLGbVn5vdAnMJYGhBuu0C68r0DszzHFfJDaJBl5SQvvIb5orgdofOR+Ni+AAXp9mFDuM1dbDvDZxQ2MT0NVyVA9VQldpAcv6Y9spRgPM7YVIB9DMXSGfXjYqZmwAAA", "kawamura": "UklGRh4BAABXRUJQVlA4IBIBAAAwCgCdASo4ACgAPr1MnkqnJCKhtVgIAOAXiUAZXgKHZ4DPupoXqxSp0/jsTnqDcy7z5lUY7uSJXtwp/JrHZwTGNhzMOPXDs0mTADeHN2I1acmsuKez4CjswnYA/vc9acR89YTtxmcs4ItdhshEB40ohH2iIdvxcFiXyMhdfA6cMiWI4QIEWtcaU0PfT1tGUH1quBltGdBuZB93xhKtYU7Vm+qoVM2dZ0uTvfeMzwuqwNJ0jspIe7tkGaiJVr+pzqVthXTmrEorOlrTb97HGJInVxh5dvuMUCRd3F/XSJ6cOjvsgIevZVksuKTAq7Zk6bmjE1fJH4jNE2Pndx2Po74MMoxar2aH1Y/uygU5L6BaAAAA", "kehli": "UklGRvQAAABXRUJQVlA4IOgAAADwCACdASo4ACgAPqVKmUqmJSKkurmYAMAUiWUAyrQelaAIGnQeLHilPe0+LNN1PP6tWdZgvEFobPBb7bguw33H2R/Lsf20tZme1LdIp6QxLAD+7t5vbZShejvPOXLIohshz1OdVv2Ua0pC8/JmINSwxKFded50nMGAUHzh6NJF6QuRNRsEKIUTrRNabZoJ644cRuMqewYuJVRTivncZQw3msUwNYn9Pn76g/ScQcfZ8ovoWs8aH+zBf5/hPcy/67/3XwDrOYH4nA1QIoxV6tlaQ89OREj7VjDgsWZWISN9JNvOa0D4PEAA", "keleti": "UklGRvQAAABXRUJQVlA4IOgAAABwCACdASo4ACgAPr1KnkqnJCKnMBqtUOAXiUAVUfRCL5MyrIIt/fPKtwCVPg/0j3pTp0i3f5CdLWm9vGEF5+hIE8N0q7RSYlwtNVfAAP7C5A0IUZ5i4TIfbyEKsn/LIjjwUELeKPQUZxQnRmIq565HhWudPjzUPFNgmxMGrH6P9Ag67aBaNqFvXBa6VIoRvJ82xH6k1Qmb9C8jxSUhXy9U17KYaGur9frLXFni53gOr5TC5JrnbWvAt3ObDeoNGt+xwkSd8mO1J18BblnUvlKjdD30zgH8/H3mOzj8XG+W06EA92kR4AAA", "kicsi-japan": "UklGRg4BAABXRUJQVlA4IAIBAABQCQCdASo4ACgAPrVQn0qnJSMhsrScyOAWiWcAzNJ3ZQe7kxrD6+ZXAiG67QK6XDu3rDdR5xKWZ88srVJuknLZy05yz260gKxwVCybfprmM/VlgAD945U2xTupBwQe9486p4mTiKVm4JyuwvF3pj71q1lYC7+3Ai2C9INJIG3FbABcD8DWF/tSzItM6jRzaUVKmgsBRYNGo8bmE0LYg/XyGsl4no0FloLpnroQdalD75tullzWtY5cx3fr7dulo02OJsHIDoezpUTXkgrFb/6CGAsTAXUcqUBjFEKH3/sLJBBlPYxDyyNlrhU2N8rs3Orx6wCSCIKRqlc//GesuHwAAAA=", "kiraly-baths": "UklGRiYBAABXRUJQVlA4IBoBAAAwCgCdASo4ACYAPrFOmkqnJKIhtVn8AOAWCWMAuzQdQbJorNrkz7kgD2Fd8CH8vqt4kbOWodVj8H4URsI3CLc61QEtSlPu8pQ2Yu06E1RA/UBBS6jd6oi5rgAA/V42vfdSRE+8luJx4BflWgzGCkx/f0jvkkDUOh7kubp9LFHSVq/SEn+bPfiF8PKEwBulHwiBS5iLzwEQTH+s18ef4+pvl4szLAGqWg1Oj/k1cCrXK21AgYS+I/OhqyRHOqIpAszzG9emZU84XGS3VwMWTFWuIHpiDa0b8fjYmZ05jAvg/OIaiK8Yaq0F/3nvG6b1ieNq6dZEFvhcRrHNDqydYBTapW3NFGcGr1nZkbR4bocqczBJpmKrQUNwAAA=", "liszt-academy": "UklGRhgBAABXRUJQVlA4IAwBAAAwCgCdASo4ACgAPsFQoUunpKMhqrQO+PAYCWMAxcgFlSkeYip4++m5Xz53ampk4NvP/7lKlsFfUECpyrNrvDHyB6c92xceNExW21xqOZotAGhlckKj1P7npzQA/lGLHp5WDAFnSmsfwYzZ+LLUU4OJ4nc1EJveG4J1gnLL8pYaQdzMllWMTqGx2geg7r8bMltTdvxGzOGQygllotL8wZq8a2iXQ7TwSJ0jWJ9KUFCD/wVYuIk2+WYRfYeODRsib0AQapHk6CN05HQ/XrxWktUeqjc6EXCF3tOEWuVA4IGiOAOiHKSljJAFidB65cmd64JXbcEEEJgjELkPUYpfrumY3LIfFejJ/A+ykAAA", "ludwig-museum-mupa": "UklGRh4BAABXRUJQVlA4IBIBAABQCgCdASo4ACUAPr1Kn0qnJCKktVYMAOAXiWMAwvgQ76UIBdkEhr8Wuxg/ckzn9QvB8oiLuWTFGO6SD80pwIeKBlbAz9CAtKYNXMhj8C88vpFgs6VVJLB9O7jgAP7zbPDlHV5xK05UvBgjbullgZ1/72DFDroR9+LgiaI7W9KiOOM+cVpUiaKA3RboAMwhXTKPPSr67TqUbKtt18fFiKk6ynXE9B21why5HMfc3ACZIuL0ThuRPH0aVcZQiG3LpWYFiS3hUvhOUh8flWexsSRztOPHtE5UtQNt63lxsjSOMtZGVLLcvj7z8zbl043smaMhs99frtxs4l1VZTA64GIZDiqScIc2PCeBACUwIJsAAAAA", "lukacs-baths": "UklGRhQBAABXRUJQVlA4IAgBAADQCACdASo4ACUAPq1Km0qmJKKhurTcAMAViUAWI/TJPxybaoKMhFUMdrneWbmchAc2dr0ZuQ4MXMeZXSHM59FwOSpZnrv81f1vFTf5CoAAAPkFPYu6/IEN+uNYqyLgaZ6T6XGsWQMB1kHXvim47XmgIgJECS+vG7Oy+RPmpdESjH0H4MFmsNDRPGUmBuMHbJv12gCS0YCIUw4j7RJGbYEHgqFcIuppiBDxysI+fSgQ6vJGqJ+EIlADz8d5kL/BTaMz1HClBrQbi4Qy9PQLF/Y5FpKKV9GTI+fMIDdz0A015THc30MlK1QevzZEutFC7EGwwvuKzYO16/CGk36sQ1+tYl92Y/IAAAA=", "millennium-underground": "UklGRgoBAABXRUJQVlA4IP4AAABwCQCdASo4ACgAPqVMmUqmLCKht/qtUYAUiUAXZoCpLH0dOdsfXspBhngCJ3kgSjaNoPcnM4+r4v87PnmbsOJfNzy1eIg4+FnLc5N8UHdEstiNzk4A/vix8KruIOX8DjBYT+hODAuuXnUSfQI+20u1CpJdUtnGD6nZbx0OZVQyJe0LNagf1JBHX6X7bz9zgTRZ2PvjcYnnoiSWwL4SZfWK4BUbptP0qLYP+5lF/uuTUNC4mn5CDkehHaijPcx3Z3rDUieh7HDlxVqnQZITwKgVpZv2hFSbyh1dQXTicXWA5BR0/SRVfoXkz9E9/eK7odCAjUSwBp8hi3+VhR5AAA==", "museum-of-applied-arts": "UklGRvYAAABXRUJQVlA4IOoAAADwCQCdASo4ACgAPp0+l0qlo6IhvV0YALATiWUAx2wyT8kxBssx8C6qUySZ2jRkG0ae+02D6F7v8UeJr+1Yy8dmIfCHZXZ9BfhjELEWFLnz8t1o7I0KKGAAAP7xysbjKQdJQna4UjWxVycrQtNm2GB48VOR+/dYHtrGsxvFmNeY0FOwsOGSpMGzkhuEjUUAYc3ui1sKyA2NP3Q8Nr5B1y3HvyOpyoAS05girnHWL7H3ealWFxr/hkbPaEnQUJeMYQeO+0CUny29bwghdE1DKa5ZfYWzLkDJbdg2J2DYPy3UX+aKISLtKvoAAAA=", "napraforgo-street": "UklGRvYAAABXRUJQVlA4IOoAAABQCACdASo4AB8APr1GnUqnI6Khs/zIAOAXiUAWX36gOV1zB+P3Tb+CbH1NWmyO/2oJt7CNuQRIfgNapoFz3BmTS119SfxHvQG6UIAA/vN1yXF6MZq+PB0qDfqx0eE5VC5P7fDTGX6C6gCidAvJWk11PiQ9f59zqNHnqoOMEg2rtk8WPOCEmIWkJL/Whrx0qE57FmLHIWNAYEq4MwbL8V4uPqG8NfrykuVDVfAOypXynbM3nelw7aU7+SXSiD6sndatVZZ3BPVNY6BqeUy9oqtMSxurE9g7El1KEtZYvc93ZtE++UPx669gAAA=", "new-york-cafe": "UklGRhwBAABXRUJQVlA4IBABAABwCgCdASo4ACgAPrFEmkqnI6Ihsr2+YOAWCWIAt3Ay9/qGOj6v65tPnHUSuaqAJeozys5f1wRGV0qrHTBDJcgqbDKs1Evxrf8hSVfEVT+uinzFGtL0Ojm/yVxE4AD++RcNiK2g67MXlmOBBjmVr0r09ubqWejirYrK/QaUMaGiS/CzVYsL9lYGDSqAegU0HWn3oodWbzG5nNr2BlRPszaFd7L4E/hckJKg+++78ANOfoKyey9sS8zvzE6r3Q3vPvhA4dbLQunHi1fl0aDAZ7VkBDmb/OPyEEExUOajT/ZERb3bzBeCV+fbryMlpjhTWMk0aUvgfIy1Tdokk0v7F/eyz+/AhSNkgdOHeo21A+mYAA==", "opera-house": "UklGRuoAAABXRUJQVlA4IN4AAADQCQCdASo4ACgAPrFImUqnJCIktV38AOAWCWcAyy9RqfV4TU9CS7X4yYzXlzTaYzWWwXcFe+Ske07Xhiob6hVIkR6yXKt1t4hJaCipyvAXfZPbdeH4DUAA/lmkQ1DfzpF6MiHZuysjoBP3k9N9KkV23LOTYHeXQu+SkappQ3EcJpJOsNziVL0X/5zmB4dqLYT27IF+fkgE+6mJwmw2CEeSUjU4JwemeCWS+N6Op+Vi4XWypyMFX4vBTwsn47QfModvbD0S8Oqsw/ZE9GfqzP7GLdpv11+kCn1J5wAAAAA=", "parliament": "UklGRtQAAABXRUJQVlA4IMgAAABwBwCdASo4AB8APqE6l0qmIyIhu/24AMAUCWMAsR72iOB/BXBf2hluKeYFre/QmCvY715aB+LswdkVP6RIP+TVUd1UMgD+jpAAMzFnMyd3uruTzRLD0p+hWzmfXaCFWDgrLlKzWiqR0QpK833GcxxUpwHHxISQY80vgxKI1PF5GKjf4RLPVosZp1iAVvvNAJ0kXBD9ai7GTf++cBJ1GelJJ3cfhV1t9sW0YmHOg0T9FkuqaHMa82Gm5IULRUzHQdozNUfgVbAAAA==", "postal-savings-bank": "UklGRg4BAABXRUJQVlA4IAIBAABQCQCdASo4ACgAPrFMm0qnJKKhtVYN+OAWCWUAxQtig0wkplM51koi/6xf0Y6NHAJQU/m+EL/k5+DS2BDNLwXjdmuxiNd070WewZWD3GHKUo2EAAD+t0XDxAzD1b65ZPI6BtuWFsi5dFyn0kkC8PEcbZCZm4rmJoapk65QU+2co7rXLATOhOY3yqT8uqihuM2aUDHS0PvjAv+T08IkVwb6bDR5cO+yyWLmgXt+lqmtZCu8n9YWvC8ZAuOfzJ6rEOvaz6QQTBnMgaKcgBnrQzoFsrsmLFWlzp93cSYuGQ4zVUO4KWuxWfw7wpL9BZsORWgVftjM+JE6S00GISGCwmwAAAA=", "rudas-baths": "UklGRv4AAABXRUJQVlA4IPIAAAAwCgCdASo4ACEAPrFQnUqnJamhsrkuYTAWCWUAvzgSq7imjKBLqeq7JCdy9jAi3dFmeZn0Aza0VINmyKEZh6xucszRQvYIRubB/3U0LOmeXfGHNvBFgXpPsgAA/vBJh9dm2wGjHvOnaQtOSBzXz8lxiHRN64QuJ/yW4kqvuGWZK3ZrY+dmmcIaa6rRC6MW1XptkDkJOGm3vkLH7rQ82XQJGf91ny2QM+ke2r5Lfk4oweIQgKnxr5BJUiDoOcwEvjvG4Gks6QM93Zyc26JXeM+FOMAzQTQwoDddSxPeWh8YI39EyAzq7mu6iigwq0ZgAswAAA==", "szechenyi-baths": "UklGRgABAABXRUJQVlA4IPQAAABwCQCdASo4ACUAPrFKmkqnJKKiNVv8AOAWCUAYe/vpgAUo2d6Ib9LGy2HYFejZTFtF2GhqjRxcOqjsaN8k9U7MyN6U5iil5sYrw8p/bwYAJREt0AAA/u1UoxD5zfojbau9rl+ogvyZlzeyaHtlmGNKuibZazpoeJJQxtsiqM3YvZodnHmQGGmsnl5GngZmrqXOascVYrUdpsLuc/45nS/sE1aPa3ON03R1W99Z6gwP2TGpoa+BlkWACbEbWCjitfRD+lWuEB79tuFH/fCultAFUWttB2+rhi1W5CaITaJ3jaBJzpw/opgnJzOe2g0wnS297AAA", "szimpla-kert": "UklGRhYBAABXRUJQVlA4IAoBAACwCQCdASo4ACUAPrFOnkqnJKMhsrkuYOAWCWMAwvgPH0DBDQXN599uRZbQY2CXppdlgJJbYaXBv9geVpzo6COEBSZlDeSwykTgGgAPUhXMUxHb5FQAwAD+abF2o6kzb7gckLdlofgRZctI4p12NDML4h2dQaCeCLb5pLlV6Z68wf/msiqPSY8D9UKdH0nc/eStGCNYbHS2Fs4EtYr4OJ23r02Y+VUJOJp7OgqQjX9q9qsrAAJZqfyfFT9kC4n8tnCTc0fwGjcYimbGFkSTNredbOTQ/SnkSBvOu3sM7r1V8uHWnh7ACLfIEw7JaU2ZsA+sbmr6sDpwd3vINgnYIKXdTUdbHR9oT6wAAA==", "tati": "UklGRg4BAABXRUJQVlA4IAIBAACwCACdASo4ACgAPrlMoEqnJCMhtVYMAOAXCWUA0UQ0EHk4cAtsWr8MZxKGE/LKfpy4yj9cfE46qj8w43y2+gi6l+icz2LueR5nRZayWEAA/tWdWBYlnvBwhUbfm39VzAT5oqiT8JZGxuvEX0dJiG4vQjsSqp/wb/JIYqmWkQwUhEq5NAVWxk/WMUxVWbI4ZNhssIyvdEOSjGC1ee0GHR8TX0b0VHtaOhy0T9wGwIWWeBBXiWDDzkNSIt1zxACE5PUdoP5xusXtPi/P5+YaLgHV4E8mDh/yCzvrF0Tw60o7AKZzhIjxvJHR3TWS5ujKRzOlI6sjq1a94lEnNkiAUFPAAAA=", "toldi-klub": "UklGRvgAAABXRUJQVlA4IOwAAAAwCQCdASo4ACgAPrlMm0qnJCIiNVYMAOAXCWcAznQ4SGMOM7ny+3SBT5OxW2Z8TcymkkJ3VOlD701K137vo6IbO+mcydgQ7jGvNmG7DOuscfYAAP14piOcV4nCuO7SRVBVucpk/XNJ3CMK090WCYOclQ7MiGiY/MrLIbY/O9cRK+wmtvJ/m3lQWUDueTRDbUnxhNZjVfnieSdmAwGrMm6zlK+tTmKBiLlbI/10q08t3fwy2N5itmwDeb5wEGbir+gV5SKRqKQVpTjx99myAMmpIjmFn2LmweJbxIJfcZg7HrZK8x8i1/TXRFRwAA==", "xmas-basilica": "UklGRhABAABXRUJQVlA4IAQBAABQCgCdASo4ACgAPrVMnEqnJKKhtVn6AOAWiWUAyX/yjA4HMWqqWoazSWSAeRPfd9s+wr4qEoXi9rVxqAYn1gMiKPhB0p+npLZFaniEc6yOb0UWIXJkRW/JO1wAAP77I1DGVIziDsdHCBIx3M9aAueLYV3PUgVBu0yX0fIObiwmfzMlLt3/c0tnIZrW6f7UnYLkw/2oh5ugZicnVWhLedOX2s3J1YvvbXNosBz6rg5Gc/By1iVii1vffPMmBpkStiydB8uolw80pQhrOZlj1p8U8LzqOp29SH1DKaXxkJESSR7W2bTxdloW02hPoaDkViKyI/WJGXpGE5U2aEGZz+ArjEAAAA==", "xmas-vorosmarty": "UklGRjYBAABXRUJQVlA4ICoBAABwCgCdASo4ACUAPq1CnEqmI6MhtVv9+MAViWMAqS1BV6ASlFQWvQfaWO8VJdHstdfEzyUvpmG2T6gEaWWtkAuOk5MG02VFx2yssGY6PLwpgmM4NhBZQCpNory4AAD5NzSNJp4zuQHj8ZU9E4oevt22WDtVfWoo3z1eGNt1HJHRJeXHkOK6ufbQKAd19oxFcd6m63l139A2hx15ZFB9jLHGb2TQrBJdzTrOOcWhpoLlV03odWDyQev8qvLUS4FV+LlBh5ksP93F3RTxN5Prl71r+AWiiAC3ZBK43t6erLN3ZEQ8upY6++a0tnBMHYrSbQxqM46xfe6U1gr6GqK8k7F3xB+83xL4b8MhQQhbUtS2Eu51ZpjbC58Oyxbu+CGLhjaBGcnPyR+AAAAA"};
/* 장소 사진: 새로 넣은 것은 모두 Wikimedia Commons의 재사용이 허락된 사진이다. n은 무엇을 찍은 것인지. PY5는 [보일 자리 %, 위 덮개, 아래 덮개, 흑백일 때 밝기]로 흰 글자의 대비가 4.5를 넘게 사진마다 계산했다 */
var PH5={"airport":{"f":"../../budapest/pc/airport.jpg","credit":"ほっきー","lic":"CC0","page":"https://commons.wikimedia.org/wiki/File:Terminal_of_Liszt_Ferenc_Airport_2025.jpg","n":["부다페스트 공항 2터미널","Budapest Airport, Terminal 2"]},"bus-100e":{"f":"../../budapest/pc/bus-100e.jpg","credit":"Salsim5774","lic":"CC BY-SA 4.0","page":"https://commons.wikimedia.org/wiki/File:100E_steht_am_Budapester_Flughafen.jpg","n":["부다페스트 공항에 선 100E 버스","Bus 100E at Budapest Airport"]},"bus-100e-city":{"f":"../../budapest/pc/bus-100e-city.jpg","credit":"Kemenymate","lic":"CC BY-SA 4.0","page":"https://commons.wikimedia.org/wiki/File:100E_busz_(NCA-462).jpg","n":["100E 공항버스","Airport bus 100E"]},"easyjet-bud":{"f":"../../budapest/pc/easyjet-bud.jpg","credit":"Sebleouf","lic":"CC BY-SA 4.0","page":"https://commons.wikimedia.org/wiki/File:Budapest_Liszt_Ferenc_International_Airport_-_G-EZBI_EasyJet_(2018).jpg","n":["부다페스트 공항의 이지젯 비행기","An easyJet aircraft at Budapest Airport"]},"basel-airport":{"f":"../../budapest/pc/basel-airport.jpg","credit":"Fanny Schertzer","lic":"CC BY-SA 3.0","page":"https://commons.wikimedia.org/wiki/File:A%C3%A9roport_B%C3%A2le-Mulhouse.jpg","n":["바젤 유로에어포트 터미널","EuroAirport Basel terminal"]},"xmas-basilica":{"f":"../../budapest/pc/xmas-basilica.jpg","credit":"Random photos 1989","lic":"CC0","page":"https://commons.wikimedia.org/wiki/File:Budapest,_Szent_Istv%C3%A1n_t%C3%A9r,_kar%C3%A1csonyfa,_1.jpg","n":["2023년 마켓","The market in 2023"]},"xmas-vorosmarty":{"f":"../../budapest/pc/xmas-vorosmarty.jpg","credit":"ucsendre","lic":"CC BY-SA 3.0","page":"https://commons.wikimedia.org/wiki/File:Budapest,_V%C3%B6r%C3%B6smarty_t%C3%A9r_(2009_kar%C3%A1csonyi_v%C3%A1s%C3%A1r)_-_panoramio_(2)-crop.jpg","n":["2009년 마켓","The market in 2009"]},"fuga":{"f":"../../budapest/pc/fuga.jpg","credit":"Globetrotter19","lic":"CC BY-SA 3.0","page":"https://commons.wikimedia.org/wiki/File:FUGA,_Eingang,_2021_Belv%C3%A1ros-Lip%C3%B3tv%C3%A1ros.jpg"},"tati":{"f":"../../budapest/pc/tati.jpg","credit":"Derbrauni","lic":"CC BY 4.0","page":"https://commons.wikimedia.org/wiki/File:TATI_Farm_to_Table_restaurant_(Budapest).jpg"},"kawamura":{"f":"../../budapest/pc/kawamura.jpg","credit":"Globetrotter19","lic":"CC BY-SA 4.0","page":"https://commons.wikimedia.org/wiki/File:Doh%C3%A1nystrasse_54,_Japanisches_Restaurant,_2026_Erzs%C3%A9betv%C3%A1ros.jpg"},"goli":{"f":"../../budapest/pc/goli.jpg","credit":"Illustratedjc","lic":"CC BY-SA 3.0","page":"https://commons.wikimedia.org/wiki/File:AranyJanos-utca-32-OSA-Archivum-2.JPG","n":["골리가 있는 건물(아라니 야노시 거리 32번지)","The building Goli is in (Arany János utca 32)"]},"kicsi-japan":{"f":"../../budapest/pc/kicsi-japan.jpg","credit":"Globetrotter19","lic":"CC BY-SA 3.0","page":"https://commons.wikimedia.org/wiki/File:%C3%9Cll%C5%91i_Stra%C3%9Fe_40_und_42,_2021_J%C3%B3zsefv%C3%A1ros.jpg","n":["키치 야판이 있는 건물(윌뢰이 거리 40-42번지)","The building Kicsi Japán is in (Üllői út 40-42)"]},"essencia":{"f":"../../budapest/pc/essencia.jpg","credit":"Globetrotter19","lic":"CC BY-SA 3.0","page":"https://commons.wikimedia.org/wiki/File:Sas_Stra%C3%9Fe_17,_Erdgeschoss_R,_2021_Lip%C3%B3tv%C3%A1ros.jpg","n":["에센시아가 있는 건물(셔시 거리 17번지)","The building essência is in (Sas utca 17)"]},"costes":{"f":"../../budapest/pc/costes.jpg","credit":"Antissimo","lic":"CC BY-SA 3.0","page":"https://commons.wikimedia.org/wiki/File:Costes_Restaurant,_Budapest_02.JPG"},"kehli":{"f":"../../budapest/pc/kehli.jpg","credit":"Bence Damokos","lic":"CC BY-SA 3.0","page":"https://commons.wikimedia.org/wiki/File:K%C3%A9hli_vend%C3%A9gl%C5%912.JPG"},"keleti":{"f":"../../budapest/pc/keleti.jpg","credit":"Random photos 1989","lic":"CC BY-SA 4.0","page":"https://commons.wikimedia.org/wiki/File:Budapest,_Keleti_p%C3%A1lyaudvar,_13.jpg"}},
  PY5={"veli-bej-baths":[45, 0.53, 0.57, 1],"airport":[60,0.45,0.59,1],"andrassy-avenue":[50,0.59,0.32,1.02],"basel-airport":[48,0.58,0.6,1.14],"buda-castle":[50,0.58,0.51,1.0],"bus-100e-city":[52,0.6,0.6,1.66],"bus-100e":[62,0.6,0.62,1.72],"central-cafe":[50,0.61,0.62,1.41],"chain-bridge":[50,0.6,0.62,1.9],"costes":[45,0.47,0.62,1.24],"dohany-synagogue":[15,0.54,0.56,1],"easyjet-bud":[42,0.6,0.61,1],"essencia":[52,0.46,0.59,1.05],"fishermans-bastion":[25,0.5,0.52,1],"fuga":[17,0.6,0.62,1.28],"gellert-baths":[25,0.4,0.57,1],"geological-institute":[50,0.6,0.49,1],"gerbeaud":[50,0.4,0.36,1.48],"goli":[62,0.47,0.41,1.05],"great-market-hall":[50,0.6,0.49,1],"gresham-palace":[50,0.53,0.55,1.06],"heroes-square":[50,0.42,0.56,1],"house-of-music":[50,0.58,0.58,1.15],"iroki-boltja":[4,0.54,0.55,1],"kawamura":[32,0.56,0.59,1],"kehli":[55,0.6,0.53,1.09],"keleti":[45,0.5,0.47,1.09],"kicsi-japan":[62,0.51,0.56,1],"kiraly-baths":[30,0.53,0.59,1.24],"liszt-academy":[50,0.52,0.55,1.11],"ludwig-museum-mupa":[50,0.52,0.61,1.18],"lukacs-baths":[50,0.56,0.53,1.17],"millennium-underground":[50,0.61,0.53,1.11],"museum-of-applied-arts":[50,0.55,0.54,1.06],"napraforgo-street":[50,0.6,0.52,1],"new-york-cafe":[50,0.56,0.59,1],"opera-house":[50,0.59,0.51,1.03],"parliament":[50,0.55,0.52,1],"postal-savings-bank":[50,0.52,0.51,1],"rudas-baths":[50,0.52,0.61,1.12],"szechenyi-baths":[50,0.56,0.56,1],"szimpla-kert":[50,0.54,0.61,1.38],"tati":[88,0.61,0.61,1.88],"toldi-klub":[50,0.61,0.62,1.35],"xmas-basilica":[62,0.46,0.61,1.4],"xmas-vorosmarty":[72,0.6,0.62,1.7]};
for(var i5 in PH5)if(P[i5]&&!P[i5].photo)P[i5].photo=PH5[i5];
/* 이동 일정은 장소가 같은 공항이라도 버스와 비행기를 그 사진으로 보인다 */
function pho5(it,p){var h=it&&it.h||'';if(!p||p.id==='airport'){if(/100E/i.test(h))return PH5[/^(시내|Leave)/i.test(h)?'bus-100e-city':'bus-100e'];if(/이지젯|easyJet|EZS/i.test(h))return PH5['easyjet-bud'];if(/바젤 공항|Basel airport|EuroAirport/i.test(h))return PH5['basel-airport']}return p&&p.photo||null}
function img5(it,p){var q=pho5(it,p);return q?q.f:''}
function thK(f){return f.replace(/^.*\//,'').replace(/\.\w+$/,'')}
var OK5={},NO5={};
function pic5(f){if(!f||NO5[f])return '';var k=thK(f),v=PY5[k]||[50,.5,.6,1];return '<span class="pi" aria-hidden="true" style="--t:'+v[1]+';--o:'+v[2]+'">'+(BL5[k]?'<img class="pb" src="data:image/webp;base64,'+BL5[k]+'" alt="" style="--k:'+v[3]+';object-position:50% '+v[0]+'%">':'')+'<span class="ps"><img src="pc/c-'+k+'.webp" data-f="'+esc(f)+'" alt="" draggable="false" decoding="'+(OK5[f]?'sync':'async')+'" style="--k:'+v[3]+';object-position:50% '+v[0]+'%"></span></span>'}
/* 사진이 온 뒤에 글자를 희게 바꾸고, 못 받으면 유리 카드로 남긴다 */
function got5(e,ok){var n=e.target,f=n.dataset&&n.dataset.f,c;if(!f||!(c=n.closest('.ci')))return;if(ok){OK5[f]=1;c.classList.add('pt')}else{NO5[f]=1;c.classList.remove('pt');n.closest('.pi').remove()}}
stage.addEventListener('load',function(e){got5(e,1)},true);stage.addEventListener('error',function(e){got5(e,0)},true);addEventListener('online',function(){NO5={}});
/* ===== 시안 5: 홈의 카드 한 장이 화면 한 장면이다. 재질·크기·움직임은 참고 영상을 프레임으로 잰 값(폭 360 기준), 글과 자료는 이 여행의 것 ===== */
var EN5=document.documentElement.lang==='en',X5=EN5?{prep:'Bookings',todo:'To confirm',yes:'Confirmed',allok:'Everything is confirmed',see:'See the list',goT:'Basel to Budapest',backT:'Budapest to Basel',goL:'Outbound · Fri, Dec 25',backL:'Return · Mon, Dec 28',goB:'Show outbound',backB:'Show return',arr:'Arrives',q:'Today’s line',yr:'Written',plan:'Plan',near:'Nearby',at:'Starts',from:'From here',none:'No time',day:'On',dated:'On a day',undated:'No day yet',ph:'Find a place',ex:'All places',cats:'By kind',zone:'Area',has:'Saved',cnt:function(n){return n+(n===1?' place':' places')},zero:'No place matches',zero2:'Try another word',note:'Write a note',clr:'Clear'}:
  {prep:'예약 준비',todo:'확인할 것',yes:'확인했습니다',allok:'모두 확인했습니다',see:'목록 보기',goT:'바젤에서 부다페스트로',backT:'부다페스트에서 바젤로',goL:'가는 편 · 12월 25일 금',backL:'오는 편 · 12월 28일 월',goB:'가는 편 보기',backB:'돌아오는 편 보기',arr:'도착',q:'오늘의 문장',yr:'쓴 해',plan:'일정',near:'근처',at:'시각',from:'여기서',none:'시간 미정',day:'날',dated:'날 정함',undated:'날 미정',ph:'장소 찾기',ex:'모든 장소',cats:'갈래별',zone:'자리',has:'담은 곳',cnt:function(n){return n+'곳'},zero:'맞는 장소가 없습니다',zero2:'다른 낱말로 찾아 보세요',note:'수집에 쓰기',clr:'지우기'};
var TC5={bath:'#17a4ff',arch:'#9a78f2',design:'#ff9a2b',cafe:'#ea5cf7',food:'#ff6a4d',night:'#5b6cf0',move:'#2fb98a'};
var IC5=(function(){var s=function(d){return '<svg class="ic" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">'+d+'</svg>'};return{
  bath:s('<path d="M3 13c2-1.8 4-1.8 6 0s4 1.8 6 0 4-1.8 6 0M3 18c2-1.8 4-1.8 6 0s4 1.8 6 0 4-1.8 6 0M9 3.5c-1.4 1.7 1.4 3.3 0 5M15 3.5c-1.4 1.7 1.4 3.3 0 5"/>'),arch:s('<path d="M4 20h16M5.5 20v-9M10 20v-9M14 20v-9M18.500 20v-9M3.500 8.500L12 4l8.500 4.500z"/>'),
  design:s('<path d="M9 18V6l10-2v11.500"/><circle cx="6.500" cy="18" r="2.500"/><circle cx="16.500" cy="15.500" r="2.500"/>'),cafe:s('<path d="M4.500 9h12v5.500a4.500 4.500 0 0 1-4.500 4.500H9a4.500 4.500 0 0 1-4.500-4.500zM16.500 10.500h1.300a2.400 2.400 0 0 1 0 4.800h-1.300M8.500 3.500v2.500M12.500 3.500v2.500"/>'),
  food:s('<path d="M7 3.500V20M4 3.500v5a3 3 0 0 0 6 0v-5M17.500 20v-7M17.500 13c-2.500 0-3-2-3-4.500 0-3 1.500-5 3-5z"/>'),night:s('<path d="M19.500 14.500A8 8 0 0 1 9.500 4.500a8 8 0 1 0 10 10z"/>'),move:s('<rect x="5" y="3.500" width="14" height="13.500" rx="3"/><path d="M5 11h14M8.500 20.500l1.500-3.500M15.500 20.500L14 17M8.800 14h.01M15.200 14h.01"/>'),
  plane:s('<path d="M3.500 11.500l17-7.500-7.500 17-2.200-7.300z"/>'),ok:s('<path d="M6 12.500l4 4 8-9"/>'),find:s('<circle cx="11" cy="11" r="6.500"/><path d="M16 16l4 4"/>'),pen:s('<path d="M5 20h14M7 16l.6-3L15.500 5a1.800 1.800 0 0 1 2.600 2.600L10 15.500z"/>'),x:s('<path d="M7 7l10 10M17 7L7 17"/>'),go:s('<path d="M9.500 5.500L16 12l-6.500 6.500"/>'),list:s('<circle cx="12" cy="12" r="7.500"/><path d="M12 8v4.300l2.800 1.700"/>')}})();
var V5={u:1,car:[],tab:{},pos:{},key:'',q:'',last:-1,ret:0,wall:[]},FULL=[];
/* 움직임: 전환 알약은 넘쳤다 돌아오는 용수철(0.12초에 13% 넘침), 도는 카드는 0.6초 감속 */
function sp5(t){var w=31,z=.54,wd=w*Math.sqrt(1-z*z);return 1-Math.exp(-z*w*t)*(Math.cos(wd*t)+z*w/wd*Math.sin(wd*t))}
function bz5(x1,y1,x2,y2){return function(x){if(x<=0)return 0;if(x>=1)return 1;var a=0,b=1,t=x;for(var i=0;i<18;i++){t=(a+b)/2;var X=3*(1-t)*(1-t)*t*x1+3*(1-t)*t*t*x2+t*t*t;if(X<x)a=t;else b=t}return 3*(1-t)*(1-t)*t*y1+3*(1-t)*t*t*y2+t*t*t}}
var EZ5=bz5(.36,0,.16,1),EO5=bz5(.16,.84,.24,1);
function placeX(p){return{k:'place',cat:p.cat,day:'place',p:p,c:COL[p.cat]||'#ccc',dark:DARKC[p.cat],img:p.photo?p.photo.f:'',id:p.id}}
function km5(a,b){var r=Math.PI/180,x=(b.lng-a.lng)*r*Math.cos((+a.lat+ +b.lat)/2*r),y=(b.lat-a.lat)*r;return Math.sqrt(x*x+y*y)*6371}
function dist5(k){return k<1?Math.max(50,Math.round(k*20)*50)+' m':k.toFixed(1)+' km'}
/* 장면 덱. FULL은 앱 원래의 카드 목록(일정·장소)이고 목록·지도·담기는 이것을 쓴다 */
function buildDeck(){
  buildFull();var all=deck;deck=[];
  if(mode==='plan'){
    ['check','flight','quote'].forEach(function(k){var x=all.filter(function(y){return y.k===k})[0];if(x)deck.push(x)});
    DAYS.forEach(function(d){var L=all.filter(function(y){return y.day===d.id});
      deck.push({k:'day',day:d.id,c:'#dbdbdb',L:L,d:d,id:'day'+d.id});});
    if(typeof DD!=='undefined'&&DD&&DD.day)all=all.filter(function(y){return y.day===DD.day})}
  else if(mode==='mine')deck.push({k:'mine',day:'mine',c:'#dbdbdb',L:all,id:'mine'});
  else deck.push({k:'find',day:'place',c:'#dbdbdb',id:'find'},{k:'wall',day:'place',c:'#dbdbdb',id:'wall'});
  FULL=all}
function carNow(){return V5.car[cur]||null}
function curX(){var c=carNow();if(c)return c.L[Math.round(c.pos)]||{};return deck[cur]||{}}
function curEl(){var c=carNow();return c?c.els[Math.round(c.pos)]||cards[cur]:cards[cur]}
function curFull(){var x=curX(),i=FULL.indexOf(x);if(i<0&&x.k==='item')i=FULL.findIndex(function(y){return y.k==='item'&&y.day===x.day&&y.j===x.j});if(i<0&&x.p)i=FULL.findIndex(function(y){return y.p&&y.p.id===x.p.id});if(i<0)i=FULL.findIndex(function(y){return y.k===x.k&&x.k!=='item'&&x.k!=='place'});return i}
function goFull(i,smooth){var x=FULL[i];if(!x)return;
  if(mode==='place'){V5.q='';V5.tab.find=0;V5.pos.find0=i;var fc=cards[0];fc.querySelector('input').value='';fc.classList.remove('hasq');tabPut(0,0);carFill(0);go(0,smooth);return}
  if(mode==='mine'){if(!x.p)return;var t=placeDay(x.p.id)?0:1;V5.tab.mine=t;V5.pos['mine'+t]=Math.max(0,mineL(t).findIndex(function(y){return y.p.id===x.p.id}));tabPut(0,t);carFill(0);go(0,smooth);return}
  var s=deck.findIndex(function(y){return x.k==='item'||x.k==='empty'?y.k==='day'&&y.day===x.day:y.k===x.k});if(s<0)return;
  if(x.k==='item'){V5.tab['day'+x.day]=0;V5.pos['day'+x.day+'0']=x.j||0;tabPut(s,0);carFill(s)}go(s,smooth)}
/* 다음 일정: 여행 중이면 지금 뒤의 첫 일정 */
function nextJ(d,L){var n=Date.now(),j=0;if(DATE[d]!==new Date(n+36e5).toISOString().slice(0,10))return 0;
  for(var i=0;i<L.length;i++){j=i;var m=L[i].it?tm(L[i].it.t):-1;if(m>=0&&new Date(DATE[d]+'T'+hm(m)+':00+01:00').getTime()+(L[i].it.d||45)*6e4>n)break}return j}
/* 가까운 곳: 카드를 열면 맨 아래에. 그날 일정에 있는 곳은 빼고 1.5 km 안 세 곳까지 */
function nearL(p,d){if(!p||!p.lat)return [];var on={};on[p.id]=1;(T().days[d]||[]).forEach(function(it){if(it.place)on[it.place]=1});
  return D.places.filter(function(q){return q.lat&&!on[q.id]&&q.cat!=='move'}).map(function(q){var x=placeX(q);x.km=km5(p,q);return x}).filter(function(x){return x.km<=1.5}).sort(function(a,b){return a.km-b.km}).slice(0,3)}
function nearH(p,d){var L=nearL(p,d);return L.length?'<div class="lbl">'+esc(X5.near)+'</div>'+L.map(function(x){return '<button class="row nr5" data-p="'+esc(x.p.id)+'"><span class="sw" style="--c:'+(TC5[x.cat]||x.c)+'"></span><span class="t">'+dist5(x.km)+'</span><span class="n">'+esc(x.p.ko)+'</span></button>'}).join(''):''}
function mineL(t){return FULL.filter(function(x){return x.p&&(t?!placeDay(x.p.id):!!placeDay(x.p.id))})}
function findL(){var q=V5.q.trim().toLowerCase();if(!q)return FULL.slice();
  var W1=q.split(/\s+/),f=function(p){return (p.ko+' '+p.name).toLowerCase().indexOf(q)>=0?0:1};return D.places.filter(function(p){var h=(p.ko+' '+p.name+' '+(p.area||'')+' '+(CAT[p.cat]||'')+' '+(p.desc||'')).toLowerCase();return W1.every(function(w){return h.indexOf(w)>=0})}).sort(function(a,b){return f(a)-f(b)}).map(placeX)}
function catL(){return D.categories.map(function(c){var L=D.places.filter(function(p){return p.cat===c.id});return{k:'cat',cat:c.id,n:L.length,h:c.label,ps:L,c:COL[c.id]}})}
/* 조각 */
function tag5(t,ct){return '<span class="tg5" style="--t:'+(TC5[ct]||TC5.bath)+'">'+esc(t)+'</span>'}
function meta5(a,b){return '<span class="mt5">'+(a?esc(a)+': ':'')+'<b>'+esc(b)+'</b></span>'}
function hl5(t,q){t=String(t);if(!q)return esc(t);var lo=q.toLowerCase(),i=t.toLowerCase().indexOf(lo);if(i<0)return esc(t);if(i>54){t='…'+t.slice(t.lastIndexOf(' ',i-22)+1);i=t.toLowerCase().indexOf(lo)}return esc(t.slice(0,i))+'<mark>'+esc(t.slice(i,i+q.length))+'</mark>'+esc(t.slice(i+q.length))}
/* 찾은 말이 이름에 없으면 어디서 맞았는지 한 줄로 보인다 */
function why5(p,q){if(!q)return '';var l=q.toLowerCase(),hit=function(s){return String(s||'').toLowerCase().indexOf(l)>=0};if(hit(p.ko))return '';var L=[p.name,p.area,CAT[p.cat],p.desc].filter(hit);return L.length?hl5(L[0],q):''}
function item5(x,i,kind){var h,q=V5.q.trim();
  function nm5(a,b){return '<b class="nm so">'+a+'</b>'+(b?'<span class="ds">'+b+'</span>':'')}
  function two5(a,b){return '<b class="nm">'+a+'</b><span class="ds">'+b+'</span>'}
  if(x.k==='cat')h='<div class="r1">'+tag5(x.n,x.cat)+meta5(X5.has,X5.cnt(x.ps.filter(function(p){return isMine(p.id)}).length))+'</div>'+two5(esc(x.h),esc(x.ps.slice(0,4).map(function(p){return p.ko}).join(', ')));
  else if(x.k==='none')h=two5(esc(X5.zero),esc(X5.zero2));
  else if(x.k==='empty')h=two5(x.side.replace(/<em>(.*?)<\/em>.*/,'$1'),x.side.replace(/.*<span>(.*?)<\/span>.*/,'$1'));
  else if(x.k==='item')h='<div class="r1">'+tag5(i+1,x.cat)+meta5(x.it.t?X5.at:'',x.it.t||X5.none)+'</div>'+pic5(x.img)+nm5(esc(e5(x.it.h)||(x.p?x.p.ko:'')));
  else if(kind==='find'){var mn=isMine(x.p.id);h='<div class="r1">'+tag5(CAT[x.cat]||'',x.cat)+meta5(mn?'':X5.zone,(mn?'✓ ':'')+(x.p.area||'').split(' · ')[0])+'</div>'+pic5(x.img)+nm5(hl5(x.p.ko,q),why5(x.p,q))}
  else{var pd=placeDay(x.p.id);h='<div class="r1">'+tag5(CAT[x.cat]||'',x.cat)+(x.km!=null?meta5(X5.from,dist5(x.km)):meta5(pd?X5.day:'',pd?dayOf(pd).short:X5.undated))+'</div>'+pic5(x.img)+nm5(esc(x.p.ko))}
  return h}
/* 칸은 모두 만들되 내용은 보일 때 채운다(장소 53곳을 한꺼번에 그리면 원판을 돌릴 때 걸린다) */
function shell5(x,i,kind){return '<div class="ci'+(kind==='find'&&x.k!=='cat'?' big':'')+(x.k==='empty'||x.k==='none'?' em5':'')+'" role="button" tabindex="-1" data-a="ci:'+i+'"></div>'}
function tog5(a,b){return '<div class="tog"><button class="gp" data-a="tog:0">'+esc(a)+'</button><button class="gp" data-a="tog:1">'+esc(b)+'</button><span class="bl" aria-hidden="true"><i>'+esc(a)+'</i><i>'+esc(b)+'</i></span></div>'}
function words5(t,c){return '<h3 class="'+c+'" aria-label="'+esc(t)+'">'+String(t).split(' ').map(function(w){return '<span class="w"><i>'+esc(w)+'</i></span>'}).join(' ')+'</h3>'}
function pill5(t){return '<button class="bp" data-a="pill"><span class="bf"><em>'+esc(t)+'</em></span><i class="rd"></i><i class="rr"></i></button>'}
function tm5(t){return esc(t).replace(/\d+:\d+/g,'<bdi style="white-space:nowrap">$&</bdi>')}
function row5(ic,a,b){return '<div class="rw pend" role="button" tabindex="0" data-a="open">'+IC5[ic]+'<span><small>'+esc(a)+'</small><b>'+tm5(b)+'</b></span>'+IC5.go+'</div>'}
function done5(a,b){return '<div class="rw done" role="button" tabindex="0" data-a="open"><span><b>'+tm5(a)+'</b><small>'+esc(b)+'</small></span><i class="gr">'+IC5.ok+'</i></div>'}
function ckNext(){return D.checklist.findIndex(function(c,j){return !CK[j]})}
function ckInner(){var j=ckNext(),n=ckN(),N=D.checklist.length,l=V5.last>=0&&CK[V5.last]?V5.last:-1;if(l<0)for(var i=N-1;i>=0;i--)if(CK[i]){l=i;break}
  return '<div class="v-t">'+words5(X5.prep,'ttl')+'</div><div class="v-a">'+row5(j<0?'ok':'list',X5.todo+' '+(N-n)+' / '+N,j<0?X5.allok:D.checklist[j].h)+pill5(j<0?X5.see:X5.yes)+(l<0?'<div class="rw done nil" aria-hidden="true"></div>':done5(D.checklist[l].h,X5.yes+' · '+n+' / '+N))+'</div>'}
function flInner(){var r=V5.ret;return '<div class="v-t">'+words5(r?X5.backT:X5.goT,'ttl')+'</div><div class="v-a">'+row5('plane',r?X5.backL:X5.goL,r?'21:40 → 23:25':'14:50 → 16:30')+pill5(r?X5.goB:X5.backB)+done5(r?'EZS1214 · BUD → BSL':'BSL → BUD',EN5?X5.arr+' '+(r?'23:25':'16:30'):(r?'23:25 ':'16:30 ')+X5.arr)+'</div>'}
function note5(tag,ma,mb,sel,ps,ta){return '<div class="nb"><div class="r1"><button data-a="'+ta+'">'+tag5(tag,'bath')+'</button>'+meta5(ma,mb)+'</div><div class="ph" data-a="notx" role="button" tabindex="0"><span class="tx">'+sel+'</span><i class="se" aria-hidden="true"></i></div><div class="ps" data-a="notx">'+ps.filter(Boolean).map(function(p){return '<p>'+esc(p)+'</p>'}).join('')+'</div></div>'}
function sceneHTML(x){
  if(x.k==='check')return ckInner();if(x.k==='flight')return flInner();
  if(x.k==='quote')return words5(X5.q,'hd')+note5(QT.a,X5.yr,QT.y,'<span lang="hu">'+huLines(QT.hu)+'</span>',[QT.ko,QT.w],'nq');
  if(x.k==='day')return '<div class="car"></div>';
  if(x.k==='mine')return '<div class="v-h">'+tog5(X5.dated,X5.undated)+'</div><div class="car"></div>';
  if(x.k==='find')return '<div class="v-h"><div class="sr"><label class="gp in" data-a="inp">'+IC5.find+'<input type="text" inputmode="search" enterkeyhint="search" autocomplete="off" autocapitalize="off" spellcheck="false" aria-label="'+esc(X5.ph)+'" placeholder="'+esc(X5.ph)+'" value="'+esc(V5.q)+'"><button class="cl" data-a="clr" aria-label="'+esc(X5.clr)+'">'+IC5.x+'</button></label><button class="gp rb5" data-a="wr" aria-label="'+esc(X5.note)+'">'+IC5.pen+'</button></div>'+tog5(X5.ex,X5.cats)+'<div class="lb5"></div></div><div class="car"></div>';
  if(x.k==='wall')return '<div class="wl"></div>';return ''}
/* 파란 알약은 오늘(여행 전에는 첫날) 갈 곳, 체크는 담은 곳 */
function wall5(){var td=ddToday(),on={};(T().days[td==='pre'?DAYS[0].id:td]||[]).forEach(function(it){if(it.place)on[it.place]=1});var r=seed('wall5'),L1=D.places.filter(function(p){return p.cat!=='move'}).map(function(p){return{p:p,o:r()}}).sort(function(a,b){return a.o-b.o}).map(function(x){return x.p}),R=9,k=0,C1=D.categories.slice(),h='';
  for(var i=0;i<R;i++){var L=[],n=Math.floor(L1.length/R)+(i<L1.length%R?1:0);for(var j=0;j<n;j++)L.push(L1[k++]);
    L=L.map(function(p){var m=isMine(p.id);return '<button class="gp wp'+(on[p.id]?' on':m?' mn':'')+'" data-a="pl:'+p.id+'"'+(m?' aria-label="'+esc(p.ko)+' ✓"':'')+'>'+(m?IC5.ok:IC5[p.cat])+esc(p.ko)+'</button>'});
    if(i===4)L.splice(Math.floor(L.length/2),0,'<button class="gp wp on ct" data-a="gof">'+IC5.find+esc(X5.ph)+'</button>');
    else{var c=C1.shift();if(c)L.splice(1+i%3,0,'<button class="gp wp ca" data-a="cat:'+c.id+'">'+IC5[c.id]+esc(c.label)+'</button>')}
    h+='<div class="wr"><div class="ws">'+L.join('')+'</div><div class="ws" aria-hidden="true">'+L.join('').replace(/<button /g,'<button tabindex="-1" ')+'</div></div>'}return h}
function cardHTML(x){return '<div class="card v5 k-'+x.k+'"><div class="sc5">'+sceneHTML(x)+'</div></div>'}
/* 도는 카드 */
function carList(i){var x=deck[i],t=V5.tab[x.id]||0,L;if(x.k==='day')return x.L;
  if(x.k==='mine'){if(FULL[0]&&FULL[0].k==='empty')return FULL.slice(0,1);L=mineL(t);return L.length?L:[{k:'empty',day:'mine',side:'<em>'+esc((t?X5.undated:X5.dated)+' · '+X5.cnt(0))+'</em><span></span>'}]}
  if(t)return catL();L=findL();return L.length?L:[{k:'none'}]}
function carFill(i,en){var x=deck[i],el=cards[i],b=el.querySelector('.car'),L=carList(i),k=x.id+(V5.tab[x.id]||0);
  if(V5.pos[k]==null&&x.k==='day'&&L[0].k==='item')V5.pos[k]=nextJ(x.day,L);
  b.innerHTML=L.map(function(y,j){return shell5(y,j,x.k)}).join('');
  var c=V5.car[i]||{};if(c.an)c.an.stop();if(c.ea)c.ea.stop();c.b=b;c.L=L;c.kd=x.k;c.k=k;c.els=[].slice.call(b.children);b.className='car n'+Math.min(3,L.length);c.pos=Math.max(0,Math.min(L.length-1,V5.pos[k]||0));c.en=0;c.an=null;V5.car[i]=c;carSize(c);carPaint(c);
  var lb=el.querySelector('.lb5');if(lb){var q=V5.q.trim(),t=V5.tab.find;lb.innerHTML='<span>'+esc(t?X5.cats:q?'“'+q+'”':cat==='all'?X5.ex:CAT[cat])+'</span><small>'+esc(X5.cnt(t?D.places.length:L[0].k==='none'?0:L.length))+'</small>'}
  if(en)carEnter(c)}
function carSize(c){var e=c.els[0];if(!e)return;c.h=e.offsetHeight||130;c.S=c.h*.9325+7*V5.u;c.S2=c.h*.82+5*V5.u}
/* 지금 카드는 첫 장도 끝 장도 늘 한가운데에 서고, 위아래로 한 장씩 비친다. 순서가 있는 일정이라 끝에서 처음으로 잇지 않는다 */
function carPaint(c){var n1=c.els.length-1,p=Math.max(0,Math.min(n1,c.pos));if(c.kd==='find')c.b.style.setProperty('--mf',(4+Math.min(1,p)*60*V5.u).toFixed(1)+'px'),c.b.style.setProperty('--mb',(4+Math.min(1,n1-p)*36*V5.u).toFixed(1)+'px');for(var i=0;i<c.els.length;i++){var e=c.els[i],d=i-c.pos+c.en,a=Math.abs(d),g=d<0?-1:1;
    if(a>2){if(e._v!==0){e.style.visibility='hidden';e._v=0}continue}if(e._v!==1){e.style.visibility='';e._v=1;if(!e.firstChild){e.innerHTML=item5(c.L[i],i,c.kd);if(OK5[c.L[i].img])e.classList.add('pt')}}
    var y=g*(a<=1?a*c.S:c.S+(a-1)*c.S2),s=1-.135*Math.min(a,1)-.06*Math.max(0,a-1),o=a<=1?1-.36*a:.64*(2-a),bl=Math.round(Math.min(a,1.4)*30*V5.u)/10;
    e.style.transform='translate3d(0,'+y.toFixed(2)+'px,0) scale('+s.toFixed(4)+')';e.style.opacity=(o*(1-Math.min(1,Math.abs(c.en)*.55))).toFixed(3);
    if(e._b!==bl){e.style.filter=bl>.05?'blur('+bl+'px)':'';e._b=bl}var f=a<.5;if(e._f!==f){e.style.zIndex=f?2:1;e.classList.toggle('mid',f);e.tabIndex=f?0:-1;e._f=f}}}
/* 장소 찾기 줄: 숨어 있다가 첫 카드에서 아래로 당기면 흐림에서 또렷해지며 나온다. 카드를 다시 올리면 들어간다(찾는 말이 있으면 남는다) */
var FS={k:0,on:0,an:null};
function fsPut(k){FS.k=k;var e=stage.querySelector('.k-find .sr');if(!e)return;e.style.setProperty('--sk',Math.max(0,k).toFixed(3));e.inert=k<.5}
function fsGo(t){if(FS.an)FS.an.stop();if(!t&&V5.q)t=1;FS.on=t;var k0=FS.k;if(window.RMO||k0===t){fsPut(t);return}FS.an=run(460,function(k){fsPut(k0+(t-k0)*(k>=1?1:t?sp5(k*.46):EO5(k)))},function(){FS.an=null;fsPut(t)})}
function fsBusy(){var n=document.activeElement;return !!V5.q||!!(n&&n.tagName==='INPUT'&&stage.contains(n))}
function carSet(c,p){c.pos=p;if(c.kd==='find'&&FS.on&&p>.35&&!fsBusy())fsGo(0);V5.pos[c.k]=Math.max(0,Math.min(c.L.length-1,p));carPaint(c)}
function carGo(c,t,ms){t=Math.max(0,Math.min(c.L.length-1,t));if(c.an)c.an.stop();var p0=c.pos,b=Math.round(p0);c.to=t;if(Math.abs(t-p0)<.002){c.an=null;carSet(c,t);return}
  c.an=run(ms||620,function(k){carSet(c,p0+(t-p0)*(ms?EO5:EZ5)(k));var n=Math.round(c.pos);if(n!==b){b=n;haptic(4)}},function(){c.an=null;carSet(c,t)})}
function carEnter(c){if(window.RMO)return;if(c.ea)c.ea.stop();c.en=1.15;carPaint(c);c.ea=run(620,function(k){c.en=k>=1?0:1.15*(1-EO5(k));carPaint(c)})}
/* 전환 알약 */
function tabPut(i,t){var el=cards[i],b=el.querySelector('.bl');if(!b)return;b._x=t;b.style.transform='translate3d('+(t*103.25).toFixed(2)+'%,0,0)';b.children[0].style.opacity=t<.5?1:0;b.children[1].style.opacity=t<.5?0:1;el.classList.toggle('t1',t>=.5);
  el.querySelectorAll('.tog .gp').forEach(function(x,k){x.setAttribute('aria-pressed',String(k===Math.round(t)))})}
function qSet(t){V5.q=t;var n=cards[0]&&cards[0].querySelector('.sr input');if(n){n.value=t;cards[0].classList.toggle('hasq',!!t)}}
function tabGo(i,t){var x=deck[i],b=cards[i].querySelector('.bl'),x0=b._x||0,same=(V5.tab[x.id]||0)===t;
  if(same&&!(x.k==='find'&&!t&&(cat!=='all'||V5.q)))return;if(same){qSet('');cat5('all')}
  V5.tab[x.id]=t;haptic(6);if(V5.ta)V5.ta.stop();V5.ta=run(460,function(k){if(b.isConnected)tabPut(i,x0+(t-x0)*(k>=1?1:sp5(k*.46)))});carFill(i,true)}
function cat5(id){cat=id;[].forEach.call(chips.children,function(b){b.setAttribute('aria-pressed',String(b.dataset.c===id))});var d0=deck;buildFull();FULL=deck;deck=d0;V5.pos.find0=0;onCur()}
/* 알약 누르기: 점과 고리가 번지고, 확인 줄이 알약 밑에서 내려온다 */
function press5(el,fn){if(el._p)return;el._p=1;haptic(10);el.classList.add('go');var q=function(s,k,o){var e=el.querySelector(s);if(!window.RMO)e.animate(k,o)};
  q('.bf',[{transform:'none'},{transform:'scaleX(.955)',offset:.3},{transform:'scaleX(.965)',offset:.65},{transform:'none'}],{duration:340,easing:'ease-out'});
  q('.rd',[{opacity:0,transform:'scale(1.5)'},{opacity:.62,transform:'scale(1)',offset:.2},{opacity:.62,transform:'scale(1)',offset:.7},{opacity:0,transform:'scale(1)'}],{duration:460});
  q('.rr',[{opacity:0,transform:'scale(.28)'},{opacity:.9,transform:'scale(.45)',offset:.16},{opacity:.9,transform:'scale(1)',offset:.4},{opacity:.8,transform:'scale(1.03)',offset:.72},{opacity:0,transform:'scale(1.06)'}],{duration:520,easing:'cubic-bezier(.2,.8,.3,1)'});
  setTimeout(function(){el._p=0;el.classList.remove('go');fn()},window.RMO?0:330)}
function rise5(el){if(window.RMO)return;el.querySelectorAll('.ttl .w>i').forEach(function(w,k){w.animate([{transform:'translateY(112%)'},{transform:'none'}],{duration:300,delay:60+k*120,easing:'cubic-bezier(.2,.7,.2,1)',fill:'backwards'})})}
function drop5(el){var r=el.querySelector('.done');if(window.RMO||r.classList.contains('nil'))return;r.animate([{transform:'translateY(-78%) scale(.94,.55)',opacity:0,filter:'blur(5px)'},{transform:'translateY(-12%) scale(1,.94)',opacity:1,filter:'blur(1px)',offset:.35},{transform:'none',opacity:1,filter:'blur(0px)'}],{duration:380,easing:'cubic-bezier(.2,.8,.2,1)',fill:'backwards'})}
function swapA(i,html){var el=cards[i].querySelector('.sc5');el.innerHTML=html;rise5(el);drop5(el);if(!window.RMO)el.querySelector('.pend>span').animate([{opacity:0,filter:'blur(6px)'},{opacity:1,filter:'blur(0px)'}],{duration:260,delay:90,fill:'backwards'})}
function ckRedraw(){var i=deck.findIndex(function(x){return x.k==='check'});if(i>=0)cards[i].querySelector('.sc5').innerHTML=ckInner()}
/* 문장: 제목이 흐림에서 또렷해지고, 손잡이가 글자를 골라 굵은 제목으로 바꾼다 */
var NT5=0;
function note5Play(el,fast){var ph=el.querySelector('.ph');clearTimeout(NT5);if(window.RMO){ph.className='ph big all';return}
  if(!fast)el.querySelectorAll('.hd .w>i').forEach(function(w,k){w.animate([{opacity:0,filter:'blur(12px)'},{opacity:.75,filter:'blur(5px)',offset:.45},{opacity:1,filter:'blur(0px)'}],{duration:300,delay:40+k*150,easing:'linear',fill:'backwards'})});
  ph.className='ph';ph.offsetWidth;ph.classList.add('sel');
  NT5=setTimeout(function(){if(!ph.isConnected)return;[ph,el.querySelector('.ps')].forEach(function(e){var a=e.animate([{filter:'blur(0px)',opacity:1},{filter:'blur(4px)',opacity:.55}],{duration:80,fill:'forwards'});
    a.onfinish=function(){ph.className='ph big all';e.animate([{filter:'blur(4px)',opacity:.55},{filter:'blur(0px)',opacity:1}],{duration:130});a.cancel()}})},fast?620:940)}
/* 흐르는 알약 벽 */
function wallStop(){V5.wall.forEach(function(a){a.cancel()});V5.wall=[]}
function wallFill(el){var w=el.querySelector('.wl');if(!w.firstChild)w.innerHTML=wall5();return w}
function wallRun(el,en){wallStop();var w=wallFill(el);
  [].forEach.call(w.children,function(r,i){var W1=r.firstChild.offsetWidth,ct=r.querySelector('.ct'),x0;if(!W1)return;x0=ct?ct.offsetLeft+ct.offsetWidth/2-w.offsetWidth/2:W1*((i*.37)%1)*.5;x0=((x0%W1)+W1)%W1;
    if(window.RMO){r.style.transform='translateX('+(-x0)+'px)';return}
    var dir=i%2?-1:1,A=[{transform:'translate3d(0,0,0)'},{transform:'translate3d('+-W1+'px,0,0)'}];if(dir<0)A.reverse();
    var a=r.animate(A,{duration:W1*100,iterations:Infinity});a.currentTime=(dir>0?x0:W1-x0)*100;V5.wall.push(a)});
  if(!en||window.RMO)return;w.animate([{transform:'scale(1.24)'},{transform:'scale(1)'}],{duration:900,easing:'cubic-bezier(.2,.7,.2,1)'});
  var cx=innerWidth/2,cy=CY;w.querySelectorAll('.wp').forEach(function(p){var b=p.getBoundingClientRect(),x=b.left+b.width/2-cx,y=b.top+b.height/2-cy;if(Math.abs(x)>W*.9||p.classList.contains('ct'))return;
    p.animate([{opacity:0,filter:'blur(7px)',transform:'scale(.9)'},{opacity:.7,filter:'blur(4px)',offset:.35},{opacity:1,filter:'blur(0px)',transform:'none'}],{duration:190,delay:60+Math.min(420,Math.hypot(x,y)*.95/V5.u),fill:'backwards',easing:'ease-out'})})}
/* 카드가 가운데에 오면 그 장면이 처음부터 움직인다. 다시 그릴 때(담기·빼기 뒤)는 움직이지 않는다 */
function cur5(){var x=deck[cur],el=cards[cur],k=x.id||x.k,same=k===V5.key;V5.key=k;if(x.k!=='find'&&FS.on&&!V5.q)fsGo(0);if(toastEl.classList.contains('on'))tb5();if(x.k!=='wall')wallStop();
  if(x.k==='check'||x.k==='flight'){if(!same){rise5(el);drop5(el)}}
  else if(x.k==='quote'){if(!same)note5Play(el)}
  else if(x.k==='wall')wallRun(el,!same);else if(!same)carEnter(V5.car[cur])}
function mount5(){wallStop();V5.car=[];deck.forEach(function(x,i){if(x.k==='day'||x.k==='mine'||x.k==='find'){tabPut(i,V5.tab[x.id]||0);carFill(i)}
    if(x.k==='quote')cards[i].querySelector('.ph').className='ph big all';
    if(x.k==='wall')setTimeout(function(){if(cards[i]&&deck[i]===x)wallFill(cards[i])},700);
    if(x.k==='find'){fsPut(FS.on=V5.q||FS.on?1:0);var n=cards[i].querySelector('input');cards[i].classList.toggle('hasq',!!V5.q);n.addEventListener('input',function(){V5.q=n.value;V5.pos.find0=0;cards[i].classList.toggle('hasq',!!V5.q);if(V5.tab.find){V5.tab.find=0;tabPut(i,0)}clearTimeout(V5.qt);V5.qt=setTimeout(function(){if(n.isConnected)carFill(i,true)},n.value?140:0)});
      n.addEventListener('keydown',function(e){e.stopPropagation();if(e.key==='Enter'||e.key==='Escape')n.blur()});n.addEventListener('blur',function(){setTimeout(function(){if(V5.rz){V5.rz=0;dispatchEvent(new Event('resize'))}},60)})}})}
/* 누른 것 */
function actAt(e){var L=document.elementsFromPoint(e.clientX,e.clientY),c=cards[cur];for(var i=0;c&&i<L.length;i++)if(c.contains(L[i])){var a=L[i].closest('[data-a]');return a&&c.contains(a)?a:null}return null}
function act5(el){var A=el.dataset.a.split(':'),a=A[0],x=deck[cur],c=carNow(),at=cur;
  if(a==='tog')tabGo(cur,+A[1]);
  else if(a==='ci'){var i=+A[1],y=c.L[i];if(i!==Math.round(c.pos)){carGo(c,i);return}if(y.k==='cat'){qSet('');cat5(y.cat);tabGo(cur,0)}else if(y.k!=='none')openX(y)}
  else if(a==='pill')press5(el,function(){
      if(x.k==='flight'){V5.ret=V5.ret?0:1;if(deck[at]===x)swapA(at,flInner());return}
      var j=ckNext();if(j<0){openX(x);return}CK[j]=1;V5.last=j;try{localStorage.setItem('bp2-check',JSON.stringify(CK))}catch(_){}haptic([10,40,14]);if(deck[at]===x)swapA(at,ckInner())});
  else if(a==='open')openX(x);
  else if(a==='nq'){haptic(6);QT=quote();var s=cards[cur].querySelector('.sc5');s.innerHTML=sceneHTML(x);note5Play(s,true)}
  else if(a==='notx')openX(x);
  else if(a==='cal')calOpen();
  else if(a==='wr')openNotes();
  else if(a==='pl')openX(placeX(P[A[1]]));
  else if(a==='cat'||a==='gof'){qSet('');V5.tab.find=0;tabPut(0,0);cat5(a==='cat'?A[1]:'all');carFill(0);go(0);if(a==='gof')setTimeout(function(){fsGo(1)},380)}
  else if(a==='clr'){qSet('');V5.pos.find0=0;carFill(cur,true)}}
/* 누르기는 pointerup에서 정하고 click에서 한다: 시트가 먼저 열리면 뒤따라온 click이 시트를 닫는다. 검색 칸도 click에서 초점을 준다(아이폰은 click 안에서만 자판이 올라온다). 자판·보조 기기의 단추 누르기는 stage가 받는다 */
sc.addEventListener('click',function(){var a=V5.tp,n=document.activeElement;V5.tp=null;if(a&&a.dataset.a==='inp'){a.querySelector('input').focus();return}if(n&&n.tagName==='INPUT'&&stage.contains(n))n.blur();if(a&&a.isConnected)act5(a)});
sc.addEventListener('pointerdown',function(){V5.tp=null},true);
stage.addEventListener('click',function(e){var a=e.target.closest('[data-a]');if(!a||a.dataset.a==='inp')return;var i=cards.indexOf(a.closest('.card'));if(i!==cur){go(i);return}act5(a)});
stage.addEventListener('keydown',function(e){var t=e.target;if((e.key==='Enter'||e.key===' ')&&t.dataset&&t.dataset.a&&t.tagName!=='BUTTON'){e.preventDefault();e.stopPropagation();act5(t)}});
stage.removeAttribute('aria-hidden');
/* 사파리 탭 모드는 화면 높이를 resize 뒤에 다시 적으므로 돌린 뒤 한 번 더 맞춘다 */
addEventListener('resize',function(e){if(e.isTrusted)setTimeout(function(){dispatchEvent(new Event('resize'))},400)});
/* 알림 막대는 다이얼 바로 위에 서고, 떠 있는 동안 화면이 그만큼 위로 줄어 자리를 낸다. 지도·달력·책장에서는 앱 원래 자리 */
function tb5(){var on=toastEl.classList.contains('on')&&!/(map|cal)full/.test(root.className)&&!rflow.classList.contains('on'),s=1;
  if(on){var dt=$('.dock').getBoundingClientRect().top,hh=toastEl.offsetHeight||42;root.style.setProperty('--tbb',Math.round(innerHeight-dt+9)+'px');var c5=carNow(),T0=CY-H/2,B0=H;if(c5&&c5.b&&c5.L.length>1)B0=Math.max(H,c5.b.offsetTop+c5.b.offsetHeight/2+c5.S+c5.h*.44);s=Math.min(1,(dt-18-hh-T0)/B0)}
  toastEl.classList.toggle('hm',on);clearTimeout(V5.tbt);if(s<1)stage.style.transformOrigin='50% '+Math.round(CY-H/2)+'px';else V5.tbt=setTimeout(function(){stage.style.transformOrigin=''},500);stage.style.scale=s<1?s.toFixed(4):''}
setTimeout(function(){new MutationObserver(tb5).observe(toastEl,{attributes:true,attributeFilter:['class'],childList:true});new MutationObserver(tb5).observe(root,{attributes:true,attributeFilter:['class']});new MutationObserver(tb5).observe(rflow,{attributes:true,attributeFilter:['class']});addEventListener('resize',tb5)},0);
/* 도는 카드를 손가락·마우스·바퀴로: 갈 카드가 남아 있으면 카드가 돌고, 끝이면 덱이 넘어간다 */
(function(){var G=null,wt=0,wl=0,wd=0;
  function zone(x,y){var c=carNow();if(!c||F.on||F.a||CAL.on)return null;var r=c.b.getBoundingClientRect();return x>r.left&&x<r.right&&y>r.top&&y<r.bottom?c:null}
  function can(c,dy){return dy<0?c.pos<c.L.length-1.01:c.pos>.01}
  function start(x,y){var c=zone(x,y);var up=0;if(!c&&!F.on&&!F.a&&!CAL.on){c=carNow();up=1;if(!c||c.kd!=='find')c=null}G=c?{c:c,x:x,y:y,p:c.pos,lock:0,ly:y,lt:performance.now(),v:0,up:up}:null}
  function pull(c,dy){return c.kd==='find'&&dy>0&&c.pos<=.01&&!FS.on}
  function move(x,y){if(!G)return false;var dx=x-G.x,dy=y-G.y,c=G.c;if(!G.lock){if(!dx&&!dy)return false;if(Math.abs(dy)>Math.abs(dx)&&pull(c,dy)){if(dy<5)return true;G.lock=2;if(FS.an){FS.an.stop();FS.an=null}lpDisarm();prs5()}else if(G.up||Math.abs(dx)>=Math.abs(dy)||!can(c,dy)){G=null;return false}else G.lock=1;if(c.an){c.an.stop();c.an=null}lpDisarm()}
    var n=performance.now(),v=(y-G.ly)/Math.max(1,n-G.lt);G.v=G.v*.4+v*.6;G.ly=y;G.lt=n;if(G.lock===2){var k=Math.max(0,dy-5)/92,k1=FS.k;if(k>1)k=1+(k-1)*.18;fsPut(k);if(k1<.5!==k<.5)haptic(8);return true}var p=G.p-dy/c.S,m=c.L.length-1;if(p<0)p*=.3;if(p>m)p=m+(p-m)*.3;var b=Math.round(c.pos);carSet(c,p);if(Math.round(p)!==b)haptic(4);return true}
  function end(){if(!G)return;var g=G,c=g.c,n=performance.now();G=null;if(!g.lock)return;V5.drag=n;var v=n-g.lt>70?0:g.v;if(g.lock===2){fsGo(FS.k>.5||v>.5?1:0);return}var b=Math.round(g.p),t=Math.round(c.pos-v*170/c.S);if(Math.abs(v)>.25&&t===b)t=b+(v<0?1:-1);carGo(c,Math.max(b-5,Math.min(b+5,t)),520)}
  sc.addEventListener('touchstart',function(e){if(e.touches.length===1)start(e.touches[0].clientX,e.touches[0].clientY);else G=null},{passive:true});
  sc.addEventListener('touchmove',function(e){if(e.touches.length!==1){end();return}if(move(e.touches[0].clientX,e.touches[0].clientY)&&e.cancelable)e.preventDefault()},{passive:false});
  sc.addEventListener('touchend',end);sc.addEventListener('touchcancel',end);
  sc.addEventListener('pointerdown',function(e){if(e.pointerType==='mouse'&&!e.button)start(e.clientX,e.clientY)});
  addEventListener('pointermove',function(e){if(e.pointerType==='mouse'&&G)move(e.clientX,e.clientY)});addEventListener('pointerup',function(e){if(e.pointerType==='mouse')end()},true);
  sc.addEventListener('wheel',function(e){if(e.ctrlKey||Math.abs(e.deltaX)>Math.abs(e.deltaY))return;if(F.on||F.a||CAL.on)return;var c=zone(e.clientX,e.clientY),n=performance.now(),dy=e.deltaY*(e.deltaMode?16:1);
    /* 바퀴 한 칸이 카드 한 장: 한 칸(100~120px)이 카드 간격의 절반에 못 미쳐 제자리로 돌아가던 것 */
    if(c&&pull(c,-dy)&&n-wl>=320){e.preventDefault();wl=n;haptic(6);fsGo(1);return}
    if(!c||!can(c,-dy)){if(c&&n-wl<320){wl=n;e.preventDefault();return}if(Math.abs(dy)>=60){e.preventDefault();if(n-wd>420){wd=n;var t=cur+(dy>0?1:-1);if(t>=0&&t<deck.length)go(t)}}return}e.preventDefault();wl=n;
    if(Math.abs(dy)>=60){carGo(c,(c.an?c.to:Math.round(c.pos))+(dy>0?1:-1),420);return}
    if(c.an){c.an.stop();c.an=null}carSet(c,Math.max(0,Math.min(c.L.length-1,c.pos+dy/c.S)));clearTimeout(wt);wt=setTimeout(function(){carGo(c,Math.round(c.pos),320)},110)},{passive:false})})();

/* ===== 다이얼 제안 셋: 주소 뒤 ?dial=a|b|c 일 때만. 돌림·관성·화면 전환·설정은 원래 다이얼의 것을 그대로 쓴다 ===== */
var DV5=(location.search.match(/[?&]dial=(old|[abcd])(?:&|$)/)||[])[1]||'d';if(DV5==='old')DV5='';if(DV5)document.documentElement.classList.add('dv5','dv-'+DV5);
/* 활 홈의 모양: 반지름 R인 활 위에 일곱 칸. 구슬 둘레만 PU만큼 벌어진다 */
var DG={R:430,s:30,pu:25};
function dgY(x){return DG.R-Math.sqrt(DG.R*DG.R-x*x)}
function dgX(k,o){var n=(DD.L.length-1)/2;return (k-n)*DG.s+DG.pu*Math.max(-1,Math.min(1,k-o))+DG.pu*0}
function dgB(o){return (o-(DD.L.length-1)/2)*DG.s}
function dgPath(h){return 'M'+-h+' '+dgY(h).toFixed(2)+'A'+DG.R+' '+DG.R+' 0 0 1 '+h+' '+dgY(h).toFixed(2)}
/* D 유리 바퀴(기본): 카드와 같은 유리로 만든 바퀴. 렌즈 없이 고른 날의 글자만 짙고 굵어진다. 가장자리 홈은 가운데로 올수록 길고 짙어진다 */
var WG={R:156,r:113,st:42,k:6,n:23,ph:17};function wgW(){return LONG?66:78}
/* 옆 칸 글자가 멈출 각도: 칸 각도에서 시작해 알약에서 5px 떨어질 때까지 벌리고, 화면 아래로 넘치면 넘치지 않을 만큼만 좁힌다 */
function wgFit(w,D){var hw=wgW()/2-WG.ph,go=function(a){var r=a*Math.PI/180,c=Math.cos(r),s=Math.sin(r),x=WG.r*s,y=WG.R-WG.r*c,g=99,b=0;
    for(var i=0;i<=12;i++)for(var j=-1;j<2;j+=2){var u=(i/12-.5)*w,v=j*6,X=x+u*c-v*s,Y=y+u*s+v*c;g=Math.min(g,Math.hypot(Math.max(0,X-hw),Y-43)-WG.ph);b=Math.max(b,Y)}return [g,b]},a=WG.st;
  while(a<60&&go(a)[0]<5)a+=.5;while(a>WG.st-8&&go(a)[1]>D-2&&go(a-.5)[0]>=3)a-=.5;return a-WG.st}
function wgPaint(el,o,L){var n=L.length,w=el.querySelectorAll('.wd-k'),s0=WG.st/WG.k,c=Math.round(o*WG.k),t=performance.now(),i=Math.max(0,Math.min(n-1,Math.round(o)));
  var D=innerHeight-el.getBoundingClientRect().top,B=el._B||(el._B=[].slice.call(el.querySelectorAll('.wd>.wd-c>.wd-l')));if(D>40&&D<200&&(el._D!==D||el._X.indexOf(null)>=0)){el._D=D;el._X=B.map(function(e){return e.offsetWidth?wgFit(e.offsetWidth,D):null})}
  w.forEach(function(e,j){var q=c+j-(WG.n-1)/2,a=q*s0-o*WG.st,m=Math.max(0,1-Math.abs(a)/16),big=q%WG.k===0;if(q<0||q>(n-1)*WG.k){e.style.opacity=0;return}
    e.style.transform='rotate('+a.toFixed(2)+'deg) translateY(-'+(WG.R-8)+'px) scale('+(1+.35*m).toFixed(3)+','+((big?1:.62)+.34*m).toFixed(3)+')';
    e.style.opacity=((big?.5:.24)+.5*m).toFixed(3);e.classList.toggle('hot',Math.abs(a)<s0/2)});
  el.querySelectorAll('.wd-l').forEach(function(e,j){var dd=j%n-o,a=dd*WG.st+Math.max(-1,Math.min(1,dd))*(el._X&&el._X[j%n]||0);if(Math.abs(a)>100){if(e._v!==0){e.style.visibility='hidden';e._v=0}return}if(e._v!==1){e.style.visibility='';e._v=1}e.style.transform='translate(-50%,-50%) rotate('+a.toFixed(2)+'deg) translateY(-'+WG.r+'px)';
    var z=Math.max(0,Math.min(1,(Math.abs(dd)-.2)/.35));if(LONG)z=j<n?Math.max(0,z*2-1):Math.min(1,z*2);if(j>=n)e.style.opacity=(1-z).toFixed(3);if(j<n){var d=Math.abs(j-o),b=Math.round(Math.max(0,Math.min(1,d-.9))*24)/10;e.style.opacity=(z*Math.max(0,1-Math.max(0,d-.7)*.75)).toFixed(3);if(e._b!==b){e._b=b;e.style.filter=b?'blur('+b+'px)':''}}});
  var dk=el.closest('.dock'),h=Math.round((dk?dk.getBoundingClientRect().bottom:innerHeight)-el.getBoundingClientRect().top)+(window.DOC?110:0);if(h>20&&h!==el._h){el._h=h;el.querySelector('.dk').style.setProperty('--dkh',h+'px')}}
function dv5HTML(){var L=DD.L,sp=function(c){return L.map(function(x){return '<span class="'+c+'">'+esc(x.t)+'</span>'}).join('')};
  if(DV5==='d')return '<div class="dk"><div class="wd"><div class="wd-g"><b></b><div class="wd-c">'+'<i class="wd-k"></i>'.repeat(WG.n)+'</div></div><div class="wd-c">'+L.map(function(x){return '<span class="wd-l">'+esc(x.s||x.t)+'</span>'}).join('')+'</div>'+(LONG?'<svg class="wd-h" viewBox="0 0 22 10" aria-hidden="true"><path d="M2 2h.01M8 2h.01M14 2h.01M20 2h.01M2 8h.01M8 8h.01M14 8h.01M20 8h.01"/></svg>':'')+'<div class="wd-p"><div class="wd-c">'+sp('wd-l')+'</div></div></div></div>';
  if(DV5==='a')return '<div class="dk"><div class="da-s">'+sp('da-l')+'</div><div class="da-p"><div class="da-w">'+sp('da-l')+'</div></div></div>';
  if(DV5==='b')return '<div class="dk">'+L.map(function(x){return '<div class="db-p"><i class="db-b"></i><span>'+esc(x.t)+'</span></div>'}).join('')+'</div>';
  var h=(L.length-1)/2*DG.s+DG.pu,p=dgPath(h);
  return '<div class="dk"><svg class="dc-t" viewBox="-220 -30 440 100" aria-hidden="true"><path class="g0" d="'+p+'"/><path class="g1" d="'+p+'"/><path class="g2" d="'+p+'"/></svg>'+L.map(function(x){return '<span class="dc-l">'+esc(x.t.split(' ')[0])+'</span>'}).join('')+'<div class="dc-b"><b></b></div></div>'}
function dv5Paint(){var el=DD.el,o=DD.o,L=DD.L,n=L.length,i=Math.max(0,Math.min(n-1,Math.round(o)));el.setAttribute('aria-valuenow',i);el.setAttribute('aria-valuetext',L[i]?L[i].t:'');
  if(DV5==='d'){wgPaint(el,o,L);return}
  if(DV5==='a'){el.querySelectorAll('.da-l').forEach(function(s,j){var k=j%n,d=k-o,a=Math.abs(d);s.style.transform='translate3d(calc(-50% + '+(d*DA).toFixed(2)+'px),-50%,0)';if(j<n)s.style.opacity=Math.max(0,1-Math.max(0,a-1)*.75).toFixed(3)});return}
  if(DV5==='b'){el.querySelectorAll('.db-p').forEach(function(s,k){var d=k-o,a=Math.abs(d),g=d<0?-1:1;if(a>1.9){s.style.visibility='hidden';return}s.style.visibility='';
      var m=Math.min(a,1),x=g*(m*DB+Math.max(0,a-1)*60),b=Math.round(m*16)/10,y=x*x/760;
      s.style.transform='translate3d('+x.toFixed(2)+'px,'+y.toFixed(2)+'px,0) rotate('+(x/8.5).toFixed(2)+'deg) scale('+(1-.23*m).toFixed(4)+')';s.style.opacity=(a<=1?1-.3*a:.7*Math.max(0,1.9-a)/.9).toFixed(3);
      if(s._b!==b){s._b=b;s.style.filter=b?'blur('+(b*.55).toFixed(2)+'px)':''}var f=Math.max(0,Math.min(1,1-a*1.35));s.firstChild.style.opacity=f.toFixed(3);s.classList.toggle('on',f>.45);s.style.zIndex=a<.5?2:1});return}
  var bx=dgB(o),bl=el.querySelector('.dc-b');bl.style.transform='translate3d('+bx.toFixed(2)+'px,'+dgY(bx).toFixed(2)+'px,0) rotate('+(bx/DG.R*180/Math.PI).toFixed(2)+'deg)';if(bl._i!==i){bl._i=i;bl.firstChild.textContent=L[i].t}
  el.querySelectorAll('.dc-l').forEach(function(s,k){var x=dgX(k,o),a=Math.abs(k-o);s.style.transform='translate3d(calc(-50% + '+x.toFixed(2)+'px),calc(-50% + '+dgY(x).toFixed(2)+'px),0) rotate('+(x/DG.R*180/Math.PI).toFixed(2)+'deg)';s.style.opacity=Math.max(0,Math.min(1,(a-.45)*2.2)).toFixed(3)})}
var DA=80,DB=97;
/* 한 칸을 넘기는 손가락 거리와 방향: 띠와 바퀴는 물건을 밀고, 활은 구슬을 끈다 */
function dv5Move(P,di,f){var s=DV5==='c'?-DG.s*1.35:DV5==='a'?64:60;if(DV5==='d'&&LONG)s=44;return P.u-di/s*(DV5==='c'?1:f)}
function dv5Fling(o,v){return o-(DV5==='c'?-v*2.2:DV5==='d'&&LONG?v*(3.4+Math.min(9,Math.max(0,Math.abs(v)-.5)*7)):v*3.4)}
/* 누른 자리: 가운데 알약이면 설정(-9), 아니면 그 칸 */
function dv5Tap(e,i0){var r=DD.el.getBoundingClientRect(),x=e.clientX-r.left-r.width/2;
  if(DV5==='c'){if(Math.abs(x-dgB(i0))<38)return -9;var b=-1,m=1e9;DD.L.forEach(function(_,k){var d=Math.abs(dgX(k,i0)-x);if(k!==i0&&d<m){m=d;b=k}});return b}
  if(DV5==='d'&&LONG&&Math.abs(x)<34&&e.clientY-r.top>65)return -8;return Math.abs(x)<(LONG?36:42)?-9:Math.max(0,i0+(x>0?1:-1))}

/* ===== 날씨: 오른쪽 위 빈자리. 다이얼로 고른 날의 날씨이고 오늘(여행 전·전체·담음 포함)이면 지금 값이다. 자료 Open-Meteo(열쇠 없음), 보내는 것은 부다페스트 좌표뿐 */
var WX={d:null,t:0,key:'',busy:0,on:true},WXEN=/^en/.test(root.lang);try{WX.on=localStorage.getItem('bp5-wx-on')!=='0';var wx0=JSON.parse(localStorage.getItem('bp5-wx')||'null');if(wx0&&wx0.d&&wx0.d.daily&&wx0.d.daily.temperature_2m_mean){WX.d=wx0.d;WX.t=wx0.t}}catch(e){}
var WXW=WXEN?{h:'Weather',on:'On',off:'Off'}:{h:'날씨',on:'켜기',off:'끄기'};
/* 그림과 낱말: 한 가지 색, 늘 영어 */
var WXI=(function(){var s=function(d){return '<svg viewBox="0 0 24 24" fill="currentColor" stroke="none" stroke-width="1.7" stroke-linecap="round" aria-hidden="true">'+d+'</svg>'},c=function(y){return '<path transform="translate(0 '+y+')" d="M7.200 16a4.200 4.200 0 0 1-.5-8.370 5.600 5.600 0 0 1 10.750 1.280A3.600 3.600 0 0 1 17.200 16z"/>'},l=function(d){return '<path fill="none" stroke="currentColor" d="'+d+'"/>'},ry='M12 2.500v2M12 19.500v2M2.500 12h2M19.500 12h2M5.300 5.300l1.400 1.400M17.300 17.300l1.400 1.400M5.300 18.700l1.400-1.400M17.300 6.700l1.400-1.400';
  return {sun:s('<circle cx="12" cy="12" r="4.600"/>'+l(ry)),moon:s('<path d="M20 14.600A8.300 8.300 0 0 1 9.400 4 8.300 8.300 0 1 0 20 14.600z"/>'),part:s('<circle cx="16.500" cy="7.500" r="3.200"/>'+l('M16.500 1.700v.8M22.300 7.500h-.8M20.600 3.400l-.6.6')+'<g transform="translate(-1.500 3.500)">'+c(0)+'</g>'),cloud:s(c(1)),fog:s(c(-3)+l('M5 16.800h14M7.500 20.500h9')),driz:s(c(-3)+l('M8 16.500l-.4 1M12.200 16.500l-.4 1M16.400 16.500l-.4 1M10 20l-.4 1M14.200 20l-.4 1')),rain:s(c(-3)+l('M8.300 16.500l-1.500 4M12.500 16.500l-1.500 4M16.700 16.500l-1.500 4')),snow:s(c(-3)+l('M8 17h.01M12 17h.01M16 17h.01M10 20.500h.01M14 20.500h.01').replace('stroke=','stroke-width="2.300" stroke=')),thun:s(c(-3)+'<path d="M12.600 13.800l-3.300 4.700h2.500l-.9 3.700 3.600-5h-2.600z"/>'),dawn:s('<path d="M7 17a5 5 0 0 1 10 0z"/>'+l('M3 20.200h18M12 5.500v3M4.800 10l1.900 1.900M19.200 10l-1.900 1.900'))}})();
function wxSky(c,day){if(c===0)return day?['sun','Sunny']:['moon','Clear'];if(c===1)return day?['sun','Mostly Sunny']:['moon','Mostly Clear'];if(c===2)return [day?'part':'cloud','Partly Cloudy'];if(c===3)return ['cloud','Cloudy'];if(c<50)return ['fog','Fog'];if(c<56)return ['driz','Drizzle'];if(c<60)return ['driz','Freezing Drizzle'];if(c===61)return ['rain','Light Rain'];if(c===63)return ['rain','Rain'];if(c===65)return ['rain','Heavy Rain'];if(c<70)return ['rain','Freezing Rain'];if(c===71)return ['snow','Light Snow'];if(c===75)return ['snow','Heavy Snow'];if(c<80)return ['snow','Snow'];if(c<83)return ['rain','Showers'];if(c<87)return ['snow','Snow Showers'];return ['thun','Thunderstorm']}
var wxEl=document.createElement('div');wxEl.id='wx';wxEl.lang='en';wxEl.setAttribute('role','button');wxEl.tabIndex=0;wxEl.hidden=true;document.querySelector('header').appendChild(wxEl);
/* 해 뜨고 지는 시각을 날짜와 좌표로 셈한다(부다페스트) */
function wxSun(ymd){var R=Math.PI/180,la=47.4979,lo=19.0402,n=Math.round((Date.parse(ymd+'T12:00:00Z')-Date.UTC(2000,0,1,12))/864e5),J=n-lo/360,M=(357.5291+.98560028*J)%360,C=1.9148*Math.sin(M*R)+.02*Math.sin(2*M*R)+.0003*Math.sin(3*M*R),l=(M+C+282.9372)%360,tr=J+.0053*Math.sin(M*R)-.0069*Math.sin(2*l*R),sd=Math.sin(l*R)*Math.sin(23.4397*R),w=Math.acos((Math.sin(-.833*R)-Math.sin(la*R)*sd)/(Math.cos(la*R)*Math.cos(Math.asin(sd))))/R/360,f=function(x){return new Date(Date.UTC(2000,0,1,12)+x*864e5).toLocaleTimeString('en-GB',{hour:'2-digit',minute:'2-digit',timeZone:'Europe/Budapest'}).replace(/^0/,'')};return [f(tr-w),f(tr+w)]}
/* 앞면은 기온·하늘·최고 최저 석 줄, 누르면 체감과 해 뜨고 지는 시각으로 바뀌었다가 돌아온다 */
function wxPaint(){var d=WX.d,today=new Date(Date.now()+36e5).toISOString().slice(0,10),ymd=DATE[ddCurId()]||today,i=d?d.daily.time.indexOf(ymd):-1,D5=d&&d.daily,put=function(k,al,ic,a,b,c){wxEl.hidden=false;if(k===WX.key)return;var mv=WX.key.slice(0,11)!==k.slice(0,11);WX.key=k;wxEl.setAttribute('aria-label',al);wxEl.innerHTML='<span class="wx1">'+WXI[ic]+a+'</span><span>'+b+'</span><span class="wx3">'+c+'</span>';
    if(mv&&!window.RMO)wxEl.animate([{opacity:0,filter:'blur(5px)'},{opacity:1,filter:'blur(0px)'}],{duration:260,easing:'ease-out'})};
  if(!WX.on||!d){wxEl.hidden=true;WX.key='';return}
  if(i<0||D5.temperature_2m_max[i]==null){/* 예보가 아직 없는 날: 해 뜨고 지는 시각만 */var u=wxSun(ymd);put(ymd+'s'+u,'Sunrise '+u[0]+', sunset '+u[1],'dawn',u[0],'Sunset '+u[1],'');return}
  var live=ymd===today&&d.current&&Date.now()-WX.t<54e5,R=function(v){v=Math.round(v);return (v<0?'−'+-v:v||0)+'°'},hm=function(s){return s.slice(11).replace(/^0/,'')},n=live?d.current.temperature_2m:D5.temperature_2m_mean[i];if(n==null)n=(D5.temperature_2m_max[i]+D5.temperature_2m_min[i])/2;
  var f=R(live?d.current.apparent_temperature:D5.apparent_temperature_max[i]),e=live?wxSky(d.current.weather_code,d.current.is_day):wxSky(D5.weather_code[i],1),a=R(D5.temperature_2m_max[i]),b=R(D5.temperature_2m_min[i]),r=hm(D5.sunrise[i]),s=hm(D5.sunset[i]),al=R(n)+', '+e[1]+', high '+a+', low '+b+', feels like '+f+', sunrise '+r+', sunset '+s;
  if(WX.bk)put(ymd+'b'+[f,r,s],al,'dawn',r,'Sunset '+s,'Feels '+f);else put(ymd+'a'+[R(n),e,a,b],al,e[0],R(n),e[1],'↑'+a+' ↓'+b)}
wxEl.addEventListener('click',function(e){e.stopPropagation();haptic(4);WX.bk=!WX.bk;clearTimeout(WX.bt);if(WX.bk)WX.bt=setTimeout(function(){WX.bk=0;wxPaint()},6000);wxPaint()});
wxEl.addEventListener('keydown',function(e){if(e.key==='Enter'||e.key===' '){e.preventDefault();e.stopPropagation();wxEl.click()}});
function wxLoad(){if(!WX.on||WX.busy||document.hidden)return;WX.busy=1;var c=new AbortController(),to=setTimeout(function(){c.abort()},9000);
  fetch('https://api.open-meteo.com/v1/forecast?latitude=47.4979&longitude=19.0402&current=temperature_2m,apparent_temperature,weather_code,is_day&daily=weather_code,temperature_2m_mean,temperature_2m_max,temperature_2m_min,apparent_temperature_max,sunrise,sunset&timezone=Europe%2FBudapest&past_days=4&forecast_days=16',{signal:c.signal,credentials:'omit',referrerPolicy:'no-referrer'})
    .then(function(r){if(!r.ok)throw 0;return r.json()}).then(function(d){if(!d.daily||!d.current)return;WX.d=d;WX.t=Date.now();try{localStorage.setItem('bp5-wx',JSON.stringify({t:WX.t,d:d}))}catch(e){}wxPaint()}).catch(function(){}).then(function(){clearTimeout(to);WX.busy=0})}
function wxTick(){wxPaint();if(Date.now()-WX.t>6e5)wxLoad()}
setInterval(wxTick,6e4);document.addEventListener('visibilitychange',function(){if(!document.hidden)wxTick()});addEventListener('online',wxTick);
function wxMenu(){var th=$('#th');if(!th)return;th.insertAdjacentHTML('afterend','<div class="lbl">'+WXW.h+'</div><div class="tsw glass" id="wxS" data-cur="'+(WX.on?'on':'off')+'"><span class="th"></span><button data-w="on" aria-pressed="'+WX.on+'">'+WXW.on+'</button><button data-w="off" aria-pressed="'+!WX.on+'">'+WXW.off+'</button></div><small class="wxc">Open-Meteo.com</small>');
  $('#wxS').addEventListener('click',function(e){var b=e.target.closest('button');if(!b)return;WX.on=b.dataset.w==='on';try{localStorage.setItem('bp5-wx-on',WX.on?'1':'0')}catch(_){}
    this.dataset.cur=b.dataset.w;[].forEach.call(this.querySelectorAll('button'),function(x){x.setAttribute('aria-pressed',String(x===b))});haptic(6);wxTick()})}
addEventListener('load',function(){setTimeout(function(){var oc=onCur;onCur=function(){oc.apply(this,arguments);wxPaint()};wxTick()},0)});

/* ===== 여행 길이에 따라 바뀌는 것. 하루(당일치기)면 바퀴가 그날의 시각을 돌고, 여드레부터는 칸이 촘촘해지고 날짜판이 생긴다. 2~7일은 원래대로 */
var ONE=NDAY===1,LONG=NDAY>7,LT=EN5?{all:'All days',pick:'Choose day',into:'Add to the day',put:'Added to ',sv:'Saved · day',days:function(n,m){return n+' of '+m+' days planned'},wk:['M','T','W','T','F','S','S'],mo:function(m){return MON[m]},cl:'Close'}:
  {all:'모든 날짜',pick:'날 고르기',into:'일정에 넣기',put:'',sv:'담았습니다 · 날',days:function(n,m){return m+'일 가운데 '+n+'일 채움'},wk:['월','화','수','목','금','토','일'],mo:function(m){return (m+1)+'월'},cl:'닫기'};
if(LONG){WG.st=30;WG.k=4;root.classList.add('lg5')}if(ONE)root.classList.add('one5');
function dN(id){return new Date(DATE[id]+'T12:00:00')}
/* 바퀴의 칸 */
var stp0=ddStops;ddStops=function(){var L=stp0();
  if(ONE){var d=DAYS[0].id,A=T().days[d]||[],e=L[3];L=L.slice(0,3).concat(A.length?A.map(function(it,j){return {id:d,j:j,t:it.t||String(j+1)}}):[{id:d,j:0,t:e.t}])}
  if(LONG)L.forEach(function(x,i){if(i>2){var q=dN(x.id);x.s=q.getDate()===1||i===3?(q.getMonth()+1)+'.'+q.getDate():String(q.getDate())}});return L};
function ddRe(){if(!ONE||!DD.el||DD.drag||DD.live)return;var L=ddStops(),k=function(a){return a.map(function(x){return x.t}).join()};if(k(L)===k(DD.L))return;
  DD.L=L;DD.el.innerHTML=dv5HTML();DD.el._h=0;DD.el.setAttribute('aria-valuemax',L.length-1);if(DD.anim){DD.anim.stop();DD.anim=null}DD.o=ddIdx();ddPaint()}
/* 하루 여행: 바퀴와 도는 카드는 한 몸. 바퀴를 돌리면 카드가, 카드를 밀면 바퀴가 돈다 */
function oneK(){return 'day'+DAYS[0].id+'0'}
function oneCar(){var c=carNow();return c&&c.kd==='day'&&c.k===oneK()?c:null}
var idx0=ddIdx;ddIdx=function(){if(ONE&&ddCurId()===DAYS[0].id)return Math.min(DD.L.length-1,3+Math.round(V5.pos[oneK()]||0));return idx0()};
var set0=carSet;carSet=function(c,p){set0(c,p);if(ONE&&DD.el&&!DD.drag&&!DD.live&&c===oneCar()&&DD.L.length===3+c.L.length){if(DD.anim){DD.anim.stop();DD.anim=null}DD.o=3+p;ddPaint()}};
var LV={o:0,t:0,f:0};
var live0=ddLive;ddLive=function(o){
  if(ONE&&o>2.5){var x=deck[cur];if(o<3){live0(o);return}live0(3);x=deck[cur];if(x&&x.k==='day'){if(V5.tab[x.id]){V5.tab[x.id]=0;tabPut(cur,0);carFill(cur)}var c=oneCar();if(c){if(c.an){c.an.stop();c.an=null}var b=Math.round(c.pos);set0(c,o-3);if(Math.round(c.pos)!==b)haptic(4)}}return}
  if(LONG){var n=performance.now(),v=Math.abs(o-LV.o)/Math.max(4,n-LV.t);LV.v=n-LV.t>200?0:(LV.v||0)*.6+v*.4;LV.o=o;LV.t=n;var fast=LV.v>.011;
    if(fast!==LV.f){LV.f=fast;root.classList.toggle('fast5',fast)}
    if(fast){var r=Math.max(0,Math.min(DD.L.length-1,Math.round(o)));if(r!==LV.r){LV.r=r;haptic(4);if(r>2&&DW){DW.o=r-3;DW.on=true;dwPaint()}bdMark()}return}}
  live0(o);bdMark()};
var end0=ddLiveEnd;ddLiveEnd=function(){if(LV.f){LV.f=false;root.classList.remove('fast5')}LV.v=0;if(LONG)ddApply(Math.max(0,Math.min(DD.L.length-1,Math.round(DD.o))));end0();bdMark()};
/* 멀리 갈수록 조금 더 오래 돈다 */
var go0=ddGo;ddGo=function(i){if(!LONG){go0(i);return}i=Math.max(0,Math.min(DD.L.length-1,i));ddTo(i,320+Math.min(780,Math.sqrt(Math.abs(i-DD.o))*150),true)};
/* 날짜판: 모든 날을 달마다 한 판에. 유리 원은 일정이 있는 날, 파란 원은 지금 보는 날. 바퀴는 그대로 살아 있다 */
var bd=document.createElement('div');bd.id='bd';bd.hidden=true;document.body.appendChild(bd);var BD={on:0,cb:null};
function bdDraw(){var h='',m=-1,t=T(),td=ddToday();
  h='<div class="bd-in"><div class="bd-w">'+LT.wk.map(function(x){return '<span>'+x+'</span>'}).join('')+'</div>';
  DAYS.forEach(function(d,i){var q=dN(d.id);if(q.getMonth()!==m){if(m>=0)h+='</div>';m=q.getMonth();h+='<h4>'+LT.mo(m)+'</h4><div class="bd-g">'+'<i></i>'.repeat((q.getDay()+6)%7)}
    var n=t.days[d.id].length,w=dwDate(d.id);h+='<button data-i="'+i+'" class="'+(n?'has':'')+(w&&w.red?' red':'')+(d.id===td?' now':'')+'" aria-label="'+esc(d.short)+' · '+esc(X5.cnt(n))+'">'+q.getDate()+'</button>'});
  bd.innerHTML=h+'</div></div>'}
function bdMark(){if(!BD.on)return;var id=(DD.L[Math.round(DD.o)]||{}).id;bd.querySelectorAll('button').forEach(function(b){var on=DAYS[+b.dataset.i].id===id&&!BD.cb;if(b.classList.contains('on')!==on){b.classList.toggle('on',on);if(on){var r=b.getBoundingClientRect(),R=bd.getBoundingClientRect();if(r.top<R.top+30||r.bottom>R.bottom-20)bd.scrollTo({top:b.offsetTop-R.height/2,behavior:'smooth'})}}if(on)b.setAttribute('aria-current','date');else b.removeAttribute('aria-current')})}
function bdOpen(cb){if(BD.on){bdClose();return}if(F.on)flipTo(0);BD.on=1;BD.cb=cb||null;haptic(6);bdDraw();bd.hidden=false;var a=document.querySelector('header .hd').getBoundingClientRect().bottom,b=$('.dock').getBoundingClientRect().top;
  bd.style.top=Math.round(a+(cb?2:10))+'px';bd.style.height=Math.round(b-a-22)+'px';root.classList.add('bdon');sc.style.pointerEvents='none';
  if(cb)bd.querySelector('.bd-in').insertAdjacentHTML('afterbegin','<p>'+LT.pick+'</p>');
  bdMark();var on=bd.querySelector('.on');if(on)bd.scrollTop=on.offsetTop-bd.offsetHeight/2;
  if(!window.RMO){var c=on||bd.querySelector('button'),o=c.getBoundingClientRect();bd.querySelectorAll('button').forEach(function(x){var r=x.getBoundingClientRect(),q=Math.hypot(r.left-o.left,r.top-o.top);if(r.top>innerHeight)return;x.animate([{opacity:0,filter:'blur(7px)',transform:'scale(.7)'},{opacity:1,filter:'blur(0px)',transform:'none'}],{duration:260,delay:Math.min(240,q*.7),fill:'backwards',easing:'cubic-bezier(.2,.7,.2,1)'})})}}
function bdClose(){if(!BD.on)return;BD.on=0;BD.cb=null;root.classList.remove('bdon');sc.style.pointerEvents='';setTimeout(function(){if(!BD.on)bd.hidden=true},260)}
bd.addEventListener('click',function(e){var b=e.target.closest('button');if(!b){bdClose();return}var i=+b.dataset.i,cb=BD.cb;haptic(8);bdClose();if(cb)cb(DAYS[i].id);else ddGo(3+i)});
document.addEventListener('keydown',function(e){if(e.key==='Escape'&&BD.on){e.stopPropagation();e.preventDefault();bdClose()}},true);
addEventListener('resize',function(){if(BD.on)bdClose()});
if(LONG)$('#sub').addEventListener('click',function(e){e.stopPropagation();e.preventDefault();bdOpen()});
/* 담은 뒤 날 고르기: 하루면 단추 하나, 길면 보던 날과 날짜판 */
function putDay(id,d){setPlaceDay(id,d);refresh();toast(EN5?LT.put+dayOf(d).short:dayOf(d).short+' 일정에 넣었습니다')}
var ask0=askDay;askDay=function(id){if(!ONE&&!LONG){ask0(id);return}var d=ONE?DAYS[0].id:DATE[DD.day]?DD.day:ddToday()!=='pre'?ddToday():DAYS[0].id;
  toastEl.innerHTML='<span>'+(ONE?esc(LT.sv.split(' · ')[0]):LT.sv)+'</span><button class="tb" data-d="'+d+'">'+(ONE?LT.into:dN(d).getMonth()+1+'.'+dN(d).getDate())+'</button>'+(LONG?'<button class="tb" data-d="">'+LT.pick+'</button>':'');
  toastEl.classList.add('on','ask');clearTimeout(toastT);toastT=setTimeout(function(){toastEl.classList.remove('on','ask')},ONE?3600:5200);
  toastEl.querySelectorAll('.tb').forEach(function(b){b.onclick=function(){if(b.dataset.d)putDay(id,b.dataset.d);else{toastEl.classList.remove('on','ask');bdOpen(function(x){putDay(id,x)})}}})};
function dselL(pd){var o=function(d){return {id:d.id,t:d.short.split(' ')[0]}};if(!LONG)return DAYS.map(o);var a=dayOf(pd)||dayOf(DD.day);return (a?[o(a)]:[]).concat([{id:'pick',t:LT.pick}])}
var sum0=tripSum;tripSum=function(t){if(!LONG&&!ONE)return sum0(t);var s=X5.cnt(tripPlaces(t).length);return ONE?s:s+' · '+LT.days(DAYS.filter(function(d){return t.days[d.id].length}).length,NDAY)};
/* 달력: 한 번에 볼 수 있는 만큼만 놓고 넘긴다 */
function calN(){return Math.min(NDAY,innerWidth>700?7:4)}
function calW(){var n=calN();CAL.w0=Math.max(0,Math.min(NDAY-n,CAL.w0||0));return DAYS.slice(CAL.w0,CAL.w0+n)}
var nav=document.createElement('div');nav.id='calNav';nav.hidden=true;$('#calDays').parentNode.insertBefore(nav,$('#calDays'));
var draw0=calDraw;calDraw=function(){calEl.style.setProperty('--cn',calN());draw0();var f=function(d){var q=dN(d.id);return (q.getMonth()+1)+'.'+q.getDate()},n=calN(),L=calW();$('#calSub').textContent=ONE?f(DAYS[0]):f(DAYS[0])+' - '+f(DAYS[NDAY-1]);nav.hidden=NDAY<=n;
  if(!nav.hidden)nav.innerHTML='<button data-g="-1" aria-label="‹"'+(CAL.w0?'':' disabled')+'>‹</button><span>'+f(L[0])+' – '+f(L[n-1])+'</span><button data-g="1" aria-label="›"'+(CAL.w0+n<NDAY?'':' disabled')+'>›</button>'};
nav.addEventListener('click',function(e){var b=e.target.closest('button');if(!b)return;fanClose();CAL.w0+=+b.dataset.g*calN();calDraw();haptic(6)});
var prep0=calPrep;calPrep=function(){var i=DAYS.findIndex(function(d){return d.id===DD.day}),n=calN();if(i>=0)CAL.w0=Math.floor(i/n)*n;prep0()};
addEventListener('load',function(){setTimeout(function(){var oc=onCur;onCur=function(){oc.apply(this,arguments);ddRe()}},0)});

/* ===== 설정 여는 모양: 다이얼은 눕지 않는다. 가운데 날짜 자리에서 설정 판이 커져 나오고, 닫으면 그 자리로 줄어들며 사라진다 ===== */
if(DV5==='d'){
  dkSet=function(w,k){w._k=k;w.style.setProperty('--lf',k.toFixed(3))};
  var dmP=function(L,S,x,y){var c=function(a){return Math.max(0,a).toFixed(1)+'px '},r=17+13*Math.min(1,y*1.6);
    return 'inset('+c((L.top-S.top)*(1-y))+c((S.right-L.right)*(1-x))+c((S.bottom-L.bottom)*(1-x))+c((L.left-S.left)*(1-x))+'round '+r.toFixed(1)+'px)'};
  var dmL=function(){return DD.el.querySelector('.wd-p').getBoundingClientRect()};
  dialMorph=function(){if(window.RMO||!sheet.animate)return;var L=dmL();DM.open=1;sheet.classList.add('drag');sheet.offsetWidth;var S=sheet.getBoundingClientRect();haptic(8);dkTilt(1);
    sheet.style.clipPath=dmP(L,S,0,0);if(DM.an)DM.an.stop();
    DM.an=run(560,function(k){sheet.style.clipPath=dmP(L,S,EO5(Math.min(1,k*1.5)),EO5(k))},function(){DM.an=null;sheet.style.clipPath='';sheet.classList.remove('drag')});
    [].slice.call(sin.children).forEach(function(e,i){e.animate([{opacity:0,filter:'blur(7px)',transform:'translateY(16px)'},{opacity:1,filter:'blur(0px)',transform:'none'}],{duration:380,delay:110+Math.min(i,10)*24,easing:'cubic-bezier(.2,.8,.2,1)',fill:'backwards'})})};
  dialBack=function(){if(!DM.open||DM.closing)return false;if(!sheet.classList.contains('on')||sheet.style.transform){DM.open=0;return false}
    if(DM.an){DM.an.stop();DM.an=null}DM.closing=1;scrim.classList.remove('on');var L=dmL(),S=sheet.getBoundingClientRect();sheet.classList.add('drag');sin.animate([{opacity:1},{opacity:0}],{duration:190,fill:'forwards',id:'dm'});setTimeout(function(){dkTilt(0)},170);
    run(340,function(k){var q=EZ5(k);sheet.style.clipPath=dmP(L,S,1-Math.pow(q,1.6),1-q);sheet.style.opacity=k<.45?'':Math.max(0,1-(k-.45)/.35).toFixed(2)},function(){DM.open=0;sheet.classList.add('drag');close();sheet.offsetWidth;sheet.style.clipPath='';sheet.style.opacity='';sin.getAnimations().forEach(function(a){if(a.id==='dm')a.cancel()});requestAnimationFrame(function(){sheet.classList.remove('drag');DM.closing=0})});
    return true}}

/* 날짜 창: 제목 아래 날짜 숫자는 움푹 팬 창 속에서 구른다. 멈출 때 살짝 지나쳤다가 기운 채 돌아온다 */
if(DW){var dwP0=dwPaint;dwPaint=function(){dwP0();var w=DW.wh[0],i=w.ri[Math.max(0,Math.min(DAYS.length-1,Math.round(DW.o)))],k=DW.i5;DW.i5=i;if(k===undefined||k===i||window.RMO||!DW.on)return;
    var e=w.its[i],g=i>k?-1:1;if(e.animate){if(DW.a5)DW.a5.cancel();DW.a5=e.animate([{translate:'0 0',rotate:'0deg'},{translate:'0 '+4.5*g+'px',rotate:-5*g+'deg',offset:.34},{translate:'0 '+-1.4*g+'px',rotate:1.6*g+'deg',offset:.66},{translate:'0 0',rotate:'0deg'}],{duration:520,delay:130,easing:'ease-in-out'})}}}


/* ===== 책 읽기: 글자 크기 다이얼. 책 위 오른쪽 여백에 가는 세로선만 있고 바탕도 글자도 표시도 없다. 오른쪽으로 굴리면 커지고 왼쪽으로 굴리면 아주 작아진다. 굴리는 동안 책의 글이 바로 다시 짜인다 ===== */
var FZ={lo:.36,hi:1.5,len:250,n:40};
function fzMount(){var rf=document.getElementById('rflow');if(!rf||document.getElementById('fzD'))return;
  var el=document.createElement('div'),K=19,T=[],P=null,r0=0,busy=0,last=-1,an=null;el.id='fzD';el.tabIndex=0;el.setAttribute('role','slider');el.setAttribute('aria-label',EN5?'Text size':'글자 크기');el.setAttribute('aria-valuemin',0);el.setAttribute('aria-valuemax',100);
  el.innerHTML='<div class="fz-w">'+'<i></i>'.repeat(K)+'</div>';rf.appendChild(el);T=[].slice.call(el.querySelectorAll('i'));
  function cl(v){return Math.max(0,Math.min(1,v))}
  function val(){return cl(Math.log((RS.fs||1)/FZ.lo)/Math.log(FZ.hi/FZ.lo))}
  var v=val();
  /* 같은 간격의 가는 선뿐이다. 손가락을 따라 그대로 흐르고 양 끝에서 사라진다 */
  function paint(){var g=8,o=v*FZ.len,f=o-Math.round(o/g)*g;T.forEach(function(e,k){e.style.transform='translateX('+((k-(K-1)/2)*g+f).toFixed(2)+'px)'});el.setAttribute('aria-valuenow',Math.round(cl(v)*100))}
  function load(){r0=0;if(!BK.full||PB.i<0)return;var t=performance.now(),s=+(FZ.lo*Math.pow(FZ.hi/FZ.lo,cl(v))).toFixed(3);if(s===RS.fs)return;RS.fs=s;pfFinishNow();pbLoad(PB.i,'a');busy=performance.now()+Math.min(160,(performance.now()-t)*.7)}
  function ask(){if(r0)return;r0=requestAnimationFrame(function w(n){if(performance.now()<busy){r0=requestAnimationFrame(w);return}load()})}
  function put(x){v=x;paint();var q=Math.round(cl(v)*FZ.n);if(q!==last){if(last>=0)haptic(3);last=q}ask()}
  function stop(){if(an){an.stop();an=null}}
  function to(x,ms){stop();var a=v,b=x;an=run(ms,function(k){put(a+(b-a)*(1-Math.pow(1-k,3)))},function(){an=null;v=b;paint();ask()})}
  el.addEventListener('pointerdown',function(e){e.stopPropagation();if(P||!BK.full)return;stop();try{el.setPointerCapture(e.pointerId)}catch(_){}P={id:e.pointerId,x:e.clientX,v:v,lx:e.clientX,lt:performance.now(),s:0}});
  el.addEventListener('pointermove',function(e){if(!P||e.pointerId!==P.id)return;var n=performance.now(),x=P.v+(e.clientX-P.x)/FZ.len,dt=n-P.lt;if(dt>0){P.s=P.s*.5+(e.clientX-P.lx)/dt*.5;P.lx=e.clientX;P.lt=n}
    if(x<0)x*=.25;else if(x>1)x=1+(x-1)*.25;put(x)});
  function up(e){if(!P||e.pointerId!==P.id)return;var p=P;P=null;var s=performance.now()-p.lt>70||e.type==='pointercancel'?0:p.s,x=cl(v+s*110/FZ.len);if(Math.abs(x-v)>.002)to(x,320);else ask()}
  el.addEventListener('pointerup',up);el.addEventListener('pointercancel',up);
  el.addEventListener('wheel',function(e){e.preventDefault();e.stopPropagation();stop();var d=Math.abs(e.deltaX)>Math.abs(e.deltaY)?e.deltaX:-e.deltaY;put(cl(v+d/900))},{passive:false});
  addEventListener('keydown',function(e){if(document.activeElement!==el||!BK.full)return;var d={ArrowRight:1,ArrowUp:1,ArrowLeft:-1,ArrowDown:-1}[e.key];if(!d)return;e.preventDefault();e.stopImmediatePropagation();to(cl(v+d*.08),160)},true);
  new MutationObserver(function(){var on=rf.classList.contains('rd-full');if(on===el._on)return;el._on=on;if(on){v=val();last=-1;paint()}else{stop();P=null;if(document.activeElement===el)el.blur()}}).observe(rf,{attributes:true,attributeFilter:['class']});
  paint()}
/* 책 밖의 빈 곳인가 */
function pbOut(p){return p.y<-PB.R-2||p.y>PB.H+PB.R+2||p.x>PB.BW+2||(PB.D&&p.x<-PB.BW-2)}
function bkVoid(y){var b=rfSt.getBoundingClientRect();return Math.abs(y-b.top-BK.hh)>BK.H/2+24}
function rdFonts(){if(document.fonts&&document.fonts.load)['400 17px EBG','600 26px EBG'].concat(EN5?[]:['400 17px SDM','700 26px SDM']).forEach(function(f){document.fonts.load(f,EN5?'a':'가').catch(function(){})})}
function nb5(s){return esc(s).replace(/\d+(?:,\d{3})+/g,'<span style="white-space:nowrap">$&</span>')}
/* 홈 화면 앱: 켜진 뒤 화면 높이가 늘어나면 다시 맞춘다 */
if(navigator.standalone||matchMedia('(display-mode:standalone)').matches){var ih5=innerHeight;[120,500,1400,3000].forEach(function(t){setTimeout(function(){if(innerHeight!==ih5){ih5=innerHeight;dispatchEvent(new Event('resize'))}},t)})}

/* 길 찾기: BudapestGO와 구글맵을 나란히 둔다. go.bkk.hu/mobile-redirect/ 는 아이폰에서 BudapestGO 앱이 가로채 연다(목적지를 넘기는 공개 형식은 없어 이름을 복사해 둔다). 웹 화면은 목적지까지 채워 연다 */
var GN5={stay:'Oktogon',airport:'Liszt Ferenc Airport 2'},MK5='bp5-stay-memo';
function memo5(){try{return localStorage.getItem(MK5)||''}catch(_){return ''}}
function goName5(p){if(p.id==='stay'){var m=/^\s*(?:주소|address)\s*[:：]\s*(.+)$/im.exec(memo5());if(m)return m[1].trim()}return GN5[p.id]||p.name}
function goA5(p,cl,t){return '<a class="'+cl+' bgo" data-g="'+esc(p.id)+'" href="https://go.bkk.hu/mobile-redirect/via" target="_blank" rel="noopener">'+t+'</a>'}
function goBtns5(p){if(!p.lat||!p.lng)return '';
  return goA5(p,'pri go','<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><path d="M3 11.5l17-7.5-7.5 17-2.2-7.3z"/></svg>BudapestGO')+
  '<a class="glass" href="https://www.google.com/maps/dir/?api=1&destination='+(p.id==='stay'?encodeURIComponent(goName5(p)+', Budapest'):p.lat+','+p.lng)+'&travelmode=transit" target="_blank" rel="noopener">'+(EN5?'Google Maps':'구글맵')+'</a>'}
/* 장소로 등록하지 않고 직접 쓴 카드에도 길찾기 단추를 단다. 제목에 맞는 곳이 없으면(이동 카드) 그날 다음 목적지, 그것도 없으면 호텔 */
function dest5(x){var at=function(it){var q=it&&(it.place?P[it.place]:spot5(it));return q&&q.lat&&q.lng?q:null},q=at(x.it);if(q)return q;var L=(T().days||{})[x.day]||[],i=L.indexOf(x.it);if(i<0)i=L.findIndex(function(y){return y.h===x.it.h&&y.t===x.it.t});if(i>=0)for(i++;i<L.length;i++)if(q=at(L[i]))return q;return SP5.filter(function(y){return /InterContinental/.test(y.name)})[0]||null}
function goFree5(x){var q=dest5(x);return q?'<div class="acts">'+goBtns5(q)+'</div><p class="gh5">'+(EN5?'To: ':'목적지: ')+esc(q.name)+'</p>'+goHint5(q):''}
function goHint5(p){return p.lat&&p.lng?'<p class="gh5">'+(EN5?'BudapestGO copies the destination and opens the app. Paste it into the search box.':'BudapestGO를 누르면 목적지를 복사하고 앱을 엽니다. 앱 검색창에 붙여 넣으십시오.')+' <a href="https://go.bkk.hu/?toName='+encodeURIComponent(GN5[p.id]||p.name)+'&toCoord='+p.lat+','+p.lng+'" target="_blank" rel="noopener">'+(EN5?'Open the route on the web':'웹에서 경로 열기')+'</a></p>':''}
document.addEventListener('click',function(e){var a=e.target.closest&&e.target.closest('a.bgo');if(!a)return;var p=P[a.dataset.g]||SP5.filter(function(x){return x.id===a.dataset.g})[0];if(!p)return;var n=goName5(p);
  try{navigator.clipboard.writeText(n).catch(function(){})}catch(_){}
  toast(EN5?'Copied: '+n:'복사했습니다: '+n)},true);
/* 숙소: 들어가고 나오는 순서. 이 앱은 누구나 볼 수 있으므로 주소·문 번호는 싣지 않고 이 폰에만 적어 둔다 */
function stay5(p){if(p.id!=='stay')return '';
  var I=EN5?['Finish the pre-check-in form.','Message the host about 30 minutes before you arrive.','Three doors, each with its own code: building, shared hallway, your room.']:['사전 체크인 양식을 냅니다.','도착 30분 전에 호스트에게 메시지를 보냅니다.','문은 세 개이고 번호가 다 다릅니다. 건물 문, 공용 문, 방문 순서입니다.'],
  G=EN5?['Lift the door handle up to lock the door.','Check that it is locked before you leave.']:['문손잡이를 위로 들어 올려야 잠깁니다.','잠겼는지 확인하고 나섭니다.'],
  X=EN5?['Out by 10:00 on Dec 28.','Turn off the lights, heating or air conditioning, and cooker.','Close the windows.','Rubbish in the indoor bins, used dishes in the sink. No other cleaning.','Lock the door. Return any keys as instructed.','If you leave early, message the host.']:['28일 10:00까지 나옵니다.','조명, 난방·에어컨, 조리기를 끕니다.','창문을 닫습니다.','쓰레기는 실내 쓰레기통에, 쓴 그릇은 싱크대에 둡니다. 다른 청소는 하지 않아도 됩니다.','문을 잠급니다. 받은 열쇠가 있으면 안내대로 돌려줍니다.','일찍 나가면 호스트에게 메시지를 보냅니다.'],
  L=function(t,a){return '<h3>'+t+'</h3><ol>'+a.map(function(x){return '<li>'+x+'</li>'}).join('')+'</ol>'};
  return '<section class="st5 glass">'+L(EN5?'Check in':'체크인',I)+'<label for="stm5">'+(EN5?'Address and door codes':'주소와 문 번호')+'</label><textarea id="stm5" rows="5" autocomplete="off" autocapitalize="off" spellcheck="false" placeholder="'+(EN5?'Paste them here. Saved only on this phone.':'여기에 붙여 넣으십시오. 이 폰에만 저장됩니다.')+'">'+esc(memo5())+'</textarea>'+
    '<a class="stl5" href="https://www.airbnb.com/guest/messages" target="_blank" rel="noopener">'+(EN5?'Open Airbnb messages':'에어비앤비 메시지 열기')+'</a>'+L(EN5?'Going out':'외출할 때',G)+L(EN5?'Check out':'체크아웃',X)+'</section>'}
document.addEventListener('input',function(e){if(e.target.id!=='stm5')return;try{if(e.target.value)localStorage.setItem(MK5,e.target.value);else localStorage.removeItem(MK5)}catch(_){toast(EN5?'Could not save on this phone':'이 폰에 저장하지 못했습니다')}});
/* 온천: 값, 들어가고 나오는 시각, 순서, 챙길 것. 2026-12-25에 두 온천의 공식 안내에서 확인 */
var BA5={'szechenyi-baths':EN5?[
  ['Price',['€47 per person online, €94 for two (about CHF 87).','No refunds or date changes.','A locker is included. A private cabin is 1,000 Ft extra (about CHF 2.50).']],
  ['When',['Dec 27, 8:00–20:00. Enter at any time that day.','Last entry 19:00. Leave the pools by 19:40.','No time limit: stay until closing. One entry only, so you cannot go out and come back.']],
  ['Getting in',['Go to the main entrance at Állatkerti körút 9–11, across from the circus.','Look for the sign for online tickets. If the bath is full you may have to wait.','Show the QR code and swap it for a wristband. Save the QR code on your phone beforehand; a booking number is not enough.','The wristband locks your locker. Keep it on until you leave.']],
  ['Bring',['Swimsuit: bikini and swim shorts are fine. No underwear, leggings or sports bras.','Slippers: required everywhere except in the pools.','Bathrobe: your own is fine. None to rent.','Towel: you must sit on one in the sauna. 6,900 Ft to buy (about CHF 18).','Swim cap: only for the lap pool. 2,100 Ft to buy (about CHF 5).','Bank card: the ticket machines take cards only. Euros are not accepted.']]
 ]:[
  ['가격',['온라인 1인 €47, 둘이 €94(약 87프랑)입니다.','환불과 날짜 변경은 안 됩니다.','사물함이 포함됩니다. 개인 탈의실은 1,000 Ft(약 2.5프랑)를 더 냅니다.']],
  ['언제 들어가나',['27일 8:00~20:00입니다. 그날 아무 때나 들어갑니다.','마지막 입장은 19:00, 탕에서는 19:40까지 나옵니다.','이용 시간 제한은 없어 문 닫을 때까지 있어도 됩니다. 입장은 한 번뿐이라 나갔다가 다시 들어올 수 없습니다.']],
  ['들어가는 순서',['서커스 맞은편 정문(Állatkerti körút 9-11)으로 갑니다.','온라인 표 우선 줄 표지를 찾습니다. 안이 차면 기다릴 수 있습니다.','QR 코드를 보여 주고 손목띠로 바꿉니다. 예약 번호만으로는 안 되니 QR 코드를 폰에 미리 저장합니다.','손목띠로 사물함을 잠급니다. 나올 때까지 차고 있습니다.']],
  ['챙길 것',['수영복: 비키니와 수영 바지 모두 됩니다. 속옷, 레깅스, 스포츠 브라는 안 됩니다.','슬리퍼: 탕 안을 빼고 어디서나 꼭 신습니다.','목욕 가운: 가져간 것을 입습니다. 빌려주지 않습니다.','수건: 사우나에서는 꼭 깔고 앉습니다. 사면 6,900 Ft(약 18프랑)입니다.','수영모: 레인 수영장에서만 씁니다. 사면 2,100 Ft(약 5프랑)입니다.','카드: 정문 발매기는 카드만 됩니다. 유로는 받지 않습니다.']]
 ],'veli-bej-baths':EN5?[
  ['Price',['7,200 Ft per person, 14,400 Ft for two (about CHF 37).','Tickets only at the ticket office. No online sales or reservations. Card or cash.','Pools, saunas and steam rooms are included. Massage is extra.']],
  ['When',['Dec 26, 6:00–12:00 or 15:00–21:00. Closed 12:00–15:00.','Tickets are sold until 20:00. Leave the pools by 20:40.','One ticket is valid for 3 hours. For the full 3 hours in the evening, enter by 17:40.','Going over 3 hours costs 40 Ft per minute.']],
  ['Getting in',['Go to Árpád fejedelem útja 7.','First come, first served. If it is full, you wait.','Buy 2 tickets at the ticket office and take your entry watches. A lost watch costs 5,000 Ft (about CHF 13).','If the wait is long, Lukács is next door. It closes at 19:00 on Dec 26.']],
  ['Bring',['Swimsuit: required. Men and women bathe together.','Slippers: required. Disposable ones are 1,900 Ft (about CHF 5).','Towel: disposable ones are 1,100 Ft (about CHF 3).','Bathrobe: bring yours. The official page has no rule on robes.','Cash: 1,000 Ft deposit if you use the safe.']]
 ]:[
  ['가격',['1인 7,200 Ft, 둘이 14,400 Ft(약 37프랑)입니다.','매표소에서만 삽니다. 온라인 판매와 예약이 없습니다. 카드와 현금 모두 됩니다.','탕, 사우나, 증기실이 포함됩니다. 마사지는 따로 냅니다.']],
  ['언제 들어가나',['26일 6:00~12:00 또는 15:00~21:00입니다. 12:00~15:00에는 닫습니다.','표는 20:00까지 팝니다. 탕에서는 20:40까지 나옵니다.','표 한 장으로 3시간입니다. 저녁에 3시간을 다 쓰려면 17:40까지 들어갑니다.','3시간을 넘기면 1분에 40 Ft씩 더 냅니다.']],
  ['들어가는 순서',['Árpád fejedelem útja 7로 갑니다.','선착순입니다. 안이 차면 기다립니다.','매표소에서 표 2장을 사고 입장 시계를 받습니다. 잃어버리면 5,000 Ft(약 13프랑)입니다.','오래 기다려야 하면 바로 옆 루카치가 있습니다. 26일은 19:00에 닫습니다.']],
  ['챙길 것',['수영복: 꼭 입습니다. 남녀가 함께 씁니다.','슬리퍼: 꼭 신습니다. 일회용은 1,900 Ft(약 5프랑)입니다.','수건: 일회용은 1,100 Ft(약 3프랑)입니다.','목욕 가운: 가져갑니다. 공식 안내에 가운 규정은 없습니다.','현금: 금고를 쓰면 보증금 1,000 Ft를 냅니다.']]
 ]};
function bath5(p){var b=BA5[p.id];return b?'<section class="st5 ba5 glass">'+b.map(function(x,i){var t=i===2?'ol':'ul';return '<h3>'+x[0]+'</h3><'+t+'>'+x[1].map(function(y){return '<li>'+esc(y)+'</li>'}).join('')+'</'+t+'>'}).join('')+'</section>':''}
/* 지도 핀: 장소로 등록하지 않고 직접 쓴 일정도 제목에 아래 말이 있으면 핀을 찍고 동선에 잇는다(좌표: OpenStreetMap). 고를 수 있는 일정과 이동 카드는 뺀다 */
var SP5=[
 {re:/Rákóczi út 18/,id:'sp-rakoczi18',cat:'arch',ko:EN5?'Rákóczi út 18':'Rákóczi út 18',name:'Rákóczi út 18',lat:47.49564,lng:19.06415},
 {re:/안토니오 성당/,id:'sp-pasaret',cat:'arch',ko:EN5?'Pasaréti Páduai Szent Antal templom':'성 안토니오 성당',name:'Pasaréti Páduai Szent Antal templom',lat:47.52433,lng:18.99309},
 {re:/너지 임레/,id:'sp-nagyimre',cat:'arch',ko:EN5?'Nagy Imre Emlékház':'너지 임레 기념관',name:'Nagy Imre Emlékház',lat:47.52394,lng:18.9973},
 {re:/서카치 빌라/,id:'sp-szakats',cat:'arch',ko:EN5?'Pasaréti út 97':'서카치 빌라',name:'Pasaréti út 97',lat:47.52147,lng:18.99845},
 {re:/몰나르 퍼르커시의 주택/,id:'sp-molnar',cat:'arch',ko:EN5?'Lotz Károly utca 4/b':'몰나르 퍼르커시의 주택',name:'Lotz Károly utca 4/b',lat:47.51819,lng:18.99787},
 {re:/바로슈머요르/,id:'sp-varosmajor',cat:'arch',ko:EN5?'Városmajori Jézus Szíve-templom':'바로슈머요르 성심 성당',name:'Városmajori Jézus Szíve-templom',lat:47.50605,lng:19.02115},
 {re:/버이더후녀드/,id:'sp-vajda',cat:'arch',ko:EN5?'Vajdahunyad vára':'버이더후녀드 성',name:'Vajdahunyad vára',lat:47.51535,lng:19.08188},{re:/빛의 트램/,id:'sp-tram2',cat:'cafe',ko:EN5?"Jászai Mari tér, tram 2":"빛의 트램 타는 곳",name:"Jászai Mari tér",lat:47.51284,lng:19.04794},
 {re:/우라니아/,id:'sp-urania',cat:'cafe',ko:EN5?"Uránia Nemzeti Filmszínház":"우라니아 영화관",name:"Uránia Nemzeti Filmszínház",lat:47.49528,lng:19.06508},
{re:/라디오/,id:'sp-radio',cat:'cafe',ko:EN5?"Magyar Rádió, Bródy Sándor utca 5-7":"옛 라디오 방송국",name:"Magyar Rádió, Bródy Sándor utca 5-7",lat:47.49226,lng:19.06451},
{re:/M4 푀밤/,id:'sp-m4fovam',cat:'cafe',ko:EN5?"Fővám tér":"M4 푀밤 광장 역",name:"Fővám tér",lat:47.48612,lng:19.05753},
{re:/M4 겔레르트/,id:'sp-m4gellert',cat:'cafe',ko:EN5?"Szent Gellért tér":"M4 겔레르트 광장 역",name:"Szent Gellért tér",lat:47.48297,lng:19.05464},
{re:/펄루하즈/,id:'sp-faluhaz',cat:'cafe',ko:EN5?"Faluház, Szőlő utca 66":"펄루하즈",name:"Faluház, Szőlő utca 66",lat:47.54156,lng:19.03724},
{re:/박물관 철책/,id:'sp-muzeum',cat:'cafe',ko:EN5?"Magyar Nemzeti Múzeum":"국립박물관",name:"Magyar Nemzeti Múzeum",lat:47.4911,lng:19.0625},
{re:/차오 사이공/,id:'sp-ciao',cat:'food',ko:EN5?"Ciao Saigon":"차오 사이공",name:"Ciao Saigon",lat:47.49516,lng:19.0665},
{re:/베셸레니/,id:'sp-flood1',cat:'cafe',ko:EN5?"Ferenciek tere 9":"1838년 홍수 부조",name:"Ferenciek tere 9",lat:47.49318,lng:19.05647},
{re:/홍수: 대리석/,id:'sp-flood2',cat:'cafe',ko:EN5?"Szerb utca":"1838년 홍수 지도",name:"Szerb utca",lat:47.48908,lng:19.05709},
{re:/M4 두 역/,id:'sp-moricz',cat:'cafe',ko:EN5?"Móricz Zsigmond körtér":"M4 모리츠 광장역",name:"Móricz Zsigmond körtér",lat:47.47693,lng:19.0474},
{re:/치타델라/,id:'sp-citadella',cat:'cafe',ko:EN5?"Citadella":"치타델라",name:"Citadella",lat:47.48698,lng:19.04626},
{re:/인터컨티넨탈|호텔/,id:'sp-hotel',cat:'cafe',ko:EN5?"InterContinental Budapest":"호텔",name:"InterContinental Budapest",lat:47.4973,lng:19.04785},
{re:/노이만/,id:'sp-neumann',cat:'cafe',ko:EN5?"Bajcsy-Zsilinszky út 62":"폰 노이만 생가",name:"Bajcsy-Zsilinszky út 62",lat:47.50671,lng:19.05474},
{re:/두 기념비/,id:'sp-szabadsag',cat:'cafe',ko:EN5?"Szabadság tér":"자유 광장",name:"Szabadság tér",lat:47.50313,lng:19.05031},
{re:/지그몬디/,id:'sp-zsigmondy',cat:'cafe',ko:EN5?"Zsigmondy Vilmos":"지그몬디 흉상",name:"Zsigmondy Vilmos",lat:47.5173,lng:19.08327},
{re:/라트 죄르지/,id:'sp-rath',cat:'cafe',ko:EN5?"Ráth György-villa":"라트 죄르지 빌라",name:"Ráth György-villa",lat:47.50899,lng:19.07404},
{re:/뮈베스/,id:'sp-muvesz',cat:'cafe',ko:EN5?"Művész Kávéház, Andrássy út 29":"뮈베스 카페",name:"Művész Kávéház, Andrássy út 29",lat:47.5026,lng:19.05987},
{re:/스파이시/,id:'sp-spicyfish',cat:'food',ko:EN5?"Spicy Fish, Király utca 17":"스파이시 피시",name:"Spicy Fish, Király utca 17",lat:47.49943,lng:19.05925},
{re:/민터/,id:'sp-trefort',cat:'cafe',ko:EN5?"Trefort utca 8":"민터 김나지움",name:"Trefort utca 8",lat:47.49401,lng:19.06437},
{re:/오페레타/,id:'sp-operett',cat:'cafe',ko:EN5?"Budapesti Operettszínház":"오페레타 극장",name:"Budapesti Operettszínház",lat:47.50419,lng:19.06056},
{re:/멘자/,id:'sp-menza',cat:'food',ko:EN5?"Menza, Liszt Ferenc tér 2":"멘자",name:"Menza, Liszt Ferenc tér 2",lat:47.50408,lng:19.06254},
{re:/리스트 박물관/,id:'sp-lisztmus',cat:'cafe',ko:EN5?"Liszt Ferenc Emlékmúzeum":"리스트 박물관",name:"Liszt Ferenc Emlékmúzeum",lat:47.50696,lng:19.06649}];
SP5.forEach(function(p){p.gm='https://www.google.com/maps/search/?api=1&query='+encodeURIComponent(p.name+' Budapest')});
/* 일정 글의 영어: plan.en.json 이 한국어 글 하나에 영어 글 하나를 댄다. 저장된 일정은 그대로 두고 보일 때만 바꾼다. 짝이 없으면 원래 글 */
var E5={};try{E5=JSON.parse(localStorage.getItem('bp5-en')||'{}')||{}}catch(e){}
function e5(s){return typeof s==='string'&&Object.prototype.hasOwnProperty.call(E5,s)?E5[s]:s}
function e5Pull(){return fetch('../budapest/plan.en.json?r='+Date.now(),{cache:'no-store'}).then(function(r){return r.ok?r.json():null}).then(function(j){if(!j||typeof j!=='object')return false;var n=JSON.stringify(j);if(n===JSON.stringify(E5))return false;E5=j;try{localStorage.setItem('bp5-en',n)}catch(e){}return true}).catch(function(){return false})}
function spot5(it){if(!it||it.place)return null;var h=String(it.h||'');if(/고를 수 있음/.test(h))return null;return SP5.filter(function(x){return x.re.test(h)})[0]||null}

var cards=[],JIT=[],SLOT=92,cur=-1;
/* 덱 원판 회전 */
var SPIN={on:0,ph:0,k:0,dir:1,TH:36,run:null,e:spr(1.15)},SEGI=0;
function render(){
  buildDeck();
  stage.innerHTML=deck.map(cardHTML).join('');
  cards=[].slice.call(stage.children);mount5();
  JIT=deck.map(function(x,i){var r=seed((x.id||x.k)+i);return (r()-.5)*3.4});
  sc.innerHTML='<div class="pad"></div>'+deck.map(function(){return '<div class="slot"></div>'}).join('')+'<div class="pad b"></div>';
  cur=-1;
}

/* 크기 */
var DOM={k:0,s:1};function domSet(a,s){var k=Math.max(0,Math.min(1,a/78));if(k===DOM.k&&s===DOM.s)return;DOM.k=k;DOM.s=s;layout()}function domRot(a){return a}
/* 볼록한 바퀴: 한 칸 WH.st도, 카드 면이 바퀴 겉에 붙는다. 가운데가 가장 가깝고 위아래로 넘어간다 */
var WH={p:240,st:33,out:3};
var W,H,CY,TOPY,BOTY,DXT=0,DXB=0;
function size(){
  var vw=innerWidth,vh=innerHeight,n=document.activeElement;
  if(W&&n&&n.tagName==='INPUT'&&stage.contains(n)){V5.rz=1;return}
  var hb=$('header').getBoundingClientRect().bottom,db=vh-$('.dock').getBoundingClientRect().top,avail=vh-hb-db,w5=vw>vh&&avail<430;root.classList.toggle('w5',w5);
  if(w5){H=Math.round(avail-14);W=Math.min(Math.round(vw*.8),Math.round(H*2.5),760);V5.u=Math.min(1.1,W/640,H/262)}
  else{H=Math.round(Math.min(avail-30,760));W=Math.round(Math.min(vw-20,460));V5.u=Math.min(W/360,H/566)}
  CY=hb+(avail-(w5?0:16))/2;SLOT=Math.round(Math.max(120,H*.36));
  root.style.setProperty('--W',W+'px');root.style.setProperty('--H',H+'px');root.style.setProperty('--cy',CY+'px');root.style.setProperty('--slot',SLOT+'px');root.style.setProperty('--u',V5.u.toFixed(4));root.style.setProperty('--uc',(V5.u*(w5?1:1.17)).toFixed(4));root.style.setProperty('--uf',(V5.u*(w5?1:1.06)).toFixed(4));
  var sp=2*CY-vh;sc.style.scrollPaddingTop=Math.max(0,sp)+'px';sc.style.scrollPaddingBottom=Math.max(0,-sp)+'px';
  V5.car.forEach(function(c){if(c){carSize(c);carPaint(c)}});if(V5.wall.length&&V5.ww!==W&&deck[cur]&&deck[cur].k==='wall')wallRun(cards[cur]);V5.ww=W;
}

/* 더미 모양: 가운데에서 멀수록 작고 뒤로 눕고, 윗단·아랫단만 보이게 포갠다 */
function layout(){
  var p=sc.scrollTop/SLOT,sh=0,al=1;if(SPIN.on){var kk=SPIN.k;if(SPIN.ph){sh=SPIN.dir*(1-EO5(kk))*1.1;al=Math.min(1,kk*2.4)}else{sh=-SPIN.dir*1.1*kk*kk;al=1-kk*kk}}
  var S1=H*.9325+9*V5.u,gx=GY&&GY.x?GY.x:0;
  for(var i=0;i<cards.length;i++){var el=cards[i],d=i-p+sh,a=Math.abs(d);
    if(a>1.6){if(el.style.visibility!=='hidden')el.style.visibility='hidden';continue}
    if(el.style.visibility)el.style.visibility='';var m=Math.min(a,1),b=Math.round(m*12)/2;
    el.style.transform='translate3d('+(gx*5).toFixed(1)+'px,'+(d*S1).toFixed(2)+'px,0) scale('+(1-.135*m).toFixed(4)+')';
    if(el._b!==b){el.style.filter=b?'blur('+b+'px)':'';el._b=b}var op=(1-(DV5?1:.8)*m)*al;el.style.opacity=op>.995?'':op.toFixed(3)}
  if(DW)dwDeck(p);var c=Math.round(p);if(c<0)c=0;if(c>cards.length-1)c=cards.length-1;
  if(c!==cur){if(cards[cur])cards[cur].classList.remove('cur');cur=c;if(cards[cur]){cards[cur].classList.add('cur');onCur();cur5()}}
}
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
function subRange(){if(NDAY===1){var o1=new Date(DATE[DAYS[0].id]+'T12:00:00');return '<b>'+o1.getDate()+'</b> <em>'+MON[o1.getMonth()]+'</em>'}var a=new Date(DATE[DAYS[0].id]+'T12:00:00'),b=new Date(DATE[DAYS[DAYS.length-1].id]+'T12:00:00');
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
  if(mode==='place'){setSeg('place');setSub((cat==='all'?'Places · ':CAT[cat]+' · ')+FULL.length)}
  else if(mode==='mine'){setSeg('mine');setSub(T().name+' · '+tripPlaces().length+(tripPlaces().length===1?' place':' places'))}
  else{setSeg(x.day);if(x.day==='pre')setSub(tripWhen()+' · 12.25 - 12.28');else{var dy=dayOf(x.day),tp=dy.title.split(' · ');setSub(dy.short+(tp[1]?' · '+tp[1]:''))}}
  if(F.on||F.a)mapSync(true);
}
function go(i,smooth){i=Math.max(0,Math.min(deck.length-1,i));sc.scrollTo({top:i*SLOT,behavior:smooth===false?'auto':'smooth'})}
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
    sc.scrollTop=i*SLOT;SPIN.ph=1;SPIN.k=0;layout();haptic(4);
    SPIN.run=run(760,function(k){SPIN.k=k;layout()},function(){SPIN.on=0;SPIN.run=null;layout()})})}

/* 종류 */
var chips=$('#chips');
chips.innerHTML=[{id:'all',label:'All'}].concat(D.categories).map(function(c){return '<button class="glass" data-c="'+c.id+'" aria-pressed="'+(c.id==='all')+'">'+esc(c.label)+'</button>'}).join('');
chips.addEventListener('click',function(e){var b=e.target.closest('button');if(!b)return;cat=b.dataset.c;
  [].forEach.call(chips.children,function(x){x.setAttribute('aria-pressed',x===b)});swap(0)});

/* 지금: 여행 중이면 지금 다음 일정, 여행 전이면 첫 일정 */
function nowIndex(){if(mode!=='plan')return 0;var t=ddToday();return Math.max(0,deck.findIndex(function(x){return x.day===t}))}
$('#bNow').addEventListener('click',function(){if(F.on)flipTo(0);if(mode!=='plan'){mode='plan';$('#chips').classList.remove('on');swap(-1);return}go(nowIndex())});


/* 누르기: 판 아래 카드를 찾아, 가운데면 열고 옆이면 가운데로 */
var down=null,pressed=false;
function hit(e){var els=document.elementsFromPoint(e.clientX,e.clientY);for(var k=0;k<els.length;k++){var c=els[k].closest&&els[k].closest('.card');if(c)return cards.indexOf(c)}return -1}
sc.addEventListener('pointerdown',function(e){down={x:e.clientX,y:e.clientY};LP.done=false;clearTimeout(LP.t);if(hit(e)===cur){var a=actAt(e);if(a&&/^(ci|open|tog|wr)/.test(a.dataset.a)){V5.pr=a;a.classList.add('prs')}if(a&&a===curEl()&&canPick(curX()))lpStart()}});
sc.addEventListener('pointermove',function(e){if(down&&Math.hypot(e.clientX-down.x,e.clientY-down.y)>8){lpDisarm();prs5()}},{passive:true});
sc.addEventListener('touchend',function(){if(LP.armed)longPick()});
function prs5(){if(V5.pr){V5.pr.classList.remove('prs');V5.pr=null}}
function unpress(){lpCancel();prs5()}
sc.addEventListener('pointercancel',function(){lpDisarm();unpress();down=null});
sc.addEventListener('contextmenu',function(e){e.preventDefault()});
sc.addEventListener('scroll',function(){if(pressed){pressed=false;if(cards[cur])cards[cur].style.transition=''}},{passive:true});
sc.addEventListener('pointerup',function(e){var arm=LP.armed;unpress();if(!down)return;if(arm||LP.done){down=null;if(arm&&e.pointerType!=='touch')longPick();if(!arm)LP.done=false;return}var m=Math.hypot(e.clientX-down.x,e.clientY-down.y);down=null;if(m>8)return;
  var c=hit(e);if(c<0)return;if(c===cur){if(performance.now()-(V5.drag||-999)<80)return;V5.tp=actAt(e)}else go(c)});
document.addEventListener('keydown',function(e){if(e.target&&e.target.closest&&e.target.closest('input,textarea,select,[contenteditable="true"]'))return;
  if((e.key==='Enter'||e.key===' ')&&(CAL.on||fan.classList.contains('on')||(e.target&&e.target.closest&&e.target.closest('button,a,[role="button"]'))))return;if(sheet.classList.contains('on')){if(e.key==='Escape')close();return}
  if(e.key==='ArrowRight'&&!F.on){e.preventDefault();calOpen();return}
  if(e.key==='ArrowLeft'||(e.key==='ArrowRight'&&F.on)){e.preventDefault();if(!F.on)F.s=-1;flipTo(F.on?0:180);return}
  if(F.on){if(e.key==='Escape')flipTo(0);return}
  if(e.key==='ArrowDown'||e.key==='ArrowUp'){e.preventDefault();var dn=e.key==='ArrowDown'?1:-1,c5=carNow(),t5=c5?(c5.an?c5.to:Math.round(c5.pos))+dn:-1;if(c5&&t5>=0&&t5<c5.L.length)carGo(c5,t5);else if(c5&&c5.kd==='find'&&dn<0&&!FS.on)fsGo(1);else go(cur+dn)}else if(e.key==='Enter'){var d5=deck[cur],x5=d5.k==='note'?d5.L[d5.j||0]:curX();if(!/^(cat|none|wall)$/.test(x5.k))openX(x5)}});

/* 시트 */
var sheet=$('#sheet'),sin=$('#sheetIn'),scrim=$('#scrim');
/* 읽기: 보고서 전문이 이 파일 안에 들어 있어 비행기에서도 열린다 */
var RD=D.read||{ch:[]},RS={ch:-1,y:{},done:{},fs:1};try{RS=Object.assign(RS,JSON.parse(localStorage.getItem('bp2-read')||'{}'))}catch(e){}
function saveRS(){try{localStorage.setItem('bp2-read',JSON.stringify(RS))}catch(e){}}
function mins(c){var n=c.ps.join('').length+(c.see||[]).join('').length;return Math.max(1,Math.round(n/550))}
function readCh(i){var c=RD.ch[i];if(!c)return;RS.ch=i;saveRS();
  var h='<div class="rd" style="--rs:'+RS.fs+'"><h2>'+esc(c.t)+'</h2><div class="rk">Ch. '+(i+1)+' / '+RD.ch.length+' · about '+mins(c)+' min</div><div class="asl" id="rfs"></div>'+
    c.ps.map(function(p){var k=/^=> ([^|]+)\|(.+)$/.exec(p);if(k)return '<p><a class="rl" href="'+esc(k[1])+'">'+esc(k[2])+'</a></p>';return /^### /.test(p)?'<h3>'+esc(p.slice(4))+'</h3>':'<p>'+esc(p)+'</p>'}).join('')+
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
function openNotes(keep){if(F.on)flipTo(0);sin.onscroll=null;var x=curX(),pl=x.p?x.p:null;if(!keep)NS.place=pl?pl.id:'';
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
  var an=f.animate([{left:a.left+'px',top:a.top+'px',width:a.width+'px',height:a.height+'px',borderRadius:'20px'},{left:b.left+'px',top:b.top+'px',width:b.width+'px',height:b.height+'px',borderRadius:'5px'}],{duration:340,easing:'cubic-bezier(.4,0,.2,1)',fill:'forwards'});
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
    var an=f.animate([{left:a.left+'px',top:a.top+'px',width:a.width+'px',height:a.height+'px',borderRadius:'5px'},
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
function credit(p,it){var ph=pho5(it,p);if(!ph)return '';return '<p class="credit">'+(ph.n?esc(ph.n[EN5?1:0])+' · ':'')+(EN5?'Photo ':'사진 ')+esc(ph.credit)+' · <a href="'+esc(ph.page)+'" target="_blank" rel="noopener">'+esc(ph.lic)+'</a>'+(EN5?' · cropped on the card':' · 카드에서는 일부만 보임')+'</p>'}
function talk5(p){var k=p.talk;return k?'<div class="lbl">'+esc(k.t)+'</div><div class="st5">'+k.qa.map(function(x){return '<h3>'+esc(x[0])+'</h3><p class="body">'+esc(x[1])+'</p>'}).join('')+'<h3>'+esc(k.q)+'</h3><p class="hu" style="margin:0">'+esc(k.by)+'</p></div>':''}
function placeBlock(p){if(!p)return '';var kv='';
  if(p.hours)kv+='<div><dt>Hours</dt><dd>'+esc(p.hours)+'</dd></div>';
  if(p.area)kv+='<div><dt>Area</dt><dd>'+esc(p.area)+'</dd></div>';
  if(p.look)kv+='<div><dt>Look for</dt><dd>'+esc(p.look)+'</dd></div>';
  if(p.ask)kv+='<div><dt>Ask</dt><dd>'+esc(p.ask)+'</dd></div>';
  var s=stay5(p)+bath5(p)+(kv?'<dl class="kv glass">'+kv+'</dl>':'')+(p.desc?'<p class="body">'+esc(p.desc)+'</p>':'')+talk5(p);
  var pd=placeDay(p.id),mn=isMine(p.id);
  s+='<div class="lbl">Day in '+esc(T().name)+'</div><div class="seg2 dsel" data-p="'+esc(p.id)+'">'+[{id:'',t:'No date'}].concat(dselL(pd)).map(function(o){return '<button class="glass" data-d="'+o.id+'" aria-pressed="'+(mn&&pd===o.id)+'">'+o.t+'</button>'}).join('')+'</div>';
  s+='<div class="acts">'+goBtns5(p)+(p.gm?'<a class="glass" href="'+esc(p.gm)+'" target="_blank" rel="noopener">'+(EN5?'Map':'지도')+'</a>':'')+'<button class="glass pkb'+(mn?' on':'')+'" data-p="'+esc(p.id)+'" aria-pressed="'+mn+'" aria-label="'+(mn?'Saved to trip, tap to remove':'Add to trip')+'">'+(mn?'Saved ✓':'Save +')+'</button>'+
    (p.src||[]).map(function(r){return '<a class="glass" href="'+esc(r.u)+'" target="_blank" rel="noopener">'+esc(r.t)+'</a>'}).join('')+'</div>'+goHint5(p);
  return s}
function quoteHTML(){return '<div class="qbig"><q lang="hu">'+huLines(QT.hu)+'</q><p>'+esc(QT.ko)+'</p><cite>- '+esc(QT.a)+' (<i lang="hu">'+esc(QT.w)+'</i>, '+esc(QT.y)+')</cite></div>'}
function refreshQuoteCard(){var i=deck.findIndex(function(x){return x.k==='quote'});if(i<0)return;cards[i].querySelector('.sc5').innerHTML=sceneHTML(deck[i]);cards[i].querySelector('.ph').className='ph big all'}
/* 밤문화: 날마다 여는 곳을 모아 두고 그날 일정에 바로 넣고 뺀다. 넣은 것(ng)은 새 일정을 받아도 남는다 */
var NTD='';
function ntHas(d,id){return (T().days[d]||[]).some(function(it){return it.place===id})}
/* 밤 일정을 넣으면 그날 「자기」 카드를 그 뒤로 미루고, 다 빼면 제자리로 */
function ntBed(t,d){var L=t.days[d]||[],b=L.filter(function(it){return !it.place&&/(자기|bed|sleep)$/i.test(it.h||'')})[0];
  if(b){var end=-1;L.forEach(function(it){if(it.ng&&it.t)end=Math.max(end,tm(it.t)+durOf(it)+30)});
    if(b.ot==null)b.ot=b.t||'';if(end<0||end<=tm(b.ot)){if(b.ot)b.t=b.ot;delete b.ot}else if(end>=1440)delete b.t;else b.t=hm(end)}
  t.days[d]=sortDay(L)}
function ntKeep(o,n){DAYS.forEach(function(d){var c=0;((o.days||{})[d.id]||[]).forEach(function(it){if(it.ng&&P[it.place]&&!n.days[d.id].some(function(y){return y.place===it.place})){n.days[d.id].push(it);n.pool=n.pool.filter(function(q){return q!==it.place});c=1}});if(c)ntBed(n,d.id)})}
function ntPut(d,id){var t=T(),q=P[id].nt[d],on=!ntHas(d,id);
  if(on){t.pool=t.pool.filter(function(x){return x!==id});t.days[d].push({place:id,t:q.t,d:q.d,p:q.p,ng:1})}else t.days[d]=t.days[d].filter(function(it){return it.place!==id});
  ntBed(t,d);saveTR();haptic(on?[10,40,14]:12);refresh();
  toast(on?(EN5?'Added to '+dayOf(d).short+' at '+q.t:dayOf(d).short+' '+q.t+'에 넣었습니다'):(EN5?'Removed from '+dayOf(d).short:dayOf(d).short+' 일정에서 뺐습니다'))}
function ntOpen(d,keep){var W=D.night;if(!W)return;var st=keep?sin.scrollTop:0,ds=Object.keys(W.ord);
  if(!d||ds.indexOf(d)<0){var u=ddToday();d=ds.indexOf(NTD)>=0?NTD:ds.indexOf(u)>=0?u:ds[0]}NTD=d;
  var h='<h2>'+(EN5?'Nightlife':'밤문화')+'</h2><div class="seg2" id="ntSeg">'+ds.map(function(k){return '<button class="glass" data-d="'+k+'" aria-pressed="'+(k===d)+'">'+esc(dayOf(k).short)+'</button>'}).join('')+'</div><p class="body" id="ntTip">'+esc((W.tip[d]||'').replace(/(\d):(\d)/g,'$1:\u2060$2'))+'</p>';
  W.ord[d].forEach(function(id){var p=P[id],q=p&&p.nt&&p.nt[d];if(!q)return;var on=ntHas(d,id);
    h+='<div class="nt5 glass'+(q.o?'':' off')+'" data-p="'+id+'"><div class="nh"><b>'+esc(p.ko)+'</b><span>'+esc(q.h)+'</span>'+(q.b?'<i>'+(EN5?'Pick':'추천')+'</i>':q.c?'<i>'+(EN5?'Late':'늦은 밤')+'</i>':'')+'</div><p>'+esc(q.w)+'</p><p class="ns">'+esc(p.area)+' · '+esc(q.s)+'</p><div class="acts">'+
      (q.o||on?'<button class="glass nadd" aria-pressed="'+on+'">'+(on?(EN5?'Added ✓':'넣음 ✓'):(EN5?'Add ':'넣기 ')+esc(q.t||''))+'</button>':'')+
      '<a class="glass" href="https://www.google.com/maps/dir/?api=1&destination='+encodeURIComponent((p.gm.split('query=')[1]||'').replace(/\+/g,' '))+'&travelmode=transit" target="_blank" rel="noopener">'+(EN5?'Google Maps':'구글맵')+'</a><button class="glass nmore">'+(EN5?'Details':'자세히')+'</button></div></div>'});
  show(h);sin.scrollTop=st;
  sin.querySelectorAll('#ntSeg button').forEach(function(b){b.onclick=function(){ntOpen(b.dataset.d)}});
  sin.querySelectorAll('.nt5').forEach(function(c){var id=c.dataset.p,a=c.querySelector('.nadd');if(a)a.onclick=function(){ntPut(d,id);ntOpen(d,true)};
    c.querySelector('.nmore').onclick=function(){var p=P[id];openX({k:'place',p:p,id:p.id,cat:p.cat,c:COL[p.cat],img:img5(null,p)})}})}
setTimeout(function(){var r=document.getElementById('bRead'),b=document.createElement('button');if(!D.night||!r||!r.parentNode)return;b.id='bNight';b.className=r.className;b.setAttribute('aria-label',EN5?'Nightlife':'밤문화');
  b.innerHTML='<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.75" stroke-linecap="round" stroke-linejoin="round"><path d="M4.5 5h15L12 13z"/><path d="M12 13v6.5M8 19.5h8M8 8.6h8"/></svg>';
  b.addEventListener('click',function(){ntOpen()});r.parentNode.appendChild(b)},0);
function openX(x){if(!x)return;var h='';stage.querySelectorAll('.ci.op').forEach(function(e){e.classList.remove('op')});var o5=curEl();if(o5&&o5.classList.contains('ci'))o5.classList.add('op');
  if(x.k==='item'){var p=x.p,d=dayOf(x.day);
    h=heroHTML(x)+credit(p,x.it)+'<h2>'+esc(e5(x.it.h)||(p?p.ko:''))+(x.it.t?' · '+esc(x.it.t):'')+'</h2><p class="hu">'+esc(d.short)+(p?' · '+esc(p.name):'')+'</p>'+(x.it.p?'<p class="body">'+esc(e5(x.it.p))+'</p>':'')+(p?placeBlock(p)+nearH(p,x.day):goFree5(x))}
  else if(x.k==='place'){var p2=x.p;h=heroHTML(x)+credit(p2)+'<h2>'+esc(p2.ko)+'</h2><p class="hu">'+esc(p2.name)+' · '+esc(CAT[p2.cat]||'')+'</p>'+placeBlock(p2)}
  else if(x.k==='empty'){h='<h2>'+(x.day==='mine'?'Nothing saved in '+esc(T().name):esc(dayOf(x.day).title)+' · Free day')+'</h2><p class="hu">Press and hold a card in Places to save it to this trip. Then tap a date and it becomes a card for that day.</p><div class="acts"><button class="pri" id="goPl">See places</button><button class="glass" id="goTr">Switch trip</button></div>'}
  else if(x.k==='quote'){h=quoteHTML()+'<div class="acts" style="justify-content:center;margin-top:18px"><button class="glass" id="qNext">Another line</button></div>'}
  else if(x.k==='check'){h='<h2>Bookings to do</h2><p class="hu">Tap to tick. Stays on this device only.</p>'+D.checklist.map(function(c,j){return '<button class="ck" role="checkbox" aria-checked="'+(!!CK[j])+'" data-j="'+j+'"><i><svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"><path d="M5 12.5l4.5 4.5L19 7.5"/></svg></i><span><b>'+esc(c.h)+'</b><span class="p">'+esc(c.p)+'</span></span></button>'}).join('')}
  else if(x.k==='flight'){h='<h2>Flights</h2><p class="hu">One small bag each, under-seat size only.</p>'+
    '<div class="fl glass"><h3>Outbound · Fri, Dec 25</h3><div class="r"><span class="big">14:50</span><span class="mid">Basel → Budapest</span><span class="big">16:30</span></div><div class="r"><span class="sm">BSL</span><span class="sm">BUD</span></div></div>'+
    '<div class="fl glass"><h3>Return · Mon, Dec 28 · easyJet EZS1214</h3><div class="r"><span class="big">21:40</span><span class="mid">Budapest → Basel</span><span class="big">23:25</span></div><div class="r"><span class="sm">BUD</span><span class="sm">BSL</span></div><p class="note">The gate closes at 21:10. Leave the city at 19:00 on the 100E airport bus.</p></div>'}
  show(h,null);wireSheet()}
function wireSheet(){
  sin.querySelectorAll('.nr5').forEach(function(b){b.onclick=function(){haptic(6);openX(placeX(P[b.dataset.p]))}});
  var qn=document.getElementById('qNext');
  if(qn)qn.onclick=function(){QT=quote();var q=sin.querySelector('.qbig');q.style.opacity='0';setTimeout(function(){q.outerHTML=quoteHTML();var n=sin.querySelector('.qbig');n.style.opacity='0';requestAnimationFrame(function(){n.style.opacity='1'})},200);refreshQuoteCard()};
  function syncPB(id){var mn=isMine(id),pd=placeDay(id);sin.querySelectorAll('.pkb').forEach(function(b){b.className='glass pkb'+(mn?' on':'');b.setAttribute('aria-pressed',mn);b.setAttribute('aria-label',mn?'Saved to trip, tap to remove':'Add to trip');b.textContent=mn?'Saved ✓':'Save +'});
    sin.querySelectorAll('.dsel button').forEach(function(y){y.setAttribute('aria-pressed',mn&&pd===y.dataset.d)})}
  sin.querySelectorAll('.pkb').forEach(function(b){b.onclick=function(){togglePick(b.dataset.p,true);syncPB(b.dataset.p)}});
  sin.querySelectorAll('.dsel button').forEach(function(y){y.onclick=function(){var id=y.parentNode.dataset.p,d=y.dataset.d;if(d==='pick'){close();setTimeout(function(){bdOpen(function(x){putDay(id,x)})},380);return}setPlaceDay(id,d);syncPB(id);refresh();
    toast(d?'Added to '+dayOf(d).short:'Saved with no date')}});
  var gp=document.getElementById('goPl');if(gp)gp.onclick=function(){close();setTimeout(function(){seg.querySelector('[data-s=place]').click()},160)};
  var gt=document.getElementById('goTr');if(gt)gt.onclick=function(){openTrips()};
  sin.querySelectorAll('.ck').forEach(function(b){b.onclick=function(){var j=+b.dataset.j;if(CK[j])delete CK[j];else CK[j]=1;try{localStorage.setItem('bp2-check',JSON.stringify(CK))}catch(e){}b.setAttribute('aria-checked',!!CK[j]);
    V5.last=CK[j]?j:-1;ckRedraw()}})}

/* 목록 */
$('#bList').addEventListener('click',function(){if(F.on)flipTo(0);listOpen()});
function listOpen(){SHTOP=1;var nw5=curFull();var h='<h2>'+(mode==='place'?'Places':esc(T().name))+'</h2>'+(mode!=='place'?'<p class="hu">Stays on this device only. Press and hold a card or tap × to remove it.</p>':''),g='';
  FULL.forEach(function(x,i){var gr=(x.k==='item'||(x.k==='empty'&&dayOf(x.day)))?dayOf(x.day).title:(x.k==='place'||x.k==='empty'?'':'Prep');
    if(gr&&gr!==g){h+='<div class="grp">'+esc(gr)+'</div>';g=gr}
    var t=x.k==='item'?esc(x.it.t):(x.k==='place'?String(i+1).padStart(2,'0'):'');
    var n=x.k==='item'?esc(e5(x.it.h)||(x.p?x.p.ko:''))+(x.p?'<small>'+esc(x.p.name)+'</small>':''):(x.k==='place'?esc(x.p.ko)+'<small>'+esc(x.p.name)+(mode==='mine'?' · '+esc(x.tag):'')+'</small>':(x.k==='empty'?'<small>Nothing saved yet</small>':x.top.replace(/<[^>]+>/g,'')));
    var xb=x.k==='item'?'<span class="x" role="button" data-d="'+x.day+'" data-j="'+x.j+'" aria-label="Remove from this day">×</span>':(mode==='mine'&&x.p?'<span class="x" role="button" data-x="'+esc(x.p.id)+'" aria-label="Remove '+esc(x.p.ko)+'">×</span>':'');
    h+='<button class="row'+(i===nw5?' now':'')+'" data-i="'+i+'"><span class="sw" style="--c:'+(TC5[x.cat]||x.c)+'"></span><span class="t">'+t+'</span><span class="n">'+n+'</span>'+xb+'</button>'});
  show(h);sin.querySelectorAll('.row').forEach(function(b){b.onclick=function(e){var x=e.target.closest('.x');
    if(x){e.stopPropagation();if(x.dataset.d)removeItem(x.dataset.d,+x.dataset.j);else removePlace(x.dataset.x);
      b.style.transition='opacity .3s,transform .4s var(--ease)';b.style.opacity='0';b.style.transform='translateX(-30px)';
      setTimeout(function(){var st=sin.scrollTop;refresh();listOpen();sin.scrollTop=st},320);return}
    close();setTimeout(function(){goFull(+b.dataset.i)},140)}});
  var nw=sin.querySelector('.row.now');if(nw)sin.scrollTop=Math.max(0,nw.offsetTop-160)}


/* 덱을 두 손가락으로 오므리면 목록 시트가 손가락을 따라 위에서 내려와 위에 붙는다. 트랙패드는 Ctrl 휠 */
(function(){var Q=null,TH=.62;
  function busy(){return sheet.classList.contains('on')||F.on||F.a||CAL.on||$('#rflow').classList.contains('on')}
  function dist(t){return Math.hypot(t[0].clientX-t[1].clientX,t[0].clientY-t[1].clientY)}
  function begin(){if(F.on)flipTo(0);listOpen();sheet.classList.add('drag');scrim.style.transition='none';stage.style.transition='none';
    Q.h=sheet.getBoundingClientRect().bottom+24;paint(0)}
  function paint(p){Q.p=p;var e=p<0?0:p;sheet.style.transform='translateY('+(-(1-Math.min(1,e))*Q.h).toFixed(1)+'px)';scrim.style.opacity=Math.min(1,e).toFixed(3);
    stage.style.transform='scale('+(1-.14*Math.min(1,e)).toFixed(4)+')';stage.style.opacity=(1-.35*Math.min(1,e)).toFixed(3)}
  function end(){if(!Q)return;var q=Q;Q=null;var go=q.p>TH||(q.p>.4&&q.v<-.006);
    sheet.style.transform='';scrim.style.opacity='';scrim.style.transition='';stage.style.transition='transform .55s var(--spring),opacity .4s var(--ease)';stage.style.transform='';stage.style.opacity='';
    sheet.offsetWidth;sheet.classList.remove('drag');if(go)haptic(10);else close()}
  sc.addEventListener('touchstart',function(e){if(e.touches.length===2&&!busy()){Q={d0:dist(e.touches),p:0,v:0,t:performance.now(),started:false};e.preventDefault()}},{passive:false});
  sc.addEventListener('touchmove',function(e){if(!Q)return;if(e.touches.length!==2)return;e.preventDefault();var d=dist(e.touches),p=(1-d/Q.d0)/.6,t=performance.now();
    if(!Q.started){if(p<.06)return;Q.started=true;begin()}Q.v=(d-(Q.ld||d))/Math.max(1,t-Q.t)/Q.d0;Q.ld=d;Q.t=t;paint(Math.min(1.08,p))},{passive:false});
  function te(e){if(Q&&e.touches.length<2){if(Q.started)end();else Q=null}}
  sc.addEventListener('touchend',te);sc.addEventListener('touchcancel',te);
  var W=null,wt=0;sc.addEventListener('wheel',function(e){if(!e.ctrlKey)return;e.preventDefault();if(busy()&&!Q)return;
    if(!Q){if(e.deltaY<=0)return;Q={p:0,v:0,started:true};begin()}clearTimeout(wt);paint(Math.max(0,Math.min(1.08,Q.p+e.deltaY/140)));wt=setTimeout(end,160)},{passive:false})})();

function rpStage(){requestAnimationFrame(function(){var d=stage.style.display;stage.style.display='none';stage.offsetHeight;stage.style.display=d;req()})}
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
      el.style.opacity=Math.max(0,1-Math.max(0,Math.abs(d)-.55)*2.3).toFixed(3);if(el._b!=='none'){el.style.filter='none';el._b='none'}})});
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
    if(Math.abs(dx)<8&&Math.abs(dy)<8){if(NDAY>7){bdOpen();return}pick(DW.on?i+1>DAYS.length-1?0:i+1:i)}else pick(i+((Math.abs(dx)>Math.abs(dy)?-dx:-dy)>0?1:-1));haptic(6)});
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
function dkW(){return DISC?(document.querySelector('#dayD .dk')||document.querySelector('#tripB .dk')):null}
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
  if(gyShelf())bkPaint();else{layout()}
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
  var st=sheet.classList.contains('on')?sin.scrollTop:0,wasOn=sheet.classList.contains('on');if(!wasOn&&DISC)root.classList.add('dkt');SHTOP=DV5==='d'?0:1;show(h);sin.scrollTop=st;if(!wasOn)dialMorph();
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
  wxMenu();tswMount($('#th'));fsMount($('#fsl2'));pushMount()}
var THM=[{t:'light',n:'Light',c:'#e2e2e2'},{t:'dark',n:'Dark',c:'#1d1613'},{t:'cobalt',n:'Cobalt',c:'#16246e'},{t:'pink',n:'Pink',c:'#f3c6d3'}];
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
  if(mode!=='plan')FULL.forEach(function(d,i){if(d.p&&d.p.lat)L.push({i:i,p:d.p,n:i+1})});
  else{var day=mapDay(),n=0;FULL.forEach(function(d,i){if(d.k!=='item'||d.day!==day)return;var p=d.p||spot5(d.it),z=L[L.length-1];if(!p||!p.lat)return;if(z&&z.p===p){z.also=(z.also||[]).concat(i);return}n++;L.push({i:i,p:p,n:n,t:d.it.t})})}
  L.forEach(function(o){o.x=nx(+o.p.lng);o.y=ny(+o.p.lat)});return L}
function fit(){var L=M.pins;if(!L.length){M.x=nx(19.05);M.y=ny(47.5);M.z=13;return}
  var a=1,b=0,c=1,d=0;L.forEach(function(o){a=Math.min(a,o.x);b=Math.max(b,o.x);c=Math.min(c,o.y);d=Math.max(d,o.y)});
  var zx=Math.log2((M.w-110)/(256*Math.max(b-a,1e-7))),zy=Math.log2((M.h-210)/(256*Math.max(d-c,1e-7)));
  M.z=Math.max(11,Math.min(16,zx,zy));var S=256*Math.pow(2,M.z);M.x=(a+b)/2;M.y=(c+d)/2+18/S}
function mapSync(keep){if(!deck.length)return;var key=mode+cat+TR.cur+REV+(mode==='plan'?mapDay():'');
  if(key!==M.key){M.key=key;M.pins=mapPins();mapBox();fit();
    mP.innerHTML=M.pins.map(function(o,k){return '<button class="m-pin" data-k="'+k+'" style="--c:'+(TC5[o.p.cat]||'#17a4ff')+'" aria-label="'+esc(o.p.ko)+'">'+o.n+'</button>'}).join('');
    var lab=mode==='place'?(cat==='all'?'Places · ':CAT[cat]+' · ')+M.pins.length:mode==='mine'?'My route · '+M.pins.length:dayOf(mapDay()).short+' · '+M.pins.length+(M.pins.length===1?' place':' places');$('#mLab').textContent=lab;keep=false}
  var k=-1,cf5=curFull();M.pins.forEach(function(o,j){if((o.i===cf5||(o.also||[]).indexOf(cf5)>=0)&&k<0)k=j});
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
  mS.innerHTML='<span class="m-n" style="--c:'+(TC5[p.cat]||'#17a4ff')+'">'+o.n+'</span><span class="m-t"><b>'+esc(p.ko)+'</b><small>'+(o.t?esc(o.t)+' · ':'')+esc(p.name)+'</small></span>'+
    '<div class="acts">'+goBtns5(p)+'<button class="glass" id="mCard">Card</button></div>';
  $('#mCard').onclick=function(){goFull(o.i,false);setTimeout(function(){flipTo(0)},30)};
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
    if(k<1)F.anim=requestAnimationFrame(st);else{setFlip(t);if(!t)root.classList.remove('mapfull');F.on=t===180;if(!F.on){stage.style.transform='';stage.style.visibility=''}else{mf.style.transform='';F.p=1;root.classList.add('mapfull');mapBox(true);draw()}}})(t0)}
/* 더미 위에서 옆으로 끌면 뒤집기가 손가락을 따라온다 */
(function(){var fd=null;
  sc.addEventListener('pointerdown',function(e){if(F.on)return;fd={x:e.clientX,y:e.clientY,lock:0,px:e.clientX,pt:performance.now(),v:0}});
  sc.addEventListener('pointermove',function(e){if(!fd)return;var dx=e.clientX-fd.x,dy=e.clientY-fd.y;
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
function pickStart(){var el=curEl(),x=curX();if(!el)return;PK.el=el;PK.t=0;PK.arm=false;PK.R=el.getBoundingClientRect();PK.out=x.k==='item'||isMine(x.p.id);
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
function refresh(){mineLabel();
  var c=cur;render();size();sc.scrollTop=Math.min(c,deck.length-1)*SLOT;layout();onCur()}
function togglePick(id,quiet){var on=!isMine(id);if(on)addPlace(id);else removePlace(id);
  if(navigator.vibrate)navigator.vibrate(on?[10,40,14]:12);
  if(on&&!quiet)askDay(id);else toast(on?'Saved to '+esc(T().name):'Removed from '+T().name+' · '+tripPlaces().length+(tripPlaces().length===1?' place':' places'));
  if(mode==='place')refresh();else setTimeout(refresh,on?0:400);
  return on}

/* 큰 화면에서는 마우스를 따라 더미가 살짝 기운다 */
if(matchMedia('(hover:hover)').matches)addEventListener('pointermove',function(e){var nx=e.clientX/innerWidth-.5,ny=e.clientY/innerHeight-.5;stage.style.perspectiveOrigin=(50+nx*14)+'% '+(50+ny*10)+'%'});


/* 달력 */
var HR=54,H0=7,H1=25,DUR={bath:120,arch:60,design:60,cafe:45,food:90,night:90,move:30};
var FLY=/EZS|바젤|Basel/i,FIX=DEMO?{}:{d25:[{s:14*60+50,e:16*60+30,h:'Basel → Budapest',c:'#2b4fc9'}],d28:[{s:21*60+40,e:23*60+25,h:'Budapest → Basel',c:'#2b4fc9'}]};
function tm(t){var m=String(t||'').match(/^(\d{1,2}):(\d{2})$/);return m?(+m[1])*60+(+m[2]):-1}
function hm(n){n=Math.round(n);return String(Math.floor(n/60)).padStart(2,'0')+':'+String(n%60).padStart(2,'0')}
function durOf(it){if(it.d)return it.d;var p=it.place&&P[it.place];return DUR[p?p.cat:(it.k==='free'?'cafe':'move')]||60}
function sortDay(L){return L.map(function(it,k){return{it:it,k:k,m:tm(it.t)}}).sort(function(a,b){if(a.m<0&&b.m<0)return a.k-b.k;if(a.m<0)return 1;if(b.m<0)return -1;return a.m-b.m||a.k-b.k}).map(function(a){return a.it})}
function sortAll(){var t=T();DAYS.forEach(function(d){t.days[d.id]=sortDay(t.days[d.id])})}
var calEl=$('#cal'),cG=$('#calGrid'),cS=$('#calSc'),fan=$('#fan'),cScr=$('#calScrim'),CAL={on:false,ghost:null,tap:null};
calEl.style.setProperty('--hr',HR+'px');
function evName(it){var p=it.place&&P[it.place];return e5(it.h)||(p?p.ko:'Plan')}
function evCol(it){var p=it.place&&P[it.place],c=p?p.cat:(it.k==='free'?'cafe':'move');return{c:TC5[c]||'#17a4ff',dark:!!DARKC[c]}}
function yOf(m){return (m-H0*60)/60*HR}
function yC(m){return 'calc(var(--hr) * '+((m-H0*60)/60).toFixed(4)+')'}
function calDraw(){var t=T(),tod=new Date(),todS=tod.getFullYear()+'-'+String(tod.getMonth()+1).padStart(2,'0')+'-'+String(tod.getDate()).padStart(2,'0');
  if(!CAL.edit)$('#calName').textContent=t.name;$('#calSub').textContent='12.25 - 12.28';calTrips();
  $('#calDays').innerHTML='<span></span>'+calW().map(function(d){return '<div class="cal-dh'+(DATE[d.id]===todS?' today':'')+'"><b>'+d.short.slice(3,5)+'</b>'+d.short.slice(6)+'</div>'}).join('');
  $('#calFree').innerHTML='<i>No<br>time</i>'+calW().map(function(d){return '<div class="cal-fc" data-d="'+d.id+'">'+t.days[d.id].map(function(it,j){if(tm(it.t)>=0)return '';var c=evCol(it);
    return '<div class="chip-ev'+(c.dark?' dark':'')+'" style="--c:'+c.c+'" data-d="'+d.id+'" data-j="'+j+'">'+esc(evName(it))+'</div>'}).join('')+'</div>'}).join('');
  var g='<div class="cal-cols"><div class="cal-gut">';
  for(var h=H0;h<=H1;h++)g+='<span class="cal-h" style="top:'+yC(h*60)+'">'+String(h%24).padStart(2,'0')+':00</span>';
  g+='</div>';
  calW().forEach(function(d){g+='<div class="cal-col" data-d="'+d.id+'">';
    var fj={};(FIX[d.id]||[]).forEach(function(f){var j=-1;t.days[d.id].forEach(function(it,k){if(j<0&&!fj[k]&&tm(it.t)>=0&&FLY.test(it.h||''))j=k});
      var s0=j>=0?tm(t.days[d.id][j].t):f.s,e0=s0+(f.e-f.s);if(j>=0)fj[j]=1;
      g+='<div class="ev fix" style="--c:'+f.c+';top:'+yC(s0)+';height:max(22px,calc(var(--hr) * '+((e0-s0)/60).toFixed(4)+' - 2px))">'+esc(f.h)+'<small>'+hm(s0)+'-'+hm(e0)+'</small></div>'});
    t.days[d.id].forEach(function(it,j){var m=tm(it.t);if(m<0||fj[j])return;var c=evCol(it),du=durOf(it);
      var n5=Math.max(1,Math.floor((Math.max(20,HR*du/60-2)-6)/13));g+='<div class="ev'+(n5<3?' s5':'')+(c.dark?' dark':'')+'" style="--n:'+(n5<3?n5:n5-1)+';--c:'+c.c+';top:'+yC(m)+';height:max(20px,calc(var(--hr) * '+(du/60).toFixed(4)+' - 2px))" data-d="'+d.id+'" data-j="'+j+'"><span class="en5'+(n5<2?' o':'')+'">'+esc(evName(it))+'</span><small>'+hm(m)+'-'+hm(m+du)+'</small><span class="rs" aria-hidden="true"></span></div>'});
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
    '<div class="fan-row">'+L.map(function(p){var on=isMine(p.id);return '<button class="mc'+(DARKC[p.cat]?' dark':'')+'" style="--c:'+(TC5[p.cat]||'#17a4ff')+'" data-p="'+esc(p.id)+'"><span class="im">'+(p.photo?'<img src="'+IMG+esc(p.photo.f)+'" alt="" loading="lazy">':art(p.id,p.cat))+'</span>'+(on?'<i>✓</i>':'')+'<b>'+esc(p.ko)+'</b><span>'+esc(CAT[p.cat]||'')+' · '+esc(p.area||'')+'</span></button>'}).join('')+'</div>'+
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
  var x={k:'item',cat:ct,day:d,j:j,it:it,p:p,c:COL[ct]||'#ccc',dark:DARKC[ct],img:img5(it,p),id:(p?p.id:'x')+d+j};
  var h=heroHTML(x)+credit(p,it)+'<h2>'+esc(e5(it.h)||(p?p.ko:''))+(it.t?' · '+esc(it.t):'')+'</h2><p class="hu">'+esc(dd.short)+(p?' · '+esc(p.name):'')+(m>=0?' · '+hm(m)+' - '+hm(m+du):' · no time')+'</p>'+
    (it.p?'<p class="body">'+esc(e5(it.p))+'</p>':'')+placeBlock(p)+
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
  if(CF.g)CF.g.stop();root.classList.remove('calfull');refresh();(function(){calFlipTo(0,function(){root.classList.remove('calfull');calEl.classList.remove('show');stage.style.transform='';stage.style.visibility='';sc.style.pointerEvents=''})})()}
function calDragStart(){unpress();down=null;calPrep();FB=null;CF.p=0;calBox(0);setCalFlip(0)}
function calDragMove(dx){setCalFlip(Math.max(0,Math.min(180,dx/Math.min(innerWidth*.8,560)*180)))}
function calDragEnd(v){if(CF.a>90||v>.45){haptic();calShow()}else calFlipTo(0,function(){calEl.classList.remove('show');stage.style.transform=''})}
/* 계획 바꾸기 알약 */
function calTrips(){var act=TR.list.filter(function(t){return !t.arch}),el=$('#calTrips');el.style.display=act.length>1?'':'none';
  el.innerHTML=act.map(function(t){return '<button class="'+(t.id===TR.cur?'on':'')+'" data-id="'+t.id+'">'+esc(t.name)+'</button>'}).join('')}
/* 「+ 일정」: 여행 중이면 오늘의 다음 30분 칸, 아니면 첫날 10:00 에 카드 묶음을 열고 직접 쓰기 칸에 초점 */
$('#calAdd').addEventListener('click',function(){var n=new Date(),ds=n.getFullYear()+'-'+String(n.getMonth()+1).padStart(2,'0')+'-'+String(n.getDate()).padStart(2,'0'),d=calW()[0].id,m=10*60;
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
function cloudPull(){if(!window.fetch||DEMO)return;
  Promise.all([fetch('../budapest/plan.json?r='+Date.now(),{cache:'no-store'}).then(function(r){return r.ok?r.json():null}),e5Pull()]).then(function(z){var j=z[0];if(z[1]){if(CAL.on)calDraw();refresh()}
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
    var nt=emptyTrip('cloud',t?t.name:SNK.name);nt.arch=t?!!t.arch:false;nt.rev=j.rev;nt.days=nd;nt.pool=pool;if(t)ntKeep(t,nt);
    var at=t?TR.list.indexOf(t):-1;if(t)TR.list[at]=nt;else TR.list.unshift(nt);
    if(!saveTR()){if(t)TR.list[TR.list.indexOf(nt)]=t;else TR.list.splice(TR.list.indexOf(nt),1);return}
    try{localStorage.setItem('bp2-cloud-drop',j.rev+':'+drop)}catch(e){}
    var sn=t&&!again?{rev:j.rev}:null;if(sn)try{localStorage.setItem('bp2-cloud-prev',JSON.stringify(t))}catch(e){sn=null}
    if(fresh&&idle1(T())){TR.cur='cloud';saveTR()}
    if(TR.cur==='cloud')editStop();
    try{localStorage.setItem('bp2-cloud-rev',String(j.rev))}catch(e){}
    var msg=SNK.who+' · '+(fresh?SNK.ready:(typeof j.note==='string'&&j.note?e5(j.note).slice(0,120):SNK.fixed));
    if(TR.cur==='cloud'){DAYS.forEach(function(d){delete V5.pos['day'+d.id+'0']});if(CAL.on)calDraw();refresh()}else mineLabel();cloudToast(msg,sn)
  }).then(function(){cloudPull.n=0},function(){var n=cloudPull.n=(cloudPull.n||0)+1;if(n<6)setTimeout(function(){if(!document.hidden)cloudPull()},n*3000)});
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
/* 지금 칸: 오늘 일정에서 아직 끝나지 않은 첫 칸으로 간다. 다시 열면 오늘로 돌아오고, 켜 둔 동안에는 1분 넘게 손대지 않았을 때만 옮긴다 */
var NOWT={u:0,h:0};
['touchstart','pointerdown','wheel','keydown'].forEach(function(k){addEventListener(k,function(){NOWT.u=Date.now()},{passive:true,capture:true})});
function nowGo(jump){var td=ddToday();if(td==='pre'||mode!=='plan'||F.on||F.a||CAL.on||BK.open>=0||sheet.classList.contains('on')||fan.classList.contains('on'))return;
  var i=DD.L.findIndex(function(x){return x.id===td}),k='day'+td+'0',L=(T().days[td]||[]).map(function(it){return{it:it}});if(i<0||!L.length)return;
  var j=nextJ(td,L);if(DD.day!==td){if(!jump)return;V5.pos[k]=j;ddGo(i);return}
  var c=V5.car.filter(function(x){return x&&x.k===k})[0];if(!c){V5.pos[k]=j;return}if(Math.round(c.an?c.to:c.pos)!==j)carGo(c,j)}
setInterval(function(){if(!document.hidden&&Date.now()-NOWT.u>6e4)nowGo(false)},2e4);
/* 화면 판: sw.js 에 적힌 파일 이름에 지금 쓰는 app.js 가 없으면 새 판이 나온 것이라 한 번 다시 연다. 글을 쓰는 중이거나 시트가 열려 있으면 미룬다 */
function verPull(){var me=[].map.call(document.scripts,function(s){return (s.src.match(/\/(app\.[0-9a-f]{10}\.js)/)||[])[1]}).filter(Boolean)[0];if(!me||DEMO)return;
  fetch('../budapest/sw.js?r='+Date.now(),{cache:'no-store'}).then(function(r){return r.ok?r.text():''}).then(function(t){
    if(t.indexOf('APPF=')<0||t.indexOf(me)>=0)return;var n=document.activeElement;if((n&&/^(INPUT|TEXTAREA)$/.test(n.tagName))||sheet.classList.contains('on')||fan.classList.contains('on')||BK.open>=0)return;
    var l=+(sessionStorage.getItem('bp2-re')||0);if(Date.now()-l<6e4)return;sessionStorage.setItem('bp2-re',String(Date.now()));location.reload()}).catch(function(){})}
function wake(){cloudPull();verPull()}
setTimeout(cloudPull,idle1(T())?60:1800);setTimeout(verPull,4000);setTimeout(function(){nowGo(true)},900);
document.addEventListener('visibilitychange',function(){if(document.hidden){NOWT.h=Date.now();return}wake();if(Date.now()-NOWT.h>6e4)nowGo(true)});
addEventListener('pageshow',function(e){if(e.persisted){wake();nowGo(true)}});addEventListener('online',wake);
setInterval(function(){if(!document.hidden)wake()},12e4);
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
    var v=(L.y-A.y)/dt,ty=L.y-s0.y0,tx=(L.x||s0.x0)-s0.x0;if(Math.abs(v)<2.3||Math.abs(ty)<50||Math.abs(tx)>Math.abs(ty)*.6)return;
    var to=v<0?deck.length-1:0;if(Math.abs(to-cur)<3)return;haptic();flingTo(to,Math.abs(v))},{passive:true});
  window.flingTo=flingTo;
  function flingTo(i,v0){var from=sc.scrollTop,to=i*SLOT,D0=to-from,dur=Math.max(460,Math.min(950,Math.abs(D0)*.32)),m0=Math.sign(D0)*Math.min(Math.abs(D0)*1.2,v0*dur*.9);
    sc.style.overflowY='hidden';sc.style.scrollSnapType='none';
    run(dur,function(k){var k2=k*k,k3=k2*k;sc.scrollTop=from+(k3-2*k2+k)*m0+(-2*k3+3*k2)*D0},function(){sc.scrollTop=to;sc.style.overflowY='';sc.style.scrollSnapType='';haptic()})}})();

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
  if(L[r]&&L[r].id!==TR.cur){TR.cur=L[r].id;saveTR();mineLabel();render();size();var i=mode==='plan'?nowIndex():0;sc.scrollTop=i*SLOT}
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
function fsMount(el){slider(el,{min:.36,max:1.5,step:.02,v:RS.fs||1,on:function(v){RS.fs=+v.toFixed(2);document.querySelectorAll('.rd').forEach(function(r){r.style.setProperty('--rs',RS.fs)})},done:function(){saveRS()}})}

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
var RFC=[['#87a8bb','#17120f'],['#d5b487','#17120f'],['#bc403e','#17120f'],['#c3d2d7','#17120f'],['#7a8a66','#17120f'],['#fcf4b5','#17120f'],['#a38aa7','#17120f'],['#ecdfce','#17120f'],['#8da8a3','#17120f'],['#daa685','#17120f'],['#b3b4af','#17120f'],['#66886f','#17120f'],['#c2b39e','#17120f'],['#a4a1c0','#17120f'],['#e3b53a','#17120f'],['#9c5a4f','#17120f']];
var BK={o:0,els:[],built:false,open:-1,pr:0,pc:0,busy:false,anim:null,last:-1,W:240,H:370,T:56,O:150,S:40,step:72};
var rflow=$('#rflow'),rfSt=$('#rfSt'),rb=$('#rb'),rbIn=$('#rbIn');
/* 책장 5차: 천으로 싼 얇은 양장. 글자는 BKD의 윤곽선이라 글꼴을 받지 않는다. 책등 312 x 두께, 표지 206 x 312 */
function bkWd(w,x,y,s){var h='',L=w[2];if(w[1])h+='<path d="'+w[1]+'"/>';for(var j=0;j<L.length;j+=2)h+='<path transform="translate('+L[j+1]+')" d="'+BKD.g[L[j]]+'"/>';return '<g transform="translate('+x.toFixed(2)+' '+y.toFixed(2)+') scale('+s.toFixed(4)+')">'+h+'</g>'}
function bkLn(ws,sz,max){var s=sz/200,sp=BKD.sp[0]*s;function cut(m){var R=[],l=[],w=0;ws.forEach(function(a){var n=a[0]*s;if(l.length&&w+sp+n>m){R.push([l,w]);l=[];w=0}w+=(l.length?sp:0)+n;l.push(a)});if(l.length)R.push([l,w]);return R}
  var R=cut(max),n=R.length,m=max;while(n>1&&m>40&&cut(m-3).length===n)m-=3;return n>1?cut(m):R}/* 줄 수를 지키며 줄 길이를 고르게 */
function bkTx(R,sz,x,y,lh,mid){var s=sz/200,sp=BKD.sp[0]*s,h='';R.forEach(function(r,k){var X=mid?x-r[1]/2:x;r[0].forEach(function(w){h+=bkWd(w,X,y+k*lh,s);X+=w[0]*s+sp})});return h}
function bkThk(){var ms=RD.ch.map(mins),lo=Math.min.apply(0,ms),hi=Math.max.apply(0,ms);return ms.map(function(m){return 20+8*(m-lo)/Math.max(1,hi-lo)})}
function bkSvg(w,h,b){return v7img('<svg viewBox="0 0 '+w+' '+h.toFixed(2)+'" fill="#17120f">'+b+'</svg>')}
function spine(i,t){var b=BKD.b[i],u=t/24,sz=(BKD.ko?11.4:12.2)*u,s=b.s.slice(0,b.e?b.n-1:b.n).concat(b.e?[b.e]:[]),R=bkLn(b.t,sz,999),q=s.length?bkLn(s,sz,999):[],wd=BKD.num[i],A=BKD.a[i],ns=.055*u,ph,pw,y0,h,L=214-wd[0]*ns,w=R[0][1];
  if(w>L){sz*=L/w;R=bkLn(b.t,sz,999);w=R[0][1]}
  y0=t/2+sz*.34;h=bkTx(R,sz,12,y0,sz);if(q.length&&w+sz*.8+q[0][1]<=L)h+=bkTx(q,sz,12+w+sz*.8,y0,sz);
  h+=bkWd(wd,235-wd[0]*ns/2,t/2+3.6*u,ns);
  ph=Math.min(t*.84,96/A[1]);pw=ph*A[1];
  return bkSvg(372,t,h)+'<img class="eg" alt="" src="data:image/webp;base64,'+A[0]+'" style="right:'+(6/3.72).toFixed(2)+'%;width:'+(pw/3.72).toFixed(2)+'%;height:'+(ph/t*100).toFixed(1)+'%;top:'+((1-ph/t)*50).toFixed(1)+'%">'}
function cover(i){var b=BKD.b[i],z=BKD.ko?21:23,T=bkLn(b.t,z,158),S=b.s.length?bkLn(b.s,BKD.ko?11:13,150):[],y=62,h=bkTx(T,z,108,y,z*1.14,1),m=BKD.m,s=.046,g=BKD.sp[0]*s,w=(m[0][0]+m[1][0])*s+g;
  h+=bkTx(S,BKD.ko?11:13,108,y+T.length*z*1.14+8,BKD.ko?16:16,1);h+=bkWd(m[0],108-w/2,346,s)+bkWd(m[1],108-w/2+m[0][0]*s+g,346,s);return bkSvg(206,372,h)}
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
function rfMeasure(){var r=rfSt.getBoundingClientRect(),ls=innerWidth>innerHeight,H=2*Math.round((ls?Math.min(r.height*.68,innerHeight*.56,r.width*.36,500):Math.min(r.height*.58,innerHeight*.5,r.width*.95,480))/2),W=2*Math.round(H*.277),k=H/372,th=bkThk();
  BK.H=H;BK.W=W;BK.Ts=th.map(function(t){return Math.round(t*k)});BK.T=Math.round(25*k);if(BK.ii==null)BK.ii=1;if(!BK.ie)BK.ie=spr(1.05);BK.gap=11*k;BK.sS=1;BK.sZ=1;BK.zx=0;BK.zy=0;BK.pz=BK.pz||0;BK.hw=r.width/2;BK.ls=ls;if(BK.fan==null)BK.fan=1;BK.P=1900;BK.gap=Math.max(28,(ls?54:44)*k);BK.st=W/2+BK.gap+W*.12;BK.PS=H*2.5;BK.hh=r.height/2;BK.fy=H/2;if(!BK.u||(!BK.anim&&!BK.dg&&BK.open<0))bkSet(Math.round(BK.o));
  rfSt.style.setProperty('--H',H+'px');rfSt.style.setProperty('--W',W+'px');BK.els.forEach(function(el,i){if(i!==BK.fi)el.firstChild.style.setProperty('--T',BK.Ts[i]+'px')});bkPaint()}
function bkSs(t){t=Math.max(0,Math.min(1,t));return t*t*(3-2*t)}
/* 시안 4: 책은 모두 같은 크기로 곧게 선다. u는 0 책등 … 1 표지 정면 */
function bkSet(i){i=Math.max(0,Math.min(BK.els.length-1,i));BK.o=i;BK.rf=null;bkTilt(0)}
/* 책장의 책은 모두 책등을 앞으로 하고 나란히 선다(90도). 고른 책만 돌아 표지를 보인다. 옆면이 보이는 것은 카메라 하나의 원근 때문이다: 왼쪽 책은 앞표지, 오른쪽 책은 뒤표지 */
function bkTilt(gx){BK.u=[];BK.A=BK.els.map(function(_,i){var k=Math.max(0,1-Math.abs(i-BK.o)),e=k*.5+k*k*(3-2*k)*.5;BK.u[i]=k;return 90-90*e})}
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
  if(!X.bk||!X.sh)return false;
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
  g.disable(g.DEPTH_TEST);each(X.sh,true);g.enable(g.DEPTH_TEST);each(X.bk,false)}
function bkE(k){k=Math.max(0,Math.min(1,k));return k<.5?4*k*k*k:1-Math.pow(2-2*k,3)/2}
/* 연 책의 면들: 두께·접힌 각·그늘. 표지판이 종이 뭉치 절반을 안고 제본선에서 접힌다. 다 펼쳐 머리 위에서 볼 때는 두께가 눌려 읽기 화면과 같은 평면이 된다 */
function bkOpenFaces(bx,Tf,Tl,zs,cv,A,B,Z,x,y,z,sc,sy,co){var st=bx.style,F=bx._F;if(!F)return;st.setProperty('--T',Tf.toFixed(2)+'px');st.setProperty('--Tl',Tl.toFixed(2)+'px');st.setProperty('--sd',(.36*Math.pow(1-B,1.4)).toFixed(3));
  F.f.style.transform='translateZ('+zs.toFixed(2)+'px) rotateY('+(-cv).toFixed(2)+'deg)';F.p.style.transform='translateZ('+zs.toFixed(2)+'px)';
  F.s.style.visibility=(BK.cm?cv>.5:A>.56)?'hidden':'';F.o.style.visibility=cv>100?'hidden':'';F.b.style.visibility=B>.5?'hidden':'';
  /* 표지판은 종이보다 두께만큼 아래에 있어 원근 때문에 작아 보인다. 펼친 동안 테두리 폭이 그대로 보이게 그만큼 키운다 */
  var W=BK.W,D=BK.P-z-zs,w=bkSs(B*2-1),kr=(zs+Tf/2-.15)/D*w,kl=Tl/D*w;
  F.bi.style.transform='translate3d('+(kr*x/sc).toFixed(2)+'px,'+(kr*y/sy).toFixed(2)+'px,'+(.15-Tf/2).toFixed(2)+'px) scale('+(1+kr).toFixed(5)+')';
  F.n.style.transform='translate3d('+(kl*(W-x/sc)).toFixed(2)+'px,'+(kl*y/sy).toFixed(2)+'px,'+Tl.toFixed(2)+'px) rotateY(180deg) scale('+(1+kl).toFixed(5)+')';
  var q=BK.P/D,mo=bkSs((.82-sc*q/BK.sZ)/.24).toFixed(3);if(BK.mo!==mo||BK.mi!==BK.mp){BK.mo=mo;BK.mi=BK.mp;BK.mp.forEach(function(c){c.style.opacity=mo})}bkSh.style.opacity=bkSs((Z-.3)/.7).toFixed(3);bkSh.style.transform='translate('+((x-sc*W/2*co)*q-BK.zx).toFixed(1)+'px,'+(y*q-BK.zy).toFixed(1)+'px) scale('+(sc*q/BK.sZ*Math.max(.02,co)*(.98+.02*Z)).toFixed(4)+','+(sc*q/BK.sZ*(.98+.02*Z)).toFixed(4)+')';
  /* 책등 천: 두 표지판의 제본선 끝을 잇는다. 닫혔을 때는 책등 그 자리, 다 펼치면 종이 아래로 눕는다 */
  var c=cv*Math.PI/180,lx=-Tl*Math.sin(c),lz=zs+Tl*Math.cos(c),dz=lz+Tf/2;
  F.sb.style.visibility=F.s.style.visibility==='hidden'?'visible':'hidden';F.sb.style.transform='translate3d('+(lx/2-W/2).toFixed(2)+'px,0,'+((lz-Tf/2)/2).toFixed(2)+'px) rotateY('+(Math.atan2(-dz,lx)*180/Math.PI).toFixed(2)+'deg) scaleX('+((Math.sqrt(lx*lx+dz*dz)+1)/10).toFixed(4)+')'}
function bkWipe(){var bx=BK.els[BK.fi].firstChild,F=bx._F;BK.fi=-1;bx._F=null;bx.classList.remove('opn');[].forEach.call(bx.querySelectorAll('.ox'),function(e){e.parentNode.removeChild(e)});BK.mp.forEach(function(c){[c,c.previousSibling].forEach(function(e){if(e)e.width=e.height=0})});BK.mp=[];
  F.p.innerHTML='';F.n.innerHTML='';[F.f,F.p,F.s,F.o,F.b,F.n].forEach(function(e){e.style.transform='';e.style.visibility=''});
  bx.style.setProperty('--T',BK.Ts[BK.els.indexOf(bx.parentNode)]+'px');bx.style.removeProperty('--Tl');bkSh.style.opacity='0'}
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
    if(!g.moved){if(e.type==='pointercancel')return;var hi=bkAt(g.x,g.y);if(hi>=0){if(hi===g.s)bkOpen(hi);else{haptic(8);bkGo(hi)}}else if(bkVoid(g.y))rfClose();return}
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
  if(D){top=pr.top+(low?15:62);bot=pr.bottom-(low?15:44);A=low?.8:.6;pw=Math.floor(Math.min(620,(pr.right-pr.left-2*(low?74:44))/2,(bot-top)*A));ph=Math.round(Math.min(bot-top,pw/(low?.7:.6)));x=Math.round((pr.left+pr.right)/2)}
  else{A=.66;top=pr.top+52;bot=pr.bottom-34;m=Math.max(24,Math.round(SW*.068));pw=Math.round(Math.min(SW-m-15,620,(bot-top)*A));ph=Math.round(Math.min(bot-top,pw*1.9));x=pw>=SW-m-16?m:Math.round((SW-pw)/2)+6}
  y=Math.round(top+Math.max(0,(bot-top-ph)/2));var dq=Math.min(3,window.devicePixelRatio||1),sn=function(v){return Math.round(v*dq)/dq};pw=sn(pw);ph=sn(ph);x=sn(x);y=sn(y);
  var fw=low?Math.min(128,pr.right-x-pw-26):128;rflow.style.setProperty('--fzw',fw+'px');rflow.style.setProperty('--fzx',(low?x+pw+18:x+pw-fw)+'px');rflow.style.setProperty('--fzy',(low?y+4:y-44)+'px');var pl=Math.round(pw*.09),pt=Math.round(ph*(low?.07:.075)),pbm=Math.round(low?Math.max(30,ph*.09):ph*.09);
  PB.W=pw;PB.H=ph;PB.x=x;PB.y=y;PB.iw=pw-pl*2;PB.ih=ph-pt-pbm;PB.cg=pl*2;PB.pl=pl;PB.pt=pt;PB.SW=SW;PB.SH=SH;PB.dpr=Math.min(3,window.devicePixelRatio||1);
  PB.F=Math.max(1500,pw*5.5);PB.cx=D?0:pw/2;PB.dip=22;PB.lam=pw*.05;
  var st=rflow.style;st.setProperty('--pw',pw+'px');st.setProperty('--ph',ph+'px');st.setProperty('--px0',x+'px');st.setProperty('--py0',y+'px');
  st.setProperty('--pl',pl+'px');st.setProperty('--pt',pt+'px');st.setProperty('--iw',PB.iw+'px');st.setProperty('--ih',PB.ih+'px');st.setProperty('--cg',PB.cg+'px');
  pb.classList.toggle('dbl',D);pb.classList.toggle('low',low);
  [pbC,pbG].forEach(function(c){var w=Math.round(SW*PB.dpr),h=Math.round(SH*PB.dpr);if(c.width!==w||c.height!==h){c.width=w;c.height=h}c.style.width=SW+'px';c.style.height=SH+'px'})}
function pbTpl(i){var c=RD.ch[i],n=RD.ch.length,col=document.createElement('div');col.className='pb-col';col.style.fontSize=(((PB.low?15:16)+(EN5?2.5:1))*(RS.fs||1)).toFixed(2)+'px';
  col.innerHTML='<div class="pb-hd"><small>Ch. '+(i+1)+' / '+n+' · about '+mins(c)+' min</small><h2>'+nb5(c.t)+'</h2></div>'+
    c.ps.map(function(p){var k=/^=> ([^|]+)\|(.+)$/.exec(p);if(k)return '<p><a class="rl" href="'+esc(k[1])+'">'+esc(k[2])+'</a></p>';return /^### /.test(p)?'<h3>'+nb5(p.slice(4))+'</h3>':'<p>'+nb5(p)+'</p>'}).join('')+
    (c.see&&c.see.length?'<div class="pb-see"><b>What to look for on site</b><ul>'+c.see.map(function(x){return '<li>'+nb5(x)+'</li>'}).join('')+'</ul></div>':'')+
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
  if(!q.moved){var x=pfLocal(e);if(pbOut(x)){bkClose();return}pfTurn(x.x<(PB.D?0:PB.W*.3)?-1:1,x.y);return}
  if(!d||d.target!==undefined)return;var h=d.hist,v=0;
  if(h.length>1&&e.timeStamp-h[h.length-1].t<100){var L=h[h.length-1],j=h.length-2;while(j>0&&L.t-h[j].t<80)j--;var dt=L.t-h[j].t;if(dt>0)v=(L.pp-h[j].pp)/dt}
  pfSettle(d,v>PFLICK||(d.pp>PB.W*(PB.D?.6:.34)&&v>-PFLICK),false)}
pb.addEventListener('pointerup',pfRelease);pb.addEventListener('pointercancel',pfRelease);
pb.addEventListener('wheel',function(e){e.preventDefault();if(!BK.full||PB.drag)return;var n=performance.now();if(n-(PB.wt||0)<380)return;
  var v=Math.abs(e.deltaX)>Math.abs(e.deltaY)?e.deltaX:e.deltaY;if(Math.abs(v)<8)return;PB.wt=n;pfTurn(v>0?1:-1)},{passive:false});
pb.addEventListener('click',function(e){var b=e.target.closest('[data-go]');if(!b||!BK.full)return;var g=+b.dataset.go,i=PB.i;if(g>i)RS.done[i]=1;saveRS();if(g<0)bkClose();else pbSwap(g)});
$('#pbX').addEventListener('click',function(){bkClose()});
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
function rfOpen(){close();rfBuild();rdFonts();rflow.classList.add('on');rflow.classList.remove('rd-on','rd-full','hdoff');BK.open=-1;BK.pr=BK.pc=BK.pz=0;BK.full=false;pb.classList.remove('on');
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
/* 근처: 지금 카드 자리에서 가까운 곳. 자리가 없는 카드는 그 앞(없으면 뒤) 일정의 자리를 쓴다 */
function at6(it){return it&&(it.place?P[it.place]:spot5(it))||null}
function base6(x){var q=x.p&&x.p.lat?x.p:at6(x.it);if(q&&q.lat)return q;var L=T().days[x.day]||[],i,k=x.j;for(i=k-1;i>=0;i--)if((q=at6(L[i]))&&q.lat)return q;for(i=k+1;i<L.length;i++)if((q=at6(L[i]))&&q.lat)return q;return null}
function near6(x){var b=base6(x);if(!b)return {b:null,L:[]};var on={};on[b.id]=1;(T().days[x.day]||[]).forEach(function(it){var q=at6(it);if(q&&!on[q.id])on[q.id]=it.t||'·'});
  return {b:b,L:D.places.filter(function(q){return q.cat!=='move'}).concat(SP5).filter(function(q){return q.lat&&q.id!==b.id}).map(function(q){return {p:q,km:km5(b,q),on:on[q.id]}}).sort(function(a,c){return a.km-c.km}).slice(0,10)}}
/* 일정 카드를 꾹 누르면 뜨는 메뉴: 근처 · 카드 보기 · 이 날에서 빼기 */
var HM={el:null};
function hmClose(){var e=HM.el;if(!e)return;HM.el=null;e.classList.remove('on');setTimeout(function(){e.remove()},240)}
function hmOpen(x){hmClose();var W6=EN5?{near:'Nearby',open:'Open card',del:'Remove from this day',from:'Near ',add:'Add to this day',none:'No place to measure from'}:{near:'근처 볼 곳',open:'카드 열기',del:'이 날에서 빼기',from:'',add:'이 날에 넣기',none:'기준이 될 자리가 없습니다'},
  c=curEl(),r=c?c.getBoundingClientRect():{bottom:innerHeight/2,top:innerHeight/2},e=document.createElement('div');e.className='hm6';e.innerHTML='<div class="hm6-p" role="menu"></div>';document.body.appendChild(e);HM.el=e;var b=e.firstChild;
  function put(){var h=b.offsetHeight,lo=70,hi=innerHeight-24-h;b.style.top=Math.max(lo,Math.min(hi,r.bottom+10))+'px'}
  function root(){b.innerHTML='<button data-m="near">'+W6.near+'<i>›</i></button><button data-m="open">'+W6.open+'</button><button data-m="del" class="del">'+W6.del+'</button>';put()}
  function near(){var N=near6(x);b.innerHTML='<button data-m="back" class="hd6"><i>‹</i>'+(N.b?esc(EN5?W6.from+(N.b.name||N.b.ko):N.b.ko+' '+X5.near):W6.near)+'</button><div class="ls6">'+(N.L.length?N.L.map(function(o,i){return '<div class="r6"><button data-m="go" data-i="'+i+'"><span class="sw" style="--c:'+(TC5[o.p.cat]||'#999')+'"></span><span class="n">'+esc(EN5?o.p.name:o.p.ko)+'</span><span class="t">'+dist5(o.km)+'</span></button>'+(o.on?'<span class="on6">'+(o.on==='·'?'✓':o.on)+'</span>':P[o.p.id]?'<button class="ad" data-m="add" data-i="'+i+'" aria-label="'+W6.add+'">+</button>':'')+'</div>'}).join(''):'<p>'+W6.none+'</p>')+'</div>';HM.N=N;put()}
  root();requestAnimationFrame(function(){e.classList.add('on')});
  /* 꾹 누른 손을 떼는 것은 고르기로 치지 않는다: 메뉴가 뜬 뒤 새로 누른 것만 받는다 */
  var fresh=false;e.addEventListener('pointerdown',function(){fresh=true});
  e.addEventListener('click',function(v){v.stopPropagation();if(!fresh&&v.detail!==0)return;var a=v.target.closest('[data-m]');if(!a){if(!v.target.closest('.hm6-p'))hmClose();return}haptic(6);var m=a.dataset.m,o=a.dataset.i!=null?HM.N.L[+a.dataset.i]:null;
    if(m==='near')near();else if(m==='back')root();else if(m==='open'){hmClose();openX(x)}
    else if(m==='del'){hmClose();var sn=snapTrip();removeItem(x.day,x.j);undoToast(dayOf(x.day).short.slice(0,5)+(EN5?': removed':'에서 뺐습니다'),sn);refresh()}
    else if(m==='go'){if(P[o.p.id]){hmClose();openX(placeX(o.p))}else window.open(o.p.gm,'_blank','noopener')}
    else if(m==='add'){hmClose();var s2=snapTrip();setPlaceDay(o.p.id,x.day);refresh();undoToast(esc(EN5?o.p.name:o.p.ko)+(EN5?' added':', 이 날에 넣었습니다'),s2)}})}
/* 꾹 누르기: 0.45초 동안 카드 위 알약이 차오르고, 다 차면 진동과 함께 담기·빼기 */
var LP={t:0,t2:0,done:false,armed:false,a:0};
function lpStart(){var x=curX(),el=curEl();if(!el)return;if(x.k==='item'){LP.armed=false;clearTimeout(LP.t2);LP.t2=setTimeout(function(){if(curX()!==x)return;LP.done=true;prs5();haptic([10,40,14]);hmOpen(x)},430);return}var out=x.k==='item'||isMine(x.p.id),R=el.getBoundingClientRect();
  pkEl.className='hold'+(out?' out':'');pkEl.textContent=x.k==='item'?'Remove from day':(out?'Remove':'Save +');
  pkEl.style.left=(R.left+R.width/2)+'px';pkEl.style.top=(R.top-4)+'px';pkEl.style.transition='opacity .25s,transform .45s var(--spring)';
  LP.t=setTimeout(function(){pkEl.style.opacity='1';pkEl.style.transform='translate(-50%,-100%) scale(1)';pkEl.style.setProperty('--fill','0%');
    var t0=performance.now();(function st(n){var k=Math.min(1,(n-t0)/330);pkEl.style.setProperty('--fill',(k*100).toFixed(1)+'%');if(k<1)LP.a=requestAnimationFrame(st)})(t0)},140);LP.armed=false;LP.t2=setTimeout(lpArm,480)}
function lpArm(){if(!canPick(curX()))return;LP.armed=true;cancelAnimationFrame(LP.a);pkEl.style.opacity='1';pkEl.style.setProperty('--fill','100%');pkEl.classList.add('arm');
  pkEl.style.transform='translate(-50%,-100%) scale(1.1)';if(navigator.vibrate)navigator.vibrate(10)}
function lpDisarm(){LP.armed=false;lpCancel()}
function lpCancel(){clearTimeout(LP.t);clearTimeout(LP.t2);cancelAnimationFrame(LP.a);if(!LP.done&&!LP.armed&&pkEl.classList.contains('hold')){pkEl.style.opacity='0';pkEl.style.transform='translate(-50%,-100%) scale(.7)'}}
function longPick(){var x=curX(),el=curEl();if(!canPick(x)||LP.done)return;LP.done=true;LP.armed=false;cancelAnimationFrame(LP.a);pkEl.style.setProperty('--fill','100%');haptic([10,40,14]);
  pkEl.classList.add('arm');pkEl.style.transform='translate(-50%,-100%) scale(1.12)';
  if(el){el.animate([{translate:'0 0'},{translate:'0 -10px'},{translate:'0 0'}],{duration:420,easing:'cubic-bezier(.22,1.28,.36,1)'})}
  setTimeout(function(){pkEl.style.opacity='0';pkEl.style.transform='translate(-50%,-100%) scale(.8)'},520);
  if(x.k==='item'){var sn=snapTrip();removeItem(x.day,x.j);undoToast('Removed from '+dayOf(x.day).short.slice(0,5),sn);setTimeout(refresh,450)}
  else if(isMine(x.p.id)){var sn2=snapTrip();togglePick(x.p.id,true);undoToast('Removed from '+T().name,sn2);if(mode==='mine')setTimeout(refresh,450)}
  else{togglePick(x.p.id,false);if(mode==='mine')setTimeout(refresh,450)}}
render();
var POSOK=0;function posSave(){if(!POSOK)return;try{sessionStorage.setItem('bp1-pos',JSON.stringify({v:5,m:mode,c:cat,i:(typeof ddFull==='function'?ddFull():cur),pid:'',tr:TR.cur,t:Date.now()}))}catch(e){}}
document.addEventListener('visibilitychange',function(){if(document.hidden)posSave()});
function boot(){size();if(window.__pos0&&window.__pos0.v!==5)window.__pos0=null;var i=nowIndex(),s=window.__pos0;
  if(s&&Date.now()-s.t<18e5&&s.tr===TR.cur&&(s.m==='plan'||s.m==='place'||s.m==='mine')){
    if(s.m!=='plan'){mode=s.m;if(mode==='place'){cat=(s.c==='all'||CAT[s.c])?s.c:'all';chips.classList.add('on');chips.querySelectorAll('button').forEach(function(b){b.setAttribute('aria-pressed',String(b.dataset.c===cat))})}
      render();size();if(!deck.length){mode='plan';cat='all';chips.classList.remove('on');render();size();s.i=nowIndex()}}
    i=Math.max(0,Math.min(deck.length-1,s.i|0));if(s.pid&&mode!=='plan'){var q=deck.findIndex(function(x){return x.p&&x.p.id===s.pid});if(q>=0)i=q}}
  POSOK=1;sc.scrollTop=i*SLOT;layout();if(mode!=='plan')onCur();setSeg(mode==='place'?'place':mode==='mine'?'mine':deck[cur].day)}
addEventListener('resize',function(){var c=Math.max(cur,0);size();sc.scrollTop=c*SLOT;layout();setSeg(mode==='place'?'place':mode==='mine'?'mine':deck[cur].day);if(F.on||F.p){FB=null;mapBox(true);draw()}});

/* v4 원판 하나, 고리 하나 */
var DD={el:null,day:'',o:0,st:40,drag:false,anim:null,L:[]};
var bd0=buildDeck;buildDeck=function(){bd0();if(mode==='plan'&&DD.day){var f=deck.filter(function(x){return x.day===DD.day});if(f.length)deck=f}};
function ddToday(){var s=new Date(Date.now()+36e5).toISOString().slice(0,10);for(var k in DATE)if(DATE[k]===s)return k;return 'pre'}
function ddStops(){return [{id:'all',t:'All'},{id:'mine',t:'Saved'},{id:'pre',t:'Prep'}].concat(DAYS.map(function(d){var w=dwDate(d.id);
  return {id:d.id,t:w?w.n+' '+w.w:d.short,red:!!(w&&w.red)}}))}
function ddCurId(){return mode==='place'?'all':mode==='mine'?'mine':(DD.day||'pre')}
function ddIdx(){var id=ddCurId();return Math.max(0,DD.L.findIndex(function(x){return x.id===id}))}
function ddPaint(){var el=DD.el;if(!el)return;if(DV5){dv5Paint();return}var o=DD.o;el.querySelector('.dk-face').style.transform='rotate('+(-o*DD.st).toFixed(2)+'deg)';
  var b=Math.round(o),n=DD.L.length;el.querySelectorAll('.dk-lb').forEach(function(s,j){var k=b+j-3,x=DD.L[k],d=Math.abs(k-o);
    if(!x){s.style.opacity='0';s.textContent='';return}if(s._k!==k){s._k=k;s.textContent=x.t;s.classList.toggle('red',!!x.red);s.style.transform='translate(-50%,-50%) rotate('+(k*DD.st)+'deg) translateY(-100px)'}
    s.style.opacity=Math.max(0,1-d*.62).toFixed(3);s.classList.toggle('on',d<.5)});
  var i=Math.max(0,Math.min(DD.L.length-1,Math.round(o)));el.setAttribute('aria-valuenow',i);el.setAttribute('aria-valuetext',DD.L[i]?DD.L[i].t:'');
  var dk=el.closest('.dock'),hh=Math.round((dk?dk.getBoundingClientRect().bottom:innerHeight)-el.getBoundingClientRect().top)+(window.DOC?110:0);if(hh>20&&hh!==el._h){el._h=hh;el.querySelector('.dk').style.setProperty('--dkh',hh+'px')}}
function ddSync(){if(!DD.el||DD.drag||DD.live)return;var t=ddIdx();if(DD.anim){if(DD.tgt!==t)ddTo(t);return}if(Math.abs(DD.o-t)>.01)ddTo(t);else ddPaint()}
/* 더미 고르기: 모두 앱 원래의 swap 전환으로 */
/* 원판과 더미를 한 몸으로: 돌리는 만큼 더미가 기울며 함께 돌고(공용 틀 여행 원판과 같은 SPIN), 반 칸을 넘는 순간 그 더미로 바뀐다 */
function ddApply(i){var x=DD.L[i];if(!x||x.id===ddCurId())return;if(SPIN.run){SPIN.run.stop();SPIN.run=null}if(F.on)flipTo(0);
  if(x.id==='all'){if(cat!=='all'){cat='all';[].forEach.call(chips.children,function(b){b.setAttribute('aria-pressed',String(b.dataset.c==='all'))})}mode='place';chips.classList.add('on')}
  else if(x.id==='mine'){mode='mine';chips.classList.remove('on')}
  else{DD.day=x.id;mode='plan';chips.classList.remove('on')}
  render();size();sc.scrollTop=(mode==='plan'?Math.max(0,nowIndex()):0)*SLOT;haptic(6);
  if(typeof DW!=='undefined'&&DW){var di=DAYS.findIndex(function(d){return d.id===x.id});if(di>=0){DW.on=true;dwTo(di)}else{DW.on=false;dwPaint()}}}
function ddLive(o){var n=DD.L.length,c=Math.max(0,Math.min(n-1,o)),r=Math.round(c),g=Math.max(-.5,Math.min(.5,o-r));ddApply(r);
  SPIN.dl=1;SPIN.on=1;SPIN.ph=0;SPIN.dir=g>=0?1:-1;SPIN.k=Math.pow(Math.min(1,Math.abs(g)*2),1.6);layout();onCur()}
function ddLiveEnd(){DD.live=0;SPIN.dl=0;SPIN.on=0;SPIN.k=0;layout();onCur()}
function ddTo(t,ms,live){if(DD.anim)DD.anim.stop();DD.tgt=t;var o0=DD.o,e=spr(1.2);if(live)DD.live=1;
  DD.anim=run(ms||300,function(k){DD.o=o0+(t-o0)*e(k);if(live)ddLive(DD.o);ddPaint()},function(){DD.anim=null;DD.o=t;if(live){ddLive(t);ddLiveEnd()}ddPaint()})}
function ddGo(i){ddTo(Math.max(0,Math.min(DD.L.length-1,i)),320,true)}
function ddMount(){var dk=document.querySelector('.dock'),bar=dk&&dk.querySelector('.dbar'),tb=document.getElementById('tripB');if(!bar||!tb||!DISC)return;
  var el=document.createElement('div');el.className='dial';el.id='dayD';el.setAttribute('role','slider');el.tabIndex=0;el.setAttribute('aria-label','Choose a stack. Tap the centre for settings');
  DD.L=ddStops();el.innerHTML=DV5?dv5HTML():'<div class="dk"><div class="dk-face"><i class="dk-tk"></i><i class="dk-tm"></i>'+'<span class="dk-lb"></span>'.repeat(7)+'</div><i class="dk-bl"></i><i class="dk-bl2"></i><i class="dk-pt"></i></div>';
  el.setAttribute('aria-valuemin',0);el.setAttribute('aria-valuemax',DD.L.length-1);bar.insertBefore(el,tb);DD.el=el;
  /* 처음 더미: 일정이면 그날(여행 전에는 준비) 하나만. 장소는 전체로 */
  if(mode==='place'&&cat!=='all'){cat='all';[].forEach.call(chips.children,function(x){x.setAttribute('aria-pressed',String(x.dataset.c==='all'))})}
  var at=-1;if(mode==='plan'){var keep=deck[cur]?deck[cur].day:'';DD.day=window.__pos0&&keep?keep:ddToday();if(keep===DD.day)at=deck.slice(0,cur).filter(function(x){return x.day===DD.day}).length}else DD.day=ddToday();
  var c0=(mode==='mine'||(mode==='place'&&window.__pos0&&window.__pos0.m==='place'))?Math.max(0,cur):0;render();size();var i0=mode==='plan'?(at>=0?at:nowIndex()):c0;sc.scrollTop=Math.max(0,Math.min(deck.length-1,i0))*SLOT;layout();onCur();
  DD.o=ddIdx();ddPaint();
  /* 부제목 날짜 원판을 누르거나 다른 곳에서 날짜 단추가 눌려도 같은 고리를 따른다 */
  seg.addEventListener('click',function(e){var b=e.target.closest&&e.target.closest('button[data-s]');if(!b||b.classList.contains('dw-b'))return;var id=b.dataset.s;if(id==='place'||id==='mine')return;
    var i=DD.L.findIndex(function(x){return x.id===id});if(i<0)return;if(mode==='plan'){e.stopImmediatePropagation();e.preventDefault();ddGo(i)}else DD.day=id},true);
  var P=null;
  el.addEventListener('pointerdown',function(e){if(DD.anim){DD.anim.stop();DD.anim=null}el.setPointerCapture(e.pointerId);P={x:e.clientX,o:DD.o,u:DD.o,moved:false,v:0,lx:e.clientX,lt:performance.now(),last:Math.round(DD.o)};DD.drag=true;DD.live=1});
  el.addEventListener('pointermove',function(e){if(!P)return;var dx=e.clientX-P.x;if(!P.moved){if(Math.abs(dx)<7)return;P.moved=true}
    var n=DD.L.length,t=performance.now(),di=e.clientX-P.lx,sp=Math.abs(di)/Math.max(1,t-P.lt),f=Math.min(5,1+Math.max(0,sp-.45)*3);
    P.v=di/Math.max(1,t-P.lt);P.lx=e.clientX;P.lt=t;P.u=Math.max(-.6,Math.min(n-.4,DV5?dv5Move(P,di,f):P.u-di/44*f));var o=P.u;if(o<0)o*=.3;if(o>n-1)o=n-1+(o-n+1)*.3;DD.o=o;ddLive(o);ddPaint()});
  function up(e){if(!P)return;var p=P;P=null;DD.drag=false;var i0=ddIdx();
    if(!p.moved){var r=el.getBoundingClientRect(),k=(e.clientX-r.left)/r.width;if(DV5){var t5=dv5Tap(e,i0);if(t5===-8)bdOpen();else if(t5!==-9)ddGo(t5);else{haptic(6);ddTo(i0,200,true);openTrips()}return}if(k<.3)ddGo(i0-1);else if(k>.7)ddGo(i0+1);else{haptic(6);ddTo(i0,200,true);openTrips()}return}
    ddGo(Math.round(DV5?dv5Fling(DD.o,performance.now()-p.lt>80?0:p.v):DD.o-p.v*4))}
  ['pointerdown','pointermove','pointerup','pointercancel','touchstart','touchmove','touchend','wheel','click','dblclick'].forEach(function(t){el.addEventListener(t,function(e){e.stopPropagation()},t.indexOf('touch')===0||t==='wheel'?{passive:true}:false)});
  el.addEventListener('pointerup',up);el.addEventListener('pointercancel',function(){if(P){P=null;DD.drag=false;ddGo(ddIdx())}});
  el.addEventListener('keydown',function(e){var i=ddIdx(),K=e.key;if(K==='ArrowRight'||K==='ArrowDown'){e.preventDefault();e.stopPropagation();ddGo(i+1)}
    else if(K==='ArrowLeft'||K==='ArrowUp'){e.preventDefault();e.stopPropagation();ddGo(i-1)}else if(K==='Enter'||K===' '){e.preventDefault();openTrips()}});
  addEventListener('resize',function(){el._h=0;ddPaint()});
  var oc=onCur;onCur=function(){oc.apply(this,arguments);ddSync()}}
if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',ddMount);else setTimeout(ddMount,0);

/* 자리 기억은 하루 더미로 걸러지기 전 전체 일정에서의 자리로: 다시 열 때(언어를 바꿀 때도) 같은 카드로 */
function ddFull(){if(mode!=='plan'||!DD.day)return cur;var s=deck;bd0();var f=deck;deck=s;var k=f.findIndex(function(x){return x.day===DD.day});return k<0?cur:k+Math.max(0,cur)}
/* 설정 맨 아래 언어 칸: 손잡이가 옮겨 간 뒤 같은 자리(보던 더미·카드)로 다른 언어 판을 연다 */
document.addEventListener('click',function(e){var b=e.target.closest&&e.target.closest('#lgS button');if(!b)return;var w=document.getElementById('lgS'),l=b.dataset.l;if(!w||!l||l===w.dataset.cur||w.classList.contains('go'))return;
  w.querySelectorAll('button').forEach(function(x){x.setAttribute('aria-pressed',String(x===b))});w.classList.add('go');haptic(6);
  var ok=POSOK;POSOK=1;posSave();POSOK=ok;
  setTimeout(function(){localStorage.setItem('bp2-lang',b.getAttribute('data-l'));location.reload()},window.RMO?0:340)});

setTimeout(fzMount,0);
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
