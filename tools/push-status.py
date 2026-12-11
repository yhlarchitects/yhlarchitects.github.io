"""push-plan.py 가 남긴 알림 결과(STATUS_DIR/<도시>.json)를 최신 main 의 via/<도시>/push-status.json 과 비교해
달라졌을 때만 커밋·push 하고 사이트를 다시 공개한다. push 가 세 번 다 실패하면 실패로 끝난다."""
import json, os, pathlib, subprocess, sys, time

D = pathlib.Path(os.environ.get("STATUS_DIR") or os.path.join(os.environ.get("RUNNER_TEMP", "/tmp"), "push-status"))
want = {p.stem: json.loads(p.read_text(encoding="utf-8")) for p in D.glob("*.json")} if D.exists() else {}
if not want:
    print("알림 상태 변화 없음"); sys.exit(0)


def git(*a):
    return subprocess.run(["git", *a], capture_output=True, text=True, encoding="utf-8")


for attempt in range(3):
    git("fetch", "-q", "origin", "main"); git("reset", "-q", "--hard", "origin/main")
    changed = []
    for city, st in want.items():
        p = pathlib.Path("via") / city / "push-status.json"
        if not p.parent.is_dir():
            continue
        old = json.loads(p.read_text(encoding="utf-8")) if p.exists() else {"ok": True}
        if old.get("ok") == st["ok"]:
            continue
        p.write_text(json.dumps(st, ensure_ascii=False) + "\n", encoding="utf-8"); git("add", "--", str(p)); changed.append(city)
    if not changed:
        print("main 의 알림 상태가 이미 같음"); sys.exit(0)
    git("commit", "-q", "-m", "세네카: 잠금화면 알림 상태 (%s)" % ", ".join(changed))
    if git("push", "-q", "origin", "HEAD:main").returncode == 0:
        print("알림 상태 기록:", changed)
        r = subprocess.run(["gh", "workflow", "run", "publish.yml", "--ref", "main"])
        sys.exit(r.returncode)
    time.sleep(5)
sys.exit("알림 상태를 main 에 올리지 못함")
