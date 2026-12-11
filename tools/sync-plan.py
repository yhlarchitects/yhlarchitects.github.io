"""claude-plan.yml 이 부른다. claude/* 브랜치의 via/<도시>/plan.json 만 main 으로 옮긴다.
- 브랜치의 맨 끝 판을 쓴다(신호를 보낸 커밋이 아니라). 같은 브랜치의 대기 요청이 취소돼도 마지막 요청을 잃지 않는다.
- 경로는 via/<소문자·숫자·->/plan.json 만 받는다. 지운 파일은 옮기지 않는다.
- 기준 판 확인: 세네카는 main 의 plan.json 을 받아 rev 를 그대로 둔 채 고친다(CLAUDE.md).
  그래서 브랜치 판의 rev 가 지금 main 의 rev 와 같아야 지금 main 위에서 고친 것이다.
  다르면 그 사이 main 이 바뀌었거나(다른 요청) 옛 판에서 고친 것이므로 덮어쓰지 않고 실패한다.
  rev 는 반영할 때마다 1씩 오르고 내용이 같아도 되돌아가지 않으므로, 철회된 옛 요청을 다시 받아들이는 일이 없다.
- 내용이 main 과 같으면(이미 반영한 요청) 아무것도 하지 않는다.
- main 에 push 가 경합하면 main 을 새로 받아 처음부터 다시(최대 3번)."""
import json, os, re, subprocess, sys, time

SHA, BR = os.environ["SHA"], os.environ.get("BR", "")
OK = re.compile(r"via/[a-z0-9-]+/plan\.json")


def git(*a, check=True):
    r = subprocess.run(["git", *a], capture_output=True, text=True, encoding="utf-8")
    if check and r.returncode:
        sys.exit("git %s 실패: %s" % (" ".join(a), r.stderr.strip()))
    return r


def show(rev, f):
    r = git("show", "%s:%s" % (rev, f), check=False)
    return r.stdout if r.returncode == 0 else None


def load(s):
    try:
        return json.loads(s) if s is not None else None
    except ValueError:
        return None


def norm(j):
    if j is None:
        return None
    j = dict(j)
    for k in ("rev", "updated", "note"):
        j.pop(k, None)
    return json.dumps(j, sort_keys=True, ensure_ascii=False)


def output(**kw):
    with open(os.environ.get("GITHUB_OUTPUT", os.devnull), "a", encoding="utf-8") as o:
        for k, v in kw.items():
            o.write("%s=%s\n" % (k, v))


# 브랜치의 지금 끝. 브랜치가 지워졌으면 신호를 보낸 커밋
tip = SHA
if BR and git("fetch", "-q", "origin", "+refs/heads/%s:refs/remotes/origin/%s" % (BR, BR), check=False).returncode == 0:
    tip = git("rev-parse", "origin/" + BR).stdout.strip()
else:
    git("fetch", "-q", "origin", SHA)
print("브랜치", BR, "끝", tip)
for attempt in range(3):
    git("fetch", "-q", "origin", "main")
    git("reset", "-q", "--hard", "origin/main")
    base = git("merge-base", "origin/main", tip).stdout.strip()
    # 이 브랜치가 한 번이라도 고친 plan.json(되돌린 것까지)
    names = sorted({n for n in git("log", "--format=", "--name-only", "-z", "%s..%s" % (base, tip), "--", "via/*/plan.json").stdout.replace("\n", "\0").split("\0") if n})
    done = []
    for f in names:
        if not OK.fullmatch(f):
            print("건너뜀(허용하지 않는 경로):", f); continue
        raw = show(tip, f)
        if raw is None:
            print("건너뜀(브랜치에서 지운 파일은 옮기지 않음):", f); continue
        new, cur = load(raw), load(show("origin/main", f))
        if not isinstance(new, dict):
            sys.exit("plan.json 점검 실패: %s 가 JSON 객체가 아님" % f)
        if norm(new) == norm(cur):
            print("건너뜀(main 과 내용이 같음, 이미 반영된 요청):", f); continue
        main_rev = (cur or {}).get("rev", 0)
        if cur is not None and new.get("rev") != main_rev:
            sys.exit("오래된 판이라 반영하지 않음: %s 의 rev 가 %s 인데 지금 main 은 rev %s 입니다. "
                     "git fetch origin main && git checkout origin/main -- %s 로 최신 판을 받아 rev 는 그대로 두고 "
                     "같은 변경을 다시 적용해 push 하세요. (브랜치 %s)" % (f, new.get("rev"), main_rev, f, BR))
        tmp = os.path.join(os.environ.get("RUNNER_TEMP", "/tmp"), "plan.new")
        open(tmp, "w", encoding="utf-8").write(raw)
        r = subprocess.run([sys.executable, "tools/check-plan.py", tmp, f], capture_output=True, text=True, encoding="utf-8")
        print(r.stdout.strip(), r.stderr.strip())
        if r.returncode:
            sys.exit("plan.json 점검 실패: %s" % f)
        git("add", "--", f)
        done.append(f)
    if not done:
        output(changed=0); sys.exit(0)
    msg = git("log", "-1", "--format=%s", tip).stdout.strip()
    git("commit", "-q", "-m", "세네카: " + msg, "-m", "from %s %s" % (BR, tip))
    if git("push", "-q", "origin", "HEAD:main", check=False).returncode == 0:
        output(changed=1, files=" ".join(done)); print("main 에 반영:", done); sys.exit(0)
    print("main 이 그 사이 바뀌어 다시 시도 (%d)" % (attempt + 1)); time.sleep(5)
sys.exit("main push 경합이 계속되어 반영하지 못함")
