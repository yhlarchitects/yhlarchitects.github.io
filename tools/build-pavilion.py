#!/usr/bin/env python3
"""파빌리온 발상 사례집을 한 파일로 만든다.

    python tools/build-pavilion.py

pavilion/research/*.json (조사 원본) → pavilion/data.json (합친 사례) → pavilion/index.html
사례에 빠진 칸이 있거나 출처가 없으면 파일을 쓰지 않고 멈춘다.
"""
import base64
import io
import json
import re
import sys
import unicodedata
from pathlib import Path

ROOT = Path(__file__).resolve().parent.parent / "pavilion"
SRC = ROOT / "src"
VENDOR = SRC / "vendor"

TAGS = ["재료", "구조", "재사용", "기후", "빛", "소리", "물", "바람", "참여", "놀이", "쉼",
        "모임", "음식", "기억", "풍경", "식물", "동물", "움직임", "조립", "값싼", "도시", "의식"]
GROUPS = {
    "north-america": "북미",
    "europe": "유럽",
    "asia-etc": "아시아와 그 밖",
    "idea-platforms": "온라인 공모",
}
NEED = ["series", "title", "source"]  # 장소가 없는 아이디어 공모도 있어 place 는 비어도 된다
RANKS = ["winner", "runner", "mention", "finalist"]


def rank_of(award, given):
    """수상 등급 글에서 등수 묶음을 정한다. 조사 자료에 rank 가 있으면 그것을 쓴다."""
    if given in RANKS:
        return given
    text = award.lower()
    if re.search(r"1등|당선|우승|대상|최우수|심사위원상|winner|first prize", text):
        return "winner"
    if re.search(r"2등|3등|차점|second|third|runner", text):
        return "runner"
    if re.search(r"결선|후보|finalist|shortlist", text):
        return "finalist"
    return "mention"


def group_of(stem):
    """north-america-2b 같은 둘째 조사 파일도 같은 지역으로 묶는다."""
    return GROUPS.get(re.sub(r"-\d+[a-z]*$", "", stem), stem)
TEXT = ["series", "organizer", "place", "kind", "theme", "title", "team", "award", "idea",
        "problem", "move", "material", "size", "jury", "source", "source2", "image", "unverified"]


def slug(text):
    text = unicodedata.normalize("NFKD", text).encode("ascii", "ignore").decode()
    return re.sub(r"[^a-z0-9]+", "-", text.lower()).strip("-")


def base_series(name):
    """「Concéntrico 05」처럼 회차가 붙은 이름에서 시리즈 이름만 남긴다."""
    return re.sub(r"\s+(\d{1,2}|20\d\d)$", "", name.strip())


def filled(case):
    """겹친 두 자료 가운데 어느 쪽이 더 찼는지 견줄 점수."""
    return sum(1 for key in TEXT if case.get(key)) + (3 if case.get("idea") else 0) + (2 if case.get("image") else 0)


def load_cases():
    cases, errors, seen = [], [], {}
    for path in sorted((ROOT / "research").glob("*.json")):
        try:
            rows = json.loads(path.read_text(encoding="utf-8"))
        except json.JSONDecodeError as error:
            errors.append(f"{path.name}: JSON 을 읽지 못함 ({error})")
            continue
        for index, row in enumerate(rows):
            where = f"{path.name}[{index}] {row.get('title', '')!r}"
            case = {key: str(row.get(key) or "").strip() for key in TEXT}
            for key in NEED:
                if not case[key]:
                    errors.append(f"{where}: {key} 가 비어 있음")
            try:
                case["year"] = int(row.get("year"))
            except (TypeError, ValueError):
                errors.append(f"{where}: year 가 숫자가 아님")
                continue
            if case["kind"] not in ("built", "idea"):
                errors.append(f"{where}: kind 는 built 또는 idea")
            for key in ("source", "source2", "image"):
                if case[key] and not re.match(r"https?://", case[key]):
                    errors.append(f"{where}: {key} 가 주소가 아님")
            tags = [tag for tag in row.get("tags") or [] if tag in TAGS]
            dropped = [tag for tag in row.get("tags") or [] if tag not in TAGS]
            if dropped:
                print(f"  알림 {where}: 목록에 없는 갈래말을 뺌 {dropped}")
            if not tags and case["idea"]:
                errors.append(f"{where}: tags 가 비어 있음")
            if case["idea"] and not case["move"]:
                print(f"  알림 {where}: 발상 설명은 있는데 옮겨 쓸 원리가 비어 있음")
            case["tags"] = tags
            case["verified"] = bool(row.get("verified"))
            case["group"] = group_of(path.stem)
            if case["group"] not in GROUPS.values():
                errors.append(f"{where}: 파일 이름에서 지역을 알 수 없음 ({path.name})")
            case["rank"] = rank_of(case["award"], str(row.get("rank") or ""))
            case["base"] = base_series(case["series"])
            # 같은 공모·같은 해 안에서만 겹침으로 본다. 공모 이름의 괄호 풀이는 떼고 견주고,
            # 한쪽 제목이 다른 쪽 제목의 앞머리이면 같은 작품으로 본다. 겹치면 내용이 더 찬 쪽을 남긴다.
            room = (slug(re.sub(r"\s*\([^)]*\)", "", case["base"])), case["year"])
            # 한글 제목도 구별되게 글자·숫자를 그대로 남겨 견준다. 한쪽 제목이 다른 쪽의 앞머리이고 팀도 같으면 같은 작품이다.
            plain = lambda text: re.sub(r"[\W_]+", "", text.lower())
            title, team = plain(case["title"]), plain(case["team"])[:8]
            twin = next((old for old in seen.get(room, []) if old[0] == title or (min(len(old[0]), len(title)) >= 8 and team and plain(old[1]["team"])[:8] == team and (old[0].startswith(title) or title.startswith(old[0])))), None)
            if twin:
                other = twin[1]
                if filled(case) > filled(other):
                    print(f"  알림 {twin[2]}: {where} 와 겹쳐 뺌")
                    case["id"] = other["id"]
                    other.clear(); other.update(case)
                    twin[2] = where
                else:
                    print(f"  알림 {where}: {twin[2]} 와 겹쳐 뺌")
                continue
            seen.setdefault(room, []).append([title, case, where])
            ident = f"{slug(case['base'])}-{case['year']}-{slug(case['title'])}"[:80] or f"case-{len(cases)}"
            while any(other["id"] == ident for other in cases):
                ident += "-2"
            case["id"] = ident
            cases.append(case)
    if errors:
        print("사례 자료에 문제가 있어 파일을 쓰지 않았습니다:")
        for line in errors:
            print("  -", line)
        sys.exit(1)
    cases.sort(key=lambda c: (-c["year"], c["base"], c["title"]))
    return cases


def word(name, glyphs):
    x, parts = 0, []
    for ch in name:
        glyph = glyphs[ch]
        parts.append(f'<path transform="translate({x} 0)" d="{glyph["d"]}"/>')
        x += glyph["a"]
    return (f'<svg class="word" aria-hidden="true" viewBox="0 0 {x} 1000" '
            f'style="--advance:{x / 1000}">{"".join(parts)}</svg>')


def embed_thumbs(cases, thumbs):
    """한 파일로 보낼 판에 넣을 더 작은 그림(가로 300px)을 만든다. 파일이 30MB 를 넘으면 폰으로 보내지지 않는다."""
    try:
        from PIL import Image
    except ImportError:
        print("  알림: Pillow 가 없어 한 파일 판에는 그림을 넣지 않았습니다.")
        return {}
    out = {}
    for case in cases:
        path = thumbs / f"{case['id']}.webp"
        if not path.exists():
            continue
        small = thumbs / "_small300" / path.name  # 한 번 줄인 것은 다시 줄이지 않는다
        if not small.exists() or small.stat().st_mtime < path.stat().st_mtime:
            small.parent.mkdir(exist_ok=True)
            image = Image.open(path)
            image.thumbnail((300, 300), Image.LANCZOS)
            buffer = io.BytesIO()
            image.convert("RGB").save(buffer, "WEBP", quality=48, method=6)
            small.write_bytes(buffer.getvalue())
        out[case["id"]] = base64.b64encode(small.read_bytes()).decode()
    return out


def main():
    cases = load_cases()
    (ROOT / "data.json").write_text(
        json.dumps(cases, ensure_ascii=False, indent=1) + "\n", encoding="utf-8")

    glyphs = json.loads((VENDOR / "glyphs.json").read_text(encoding="utf-8"))["glyphs"]
    font = base64.b64encode((VENDOR / "uni55.woff2").read_bytes()).decode()
    css = (SRC / "app.css").read_text(encoding="utf-8").replace("{{FONT}}", font)
    css += "\n" + (VENDOR / "optical-labels.css").read_text(encoding="utf-8")
    script = (SRC / "app.js").read_text(encoding="utf-8")
    thumbs = ROOT / "thumbs"
    for case in cases:
        case["th"] = 1 if (thumbs / f"{case['id']}.webp").exists() else 0

    def pack(extra):
        text = json.dumps({"tags": TAGS, "cases": cases, **extra}, ensure_ascii=False, separators=(",", ":"))
        return text.replace("</", "<\\/")

    data = pack({})

    html = (SRC / "template.html").read_text(encoding="utf-8")
    for key, value in {
        "{{CSS}}": css,
        "{{JS}}": script,
        "{{WORD_YHLA}}": word("YHLA", glyphs),
        "{{WORD_PAVILION}}": word("PAVILION", glyphs),
        "{{COUNT}}": str(len(cases)),
    }.items():
        html = html.replace(key, value)
    left = [mark for mark in re.findall(r"\{\{[A-Z_]+\}\}", html) if mark != "{{DATA}}"]
    if left:
        print("채우지 못한 자리:", left)
        sys.exit(1)
    single = html.replace("{{DATA}}", pack({"thumbs": embed_thumbs(cases, thumbs)}))
    html = html.replace("{{DATA}}", data)
    (ROOT / "index.html").write_text(html, encoding="utf-8", newline="\n")
    (ROOT / "standalone.html").write_text(single, encoding="utf-8", newline="\n")

    unverified = sum(1 for case in cases if not case["verified"])
    print(f"사례 {len(cases)}건 (미확인 표시 {unverified}건), 시리즈 {len({c['base'] for c in cases})}개")
    for group in GROUPS.values():
        print(f"  {group}: {sum(1 for c in cases if c['group'] == group)}건")
    for rank in RANKS:
        print(f"  {rank}: {sum(1 for c in cases if c['rank'] == rank)}건")
    print(f"  설명 없이 이름만: {sum(1 for c in cases if not c['idea'])}건, 작은 그림: {sum(c['th'] for c in cases)}건")
    print(f"pavilion/index.html {len(html.encode('utf-8')) // 1024} KB, standalone.html {len(single.encode('utf-8')) // 1024} KB")


if __name__ == "__main__":
    main()
