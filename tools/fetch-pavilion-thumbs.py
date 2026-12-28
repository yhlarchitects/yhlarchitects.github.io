#!/usr/bin/env python3
"""사례 사진을 받아 작은 그림(pavilion/thumbs/<id>.webp)으로 줄여 둔다.

    python tools/fetch-pavilion-thumbs.py          # 없는 것만 받는다
    python tools/fetch-pavilion-thumbs.py --retry  # 지난번에 실패한 것도 다시

먼저 python tools/build-pavilion.py 로 data.json 을 만든 뒤 돌린다.
thumbs 폴더는 이 PC 에만 두는 보관함이다(.gitignore).
"""
import io
import json
import sys
import urllib.request
from concurrent.futures import ThreadPoolExecutor
from pathlib import Path
from urllib.parse import quote, urlsplit, urlunsplit

from PIL import Image

ROOT = Path(__file__).resolve().parent.parent / "pavilion"
THUMBS = ROOT / "thumbs"
FAILED = THUMBS / "_failed.json"
WIDTH, HEIGHT = 520, 520
AGENT = "Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/126.0 Safari/537.36"


def clean(url):
    parts = urlsplit(url)
    return urlunsplit((parts.scheme, parts.netloc, quote(parts.path, safe="/%:@!$&'()*+,;=~-._"), parts.query, ""))


def fetch(case):
    target = THUMBS / f"{case['id']}.webp"
    try:
        request = urllib.request.Request(clean(case["image"]), headers={"User-Agent": AGENT, "Accept": "image/avif,image/webp,image/*,*/*;q=0.8"})
        with urllib.request.urlopen(request, timeout=25) as response:
            raw = response.read(30_000_000)
        image = Image.open(io.BytesIO(raw))
        image.load()
        if image.mode not in ("RGB", "L"):
            flat = Image.new("RGB", image.size, "white")
            rgba = image.convert("RGBA")
            flat.paste(rgba, mask=rgba.split()[3])
            image = flat
        size = image.size
        image.thumbnail((WIDTH, HEIGHT), Image.LANCZOS)
        image.save(target, "WEBP", quality=72, method=6)
        return case["id"], None, size
    except Exception as error:  # 받지 못한 까닭을 그대로 남긴다
        return case["id"], f"{type(error).__name__}: {error}"[:160], None


def main():
    THUMBS.mkdir(exist_ok=True)
    cases = [c for c in json.loads((ROOT / "data.json").read_text(encoding="utf-8")) if c["image"]]
    failed = json.loads(FAILED.read_text(encoding="utf-8")) if FAILED.exists() else {}
    retry = "--retry" in sys.argv
    todo = [c for c in cases if not (THUMBS / f"{c['id']}.webp").exists()
            and (retry or failed.get(c["id"], {}).get("url") != c["image"])]
    print(f"사진 주소가 있는 사례 {len(cases)}건, 이번에 받을 것 {len(todo)}건")
    with ThreadPoolExecutor(8) as pool:
        for ident, error, size in pool.map(fetch, todo):
            case = next(c for c in todo if c["id"] == ident)
            if error:
                failed[ident] = {"url": case["image"], "error": error}
                print(f"  실패 {ident}: {error}")
            else:
                failed.pop(ident, None)
                if min(size) < 300:
                    print(f"  작음 {ident}: 원본 {size[0]}x{size[1]}")
    FAILED.write_text(json.dumps(failed, ensure_ascii=False, indent=1) + "\n", encoding="utf-8")
    have = sum(1 for c in cases if (THUMBS / f"{c['id']}.webp").exists())
    print(f"작은 그림 {have}건, 받지 못한 것 {len(cases) - have}건")


if __name__ == "__main__":
    main()
