"""VIA plan.json 점검.
  python tools/check-plan.py via/budapest/plan.json            모양만 확인
  python tools/check-plan.py <새 파일> via/budapest/plan.json  확인 뒤 rev 를 지금보다 크게 맞춰 그 자리에 쓴다(워크플로가 씀)"""
import json, pathlib, re, sys
new = pathlib.Path(sys.argv[1]); dst = pathlib.Path(sys.argv[2]) if len(sys.argv) > 2 else None
city = (dst or new).parent
j = json.loads(new.read_text(encoding="utf-8"))
ids = set()
ix = city / "index.html"
if ix.exists():
    m = re.search(r'<script type="application/json" id="data">(.*?)</script>', ix.read_text(encoding="utf-8"), re.S)
    if m: ids = {p["id"] for p in json.loads(m.group(1)).get("places", [])}
assert isinstance(j.get("days"), dict) and j["days"], "days 가 없음"
for d, L in j["days"].items():
    assert isinstance(L, list), d
    for it in L:
        assert isinstance(it, dict) and (it.get("h") or it.get("place")), f"{d}: h 나 place 가 없는 항목 {it}"
        t = it.get("t")
        assert not t or re.fullmatch(r"([01]\d|2[0-3]):[0-5]\d", t), f"{d}: 시간은 HH:MM ({t})"
        assert not it.get("place") or not ids or it["place"] in ids, f"{d}: 없는 장소 id {it['place']}"
        assert not it.get("d") or isinstance(it["d"], int), f"{d}: d 는 분(정수)"
if dst:
    old = 0
    if dst.exists():
        try: old = int(json.loads(dst.read_text(encoding="utf-8")).get("rev", 0))
        except Exception: pass
    if not isinstance(j.get("rev"), int) or j["rev"] <= old: j["rev"] = old + 1
    dst.write_text(json.dumps(j, ensure_ascii=False, indent=1) + "\n", encoding="utf-8")
else:
    assert isinstance(j.get("rev"), int) and j["rev"] > 0, "rev 는 1 이상 정수"
print("ok", dst or new, "rev", j["rev"])
