"""VIA BUDAPEST illustration set v2 (2026-12-07).
Master: 「형태적으로 너무 따라한거 티나. 단순하게 삼각형, 원형, 다각형, 아까 만든 한점 미술관의
다각형 갯수를 2-5개로 줄여서 색은 이 팔레트 이용」 / v1: 「텍스트는 없어」.
- Only the palette comes from the three poster references. No split pages, cones, scallops, lettering.
- Each picture: one flat ground + 2 to 5 cut-paper shapes (triangle, circle/half circle, polygon),
  like the 한점 미술관 illustrations: slightly tilted, uneven quads, hand-cut edge wobble, paper grain.
Output: ../via/budapest/images/illust/*.svg (png rendered with headless Chrome).
"""
import os, math

OUT = os.path.join(os.path.dirname(__file__), "..", "via", "budapest", "images", "illust")
os.makedirs(OUT, exist_ok=True)
W, H = 800, 1000

# v3 palette (2026-12-07 master 「컬러팔레트를 이것들로해서 다시」): PIANO BAR oil painting + torn-paper collage book
C = dict(
    paper="#F6F1E9", cream="#F3E6C4", sage="#A9C4C0", wine="#9E1B22", black="#1E1B1A",
    lilac="#D9B8EE", red="#EE2A24", peach="#F3B79A", green="#1E7A45", cobalt="#2457D6",
    navy="#1B3A5C", sky="#8FB0DE", kraft="#B79A72", maroon="#4A1416", coral="#F2778A",
    taupe="#8E847B", mustard="#F2C46B",
)

# Colour version 2 (2026-12-07 master 「이걸로 버전 2 컬러 만들어봐」): Cold Woman poster (sky blue + pink),
# Lotta Nieminen poster (orange, mauve, cobalt, olive, lime, peach, warm grey ground), whelmed print (blue, lemon, black).
# Same keys so every picture keeps its shapes; run `python via-budapest-illust.py v2` -> illust/color-v2/.
import sys
if len(sys.argv) > 1 and sys.argv[1] == "v2":
    C = dict(
        paper="#E2E3D9", cream="#F7F3A0", sage="#33A6E0", wine="#F7C1DC", black="#141414",
        lilac="#C695B0", red="#F2633A", peach="#F3CBB2", green="#9A8D17", cobalt="#1C6DB2",
        navy="#1E4FD8", sky="#EEEAE3", kraft="#D9D59A", maroon="#1E4FD8", coral="#F7C1DC",
        taupe="#C4C5C3", mustard="#E5E80A",
    )
    OUT = os.path.join(OUT, "color-v2")
    os.makedirs(OUT, exist_ok=True)

# Versions 4 and 5 (2026-12-07 master 「아니 그래픽 원리는 한점 미술관으로, 1-4개 도형으로」):
# same cut-paper shapes, only the palette changes. v4 = Mind Cleanser bottle + Fete de la Science flask,
# v5 = Doss & Friends + Good Room flyer. `python via-budapest-illust.py v4|v5` -> illust/v4|v5/.
if len(sys.argv) > 1 and sys.argv[1] == "v4":
    C = dict(
        paper="#E6E6E1", cream="#ECF57A", sage="#AAB1EC", wine="#1E7A3F", black="#AAB1EC",
        lilac="#ECF57A", red="#2A2A2A", peach="#2BCF5F", green="#2BCF5F", cobalt="#3B7FE6",
        navy="#3B7FE6", sky="#3B7FE6", maroon="#1E7A3F", coral="#1E7A3F", mustard="#2BCF5F",
        ny1="#ECF57A", ny2="#2BCF5F", ny3="#3B7FE6", ny4="#AAB1EC",
    )
    OUT = os.path.join(OUT, "v4")
    os.makedirs(OUT, exist_ok=True)
if len(sys.argv) > 1 and sys.argv[1] == "v5":
    C = dict(
        paper="#F7A3C9", cream="#B4B1BD", sage="#F49A4B", wine="#3BB679", black="#F49A4B",
        lilac="#3BB679", red="#F5244E", peach="#F5244E", green="#B4B1BD", cobalt="#141414",
        navy="#141414", sky="#141414", maroon="#141414", coral="#F49A4B", mustard="#F5244E",
        ny1="#F5244E", ny2="#F7A3C9", ny3="#F49A4B", ny4="#3BB679",
    )
    OUT = os.path.join(OUT, "v5")
    os.makedirs(OUT, exist_ok=True)
# Version 6 (2026-12-07 master 「이거 컬러 파레트로 다시」): habit tracker app pastels + Strelka Late Summer Jam poster.
if len(sys.argv) > 1 and sys.argv[1] == "v6":
    C = dict(
        paper="#F8E6CE", cream="#FBBE14", sage="#C4E6FB", wine="#F2702E", black="#141414",
        lilac="#B3AEE6", red="#F2702E", peach="#F9C6EA", green="#EEF51E", cobalt="#16B07A",
        navy="#141414", sky="#141414", maroon="#D84FC0", coral="#F2702E", mustard="#BF8B45",
        ny1="#EEF51E", ny2="#A0FCF8", ny3="#FBBE14", ny4="#141414",
    )
    OUT = os.path.join(OUT, "v6")
    os.makedirs(OUT, exist_ok=True)

def defs(seed):
    return f'''<defs>
<filter id="cut" x="-5%" y="-5%" width="110%" height="110%">
  <feTurbulence type="fractalNoise" baseFrequency="0.012" numOctaves="2" seed="{seed}" result="w"/>
  <feDisplacementMap in="SourceGraphic" in2="w" scale="9" xChannelSelector="R" yChannelSelector="G"/>
</filter>
<filter id="grain"><feTurbulence type="fractalNoise" baseFrequency="0.8" numOctaves="2" seed="{seed+11}"/>
  <feColorMatrix type="matrix" values="0 0 0 0 0.14  0 0 0 0 0.12  0 0 0 0 0.12  0 0 0 0.5 -0.2"/></filter>
</defs>'''

def svg(name, shapes, bg, seed):
    body = f'<g filter="url(#cut)">{"".join(shapes)}</g>'
    s = (f'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 {W} {H}" width="{W}" height="{H}">'
         f'{defs(seed)}<rect width="{W}" height="{H}" fill="{bg}"/>{body}'
         f'<rect width="{W}" height="{H}" filter="url(#grain)" opacity="0.3" style="mix-blend-mode:multiply"/></svg>')
    with open(os.path.join(OUT, name + ".svg"), "w", encoding="utf-8") as f:
        f.write(s)
    assert 1 <= len(shapes) <= 4, name

def poly(pts, fill):
    return f'<polygon points="{" ".join(f"{x:.1f},{y:.1f}" for x, y in pts)}" fill="{fill}"/>'

def circle(cx, cy, r, fill):
    return f'<circle cx="{cx}" cy="{cy}" r="{r}" fill="{fill}"/>'

def half(cx, cy, r, fill, rot=0):
    """Half circle, flat side down before rotation."""
    return (f'<path d="M{cx-r} {cy} A{r} {r} 0 0 1 {cx+r} {cy} Z" fill="{fill}" '
            f'transform="rotate({rot} {cx} {cy})"/>')

def ngon(cx, cy, r, n, fill, rot=0):
    a0 = math.radians(rot)
    return poly([(cx + r * math.cos(a0 + 2 * math.pi * k / n), cy + r * math.sin(a0 + 2 * math.pi * k / n)) for k in range(n)], fill)

# 1 Buda / Pest: hill triangle, river sliver, flat Pest
def hero():
    svg("01-hero-buda-pest", [
        poly([(90, 760), (300, 170), (420, 780)], C["wine"]),
        poly([(400, 820), (470, 150), (520, 160), (470, 830)], C["sky"]),
        poly([(500, 560), (730, 520), (720, 800), (515, 830)], C["cream"]),
    ], C["sage"], 3)

# 2 Széchenyi: dome half circle over a tilted pool, steam circle
def szechenyi():
    svg("02-szechenyi-furdo", [
        half(400, 460, 190, C["mustard"], -4),
        poly([(110, 520), (700, 490), (680, 800), (130, 830)], C["cobalt"]),
        circle(600, 250, 62, C["coral"]),
    ], C["paper"], 9)

# 3 Parliament: dome, long body, spire
def parliament():
    svg("03-orszaghaz", [
        poly([(80, 600), (720, 580), (705, 760), (95, 770)], C["green"]),
        half(400, 590, 150, C["navy"], 2),
        poly([(385, 445), (402, 250), (425, 447)], C["red"]),
    ], C["lilac"], 14)

# 4 Chain Bridge: two towers and one deck
def chain_bridge():
    svg("04-lanchid", [
        poly([(170, 280), (290, 270), (300, 800), (180, 810)], C["cream"]),
        poly([(500, 260), (615, 275), (610, 805), (495, 795)], C["cream"]),
        poly([(40, 560), (760, 500), (765, 545), (45, 610)], C["red"]),
    ], C["cobalt"], 21)

# 5 Rudas: octagon pool and the dome light
def rudas():
    svg("05-rudas", [
        ngon(400, 520, 280, 8, C["navy"], 22.5),
        circle(420, 500, 70, C["mustard"]),
    ], C["peach"], 27)

# 6 Szimpla: five mismatched pieces stacked
def szimpla():
    svg("06-szimpla-kert", [
        poly([(120, 220), (380, 200), (370, 420), (130, 440)], C["lilac"]),
        poly([(430, 180), (690, 240), (640, 470)], C["red"]),
        circle(250, 620, 120, C["green"]),
        poly([(420, 520), (690, 500), (700, 800), (440, 820)], C["cobalt"]),
    ], C["black"], 33)

# 7 Tram 2: long car on the river edge, sun
def tram2():
    svg("07-villamos-2", [
        poly([(70, 500), (720, 470), (730, 640), (80, 660)], C["mustard"]),
        poly([(40, 700), (770, 680), (775, 740), (45, 760)], C["cobalt"]),
        circle(560, 260, 90, C["coral"]),
    ], C["paper"], 39)

# 8 New Year: four shards from one point, one light
def new_year():
    cx, cy = 400, 540
    svg("08-boldog-uj-evet", [
        poly([(cx, cy), (150, 170), (290, 140)], C.get("ny1", C["red"])),
        poly([(cx, cy), (560, 120), (690, 230)], C.get("ny2", C["mustard"])),
        poly([(cx, cy), (720, 700), (600, 860)], C.get("ny3", C["sky"])),
        poly([(cx, cy), (200, 880), (90, 690)], C.get("ny4", C["green"])),
    ], C["maroon"], 45)

# Version 7 (2026-12-07 master 「이 컬러 팔레트로 버전 7. 한점 미술관 원리 이용해서 지오메트리는 완전다시」):
# Pinterest swatch board palette, all-new compositions, still 1 to 4 cut-paper shapes.
if len(sys.argv) > 1 and sys.argv[1] == "v7":
    P = dict(
        blush="#EFD9CE", cream="#E9E0D0", lav="#EBD5E8", pinkpale="#F0CED8", grey="#E3E3E5",
        orange="#D4471A", redor="#F4502E", olive="#84A350", cobalt="#0626F0", blue="#0A12E0",
        lemon="#E8E351", magenta="#B52680", fuchsia="#F23CB8", hotpink="#E0559A", orchid="#E0AACF",
        sand="#E0A96A", ochre="#BE6E26", forest="#4B5249", green="#2C9A2E", salmon="#F0BFB2",
        mauve="#977890", taupe="#C8AC96",
    )
    OUT = os.path.join(os.path.dirname(OUT) if OUT.endswith(("v4", "v5", "v6", "color-v2")) else OUT, "v7")
    os.makedirs(OUT, exist_ok=True)

    def v7_hero():  # Buda hill circle, river sliver, Pest block
        svg("01-hero-buda-pest", [
            circle(230, 400, 240, P["olive"]),
            poly([(520, 70), (565, 75), (430, 940), (385, 935)], P["cobalt"]),
            poly([(510, 560), (760, 540), (770, 900), (525, 920)], P["redor"]),
        ], P["blush"], 51)

    def v7_szechenyi():  # pool bowl, steam ball, chess board
        svg("02-szechenyi-furdo", [
            half(360, 620, 300, P["cobalt"], 172),
            circle(640, 200, 150, P["hotpink"]),
            poly([(120, 160), (300, 120), (330, 300), (150, 340)], P["forest"]),
        ], P["lemon"], 57)

    def v7_parliament():  # house body, gable, dome dot
        svg("03-orszaghaz", [
            poly([(60, 540), (740, 515), (748, 720), (68, 745)], P["cobalt"]),
            poly([(360, 535), (418, 110), (470, 530)], P["redor"]),
            circle(170, 330, 85, P["lemon"]),
        ], P["cream"], 63)

    def v7_chain_bridge():  # two chain sags under one deck
        svg("04-lanchid", [
            half(230, 490, 175, P["fuchsia"], 180),
            half(570, 480, 175, P["orchid"], 180),
            poly([(40, 470), (760, 450), (762, 492), (42, 512)], P["lemon"]),
        ], P["forest"], 69)

    def v7_rudas():  # dome, oculus light, pool strip
        svg("05-rudas", [
            circle(400, 470, 250, P["sand"]),
            circle(400, 380, 48, P["lemon"]),
            poly([(170, 760), (630, 745), (635, 840), (175, 855)], P["salmon"]),
        ], P["magenta"], 75)

    def v7_szimpla():  # four mismatched pieces in one heap
        svg("06-szimpla-kert", [
            poly([(150, 330), (520, 290), (560, 640), (190, 690)], P["green"]),
            circle(560, 330, 130, P["fuchsia"]),
            poly([(300, 560), (640, 820), (220, 880)], P["cobalt"]),
            poly([(590, 600), (700, 590), (710, 700), (600, 710)], P["redor"]),
        ], P["grey"], 81)

    def v7_tram2():  # yellow car, two wheels, river
        svg("07-villamos-2", [
            poly([(90, 400), (710, 380), (715, 560), (95, 580)], P["lemon"]),
            circle(240, 600, 44, P["forest"]),
            circle(560, 590, 44, P["forest"]),
            poly([(0, 760), (800, 735), (800, 820), (0, 845)], P["blue"]),
        ], P["pinkpale"], 87)

    def v7_new_year():  # one burst, one spark, one ember, one shard
        svg("08-boldog-uj-evet", [
            circle(430, 370, 210, P["fuchsia"]),
            poly([(140, 840), (250, 560), (330, 850)], P["lemon"]),
            circle(650, 770, 62, P["sand"]),
            poly([(560, 600), (720, 540), (660, 680)], P["orchid"]),
        ], P["blue"], 93)

    for fn in (v7_hero, v7_szechenyi, v7_parliament, v7_chain_bridge, v7_rudas, v7_szimpla, v7_tram2, v7_new_year):
        fn()
    print("ok", OUT)
    sys.exit(0)

for fn in (hero, szechenyi, parliament, chain_bridge, rudas, szimpla, tram2, new_year):
    fn()
print("ok", OUT)
