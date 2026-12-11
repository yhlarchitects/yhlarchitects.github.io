"""VIA plan.json 점검.
  python tools/check-plan.py via/budapest/plan.json            모양만 확인
  python tools/check-plan.py <새 파일> via/budapest/plan.json  확인 뒤 rev 를 지금보다 크게 맞춰 그 자리에 쓴다(sync-plan.py 가 씀)
plan.json 은 통째 교체 형식이다: 도시의 날짜 키를 모두 담아야 하고, 비우는 날만 [] 로 둔다."""
import json, pathlib, re, sys

new = pathlib.Path(sys.argv[1]); dst = pathlib.Path(sys.argv[2]) if len(sys.argv) > 2 else None
city = (dst or new).parent
j = json.loads(new.read_text(encoding="utf-8"))
ids, days = set(), []
ix = city / "index.html"
if ix.exists():
    m = re.search(r'<script type="application/json" id="data">(.*?)</script>', ix.read_text(encoding="utf-8"), re.S)
    if m:
        D = json.loads(m.group(1))
        ids = {p["id"] for p in D.get("places", [])}
        days = [d["id"] for d in D.get("days", [])]


def need(ok, msg):
    if not ok:
        sys.exit("plan.json 점검 실패: " + msg)


def text(v, n, where):
    need(v is None or (isinstance(v, str) and len(v) <= n), "%s 는 %d자 이하 글자" % (where, n))


need(isinstance(j, dict), "맨 바깥은 객체")
need(isinstance(j.get("days"), dict) and j["days"], "days 가 없음")
if days:
    need(sorted(j["days"]) == sorted(days), "days 의 날짜 키는 %s 모두여야 함(지금 %s). 비우는 날은 []" % (days, sorted(j["days"])))
text(j.get("note"), 120, "note")
text(j.get("updated"), 10, "updated")
for d, L in j["days"].items():
    need(isinstance(L, list) and len(L) <= 40, "%s 는 40개 이하 목록" % d)
    for it in L:
        need(isinstance(it, dict), "%s: 항목은 객체" % d)
        need(set(it) <= {"t", "h", "p", "place", "d", "k"}, "%s: 모르는 필드 %s" % (d, sorted(set(it) - {"t", "h", "p", "place", "d", "k"})))
        need(bool(it.get("h") or it.get("place")), "%s: h 나 place 가 없는 항목 %s" % (d, it))
        text(it.get("h"), 80, d + " h"); text(it.get("p"), 400, d + " p")
        t = it.get("t")
        need(t is None or (isinstance(t, str) and re.fullmatch(r"([01]\d|2[0-3]):[0-5]\d", t)), "%s: 시간은 HH:MM (%s)" % (d, t))
        pl = it.get("place")
        need(pl is None or (isinstance(pl, str) and (not ids or pl in ids)), "%s: 없는 장소 id %s" % (d, pl))
        du = it.get("d")
        need(du is None or (type(du) is int and 5 <= du <= 1440), "%s: d 는 5~1440 분 정수 (%s)" % (d, du))
        need(it.get("k") in (None, "free"), "%s: k 는 \"free\" 만" % d)
pool = j.get("pool", [])
need(isinstance(pool, list) and all(isinstance(x, str) and (not ids or x in ids) for x in pool), "pool 은 장소 id 목록")
if dst:
    old = 0
    if dst.exists():
        try: old = int(json.loads(dst.read_text(encoding="utf-8")).get("rev", 0))
        except Exception: pass
    if type(j.get("rev")) is not int or j["rev"] <= old: j["rev"] = old + 1
    dst.write_text(json.dumps(j, ensure_ascii=False, indent=1) + "\n", encoding="utf-8")
else:
    need(type(j.get("rev")) is int and j["rev"] > 0, "rev 는 1 이상 정수")
print("ok", dst or new, "rev", j["rev"])
