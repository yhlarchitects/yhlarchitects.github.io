"""Build VIA Budapest from retained content and its selection assets."""
from pathlib import Path
import json,re
ROOT=Path(__file__).resolve().parents[1]
p=ROOT/'via/budapest'
s=(ROOT/'tools/via-budapest-source.html').read_text(encoding='utf-8-sig')
s=s.replace('</head>','<link rel="stylesheet" href="/via/budapest/planner.css?v=20261203-1"><meta name="referrer" content="no-referrer"></head>')
s=re.sub(r'<span>01\.01\.2027.*?</span></div>', '<span>날짜 선택 전</span><button id="via-theme" aria-label="밝기 전환" title="밝기 전환">밝기</button></div>',s,count=1)
start=s.index('<section class="panel on" id=plan>');end=s.index('</section>',start)
legacy=s[start+len('<section class="panel on" id=plan>'):end]
legacy=re.sub(r'<a class=stay.*?</a>','',legacy,flags=re.S)
s=s[:start]+'<section class="panel on" id=plan><div id="via-planner" aria-label="여행 선택"></div><details class="via-legacy"><summary>이전 1월 1~3일 일정 참고</summary><p class="hint">비엔나 경유를 전제로 만든 11월 26일 자료입니다. 새 선택의 확정 일정이 아니며 과거 가격·영업은 재확인이 필요합니다.</p>'+legacy+'</details>'+s[end:]
s=s.replace("catch(e){}};let day", "catch(e){const n=document.querySelector('#notes .hint');if(n){n.textContent='메모를 저장하지 못했습니다. 복사해 보관해 주세요.';n.setAttribute('role','alert')}}};let day")
# Freeze inherited check identities without moving historical user checkmarks.
m=re.search(r'<script id=travel-data type=application/json>(.*?)</script>',s,re.S);d=json.loads(m.group(1))
for day in d['days']:
 for i,row in enumerate(day['rows']):row['id']=day['id']+'-'+str(i)
s=s[:m.start(1)]+json.dumps(d,ensure_ascii=False).replace('</',r'<\/')+s[m.end(1):]
s=s.replace("const id=x.id+'-'+x.rows.indexOf(r),p=D.places[r.p]", "const id=r.id,p=D.places[r.p]")
cat=json.loads((p/'catalog.json').read_text(encoding='utf-8-sig'))
extras='<script id="via-catalog" type="application/json">'+json.dumps(cat,ensure_ascii=False).replace('</',r'<\/')+'</script><script id="via-selection" type="application/json">{}</script><script src="/via/budapest/selection-core.js?v=20261203-1"></script><script src="/via/budapest/planner.js?v=20261203-1"></script>'
s=s.replace('</body>',extras+'</body>')
(p/'index.html').write_text(s,encoding='utf-8')
print('Built VIA Budapest',len(s),'characters')
