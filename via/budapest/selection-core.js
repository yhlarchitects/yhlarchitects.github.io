(function(root){
'use strict';
const tripId='budapest-new-year-2027';
const isoDate=x=>typeof x==='string'&&/^\d{4}-\d{2}-\d{2}$/.test(x)&&!Number.isNaN(Date.parse(x))&&new Date(x+'T12:00:00Z').toISOString().slice(0,10)===x;
const days=(a,b)=>Math.round((Date.parse(b)-Date.parse(a))/86400000);
function fresh(version){return {schemaVersion:1,tripId,catalogVersion:version,revision:0,updatedAt:null,start:'2026-12-31',end:'2027-01-03',datesConfirmed:false,party:2,rooms:1,flightId:null,hotelId:null,bag:'small',pace:'rest',places:[],request:'plan',budget:null,quoteSnapshot:{flight:null,hotel:null}};}
function validate(value,catalog,places){
 if(!value||value.schemaVersion!==1||value.tripId!==tripId)throw Error('부다페스트 선택 형식이 아닙니다.');
 if(!isoDate(value.start)||!isoDate(value.end)||value.start<'2026-12-28'||value.start>'2026-12-31'||value.end<'2027-01-01'||value.end>'2027-01-04'||days(value.start,value.end)<1)throw Error('12월 31일 밤을 포함하는 날짜를 확인해 주세요.');
 if(value.party!==2||value.rooms!==1)throw Error('현재 가격표는 성인 2명·1실 기준입니다.');
 if(!Array.isArray(value.places)||value.places.length>30||value.places.some(x=>typeof x!=='string'||!Object.hasOwn(places,x)))throw Error('관심 장소 목록을 확인해 주세요.');
 for(const [key,list] of [['flightId',catalog.flights],['hotelId',catalog.hotels]])if(value[key]!==null&&(typeof value[key]!=='string'||value[key].length>80))throw Error('선택 식별자가 맞지 않습니다.');
 const s=fresh(catalog.version);for(const key of Object.keys(s))if(Object.hasOwn(value,key))s[key]=value[key];
 if(!['small','cabin','hold'].includes(s.bag)||!['rest','balanced'].includes(s.pace)||!['plan','recheck','booking'].includes(s.request))throw Error('선택 항목 형식이 맞지 않습니다.');
 if(!Number.isInteger(s.revision)||s.revision<0||s.revision>1e9)throw Error('저장 버전 형식이 맞지 않습니다.');
 if(s.updatedAt!==null&&(typeof s.updatedAt!=='string'||!Number.isFinite(Date.parse(s.updatedAt))))throw Error('저장 시각이 맞지 않습니다.');
 if(s.budget!==null&&(!Number.isFinite(s.budget)||s.budget<0||s.budget>100000))throw Error('예산 형식이 맞지 않습니다.');
 if(typeof s.datesConfirmed!=='boolean')throw Error('날짜 선택 형식이 맞지 않습니다.');
 if(typeof s.catalogVersion!=='string'||s.catalogVersion.length>80)throw Error('가격표 버전이 맞지 않습니다.');
 if(!s.quoteSnapshot||typeof s.quoteSnapshot!=='object')throw Error('가격 보관 형식이 맞지 않습니다.');
 const snapshots={};for(const k of ['flight','hotel']){const x=s.quoteSnapshot[k];if(x==null){snapshots[k]=null;continue;}if(typeof x!=='object'||typeof x.id!=='string'||typeof x.name!=='string'||x.name.length>200||!Number.isFinite(x.total)||x.total<0||x.currency!=='CHF'||!isoDate(x.start)||!isoDate(x.end)||typeof x.checkedAt!=='string'||!Number.isFinite(Date.parse(x.checkedAt)))throw Error('보관된 가격 형식이 맞지 않습니다.');if(x.catalogVersion!=null&&(typeof x.catalogVersion!=='string'||x.catalogVersion.length>80))throw Error('보관된 자료 버전이 맞지 않습니다.');snapshots[k]={catalogVersion:x.catalogVersion||'unknown',id:x.id,name:x.name,total:x.total,currency:x.currency,start:x.start,end:x.end,checkedAt:x.checkedAt};}s.quoteSnapshot=snapshots;
 s.places=[...new Set(s.places)];return s;
}
function matches(item,s){return !!item&&item.start===s.start&&item.end===s.end;}
function snapshot(x,version){return x?{catalogVersion:version,id:x.id,name:x.name,total:x.total,currency:x.currency,start:x.start,end:x.end,checkedAt:x.checkedAt}:null;}
function currentQuote(x,stored,version){return !!x&&!!stored&&JSON.stringify(snapshot(x,version))===JSON.stringify(stored);}
function quote(s,c){const f=c.flights.find(x=>x.id===s.flightId),h=c.hotels.find(x=>x.id===s.hotelId);const warnings=[];
 if(!s.datesConfirmed)warnings.push('날짜는 비교용이며 아직 선택하지 않았습니다.');
 if(!f)warnings.push(s.flightId?'이전 항공이 목록에서 사라졌습니다. 보관된 선택을 참고해 다시 골라 주세요.':'항공 미선택');else if(!matches(f,s))warnings.push('항공 날짜 불일치');
 if(!h)warnings.push(s.hotelId?'이전 숙소가 목록에서 사라졌습니다. 보관된 선택을 참고해 다시 골라 주세요.':'숙소 미선택');else if(!matches(h,s))warnings.push('숙소 날짜 불일치');
 if(f?.evidence==='search-only')warnings.push('왕복 항공 조합 미확인');
 if(s.bag!=='small')warnings.push('수하물 추가금 미확인');
 if(f?.arrivalDate&&f.arrivalDate!==s.end)warnings.push('실제 귀가일 '+f.arrivalDate);
 if(f&&h?.checkinEnd&&f.outArrival>= '19:30')warnings.push('공항 도착 후 숙소 입실 마감 '+h.checkinEnd+'까지 이동 가능 여부 확인');
 if(f?.end==='2027-01-01'&&f?.returnTime<'09:00')warnings.push('새해맞이 직후 새벽 공항 이동. 숙면과 관광 시간이 거의 없습니다.');
 const stale=(f&&!currentQuote(f,s.quoteSnapshot.flight,c.version))||(h&&!currentQuote(h,s.quoteSnapshot.hotel,c.version));if(stale)warnings.push('가격표가 바뀌었거나 선택 당시 가격이 없습니다. 항공·숙소를 다시 선택하세요.');
 const complete=!stale&&matches(f,s)&&matches(h,s)&&f.evidence!=='search-only'&&f.currency===h.currency;
 const subtotal=complete?Math.round((f.total+h.total)*100)/100:null;
 if(subtotal!==null&&s.budget!==null&&subtotal>s.budget)warnings.push('항공·숙박만으로 입력한 예산 초과');
 return {f,h,subtotal,warnings,complete};
}
function compact(s){return Object.fromEntries(Object.keys(fresh(s.catalogVersion)).map(k=>[k,s[k]]));}
function parse(raw,c,p){if(typeof raw!=='string'||raw.length>30000)throw Error('선택 데이터가 너무 큽니다.');const start=raw.indexOf('{'),end=raw.lastIndexOf('}');if(start<0||end<start)throw Error('복사한 선택 내용 전체를 붙여넣어 주세요.');return validate(JSON.parse(raw.slice(start,end+1)),c,p);}
const api={tripId,isoDate,days,fresh,validate,matches,quote,compact,parse,snapshot,currentQuote};if(typeof module!=='undefined'&&module.exports)module.exports=api;else root.ViaSelection=api;
})(typeof window!=='undefined'?window:globalThis);
