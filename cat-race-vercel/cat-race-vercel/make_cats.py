# Generates cats/1.svg ... cats/1000.svg  (every cat is different, seeded by its number)
import os, random
from xml.dom import minidom
os.makedirs('cats', exist_ok=True)
FUR=[('#f4a259','#c9772b'),('#a7adb5','#737a83'),('#3d3b47','#24222b'),('#f6f0e4','#d8cfbb'),('#dba46a','#a8723a'),
     ('#7b5b46','#523827'),('#ecd0a8','#c9a273'),('#b9b3da','#8d86b8'),('#ffd77a','#e3a92f'),('#6f7d8c','#485461')]
BG=['#ffe3e3','#e3f2ff','#e6ffe3','#fff4d6','#f1e3ff','#ffe9f3','#dcfaf4','#fff0e0']
EYE=['#3fae49','#f2b705','#2f8fe0','#8bc34a','#ff8f00','#1fb5c9','#a24bc2']
ACC=['#ff5d8f','#ffb703','#4cc9f0','#8ac926','#b388ff']
NOSE=['#ff8fa3','#e07a8f','#c86b7a','#4a3b47']
INK='#2b2433'
def hx(c,f):
    c=c.lstrip('#'); v=[int(c[i:i+2],16) for i in (0,2,4)]
    return '#%02x%02x%02x'%tuple(max(0,min(255,int(x*f))) for x in v)
def mir(x): return 200-x

def cat(n):
    R=random.Random(n*7919+17)
    fur,dark=R.choice(FUR); f=R.uniform(.93,1.07); fur,dark=hx(fur,f),hx(dark,f)
    bg=R.choice(BG); eye=R.choice(EYE); acc=R.choice(ACC); nose=R.choice(NOSE)
    pat=R.choice(['plain','tabby','tabby','patch','tux','spots','mask'])
    es=R.choice(['round','round','almond','happy','sleepy','wide'])
    ac=R.choice(['none','none','bow','party','glasses','bowtie','scarf','flower','crown'])
    tilt=R.uniform(-6,6); hw=R.uniform(58,66); hh=R.uniform(50,56); t=R.randint(24,38)
    o=[]
    o.append(f'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 200 200" width="200" height="200"><title>Cat #{n}</title>')
    o.append(f'<defs><clipPath id="h"><ellipse cx="100" cy="108" rx="{hw:.1f}" ry="{hh:.1f}"/></clipPath></defs>')
    o.append(f'<rect width="200" height="200" fill="{bg}"/>')
    o.append(f'<ellipse cx="100" cy="192" rx="66" ry="46" fill="{fur}"/><ellipse cx="100" cy="192" rx="66" ry="46" fill="none" stroke="{dark}" stroke-width="3"/>')
    o.append(f'<g transform="rotate({tilt:.1f} 100 150)">')
    for s in (0,1):
        P=lambda x:(mir(x) if s else x)
        o.append(f'<polygon points="{P(38)},92 {P(48)},{t} {P(90)},60" fill="{fur}" stroke="{dark}" stroke-width="3" stroke-linejoin="round"/>')
        o.append(f'<polygon points="{P(47)},82 {P(52)},{t+16} {P(78)},64" fill="#ffb3c1"/>')
    o.append(f'<ellipse cx="100" cy="108" rx="{hw:.1f}" ry="{hh:.1f}" fill="{fur}"/>')
    o.append('<g clip-path="url(#h)">')
    if pat=='tabby':
        for d in ('M100 52L100 78','M86 54L90 76','M114 54L110 76','M30 106L56 112','M30 122L58 120','M170 106L144 112','M170 122L142 120'):
            o.append(f'<path d="{d}" stroke="{dark}" stroke-width="5" stroke-linecap="round" fill="none"/>')
    elif pat=='patch':
        cx=R.choice((70,130)); o.append(f'<circle cx="{cx}" cy="92" r="28" fill="{dark}"/>')
    elif pat=='tux':
        o.append('<polygon points="100,50 86,112 114,112" fill="#fff"/><ellipse cx="100" cy="140" rx="36" ry="26" fill="#fff"/>')
    elif pat=='spots':
        for _ in range(R.randint(4,7)):
            o.append(f'<circle cx="{R.randint(52,148)}" cy="{R.randint(62,150)}" r="{R.randint(5,10)}" fill="{dark}" opacity=".5"/>')
    elif pat=='mask':
        o.append(f'<ellipse cx="100" cy="116" rx="40" ry="32" fill="{dark}" opacity=".5"/>')
    o.append('<ellipse cx="100" cy="130" rx="23" ry="15" fill="#fff" opacity=".4"/></g>')
    o.append(f'<ellipse cx="100" cy="108" rx="{hw:.1f}" ry="{hh:.1f}" fill="none" stroke="{dark}" stroke-width="3"/>')
    if R.random()<.5:
        o.append('<circle cx="56" cy="124" r="7" fill="#ff8fa3" opacity=".4"/><circle cx="144" cy="124" r="7" fill="#ff8fa3" opacity=".4"/>')
    for ex in (74,126):
        L=ex<100
        if es=='round':
            o.append(f'<circle cx="{ex}" cy="104" r="10" fill="{eye}"/><ellipse cx="{ex}" cy="104" rx="4" ry="8" fill="#111"/><circle cx="{ex+3}" cy="100" r="2.6" fill="#fff"/>')
        elif es=='almond':
            o.append(f'<ellipse cx="{ex}" cy="104" rx="12" ry="7.5" fill="{eye}"/><ellipse cx="{ex}" cy="104" rx="2.6" ry="7.5" fill="#111"/><circle cx="{ex+3}" cy="101" r="2" fill="#fff"/>')
        elif es=='wide':
            o.append(f'<circle cx="{ex}" cy="104" r="12" fill="{eye}"/><circle cx="{ex}" cy="104" r="7" fill="#111"/><circle cx="{ex+3}" cy="100" r="3" fill="#fff"/>')
        elif es=='happy':
            o.append(f'<path d="M{ex-10} 107Q{ex} 93 {ex+10} 107" stroke="{INK}" stroke-width="4.5" stroke-linecap="round" fill="none"/>')
        else:
            o.append(f'<ellipse cx="{ex}" cy="104" rx="11" ry="9" fill="{eye}"/><ellipse cx="{ex}" cy="105" rx="3" ry="7" fill="#111"/>'
                     f'<path d="M{ex-13} 104A13 13 0 0 1 {ex+13} 104Z" fill="{fur}"/><path d="M{ex-12} 104H{ex+12}" stroke="{INK}" stroke-width="3" stroke-linecap="round"/>')
    if R.random()<.2: o.append('<ellipse cx="100" cy="141" rx="4.5" ry="6" fill="#ff7a90"/>')
    o.append(f'<path d="M94 120Q100 118 106 120Q103 127 100 128Q97 127 94 120Z" fill="{nose}"/>')
    o.append(f'<path d="M100 128Q100 135 93 137M100 128Q100 135 107 137" stroke="{INK}" stroke-width="2.4" stroke-linecap="round" fill="none"/>')
    for sd in (-1,1):
        for i in range(3):
            L=R.randint(24,34); y=126+i*5
            o.append(f'<line x1="{100+sd*26}" y1="{y}" x2="{100+sd*(26+L)}" y2="{y+(i-1)*7}" stroke="{INK}" stroke-opacity=".55" stroke-width="1.5" stroke-linecap="round"/>')
    if ac=='bow':
        o.append(f'<path d="M60 48L42 38V58ZM60 48L78 38V58Z" fill="{acc}" stroke="{INK}" stroke-width="1.5" stroke-linejoin="round"/><circle cx="60" cy="48" r="5" fill="{acc}" stroke="{INK}" stroke-width="1.5"/>')
    elif ac=='party':
        o.append(f'<polygon points="84,60 100,10 116,60" fill="{acc}" stroke="{INK}" stroke-width="2" stroke-linejoin="round"/><path d="M90 42H110M87 52H113" stroke="#fff" stroke-width="3"/><circle cx="100" cy="10" r="5" fill="#fff" stroke="{INK}" stroke-width="1.5"/>')
    elif ac=='glasses':
        o.append(f'<circle cx="74" cy="104" r="16" fill="#fff" fill-opacity=".2" stroke="{INK}" stroke-width="3"/><circle cx="126" cy="104" r="16" fill="#fff" fill-opacity=".2" stroke="{INK}" stroke-width="3"/><path d="M90 102Q100 96 110 102" stroke="{INK}" stroke-width="3" fill="none"/>')
    elif ac=='flower':
        o.append('<g transform="translate(148 52)">'+''.join(f'<circle cx="{dx}" cy="{dy}" r="6" fill="{acc}" stroke="{INK}" stroke-width="1"/>' for dx,dy in ((0,-8),(8,-2),(5,7),(-5,7),(-8,-2)))+'<circle r="4.5" fill="#ffd23f" stroke="#c99a00" stroke-width="1"/></g>')
    elif ac=='crown':
        o.append('<polygon points="76,62 78,34 91,48 100,28 109,48 122,34 124,62" fill="#ffd23f" stroke="#c99a00" stroke-width="2.5" stroke-linejoin="round"/>')
    o.append('</g>')
    if ac=='bowtie':
        o.append(f'<path d="M100 168L78 155V181ZM100 168L122 155V181Z" fill="{acc}" stroke="{INK}" stroke-width="2" stroke-linejoin="round"/><circle cx="100" cy="168" r="6" fill="{acc}" stroke="{INK}" stroke-width="2"/>')
    elif ac=='scarf':
        o.append(f'<rect x="52" y="154" width="96" height="16" rx="8" fill="{acc}" stroke="{INK}" stroke-width="2"/><rect x="116" y="162" width="18" height="30" rx="5" fill="{acc}" stroke="{INK}" stroke-width="2"/>')
    w=22+9*len(str(n))
    o.append(f'<rect x="8" y="8" width="{w}" height="24" rx="12" fill="#fff" stroke="{INK}" stroke-width="2"/><text x="{8+w/2}" y="25" text-anchor="middle" font-family="Arial,sans-serif" font-weight="700" font-size="14" fill="{INK}">#{n}</text></svg>')
    return ''.join(o)

for n in range(1,1001):
    s=cat(n); minidom.parseString(s)
    open(f'cats/{n}.svg','w').write(s)
print('done', len(os.listdir('cats')))
