"""claude-plan.yml 이 부른다. claude/* 브랜치(SHA)에서 바뀐 via/<도시>/plan.json 만 main 으로 옮긴다.
- 경로는 via/<소문자·숫자·->/plan.json 만 받는다. 지운 파일은 옮기지 않는다.
- 오래된 판 막기: 브랜치가 그 파일을 고치기 직전의 내용이 지금 main 의 내용과 같아야 한다(rev·updated·note 는 빼고 비교).
  다르면 그 사이 main 이 바뀐 것이므로 덮어쓰지 않고 실패한다 → 세네카가 최신 main 의 plan.json 에서 다시 고쳐야 한다.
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


def norm(s):
    if s is None:
        return None
    j = json.loads(s)
    for k in ("rev", "updated", "note"):
        j.pop(k, None)
    return json.dumps(j, sort_keys=True, ensure_ascii=False)


def output(**kw):
    with open(os.environ.get("GITHUB_OUTPUT", os.devnull), "a", encoding="utf-8") as o:
        for k, v in kw.items():
            o.write("%s=%s\n" % (k, v))


git("fetch", "-q", "origin", SHA)
for attempt in range(3):
    git("fetch", "-q", "origin", "main")
    git("reset", "-q", "--hard", "origin/main")
    base = git("merge-base", "origin/main", SHA).stdout.strip()
    names = [n for n in git("diff", "--name-only", "-z", base, SHA, "--", "via/*/plan.json").stdout.split("\0") if n]
    done = []
    for f in names:
        if not OK.fullmatch(f):
            print("건너뜀(허용하지 않는 경로):", f); continue
        new = show(SHA, f)
        if new is None:
            print("건너뜀(브랜치에서 지운 파일은 옮기지 않음):", f); continue
        cur = show("origin/main", f)
        if norm(new) == norm(cur):
            print("건너뜀(main 과 내용이 같음, 이미 반영된 요청):", f); continue
        # 브랜치가 거쳐 온 판들(갈라진 지점 + 그 뒤 커밋들, 마지막 판 제외) 가운데 지금 main 과 같은 판이 있어야
        # 새 판이 지금 main 위에서 고친 것이다. 같은 세션에서 두 번째로 고칠 때도 첫 판이 main 과 같으므로 통과한다.
        seen = {norm(show(base, f))}
        for c in git("log", "--format=%H", "%s..%s" % (base, SHA), "--", f).stdout.split()[1:]:
            seen.add(norm(show(c, f)))
        if norm(cur) not in seen:
            sys.exit("오래된 판이라 반영하지 않음: %s 를 고치기 전 내용이 지금 main 과 다릅니다. "
                     "origin/main 의 %s 에서 다시 고쳐 push 하세요. (브랜치 %s)" % (f, f, BR))
        tmp = os.path.join(os.environ.get("RUNNER_TEMP", "/tmp"), "plan.new")
        open(tmp, "w", encoding="utf-8").write(new)
        r = subprocess.run([sys.executable, "tools/check-plan.py", tmp, f], capture_output=True, text=True, encoding="utf-8")
        print(r.stdout.strip(), r.stderr.strip())
        if r.returncode:
            sys.exit("plan.json 점검 실패: %s" % f)
        git("add", "--", f)
        done.append(f)
    if not done:
        output(changed=0); sys.exit(0)
    msg = git("log", "-1", "--format=%s", SHA).stdout.strip()
    git("commit", "-q", "-m", "세네카: " + msg, "-m", "from %s %s" % (BR, SHA))
    if git("push", "-q", "origin", "HEAD:main", check=False).returncode == 0:
        output(changed=1, files=" ".join(done)); print("main 에 반영:", done); sys.exit(0)
    print("main 이 그 사이 바뀌어 다시 시도 (%d)" % (attempt + 1)); time.sleep(5)
sys.exit("main push 경합이 계속되어 반영하지 못함")
