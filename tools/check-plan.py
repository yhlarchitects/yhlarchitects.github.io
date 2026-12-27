"""VIA plan.json 점검.
  python tools/check-plan.py via/budapest/plan.json            모양만 확인
  python tools/check-plan.py <새 파일> via/budapest/plan.json  확인 뒤 rev 를 지금보다 크게 맞춰 그 자리에 쓴다(sync-plan.py 가 씀)
plan.json 은 통째 교체 형식이다: 도시의 날짜 키를 모두 담아야 하고, 비우는 날만 [] 로 둔다.
새로 넣는 카페·식당·가게·밤 장소는 근거 칸 why 가 있어야 통과한다(아래 「장소 근거」)."""
import datetime, json, pathlib, re, subprocess, sys

new = pathlib.Path(sys.argv[1]); dst = pathlib.Path(sys.argv[2]) if len(sys.argv) > 2 else None
city = (dst or new).parent
j = json.loads(new.read_text(encoding="utf-8"))
def need(ok, msg):
    if not ok:
        sys.exit("plan.json 점검 실패: " + msg)


# 도시의 장소·날짜 목록(index.html 안 id="data")을 못 읽으면 점검할 수 없으므로 실패한다
ix = city / "index.html"
m = re.search(r'<script type="application/json" id="data">(.*?)</script>', ix.read_text(encoding="utf-8"), re.S) if ix.exists() else None
need(m is not None, "%s 에 장소·날짜 목록(id=\"data\")이 없어 이 도시의 plan.json 은 받을 수 없음" % ix)
D = json.loads(m.group(1))
ids = {p["id"] for p in D.get("places", [])}
days = [d["id"] for d in D.get("days", [])]
need(ids and days, "%s 의 장소·날짜 목록이 비어 있음" % ix)


def text(v, n, where):
    need(v is None or (isinstance(v, str) and len(v) <= n), "%s 는 %d자 이하 글자" % (where, n))


need(isinstance(j, dict), "맨 바깥은 객체")
need(isinstance(j.get("days"), dict) and j["days"], "days 가 없음")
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
        need(t is None or (isinstance(t, str) and re.fullmatch(r"([01][0-9]|2[0-3]):[0-5][0-9]", t, re.ASCII)), "%s: 시간은 HH:MM (%s)" % (d, t))
        pl = it.get("place")
        need(pl is None or (isinstance(pl, str) and pl in ids), "%s: 없는 장소 id %s" % (d, pl))
        du = it.get("d")
        need(du is None or (type(du) is int and 5 <= du <= 1440), "%s: d 는 5~1440 분 정수 (%s)" % (d, du))
        need(it.get("k") in (None, "free"), "%s: k 는 \"free\" 만" % d)
pool = j.get("pool", [])
need(isinstance(pool, list) and all(isinstance(x, str) and x in ids for x in pool), "pool 은 장소 id 목록")

# 장소 근거: 지금 main 에 없던 카페·식당·가게·밤 장소는 why 에 실내 사진, 판단, 그날 영업을 적어야 한다.
# 시간 이동·삭제, 이미 있던 일정은 걸리지 않는다. 배경: 2026-12-26 센트럴 카페를 창업 연도와 문인 단골만 보고 넣은 일.
#   "why": {"<place id, 없으면 h 그대로>": {"photo": "https://…", "seen": "YYYY-MM", "look": "가구·마감 판단", "open": "https://… 그날 공지"}}
#   그날 공지를 못 찾으면 open 은 "전화" 로 하고, 그 항목 p 에 전화번호를 적는다.
#   사용자가 그 가게를 직접 짚었으면 {"user": "사용자가 한 말 그대로"} 만 적는다.
SHOPCAT = {"cafe", "food", "night"}
SHOPWORD = re.compile(r"카페|커피|카푸치노|케이크|디저트|브런치|아침 식사|점심|저녁|식당|비스트로|라멘|스시|칵테일|와인|서점|편집숍|숍|쇼핑|초콜릿|향수|공예|빈티지|시장|마켓")
MOVE = re.compile(r"지나|가는 길|(으로|로|까지)$")
FAME = re.compile(r"1[5-9]\d\d년|19\d\d년|단골|문인|작가들이|유서 깊|가장 아름다운|가장 오래된|유명")
cat = {p["id"]: p.get("cat") for p in D["places"]}


def key(it):
    return it.get("place") or it.get("h")


def is_shop(it):
    if it.get("place"):
        return cat.get(it["place"]) in SHOPCAT
    h = it.get("h") or ""
    return bool(SHOPWORD.search(h)) and not MOVE.search(h)


def current():
    if dst:
        s = dst.read_text(encoding="utf-8") if dst.exists() else None
    else:
        r = subprocess.run(["git", "show", "origin/main:./" + new.name], cwd=str(new.parent), capture_output=True)
        s = r.stdout.decode("utf-8") if r.returncode == 0 else None
    return json.loads(s) if s else {}


def link(v):
    return isinstance(v, str) and re.match(r"https?://[^/\s]+\.\S+", v)


why = j.get("why", {})
need(isinstance(why, dict), "why 는 객체")
have = {key(it) for L in (current().get("days") or {}).values() for it in L}
for d, L in j["days"].items():
    for it in L:
        k = key(it)
        if k in have or not is_shop(it):
            continue
        at, w = "%s 「%s」" % (d, it.get("h") or k), why.get(k)
        need(isinstance(w, dict), at + ": 새로 넣은 가게인데 why[\"%s\"] 근거가 없음. 확인하지 못했으면 넣지 말고 그 시간을 비운다" % k)
        if isinstance(w.get("user"), str) and w["user"].strip():
            continue
        need(link(w.get("photo")), at + ": photo 에 지금 실내 사진 주소가 없음")
        need(isinstance(w.get("seen"), str) and re.fullmatch(r"20\d\d-(0[1-9]|1[0-2])", w["seen"], re.ASCII), at + ": seen 은 사진 찍은 달 YYYY-MM")
        now = datetime.date.today(); y, mo = map(int, w["seen"].split("-"))
        need(0 <= (now.year - y) * 12 + now.month - mo <= 12, at + ": 실내 사진이 1년 안의 것이 아님(%s)" % w["seen"])
        look = w.get("look")
        need(isinstance(look, str) and len(look.strip()) >= 10, at + ": look 에 가구·마감을 보고 내린 판단을 적는다")
        need(not FAME.search(look), at + ": look 이 창업 연도·단골·유명세를 근거로 씀. 지금 가구와 마감만 적는다")
        need(link(w.get("open")) or (w.get("open") == "전화" and re.search(r"\+\d[\d ]{7,}", it.get("p") or "")),
             at + ": open 에 그날 영업 공지 주소가 없음. 못 찾았으면 \"전화\" 로 적고 p 에 전화번호를 넣는다")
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
