"""VIA BUDAPEST design 2 (2026-12-07 master 「7. 이걸로 다시 그럼 색채 구성해서 부다페스트2 디자인해봐」 / 「budapest2」).
Same app and data as via/budapest/index.html, recoloured with the illustration v7 palette and
cut-paper illustrations. Output: via/budapest2/index.html. Images stay in via/budapest/images/.
"""
from pathlib import Path

ROOT = Path(__file__).resolve().parents[1]
src = (ROOT / "via/budapest/index.html").read_text(encoding="utf-8")
out_dir = ROOT / "via/budapest2"
out_dir.mkdir(exist_ok=True)

s = src
# Photos live in the first app's folder.
for a, b in [("src=\"images/'", "src=\"../budapest/images/'"), ("'images/bg/'", "'../budapest/images/bg/'"),
             ("url(images/'", "url(../budapest/images/'"), ("'url(images/'", "'url(../budapest/images/'")]:
    s = s.replace(a, b)
assert "images/" not in s.replace("../budapest/images/", ""), "unrewritten image path"

ILL = "../budapest/images/illust/v7/"

# Backdrop: cobalt ground with cut-paper shapes kept to the edges so the quote stays readable.
BACKDROP = """<svg class="d2-shapes" viewBox="0 0 1200 640" preserveAspectRatio="xMidYMid slice" aria-hidden="true">
<defs><filter id="d2cut" x="-5%" y="-5%" width="110%" height="110%"><feTurbulence type="fractalNoise" baseFrequency="0.012" numOctaves="2" seed="7" result="w"/><feDisplacementMap in="SourceGraphic" in2="w" scale="8" xChannelSelector="R" yChannelSelector="G"/></filter></defs>
<g filter="url(#d2cut)">
<circle cx="1110" cy="430" r="230" fill="#E8E351"/>
<polygon points="-40,640 150,300 300,660" fill="#F23CB8"/>
<polygon points="930,40 1010,30 1018,120 938,130" fill="#F4502E"/>
<circle cx="90" cy="150" r="46" fill="#84A350"/>
</g></svg>"""

CSS = """<style id="design2">
/* VIA BUDAPEST design 2: illustration v7 palette */
:root{--d2-cobalt:#0626F0;--d2-lemon:#E8E351;--d2-fuchsia:#F23CB8;--d2-red:#F4502E;--d2-olive:#84A350;
 --d2-forest:#4B5249;--d2-cream:#E9E0D0;--d2-blush:#EFD9CE;--d2-pink:#F0CED8;--d2-ink:#1C1B1A;--d2-magenta:#B52680}
html:not([data-theme=dark]){--mo-bg:var(--d2-cream);--bb:var(--d2-cream);--accent:var(--d2-cobalt);--blue-soft:var(--d2-blush)}
html[data-theme=dark]{--mo-bg:#22251F;--bb:#22251F;--accent:#8FA0FF}
.ph-backdrop{background:var(--d2-cobalt)!important}
.ph-backdrop img{display:none!important}
.ph-backdrop::after{display:none!important}
.ph-backdrop .d2-shapes{position:absolute;inset:0;width:100%;height:100%;display:block}
#ph-top{background:var(--d2-cobalt)!important}
html.ph-on{background:var(--d2-cobalt)!important}
.ph-quote{text-shadow:none!important}
.ph-sheet{box-shadow:none!important}
.ph-sheet-h{color:var(--d2-ink)}
html[data-theme=dark] .ph-sheet-h{color:#F2F2F2}
.trip-summary{background:var(--d2-cobalt)!important;color:#fff!important}
.trip-summary small,.trip-summary p,.trip-summary h2{color:#fff!important}
.trip-summary small,.trip-summary p{opacity:.82}
.sf-tile{background:var(--d2-pink)!important;color:var(--d2-ink)!important;box-shadow:none!important}
.sf-tile.lime{background:var(--d2-lemon)!important}
.sf-tile.sage{background:var(--d2-olive)!important}
.reminder-fold,.research-group{background:var(--d2-blush)!important;color:var(--d2-ink)}
html[data-theme=dark] .reminder-fold,html[data-theme=dark] .research-group{background:#2E322B!important;color:#F2F2F2}
.pill{box-shadow:none!important}
.ph-sheet .pill,.pills .pill{background:rgba(255,255,255,.72);color:var(--d2-ink)}
.pill[aria-pressed=true],.ph-sheet .pill[aria-pressed=true],.pills .pill[aria-pressed=true]{background:var(--d2-red)!important;color:#fff!important}
nav.tabs{background:rgba(75,82,73,.78)!important}
nav.tabs button{color:#fff!important}
nav.tabs button[aria-selected=true]{background:var(--d2-lemon)!important;color:var(--d2-ink)!important}
.is-body{background:var(--d2-forest)!important}
.d2-banner{display:block;width:100%;max-width:520px;aspect-ratio:8/5;object-fit:cover;object-position:center 60%;border-radius:28px;margin:0 auto 18px}
</style>"""

s = s.replace("</head>", CSS + "</head>", 1)
OLD_BD = "bd.innerHTML='<img alt=\"\"><img alt=\"\">'"
assert OLD_BD in s, "backdrop builder not found"
s = s.replace(OLD_BD, "bd.innerHTML='<img alt=\"\"><img alt=\"\">" + BACKDROP.replace(chr(10), "") + "'", 1)

# Illustration banners at the top of the reading and notes panels.
for pid, img, alt in [("read-panel", "03-orszaghaz.svg", "국회의사당 종이 오리기 그림"),
                      ("notes-panel", "06-szimpla-kert.svg", "심플라 케르트 종이 오리기 그림")]:
    k = s.index(f'id="{pid}"')
    k = s.index(">", k) + 1
    s = s[:k] + f'<img class="d2-banner" src="{ILL}{img}" alt="{alt}">' + s[k:]

s = s.replace("<title>", "<title>디자인 2 · ", 1)
(out_dir / "index.html").write_text(s, encoding="utf-8")
print("Built", out_dir / "index.html", len(s))
