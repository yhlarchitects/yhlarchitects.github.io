"""VIA 잠금화면 알림 보내기 (.github/workflows/claude-plan.yml, push-test.yml 이 씀).
  python tools/push-plan.py via/budapest/plan.json   사이트에 그 rev 가 뜰 때까지(최대 6분) 기다렸다가 note 를 보낸다
  python tools/push-plan.py --test                   시험 알림
환경 변수: VAPID_PRIVATE(비밀키), PUSH_SUB(VIA 설정 「구독 복사」 글자). 둘 중 하나라도 없으면 건너뛴다."""
import json, os, sys, time, urllib.request
SITE = os.environ.get("SITE", "https://yhlarchitects.com")
if not os.environ.get("PUSH_SUB") or not os.environ.get("VAPID_PRIVATE"):
    print("PUSH_SUB 또는 VAPID_PRIVATE 가 없어 알림을 건너뜀"); sys.exit(0)
from pywebpush import webpush, WebPushException


def send(title, body, url, tag="via-plan"):
    sub = json.loads(os.environ["PUSH_SUB"])
    try:
        r = webpush(sub, json.dumps({"title": title, "body": body, "url": url, "tag": tag}, ensure_ascii=False),
                    vapid_private_key=os.environ["VAPID_PRIVATE"].strip(), vapid_claims={"sub": SITE}, ttl=6 * 3600)
        print("보냄", getattr(r, "status_code", ""), body)
    except WebPushException as e:
        if getattr(e.response, "status_code", None) in (404, 410):
            sys.exit("구독이 만료됨: VIA 설정에서 알림을 다시 켜고 GitHub Secrets 의 PUSH_SUB 를 새 글자로 바꿀 것")
        raise


if sys.argv[1:] == ["--test"]:
    send("VIA 부다페스트", "시험 알림입니다. 이게 보이면 잠금화면 알림이 됩니다.", "/via/budapest/", "via-test"); sys.exit(0)
for f in sys.argv[1:]:
    j = json.load(open(f, encoding="utf-8")); url = "/via/%s/" % f.replace("\\", "/").split("/")[-2]
    for _ in range(36):  # 공개가 끝나야 알림을 눌렀을 때 새 일정이 보인다
        try:
            if json.load(urllib.request.urlopen("%s%splan.json?x=%d" % (SITE, url, time.time()), timeout=10)).get("rev", 0) >= j["rev"]:
                break
        except Exception:
            pass
        time.sleep(10)
    else:
        print("사이트 반영을 확인하지 못했지만 알림은 보냄")
    send("Claude가 일정을 고쳤습니다", j.get("note") or "눌러서 새 일정을 보세요", url)
