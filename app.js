// ===== EDIT YOUR DETAILS HERE =====
const PHONE = '919328554852';   // WhatsApp number with country code
const EMAIL = '';               // e.g. 'you@example.com' (email link appears once filled)
const PROFILE = '';             // Behance / LinkedIn URL

// cat: packaging | logos | posters.  images: first one is the card thumbnail.
const PROJECTS = [
 {
  "cat": "packaging",
  "title": "Gokul Poha",
  "line": "30 kg rice bag design",
  "proof": "610 × 1050 mm · CMYK + 2 spot",
  "thumb": "t-gokul-3d",
  "client": "Gokul Mamra Pvt. Ltd., Bavla",
  "spec": "30 kg · 610 × 1050 mm",
  "images": [
   "gokul-3d",
   "gokul"
  ],
  "about": "Brief: A 30 kg rice bag for Gokul Mamra Pvt. Ltd., Bavla.\nDesign: Deep green and gold, with a temple arch, flute and peacock feather around the brand name.",
  "d": {
   "Plates": "Black, Cyan, Yellow, Magenta + 2 SP"
  }
 },
 {
  "cat": "packaging",
  "title": "FeedMan Champ series",
  "line": "50 kg cattle feed bag series",
  "proof": "670 × 1055 mm layout",
  "thumb": "t-champ-3d",
  "client": "FeedMan AgroVet, Modasa",
  "spec": "50 kg · cattle feed",
  "images": [
   "champ-3d",
   "champ-10000",
   "champ-8000",
   "champ-6000",
   "nidhi"
  ],
  "about": "Brief: 50 kg cattle feed bags in three grades for FeedMan AgroVet, Modasa.\nDesign: One Gujarati layout, with orange, purple and maroon to tell the grades apart.",
  "d": {
   "Layout": "670 × 1055 mm"
  }
 },
 {
  "cat": "packaging",
  "title": "Klayora Clay Bottle Box",
  "line": "Carton design for a clay bottle",
  "proof": "12 × 12 × 31 cm",
  "thumb": "t-klayora-3d",
  "client": "Klayora",
  "spec": "12 × 12 × 31 cm carton",
  "images": [
   "klayora-3d",
   "klayora-sides",
   "klayora-flat"
  ],
  "about": "Brief: A carton for a clay water bottle.\nDesign: Gold and green leaf artwork across all panels.",
  "d": {
   "Flat width": "48 cm (4 × 12) + 1.5 cm glue flap",
   "Height": "12 cm top + 31 cm body + 6 cm bottom"
  }
 },
 {
  "cat": "packaging",
  "title": "Rajbhog Gold Suji and Rawa",
  "line": "30 kg suji and rawa bags",
  "proof": "500 × 850 mm · Glossy BOPP",
  "thumb": "t-rajbhog-3d",
  "client": "Vishwachandra Agro Industries, Jalgaon",
  "spec": "30 kg · 500 × 850 mm · Glossy BOPP",
  "images": [
   "rajbhog-3d",
   "suji",
   "rawa"
  ],
  "about": "Brief: Two 30 kg bags for Vishwachandra Agro Industries, Jalgaon.\nDesign: One structure for both, with green for suji and orange for rawa.",
  "d": {
   "Width": "10 + 100 + 380 + 10 mm",
   "Height": "100 + 650 + 100 mm"
  }
 },
 {
  "cat": "logos",
  "title": "Shree Ram Children’s Wear",
  "line": "Logo for a kids’ clothing brand",
  "proof": "3 concepts",
  "thumb": "t-shreeram",
  "client": "Kids’ clothing",
  "spec": "3 concepts",
  "images": [
   "shreeram-2",
   "shreeram-1",
   "shreeram-3"
  ],
  "about": "Brief: A logo for a kids’ clothing brand.\nDesign: Three concepts: an SR monogram with a child’s face, a crowned hanger with a heart, and a hanger letterform.",
  "d": {
   "Deliverable": "Logo concepts in a circular gold frame"
  }
 },
 {
  "cat": "posters",
  "title": "Ganesh Chaturthi poster",
  "line": "Festival greeting post",
  "proof": "Square social format",
  "client": "Kotak Polypack Industries",
  "spec": "Square social post",
  "images": [
   "ganesh"
  ],
  "about": "Brief: A festival greeting post for Kotak Polypack Industries.\nDesign: A square social media post with the company name and contact strip.",
  "d": {}
 }
];
// ==================================
const $ = s => document.querySelector(s), $$ = s => [...document.querySelectorAll(s)];
const src = n => (window.IMG && window.IMG[n]) || `images/${n}.webp`;
const el = (tag, props={}, ...kids) => { const e = Object.assign(document.createElement(tag), props); e.append(...kids); return e; };
$$('[data-img]').forEach(i => i.src = src(i.dataset.img));

let filter = 'all', showAll = false;
const cards = PROJECTS.map(p => {
  const card = el('button',{className:'card',type:'button'},
    el('img',{src:src(p.thumb||p.images[0]),alt:p.title,loading:'lazy'}),
    el('span',{className:'info'},
      el('span',{className:'tag',textContent:{packaging:'Packaging',logos:'Logo',posters:'Poster'}[p.cat]}),
      el('b',{textContent:p.title}), el('span',{textContent:p.line}), el('span',{textContent:p.proof}),
      el('span',{className:'view',textContent:'View case'})));
  card.onclick = () => openCase(p);
  $('#grid').append(card);
  return {card,p};
});
function render(){
  const match = cards.filter(c => filter === 'all' || c.p.cat === filter);
  cards.forEach(c => c.card.hidden = true);
  match.slice(0, showAll ? match.length : 6).forEach(c => c.card.hidden = false);
  $('#more').hidden = showAll || match.length <= 6;
}
$('#more').onclick = () => { showAll = true; render(); };
$$('[data-filter]').forEach(b => b.onclick = () => {
  filter = b.dataset.filter; showAll = false;
  $$('[data-filter]').forEach(x => x.setAttribute('aria-pressed', x === b)); render();
});
render();

function openCase(p){
  $('#c-title').textContent = p.title;
  $('#c-about').textContent = p.about;
  $('#c-shots').replaceChildren(...p.images.map((n,i) => el('img',{src:src(n),alt:`${p.title}, view ${i+1}`})));
  $('#c-specs').replaceChildren(...Object.entries({Client:p.client,Spec:p.spec,...p.d}).flatMap(([k,v]) => [el('dt',{textContent:k}), el('dd',{textContent:v})]));
  $('#case').showModal(); $('#case').scrollTop = 0;
}
$('#close').onclick = () => $('#case').close();
$('#case').onclick = e => { if (e.target === $('#case')) $('#case').close(); };

const setMenu = open => { $('#nav').classList.toggle('open', open); $('#menu').setAttribute('aria-expanded', open); };
$('#menu').onclick = () => setMenu(!$('#nav').classList.contains('open'));
$$('#nav a').forEach(a => a.onclick = () => setMenu(false));

$('#form').onsubmit = e => {
  e.preventDefault();
  const f = new FormData(e.target);
  const msg = `Hello Himmat,\nName: ${f.get('name')}\nEmail: ${f.get('email')}\nPhone: ${f.get('phone') || '-'}\n\n${f.get('message')}`;
  $('#msg').value = msg;
  $('#wa').href = `https://wa.me/${PHONE}?text=${encodeURIComponent(msg)}`;
  $('#result').hidden = false; $('#wa').focus();
};
$('#copy').onclick = async () => {
  try { await navigator.clipboard.writeText($('#msg').value); $('#copy').textContent = 'Copied'; }
  catch { $('#msg').select(); }
};

const root = document.documentElement, dq = matchMedia('(prefers-color-scheme: dark)');
const isDark = () => root.dataset.theme ? root.dataset.theme === 'dark' : dq.matches;
function paint(){ const d = isDark(); $('#theme').textContent = d ? 'Light' : 'Dark'; $('#theme').setAttribute('aria-label', d ? 'Light mode' : 'Dark mode'); $('#theme').setAttribute('aria-pressed', d); }
try { const t = localStorage.getItem('theme'); if (t) root.dataset.theme = t; } catch {}
$('#theme').onclick = () => { root.dataset.theme = isDark() ? 'light' : 'dark'; try { localStorage.setItem('theme', root.dataset.theme); } catch {} paint(); };
dq.addEventListener('change', paint);
new MutationObserver(paint).observe(root, {attributeFilter:['data-theme']});
paint();

// cards rise in as you scroll; skipped when motion is reduced
if ('IntersectionObserver' in window && !matchMedia('(prefers-reduced-motion: reduce)').matches) {
  const io = new IntersectionObserver(es => es.forEach(e => {
    if (e.isIntersecting) { e.target.classList.add('in'); io.unobserve(e.target); }
  }), {rootMargin:'0px 0px -40px'});
  document.querySelectorAll('.card, .three > div').forEach(n => {
    if (n.getBoundingClientRect().top > innerHeight) { n.classList.add('reveal'); io.observe(n); }
  });
}

