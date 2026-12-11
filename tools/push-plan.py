"""VIA 잠금화면 알림 보내기 (.github/workflows/claude-plan.yml, push-test.yml 이 씀).
  python tools/push-plan.py via/budapest/plan.json   사이트에 그 rev 가 실제로 뜬 것을 확인한 뒤에만 note 를 보낸다
  python tools/push-plan.py --test                   시험 알림
환경 변수: VAPID_PRIVATE, PUSH_SUB(VIA 설정 「구독 복사」). REQUIRE=1 이면 둘 중 하나라도 없을 때 실패.
- 7분 안에 그 rev 가 사이트에 안 뜨면 보내지 않고 실패한다(공개 실패를 완료로 알리지 않기 위해).
- 사이트에 더 새 rev 가 이미 떠 있으면 옛 메모는 보내지 않는다.
- 구독이 만료(404/410)되면 via/<도시>/push-status.json 에 ok:false 를 써서 앱이 「알림이 끊겼다」고 알리게 하고 실패한다.
  다시 보내기에 성공하면 ok:true 로 되돌린다. 상태는 STATUS_DIR 에 남기고 push-status.py 가 최신 main 과 비교해 올린다."""
import datetime, json, os, pathlib, sys, time, urllib.request

SITE = os.environ.get("SITE", "https://yhlarchitects.com")
if not os.environ.get("PUSH_SUB") or not os.environ.get("VAPID_PRIVATE"):
    msg = "GitHub Secrets 에 PUSH_SUB 와 VAPID_PRIVATE 가 있어야 알림을 보낼 수 있음"
    if os.environ.get("REQUIRE") == "1":
        sys.exit(msg)
    print(msg + " → 건너뜀"); sys.exit(0)
from pywebpush import webpush, WebPushException


STATUS = pathlib.Path(os.environ.get("STATUS_DIR") or os.path.join(os.environ.get("RUNNER_TEMP", "/tmp"), "push-status"))


def status(city, ok, why=""):
    if not city:
        return
    STATUS.mkdir(parents=True, exist_ok=True)
    (STATUS / (city + ".json")).write_text(json.dumps({"ok": ok, "at": datetime.datetime.now(datetime.timezone.utc).isoformat(timespec="seconds"), "why": why},
                            ensure_ascii=False) + "\n", encoding="utf-8")


def send(title, body, url, tag="via-plan", city=""):
    sub = json.loads(os.environ["PUSH_SUB"])
    try:
        r = webpush(sub, json.dumps({"title": title, "body": body, "url": url, "tag": tag}, ensure_ascii=False),
                    vapid_private_key=os.environ["VAPID_PRIVATE"].strip(), vapid_claims={"sub": "https://yhlarchitects.com"}, ttl=6 * 3600)
        print("보냄", getattr(r, "status_code", ""), body); status(city, True)
    except WebPushException as e:
        if getattr(e.response, "status_code", None) in (404, 410):
            status(city, False, "구독 만료")
            sys.exit("구독이 만료됨: VIA 설정에서 알림을 다시 켜고 GitHub Secrets 의 PUSH_SUB 를 새 글자로 바꿀 것")
        raise


if sys.argv[1:] == ["--test"]:
    # 시험에 성공하면 같은 구독을 쓰는 모든 도시의 끊김 표시를 지운다
    send("세네카", "시험 편지입니다. 이것이 보이면 제 소식이 잠금화면까지 닿습니다.", "/via/budapest/", "via-test")
    for p in pathlib.Path("via").glob("*/push-status.json"):
        status(p.parent.name, True)
    sys.exit(0)
fail = []
for f in sys.argv[1:]:
    j = json.load(open(f, encoding="utf-8")); city = f.replace("\\", "/").split("/")[-2]; url = "/via/%s/" % city
    live, end = 0, time.monotonic() + 420
    while time.monotonic() < end:
        try:
            left = max(1, min(10, end - time.monotonic()))
            live = json.load(urllib.request.urlopen("%s%splan.json?x=%d" % (SITE, url, time.time()), timeout=left)).get("rev", 0)
        except Exception:
            pass
        if live >= j["rev"]:
            break
        time.sleep(10)
    if live > j["rev"]:
        print("사이트에 더 새 판(rev %d)이 떠 있어 rev %d 의 알림은 보내지 않음" % (live, j["rev"])); continue
    if live < j["rev"]:
        fail.append("%s: 7분 안에 사이트에 rev %d 가 뜨지 않아 알림을 보내지 않음(지금 %d)" % (city, j["rev"], live)); continue
    send("세네카", j.get("note") or "일정을 고쳐 두었습니다. 눌러서 보세요.", url, city=city)
if fail:
    sys.exit("\n".join(fail))
