"""Build the public site and responsive assets from photos/."""
from pathlib import Path
from hashlib import sha256
from io import BytesIO
import argparse
import json
import re
import shutil
from PIL import Image, ImageOps

SUPPORTED = {'.jpg', '.jpeg', '.png', '.webp', '.avif'}
OBJECTS = ['rose-petal', 'white-petal', 'blue-tulip-petal', 'silver-key', 'brass-key']

def installAnalytics(source, output):
    """Apply preferences before analytics on every published HTML page, including /list/."""
    source, output = Path(source), Path(output)
    scriptUrl = '/' + writeAsset((source / 'home' / 'analytics-bootstrap.js').read_bytes(),
                                'analytics-bootstrap', '.js', output)
    bootstrap = '<script src="' + scriptUrl + '" data-yhla-analytics></script>'
    scriptTag = re.compile(r'<script\b(?P<attrs>[^>]*)>[\s\S]*?</script\s*>', re.I)
    changed = []
    for page in sorted(output.rglob('*.html')):
        if page.relative_to(output).parts[0] in ('walk', 'silver-school', 'node'):  # 주소에 열쇠가 붙는 화면과 배움 앱에는 통계를 넣지 않는다
            continue
        html = page.read_text(encoding='utf-8')
        def removeBeacon(match):
            attrs = match.group('attrs')
            if ('static.cloudflareinsights.com/beacon.min.js' in attrs
                    or 'data-yhla-analytics' in attrs):
                return ''
            return match.group(0)
        html = scriptTag.sub(removeBeacon, html)
        html = re.sub(r'<!--\s*(?:End\s+)?Cloudflare Web Analytics\s*-->', '', html, flags=re.I)
        charset = re.search(r'<meta\b[^>]*\bcharset\s*=\s*["\']?utf-8["\']?[^>]*>', html, flags=re.I)
        head = re.search(r'<head\b[^>]*>', html, flags=re.I)
        if not head:
            raise ValueError('Published HTML needs a head for analytics preferences: ' + str(page))
        insertion = charset.end() if charset and charset.start() > head.start() else head.end()
        html = html[:insertion] + '\n' + bootstrap + html[insertion:]
        page.write_text(html, encoding='utf-8', newline='\n')
        changed.append(page.relative_to(output).as_posix())
    return {'script': scriptUrl, 'pages': changed}

def writeAsset(data, stem, suffix, output):
    name = stem + '-' + sha256(data).hexdigest()[:16] + suffix
    target = output / 'assets' / name
    target.parent.mkdir(parents=True, exist_ok=True)
    target.write_bytes(data)
    return 'assets/' + name

def webImage(image, edge, quality, stem, output):
    image = image.copy()
    image.thumbnail((edge, edge), Image.Resampling.LANCZOS)
    encoded = BytesIO()
    image.save(encoded, 'WEBP', quality=quality, method=6, exif=b'', xmp=b'')
    return writeAsset(encoded.getvalue(), stem, '.webp', output)


def buildCinema(source, output):
    catalog = []
    for clip in sorted((source / 'home' / 'videos').glob('*.mp4')):
        if not re.fullmatch(r'[a-z0-9-]+', clip.stem):
            raise ValueError('Use lowercase letters, numbers and hyphens for video filenames.')
        poster = clip.with_suffix('.webp')
        catalog.append({
            'id': clip.stem,
            'src': writeAsset(clip.read_bytes(), 'film-' + clip.stem, '.mp4', output),
            'poster': writeAsset(poster.read_bytes(), 'poster-' + clip.stem, '.webp', output) if poster.exists() else ''
        })
    if not catalog:
        raise ValueError('Add at least one MP4 to home/videos/.')
    script = (source / 'home' / 'cinema.js').read_text(encoding='utf-8')
    script = script.replace('VIDEO-CATALOG', json.dumps(catalog, ensure_ascii=False))
    scriptUrl = writeAsset(script.encode('utf-8'), 'cinema', '.js', output)
    styleUrl = writeAsset((source / 'home' / 'cinema.css').read_bytes(), 'cinema', '.css', output)
    html = (source / 'index.html').read_text(encoding='utf-8')
    html = html.replace('CINEMA-STYLESHEET', styleUrl).replace('CINEMA-SCRIPT', scriptUrl).replace('CINEMA-POSTER', catalog[0]['poster'])
    (output / 'index.html').write_text(html, encoding='utf-8', newline='\n')
    for name in ('CNAME', 'robots.txt', '.nojekyll'):
        shutil.copy2(source / name, output / name)
    for folder in ('thesis', 'bangyeol', 'writing', 'project', 'competition', 'via', 'brief', 'yf-c1', 'yf-s', 'pillbox', 'silver-school', 'pavilion', 'walk', 'node'):
        if (source / folder).is_dir():
            shutil.copytree(source / folder, output / folder)
    print(json.dumps({'films': len(catalog), 'output': str(output)}, ensure_ascii=False))
    return catalog

def build(source, output):
    source, output = Path(source).resolve(), Path(output).resolve()
    if output == source or source in output.parents and output.name != 'site-dist':
        raise ValueError('Use a separate output directory or source/site-dist.')
    if output.exists() and any(output.iterdir()):
        raise ValueError('Output must be empty; use a new directory.')
    output.mkdir(parents=True, exist_ok=True)
    # Preserve immutable asset URLs referenced by previously cached HTML/JavaScript.
    for asset in sorted((source / 'home' / 'compat-assets').iterdir()):
        if not re.fullmatch(r'[a-z0-9-]+-[0-9a-f]{16}\.(webp|js|css)', asset.name):
            raise ValueError('Unexpected compatibility asset: ' + asset.name)
        target = output / 'assets' / asset.name
        target.parent.mkdir(parents=True, exist_ok=True)
        shutil.copy2(asset, target)
    if 'CINEMA-SCRIPT' in (source / 'index.html').read_text(encoding='utf-8'):
        return buildCinema(source, output)
    catalog = []
    for path in sorted((source / 'photos').rglob('*')):
        if path.suffix.lower() not in SUPPORTED or not path.is_file():
            continue
        with Image.open(path) as original:
            if getattr(original, 'is_animated', False):
                raise ValueError('Use a still photograph: ' + path.name)
            original.load()
            photo = ImageOps.exif_transpose(original)
            if photo.mode not in ('RGB', 'RGBA'):
                photo = photo.convert('RGBA' if 'transparency' in photo.info else 'RGB')
            catalog.append({
                'src': webImage(photo, 1440, 82, 'photo', output),
                'mobile': webImage(photo, 800, 78, 'photo-mobile', output),
                'preview': webImage(photo, 480, 68, 'photo-rear', output),
                'title': path.stem.replace('-', ' '), 'ratio': photo.width / photo.height
            })
    if not catalog:
        raise ValueError('Add at least one photograph to photos/.')
    objects = []
    for name in OBJECTS:
        with Image.open(source / 'home' / 'objects' / (name + '.webp')) as im:
            if im.mode != 'RGBA' or im.getchannel('A').getextrema() != (0, 255):
                raise ValueError('Object must retain transparency: ' + name)
            hashed = webImage(im, 560, 85, name, output)
            stable = 'assets/' + name + '.webp'
            shutil.copy2(output / hashed, output / stable)
            version = Path(hashed).stem.rsplit('-', 1)[-1]
            objects.append({'id': name, 'kind': 'key' if name.endswith('key') else 'petal',
                            'src': stable + '?v=' + version,
                            'ratio': im.width / im.height})
    script = '\n'.join((source / 'home' / name).read_text(encoding='utf-8') for name in ('motion.js', 'scan.js', 'page.js'))
    script = script.replace('PHOTO-CATALOG', json.dumps(catalog, ensure_ascii=False))
    script = script.replace('OBJECT-CATALOG', json.dumps(objects, ensure_ascii=False))
    scriptUrl = writeAsset(script.encode('utf-8'), 'scan', '.js', output)
    styleUrl = writeAsset((source / 'home' / 'scan.css').read_bytes(), 'scan', '.css', output)
    html = (source / 'index.html').read_text(encoding='utf-8')
    html = html.replace('SCAN-STYLESHEET', styleUrl).replace('SCAN-SCRIPT', scriptUrl)
    (output / 'index.html').write_text(html, encoding='utf-8', newline='\n')
    (output / 'photos.json').write_text(json.dumps(catalog, ensure_ascii=False, indent=2), encoding='utf-8', newline='\n')
    for name in ('CNAME', 'robots.txt', '.nojekyll'):
        shutil.copy2(source / name, output / name)
    for folder in ('thesis', 'bangyeol', 'writing', 'project', 'competition', 'via', 'brief', 'yf-c1', 'yf-s', 'pillbox', 'silver-school', 'pavilion', 'walk', 'node'):
        if (source / folder).is_dir():
            shutil.copytree(source / folder, output / folder)
    print(json.dumps({'photos': len(catalog), 'objects': len(OBJECTS), 'output': str(output)}, ensure_ascii=False))
    return catalog

# 임시로 공개하지 않는 폴더. 원본은 저장소에 그대로 있고, 이 목록에서 지우면 다시 공개된다.
CLOSED = ('thesis/deutsch', 'thesis/deutsch-day1', 'thesis/study-preview', 'via/budapest')
# VIA 메뉴 카드가 쓰는 사진은 남긴다
CLOSED_KEEP = ('via/budapest/images/parliament.jpg',)
CLOSED_PAGE = """<!doctype html>
<html lang="ko"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1">
<meta name="robots" content="noindex,nofollow"><title>잠시 닫았습니다</title>
<style>body{margin:0;min-height:100vh;display:grid;place-items:center;font:17px/1.6 -apple-system,"Apple SD Gothic Neo",sans-serif;color:#272727;background:#f4f4f2}</style>
</head><body><p>잠시 닫았습니다.</p></body></html>
"""

def closeFolders(output):
    kept = {name: (output / name).read_bytes() for name in CLOSED_KEEP if (output / name).is_file()}
    for folder in CLOSED:
        if (output / folder).is_dir():
            shutil.rmtree(output / folder)
    for name, data in kept.items():
        (output / name).parent.mkdir(parents=True, exist_ok=True)
        (output / name).write_bytes(data)

def writeClosedPages(output):
    for folder in CLOSED:
        (output / folder).mkdir(parents=True, exist_ok=True)
        (output / folder / 'index.html').write_text(CLOSED_PAGE, encoding='utf-8', newline='\n')

if __name__ == '__main__':
    parser = argparse.ArgumentParser()
    parser.add_argument('--source', type=Path, default=Path(__file__).resolve().parents[1])
    parser.add_argument('--output', type=Path, required=True)
    args = parser.parse_args()
    build(args.source, args.output)
    closeFolders(args.output)
    import runpy
    listing = runpy.run_path(str(args.source / "tools/build-link-list.py"))
    listing["build_link_list"](args.output, args.source / "list/template.html")
    writeClosedPages(args.output)
    print(json.dumps({'analytics': installAnalytics(args.source, args.output)}, ensure_ascii=False))
