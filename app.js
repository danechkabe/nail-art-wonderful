(() => {
const $ = s => document.querySelector(s), DM = 'https://ig.me/m/nail_art_wonderful';
// рука: [x%, y%, розмір, кут] для компʼютера і для телефона (null = не показувати)
const HANDS = [
  ['173_0',[27,9,15,-8],[30,7,40,-8]],['114_0',[56,7,14,8],null],['209_0',[42,6,13,4],null],
  ['000_0',[7,11,18,-6],[2,15,46,-8]],['109_0',[71,12,18,6],[70,9,50,6]],['080_0',[93,12,18,10],[99,24,40,14]],
  ['007_0',[6,43,17,0],[3,32,40,0]],['018_0',[20,34,13,-10],[33,24,31,-8]],['209_1',[95,40,12,8],null],
  ['048_0',[81,33,13,12],[70,28,31,10]],['214_1',[92,65,17,6],[96,70,42,4]],['120_2',[20,60,13,8],[4,69,37,10]],
  ['200_0',[6,72,18,8],null],['063_1',[80,59,13,-10],[36,75,30,-8]],
  ['226_1',[8,95,18,14],[8,92,46,14]],['167_0',[25,91,17,-4],[42,95,42,0]],['116_0',[42,96,14,-6],null],
  ['230_0',[56,97,13,6],[69,89,34,6]],['212_0',[71,92,16,4],null],['099_1',[91,92,20,4],[90,95,50,2]]
];
const box = $('#hands'), W = window.WORKS;
const small = matchMedia('(max-width:760px)');
function place() {
  box.replaceChildren(...HANDS.map(([k, big, sm], i) => {
    const p = small.matches ? sm : big; if (!p) return '';
    const b = document.createElement('button'), im = new Image();
    b.className = 'hand'; b.type = 'button'; b.setAttribute('aria-label', 'Відкрити роботу ' + (i + 1));
    [im.width, im.height] = W[k].s; im.src = `img/h/${k}.webp`; im.alt = '';
    const dx = p[0] - 50, dy = p[1] - 50, l = Math.hypot(dx, dy) || 1;
    for (const [n, v] of Object.entries({x: p[0] + '%', y: p[1] + '%', s: p[2], r: p[3] + 'deg', fx: dx / l * 420 + 'px', fy: dy / l * 420 + 'px', d: (i * 7 % HANDS.length) * 35 + 'ms'})) b.style.setProperty('--' + n, v);
    b.append(im); b.onclick = () => open([k]); return b;
  }).filter(Boolean));
}
place(); small.addEventListener('change', place);

const NAMES = {caterpillar: 'Гусінь', fruit: 'Колючий фрукт', fur: 'Плямисте хутро', lily: 'Лілії', bread: 'Хліб з пліснявою', cream: 'Рожеві складки'};
$('#pairs').innerHTML = Object.entries(window.PAIRS).map(([n, u]) => `<a class="pair" href="${u}" target="_blank" rel="noopener"><img src="img/r/${n}_a.webp" alt="${NAMES[n]}" loading="lazy"><img src="img/r/${n}_b.webp" alt="Нігті за цією картинкою" loading="lazy"><svg viewBox="0 0 120 120" aria-hidden="true"><path d="M10 22C60 8 100 34 92 100M68 80l24 24 20-30"/></svg></a>`).join('');

const dlg = $('#box'), track = $('#boxTrack'); let cur;
const set = k => { cur = k; $('#boxPost').href = W[k].u; $('#boxNote').textContent = ''; };
function open(keys) {
  track.classList.toggle('one', keys.length === 1);
  track.innerHTML = keys.map(k => `<img data-k="${k}" src="img/p/${k}.webp" alt="Манікюр, фото роботи">`).join('');
  set(keys[0]); dlg.showModal(); track.scrollLeft = 0;
}
track.addEventListener('scroll', () => {
  const m = track.scrollLeft + track.clientWidth / 2;
  let best = null, bd = 1e9;
  if (track.scrollLeft < 8) best = track.firstElementChild;
  else for (const i of track.children) { const d = Math.abs(i.offsetLeft + i.offsetWidth / 2 - m); if (d < bd) { bd = d; best = i; } }
  if (best && best.dataset.k !== cur) set(best.dataset.k);
}, {passive: true});
document.querySelectorAll('.mood').forEach(b => b.onclick = () => open(window.MOODS[b.dataset.mood]));
$('#boxX').onclick = () => dlg.close();
dlg.onclick = e => { if (e.target === dlg) dlg.close(); };
$('#want').onclick = () => {
  const n = $('#boxNote'), u = W[cur].u;
  (navigator.clipboard ? navigator.clipboard.writeText(u) : Promise.reject()).then(
    () => n.textContent = 'Посилання на роботу скопійовано, встав його в Direct', () => n.textContent = 'Додай у Direct посилання: ' + u);
  window.open(DM, '_blank', 'noopener');
};
new IntersectionObserver(([e]) => $('#stick').classList.toggle('on', !e.isIntersecting)).observe($('.hero'));
})();
