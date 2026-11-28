(() => {
const C = window.CONFIG, $ = s => document.querySelector(s), rnd = (a, b) => a + Math.random() * (b - a);
const reduce = matchMedia('(prefers-reduced-motion: reduce)').matches;
document.title = `Untuk ${C.to}`;
$('#introTo').textContent = C.to;
$('#from').textContent = `dari ${C.from}`;
$('#lTo').textContent = `Untuk ${C.to},`;
$('#sign').textContent = `${C.from}`;

/* ---------- Palet bunga ---------- */
const PALS = [
  ['Mawar',   '#c2185b', '#ff5c8d', '#ffc1d6'],
  ['Lavender','#5b3cc4', '#a77bff', '#e7d6ff'],
  ['Sakura',  '#ff8fb1', '#ffc9dc', '#fff0f5'],
  ['Emas',    '#e08a00', '#ffc94d', '#fff3c4'],
  ['Biru',    '#2a6fdb', '#6fb7ff', '#e0f1ff']
];
let pi = 0, pal = [];
function setPal(i) {
  pi = i; const p = PALS[i], r = document.documentElement.style;
  r.setProperty('--p1', p[1]); r.setProperty('--p2', p[2]); r.setProperty('--p3', p[3]);
  pal = [p[2], p[3], '#ffffff'];
}
setPal(0);

/* ---------- Bunga utama (SVG) ---------- */
const PETAL = 'M0,0 C-22,-16 -26,-62 0,-80 C26,-62 22,-16 0,0Z';
const LEAF = 'M0,0 C30,-40 90,-40 120,-10 C90,30 30,30 0,0Z';
const layers = [[10, 0, 1.9, 'gA'], [10, 18, 1.6, 'gB'], [8, 0, 1.25, 'gC'], [6, 30, .85, 'gB']];
let petals = '', d = 0;
layers.forEach(([n, off, sc, g]) => {
  for (let i = 0; i < n; i++)
    petals += `<path class="petal" d="${PETAL}" fill="url(#${g})" style="--a:${off + i * 360 / n}deg;--s:${sc};--d:${(d + i * .09).toFixed(2)}s"/>`;
  d += n * .045 + .3;
});
let seeds = '';
for (let i = 0; i < 14; i++) { const a = i / 14 * 6.283; seeds += `<circle cx="${Math.cos(a) * 12}" cy="${Math.sin(a) * 12}" r="2.2" fill="#b35c00" opacity=".6"/>`; }
$('#fw').innerHTML = `
<svg id="flower" viewBox="-180 -200 360 640" role="img" aria-label="Bunga yang mekar">
<defs>
<linearGradient id="gA" x1="0" y1="1" x2="0" y2="0"><stop offset="0" class="s1"/><stop offset="1" class="s2"/></linearGradient>
<linearGradient id="gB" x1="0" y1="1" x2="0" y2="0"><stop offset="0" class="s2"/><stop offset="1" class="s3"/></linearGradient>
<linearGradient id="gC" x1="0" y1="1" x2="0" y2="0"><stop offset="0" class="s1"/><stop offset="1" class="s3"/></linearGradient>
<radialGradient id="gCore"><stop offset="0" stop-color="#fff3b0"/><stop offset="1" stop-color="#ff9f1c"/></radialGradient>
</defs>
<path class="stem" pathLength="1" d="M0,420 C14,300 -12,150 0,0" fill="none" stroke="#3f8f6b" stroke-width="9" stroke-linecap="round"/>
<g transform="translate(3,330) rotate(-20)"><path class="leaf" d="${LEAF}" fill="#3f8f6b" style="--d:1.6s"/></g>
<g transform="translate(-2,250) rotate(20)"><g transform="scale(-1,1)"><path class="leaf" d="${LEAF}" fill="#2f7a59" style="--d:2s"/></g></g>
<g id="head">${petals}<g class="core"><circle id="core" r="22" fill="url(#gCore)"/>${seeds}</g></g>
</svg>`;
const flower = $('#flower');

/* ---------- Bunga mini di tanah ---------- */
let planted = 0;
function plant(x, y) {
  if (planted > 45) return; planted++;
  const h = rnd(0, 360), c = `hsl(${h},85%,70%)`, c2 = `hsl(${h},80%,55%)`;
  let s = '';
  for (let i = 0; i < 6; i++) s += `<path d="${PETAL}" transform="rotate(${i * 60}) scale(.55)" fill="${i % 2 ? c : c2}"/>`;
  const el = document.createElement('div'); el.className = 'mini';
  el.style.left = x + 'px'; el.style.bottom = Math.max(0, innerHeight - y - 8) + 'px';
  el.innerHTML = `<svg viewBox="-60 -90 120 180"><path d="M0,0 C-4,30 4,55 0,85" stroke="#3f8f6b" stroke-width="5" fill="none" stroke-linecap="round"/>${s}<circle r="9" fill="#ffd98a"/></svg>`;
  $('#garden').appendChild(el);
}

/* ---------- Canvas: bintang, kunang-kunang, kelopak, hati ---------- */
const cv = $('#fx'), ctx = cv.getContext('2d');
let W, H;
function resize() { const r = Math.min(devicePixelRatio || 1, 2); W = innerWidth; H = innerHeight; cv.width = W * r; cv.height = H * r; ctx.setTransform(r, 0, 0, r, 0, 0); }
addEventListener('resize', resize); resize();
const stars = Array.from({ length: 150 }, () => ({ x: rnd(0, 1), y: rnd(0, .85), r: rnd(.3, 1.4), p: rnd(0, 6.3), s: rnd(.6, 2) }));
const flies = Array.from({ length: reduce ? 8 : 30 }, () => ({ x: rnd(0, W), y: rnd(H * .35, H * .95), a: rnd(0, 6.3), v: rnd(.15, .5), p: rnd(0, 6.3) }));
let parts = [], shoots = [], trail = [], bloomed = false, t = 0;

function burst(x, y, n = 14, power = 3) {
  for (let i = 0; i < n; i++) {
    const a = rnd(0, 6.283), v = rnd(.5, 1) * power;
    parts.push({ x, y, vx: Math.cos(a) * v, vy: Math.sin(a) * v - 1.5, g: .06, l: 1, k: Math.random() < .5 ? 'h' : 'p', r: rnd(10, 20), rot: rnd(0, 6), vr: rnd(-.06, .06), c: pal[i % 3] });
  }
}
function loop() {
  t += .016; ctx.clearRect(0, 0, W, H);
  for (const s of stars) { ctx.globalAlpha = .35 + .65 * Math.abs(Math.sin(t * s.s + s.p)); ctx.fillStyle = '#fff'; ctx.beginPath(); ctx.arc(s.x * W, s.y * H, s.r, 0, 6.3); ctx.fill(); }
  if (!reduce && Math.random() < .004) shoots.push({ x: rnd(W * .3, W), y: rnd(0, H * .3), l: 1 });
  shoots = shoots.filter(s => (s.l -= .018) > 0);
  for (const s of shoots) { s.x -= 11; s.y += 5; const g = ctx.createLinearGradient(s.x, s.y, s.x + 90, s.y - 41); g.addColorStop(0, `rgba(255,255,255,${s.l})`); g.addColorStop(1, 'rgba(255,255,255,0)'); ctx.globalAlpha = 1; ctx.strokeStyle = g; ctx.lineWidth = 2; ctx.beginPath(); ctx.moveTo(s.x, s.y); ctx.lineTo(s.x + 90, s.y - 41); ctx.stroke(); }
  ctx.shadowBlur = 14; ctx.shadowColor = '#ffe27a';
  for (const f of flies) {
    f.a += Math.sin(t + f.p) * .05; f.x += Math.cos(f.a) * f.v; f.y += Math.sin(f.a) * f.v * .6;
    if (f.x < -20) f.x = W + 20; if (f.x > W + 20) f.x = -20; if (f.y < H * .25) f.y = H * .25; if (f.y > H * .98) f.y = H * .98;
    ctx.globalAlpha = .3 + .7 * Math.abs(Math.sin(t * 1.5 + f.p)); ctx.fillStyle = '#ffeb8a'; ctx.beginPath(); ctx.arc(f.x, f.y, 2.2, 0, 6.3); ctx.fill();
  }
  ctx.shadowBlur = 0;
  if (bloomed && !reduce && Math.random() < .05) parts.push({ x: rnd(0, W), y: -20, vx: rnd(-.4, .4), vy: rnd(.6, 1.3), g: 0, l: 1.6, k: 'p', r: rnd(8, 15), rot: rnd(0, 6), vr: rnd(-.03, .03), c: pal[Math.floor(rnd(0, 2))], sw: rnd(0, 6) });
  parts = parts.filter(p => (p.l -= .006) > 0 && p.y < H + 30);
  for (const p of parts) {
    p.vy += p.g; p.x += p.vx + (p.sw !== undefined ? Math.sin(t * 2 + p.sw) * .6 : 0); p.y += p.vy; p.rot += p.vr;
    ctx.globalAlpha = Math.min(1, p.l); ctx.fillStyle = p.c;
    if (p.k === 'h') { ctx.font = p.r + 'px serif'; ctx.textAlign = 'center'; ctx.fillText('\u2665', p.x, p.y); }
    else { ctx.save(); ctx.translate(p.x, p.y); ctx.rotate(p.rot); ctx.beginPath(); ctx.ellipse(0, 0, p.r * .8, p.r * .4, 0, 0, 6.3); ctx.fill(); ctx.restore(); }
  }
  trail = trail.filter(s => (s.l -= .03) > 0);
  for (const s of trail) { ctx.globalAlpha = s.l; ctx.fillStyle = s.c; ctx.beginPath(); ctx.arc(s.x, s.y, 2 + s.l * 3, 0, 6.3); ctx.fill(); }
  ctx.globalAlpha = 1; requestAnimationFrame(loop);
}
loop();

addEventListener('pointermove', e => { if (!reduce) trail.push({ x: e.clientX, y: e.clientY, l: 1, c: pal[Math.floor(rnd(0, 3))] }); });
addEventListener('pointerdown', e => {
  if (!bloomed || e.target.closest('button,#letter,#intro')) return;
  if (e.clientY > H * .84) { plant(e.clientX, e.clientY); $('#hint').classList.remove('show'); }
  burst(e.clientX, e.clientY, 10, 2.5);
});

/* ---------- Musik kotak musik (dibuat dari kode, tanpa file) ---------- */
let ac, master, playing = false, timer, step = 0;
const chords = [[220, 261.63, 329.63], [174.61, 220, 261.63], [261.63, 329.63, 392], [196, 246.94, 293.66]];
const pat = [0, 1, 2, 1, 2, 1, 2, 0];
function note(f, v) {
  const n = ac.currentTime, o = ac.createOscillator(), g = ac.createGain();
  o.type = 'triangle'; o.frequency.value = f;
  g.gain.setValueAtTime(0, n); g.gain.linearRampToValueAtTime(v, n + .01); g.gain.exponentialRampToValueAtTime(.0008, n + 1.7);
  o.connect(g); g.connect(master); o.start(n); o.stop(n + 1.8);
}
function music(on) {
  const b = $('#bMusic');
  if (on) {
    if (!ac) {
      ac = new (window.AudioContext || window.webkitAudioContext)(); master = ac.createGain(); master.gain.value = .6;
      const dl = ac.createDelay(); dl.delayTime.value = .36; const fb = ac.createGain(); fb.gain.value = .38;
      dl.connect(fb); fb.connect(dl); master.connect(dl); dl.connect(ac.destination); master.connect(ac.destination);
    }
    ac.resume(); playing = true; b.textContent = 'Jeda musik';
    timer = setInterval(() => {
      const ch = chords[Math.floor(step / 8) % 4], i = step % 8;
      note(ch[pat[i]] * 2, .1); if (i === 0) note(ch[0] / 2, .14); if (i === 4) note(ch[2] * 4, .05);
      step++;
    }, 430);
  } else { clearInterval(timer); playing = false; b.textContent = 'Putar musik'; }
}
$('#bMusic').onclick = () => music(!playing);

/* ---------- Surat ---------- */
let typing = 0;
function openLetter() {
  $('#letter').hidden = false; $('#sign').classList.remove('show'); const el = $('#msg'); el.textContent = '';
  const id = ++typing, txt = C.letter; let i = 0;
  (function tick() {
    if (id !== typing) return; el.textContent = txt.slice(0, ++i);
    if (i < txt.length) setTimeout(tick, reduce ? 1 : 32); else $('#sign').classList.add('show');
  })();
  burst(W / 2, H / 2, 16, 3);
}
const closeLetter = () => { typing++; $('#letter').hidden = true; };
$('#bLetter').onclick = openLetter; $('#bClose').onclick = closeLetter;
addEventListener('keydown', e => { if (e.key === 'Escape') closeLetter(); });

/* ---------- Alasan, warna ---------- */
let ri = -1, rt;
$('#bReason').onclick = () => {
  let n; do { n = Math.floor(Math.random() * C.reasons.length); } while (n === ri && C.reasons.length > 1); ri = n;
  const el = $('#reason'); el.textContent = C.reasons[n]; el.classList.add('show');
  clearTimeout(rt); rt = setTimeout(() => el.classList.remove('show'), 4800);
  for (let i = 0; i < 3; i++) burst(rnd(W * .2, W * .8), H * .7, 6, 2);
};
$('#bColor').onclick = () => { setPal((pi + 1) % PALS.length); $('#bColor').textContent = 'Warna: ' + PALS[pi][0]; const r = $('#core').getBoundingClientRect(); burst(r.x + r.width / 2, r.y + r.height / 2, 24, 4); };

/* ---------- Penghitung waktu ---------- */
const start = C.startDate ? new Date(C.startDate) : null;
function count() {
  if (!start || isNaN(start)) return;
  let s = Math.floor((Date.now() - start) / 1000); if (s < 0) return;
  const d = Math.floor(s / 86400), h = Math.floor(s % 86400 / 3600), m = Math.floor(s % 3600 / 60);
  $('#count').textContent = `Sudah ${d} hari ${h} jam ${m} menit ${s % 60} detik kita bersama`;
}
count(); setInterval(count, 1000);

/* ---------- Urutan pembuka ---------- */
$('#bStart').onclick = () => {
  $('#intro').classList.add('out'); music(true);
  
  flower.classList.add('grow');
  setTimeout(() => flower.classList.add('go'), 3400);
  setTimeout(() => {
    bloomed = true; flower.classList.add('done');
    const r = $('#core').getBoundingClientRect(); burst(r.x + r.width / 2, r.y + r.height / 2, reduce ? 10 : 60, 6);
    const h1 = $('#h1'); h1.innerHTML = [...`Untuk ${C.to}`].map((c, i) => `<span style="--i:${i}">${c === ' ' ? '&nbsp;' : c}</span>`).join('');
    $('#title').classList.add('show');
    for (let i = 0; i < 9; i++) setTimeout(() => plant(W * (.06 + i * .11) + rnd(-20, 20), H - rnd(8, H * .1)), i * 220);
  }, 6800);
  setTimeout(() => { $('#dock').classList.add('show'); $('#hint').classList.add('show'); }, 8500);
};
})();
