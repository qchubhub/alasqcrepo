// Build step. 1) makes a picture for any cat number that has none yet  2) reads cats.csv  3) writes the catalog the game uses
const fs = require('fs'); fs.mkdirSync('public/cats', { recursive: true });
const FUR=[['#f4a259','#c9772b'],['#a7adb5','#737a83'],['#3d3b47','#24222b'],['#f6f0e4','#d8cfbb'],['#dba46a','#a8723a'],['#7b5b46','#523827'],['#ecd0a8','#c9a273'],['#b9b3da','#8d86b8'],['#ffd77a','#e3a92f'],['#6f7d8c','#485461']];
const BG=['#ffe3e3','#e3f2ff','#e6ffe3','#fff4d6','#f1e3ff','#ffe9f3','#dcfaf4','#fff0e0'];
const EYE=['#3fae49','#f2b705','#2f8fe0','#8bc34a','#ff8f00','#1fb5c9','#a24bc2'];
const ACC=['#ff5d8f','#ffb703','#4cc9f0','#8ac926','#b388ff'], NOSE=['#ff8fa3','#e07a8f','#c86b7a','#4a3b47'], INK='#2b2433';
const hx=(c,f)=>'#'+[1,3,5].map(i=>Math.max(0,Math.min(255,Math.floor(parseInt(c.slice(i,i+2),16)*f))).toString(16).padStart(2,'0')).join('');
function rng(seed){let s=seed>>>0;return()=>{s=(s+0x6D2B79F5)>>>0;let t=s;t=Math.imul(t^t>>>15,t|1);t^=t+Math.imul(t^t>>>7,t|61);return((t^t>>>14)>>>0)/4294967296;};}
function cat(n){
  const r=rng(n*7919+17), ch=a=>a[Math.floor(r()*a.length)], un=(a,b)=>a+r()*(b-a), ri=(a,b)=>a+Math.floor(r()*(b-a+1)); for(let i=0;i<8;i++) r();
  let [fur,dark]=ch(FUR); const f=un(.93,1.07); fur=hx(fur,f); dark=hx(dark,f);
  const bg=ch(BG), eye=ch(EYE), acc=ch(ACC), nose=ch(NOSE);
  const pat=ch(['plain','tabby','tabby','patch','tux','spots','mask']), es=ch(['round','round','almond','happy','sleepy','wide']);
  const ac=ch(['none','none','bow','party','glasses','bowtie','scarf','flower','crown']);
  const tilt=un(-6,6), hw=un(58,66), hh=un(50,56), t=ri(24,38), o=[];
  o.push(`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 200 200" width="200" height="200"><title>Cat #${n}</title>`);
  o.push(`<defs><clipPath id="h"><ellipse cx="100" cy="108" rx="${hw.toFixed(1)}" ry="${hh.toFixed(1)}"/></clipPath></defs><rect width="200" height="200" fill="${bg}"/>`);
  o.push(`<ellipse cx="100" cy="192" rx="66" ry="46" fill="${fur}"/><ellipse cx="100" cy="192" rx="66" ry="46" fill="none" stroke="${dark}" stroke-width="3"/>`);
  o.push(`<g transform="rotate(${tilt.toFixed(1)} 100 150)">`);
  for(const s of [0,1]){const P=x=>s?200-x:x;
    o.push(`<polygon points="${P(38)},92 ${P(48)},${t} ${P(90)},60" fill="${fur}" stroke="${dark}" stroke-width="3" stroke-linejoin="round"/><polygon points="${P(47)},82 ${P(52)},${t+16} ${P(78)},64" fill="#ffb3c1"/>`);}
  o.push(`<ellipse cx="100" cy="108" rx="${hw.toFixed(1)}" ry="${hh.toFixed(1)}" fill="${fur}"/><g clip-path="url(#h)">`);
  if(pat==='tabby') for(const d of ['M100 52L100 78','M86 54L90 76','M114 54L110 76','M30 106L56 112','M30 122L58 120','M170 106L144 112','M170 122L142 120']) o.push(`<path d="${d}" stroke="${dark}" stroke-width="5" stroke-linecap="round" fill="none"/>`);
  else if(pat==='patch') o.push(`<circle cx="${ch([70,130])}" cy="92" r="28" fill="${dark}"/>`);
  else if(pat==='tux') o.push('<polygon points="100,50 86,112 114,112" fill="#fff"/><ellipse cx="100" cy="140" rx="36" ry="26" fill="#fff"/>');
  else if(pat==='spots') for(let i=ri(4,7);i>0;i--) o.push(`<circle cx="${ri(52,148)}" cy="${ri(62,150)}" r="${ri(5,10)}" fill="${dark}" opacity=".5"/>`);
  else if(pat==='mask') o.push(`<ellipse cx="100" cy="116" rx="40" ry="32" fill="${dark}" opacity=".5"/>`);
  o.push('<ellipse cx="100" cy="130" rx="23" ry="15" fill="#fff" opacity=".4"/></g>');
  o.push(`<ellipse cx="100" cy="108" rx="${hw.toFixed(1)}" ry="${hh.toFixed(1)}" fill="none" stroke="${dark}" stroke-width="3"/>`);
  if(r()<.5) o.push('<circle cx="56" cy="124" r="7" fill="#ff8fa3" opacity=".4"/><circle cx="144" cy="124" r="7" fill="#ff8fa3" opacity=".4"/>');
  for(const ex of [74,126]){
    if(es==='round') o.push(`<circle cx="${ex}" cy="104" r="10" fill="${eye}"/><ellipse cx="${ex}" cy="104" rx="4" ry="8" fill="#111"/><circle cx="${ex+3}" cy="100" r="2.6" fill="#fff"/>`);
    else if(es==='almond') o.push(`<ellipse cx="${ex}" cy="104" rx="12" ry="7.5" fill="${eye}"/><ellipse cx="${ex}" cy="104" rx="2.6" ry="7.5" fill="#111"/><circle cx="${ex+3}" cy="101" r="2" fill="#fff"/>`);
    else if(es==='wide') o.push(`<circle cx="${ex}" cy="104" r="12" fill="${eye}"/><circle cx="${ex}" cy="104" r="7" fill="#111"/><circle cx="${ex+3}" cy="100" r="3" fill="#fff"/>`);
    else if(es==='happy') o.push(`<path d="M${ex-10} 107Q${ex} 93 ${ex+10} 107" stroke="${INK}" stroke-width="4.5" stroke-linecap="round" fill="none"/>`);
    else o.push(`<ellipse cx="${ex}" cy="104" rx="11" ry="9" fill="${eye}"/><ellipse cx="${ex}" cy="105" rx="3" ry="7" fill="#111"/><path d="M${ex-13} 104A13 13 0 0 1 ${ex+13} 104Z" fill="${fur}"/><path d="M${ex-12} 104H${ex+12}" stroke="${INK}" stroke-width="3" stroke-linecap="round"/>`);
  }
  if(r()<.2) o.push('<ellipse cx="100" cy="141" rx="4.5" ry="6" fill="#ff7a90"/>');
  o.push(`<path d="M94 120Q100 118 106 120Q103 127 100 128Q97 127 94 120Z" fill="${nose}"/><path d="M100 128Q100 135 93 137M100 128Q100 135 107 137" stroke="${INK}" stroke-width="2.4" stroke-linecap="round" fill="none"/>`);
  for(const sd of [-1,1]) for(let i=0;i<3;i++){const L=ri(24,34),y=126+i*5; o.push(`<line x1="${100+sd*26}" y1="${y}" x2="${100+sd*(26+L)}" y2="${y+(i-1)*7}" stroke="${INK}" stroke-opacity=".55" stroke-width="1.5" stroke-linecap="round"/>`);}
  if(ac==='bow') o.push(`<path d="M60 48L42 38V58ZM60 48L78 38V58Z" fill="${acc}" stroke="${INK}" stroke-width="1.5" stroke-linejoin="round"/><circle cx="60" cy="48" r="5" fill="${acc}" stroke="${INK}" stroke-width="1.5"/>`);
  else if(ac==='party') o.push(`<polygon points="84,60 100,10 116,60" fill="${acc}" stroke="${INK}" stroke-width="2" stroke-linejoin="round"/><path d="M90 42H110M87 52H113" stroke="#fff" stroke-width="3"/><circle cx="100" cy="10" r="5" fill="#fff" stroke="${INK}" stroke-width="1.5"/>`);
  else if(ac==='glasses') o.push(`<circle cx="74" cy="104" r="16" fill="#fff" fill-opacity=".2" stroke="${INK}" stroke-width="3"/><circle cx="126" cy="104" r="16" fill="#fff" fill-opacity=".2" stroke="${INK}" stroke-width="3"/><path d="M90 102Q100 96 110 102" stroke="${INK}" stroke-width="3" fill="none"/>`);
  else if(ac==='flower') o.push('<g transform="translate(148 52)">'+[[0,-8],[8,-2],[5,7],[-5,7],[-8,-2]].map(([x,y])=>`<circle cx="${x}" cy="${y}" r="6" fill="${acc}" stroke="${INK}" stroke-width="1"/>`).join('')+'<circle r="4.5" fill="#ffd23f" stroke="#c99a00" stroke-width="1"/></g>');
  else if(ac==='crown') o.push('<polygon points="76,62 78,34 91,48 100,28 109,48 122,34 124,62" fill="#ffd23f" stroke="#c99a00" stroke-width="2.5" stroke-linejoin="round"/>');
  o.push('</g>');
  if(ac==='bowtie') o.push(`<path d="M100 168L78 155V181ZM100 168L122 155V181Z" fill="${acc}" stroke="${INK}" stroke-width="2" stroke-linejoin="round"/><circle cx="100" cy="168" r="6" fill="${acc}" stroke="${INK}" stroke-width="2"/>`);
  else if(ac==='scarf') o.push(`<rect x="52" y="154" width="96" height="16" rx="8" fill="${acc}" stroke="${INK}" stroke-width="2"/><rect x="116" y="162" width="18" height="30" rx="5" fill="${acc}" stroke="${INK}" stroke-width="2"/>`);
  const w=22+9*String(n).length;
  o.push(`<rect x="8" y="8" width="${w}" height="24" rx="12" fill="#fff" stroke="${INK}" stroke-width="2"/><text x="${8+w/2}" y="25" text-anchor="middle" font-family="Arial,sans-serif" font-weight="700" font-size="14" fill="${INK}">#${n}</text></svg>`);
  return o.join('');
}

const EXT=['jpg','jpeg','png','webp','gif','svg'];          // your own photos win over the generated .svg
const list=()=>new Map(fs.readdirSync('public/cats').map(f=>[f.toLowerCase(),f]));
let have=list(), made=0;
for(let n=1;n<=1000;n++) if(!EXT.some(e=>have.has(`${n}.${e}`))){ fs.writeFileSync(`public/cats/${n}.svg`,cat(n)); made++; }
have=list();

// ---- cats.csv: number,filename,prize_rank,prize_name,notes ----
const rows={}; let head=[];
if(fs.existsSync('cats.csv')){
  const lines=fs.readFileSync('cats.csv','utf8').split(/\r?\n/).filter(l=>l.trim());
  head=lines.shift().split(',').map(h=>h.trim().toLowerCase());
  for(const l of lines){ const c=l.split(',').map(x=>x.trim()), r={}; head.forEach((h,i)=>r[h]=c[i]||''); if(+r.number) rows[+r.number]=r; }
}
const ord=n=>n===1?'Grand Prize':`${n}${[,'st','nd','rd'][n%100>>3^1&&n%10]||'th'} Prize`;
const files={}, prizes=[];
for(let n=1;n<=1000;n++){
  const r=rows[n]||{};
  const f=[r.filename,...EXT.map(e=>`${n}.${e}`)].filter(Boolean).map(x=>have.get(x.toLowerCase())).find(Boolean);
  if(!f) throw new Error(`cats.csv: no picture found for cat ${n} (looked for ${r.filename||n+'.*'} in public/cats)`);
  files[n]=f;
  if(+r.prize_rank>0) prizes.push({rank:+r.prize_rank,name:r.prize_name||ord(+r.prize_rank),cat:n});
}
prizes.sort((a,b)=>a.rank-b.rank);
if(!prizes.length) throw new Error('cats.csv: at least one cat needs a prize_rank (1 = grand prize)');
if(new Set(prizes.map(p=>p.rank)).size!==prizes.length) throw new Error('cats.csv: two cats share the same prize_rank');
fs.writeFileSync('public/catalog.json',JSON.stringify({files}));
fs.writeFileSync('api/_catalog.json',JSON.stringify({prizes}));
console.log(`pictures: ${Object.keys(files).length} (${made} generated) | prizes: ${prizes.map(p=>p.rank+'=cat '+p.cat).join(', ')}`);
