/* ===== НАСТРОЙКИ: меняй тексты здесь ===== */
const NAME='gatito';
const REASONS=[
 ['Your imagination','Because somehow you manage to fight the neighboring kingdom and talk with me at the same time','var(--pink)'],
 ['Your attention to detail','I love that you remember little things I\'ve told you, even when I don\'t expect you to','var(--sun)'],
 ['Your voice','I love listening to you talk, tell stories, complain about random things and sometimes sing, even when you are embarrassed to do it','var(--mint)'],
 ['Your spontaneity','Because I never know what we\'re going to end up talking about, planning or laughing at next','var(--lilac)'],
 ['Your enthusiasm','I love seeing you get excited about something you enjoy. Especially when you start telling me absolutely everything about it','var(--sun)'],
 ['Your weirdness','Because you\'re wonderfully weird, and I wouldn\'t want you to be any other way','var(--lilac)'],
 ['Simply being you','Because I don\'t need a special reason or occasion to appreciate having you in my life. I\'m just really glad I got to meet you','var(--mint)']];
const LETTER=['My dear,','There are so many things I want to wish you, but I\'m afraid they wouldn\'t all fit into this letter, and I don\'t think I have enough words to express everything I want to say.','I just hope that this year brings you more things that make you happy and put a smile on your face. I also hope life brings you more positive experiences and that you\'re surrounded only by people who deserve to have you in their lives (because you\'re the best).', 'I\'m genuinely so happy that I met you, and I hope this won\'t be the last birthday of yours that I\'ll get to celebrate with you and wish you nothing but the best.','**Happy birthday! I love you'];

/* Музыка: mp3 лежат рядом с index.html. a = исполнитель, d = длина в списке, art = обложка в полароиде.
   Extra playlist songs are configured separately below. */
const TRACKS=[
 {t:'The Man Who Sold The World',a:'David Bowie',d:'3:59',src:'David Bowie - The Man Who Sold The World.mp3',art:'img/art-bowie.jpg'},
 {t:'Tratame Suavemente',a:'Soda Stereo',d:'3:21',src:'Soda Stereo - Tratame Suavemente Remasterizado 2007.mp3',art:'img/art-soda.jpg'},
 {t:'California Dreamin\'',a:'The Mamas & The Papas',d:'2:38',src:'The Mamas The Papas - California Dreaming.mp3',art:'img/art-mamas.jpg'}];

// === ADD YOUR EXTRA PLAYLIST SONGS HERE ===
// Change the playlist cover/title/description here. Paths are relative to index.html.
const EXTRA_PLAYLIST = {
  title: 'A little more music',
  description: 'A few more songs to keep you company.',
  cover: 'img/art-own.jpg'
};
// t = song title, a = artist, d = duration (optional), src = audio path, art = cover art.
// Copy the example row to add as many songs as you like. Put the files in the project.
const EXTRA_TRACKS = [
  {t:'Obsolete', a:'Tame Impala', d:'6:13', src:'Tame Impala - Obsolete.mp3', art:'img/1.jpg'}, 
  {t:'Maldito Duende', a:'Héroes del Silencio', d:'4:13', src:'heroes-del-silencio-maldito-duende.mp3?v=4', art:'img/2.jpg'},
];
const MAIN_TRACK_COUNT = TRACKS.length;
const ALL_TRACKS = [...TRACKS, ...EXTRA_TRACKS];

/* ====================================================================
   Дальше идёт код. Тексты, имя и песни меняются только в блоке выше.
   ==================================================================== */
const $=s=>document.querySelector(s),$$=s=>[...document.querySelectorAll(s)],R=(a,b)=>a+Math.random()*(b-a),NS='http://www.w3.org/2000/svg';
const body=document.body,esc=s=>String(s).replace(/[&<>"]/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]));
const fmt=s=>isFinite(s)?Math.floor(s/60)+':'+String(Math.floor(s%60)).padStart(2,'0'):'0:00';
['#nm','#to'].forEach(s=>$(s).textContent=NAME);

/* ransom-заголовки: каждая буква — своя «вырезка» */
$$('[data-rn]').forEach(h=>{let n=0;h.innerHTML=h.dataset.rn.split(' ').map(w=>`<span class="W">${[...w].map(c=>`<span class="L k${n++%7+1}">${c}</span>`).join('')}</span>`).join('')});
/* мерцающие звёзды на фоне */
for(let i=0;i<38;i++){const s=document.createElement('i'),z=R(4,11);s.style.cssText=`left:${R(0,100)}%;top:${R(0,100)}%;width:${z}px;height:${z}px;animation-delay:${R(0,3)}s;animation-duration:${R(2,5)}s`;$('#stars').append(s)}

/* ганаш на торте: капли по краю ярусов */
function drips(id,cy,rx,ry,xs,ls){const g=$(id);xs.forEach((x,i)=>{const y=cy+ry*Math.sqrt(1-((x-130)/rx)**2)-3,l=ls[i],p=document.createElementNS(NS,'path'),s=document.createElementNS(NS,'path');p.setAttribute('d',`M${x-6} ${y}v${l}a6 6 0 0 0 12 0v${-l}z`);s.setAttribute('d',`M${x-2.5} ${y+4}v${l-6}`);['stroke:#fff','stroke-opacity:.22','stroke-width:2','stroke-linecap:round','fill:none'].forEach(r=>{const[k,v]=r.split(':');s.style.setProperty(k,v)});g.append(p,s)})}
drips('#d1',154,96,12,[48,76,106,138,168,198],[20,10,24,14,22,12]);
drips('#d2',104,68,9,[84,108,134,160,180],[18,10,22,12,16]);

/* ---------- гирлянда на фоне: провода + лампочки (горят, когда открыта книга) ---------- */
function lights(){
  const L=$('#lights'),w=innerWidth; L.replaceChildren();
  const svg=document.createElementNS(NS,'svg');svg.setAttribute('viewBox',`0 0 ${w} 84`);svg.setAttribute('preserveAspectRatio','none');L.append(svg);
  [[4,24,Math.max(7,Math.round(w/48)),0],[14,16,Math.max(5,Math.round(w/65)),.55]].forEach(([y0,sag,n,off],strand)=>{
    const p=document.createElementNS(NS,'path');p.setAttribute('class','wire');p.setAttribute('d',`M-10 ${y0} Q${w/2} ${y0+2*sag} ${w+10} ${y0}`);svg.append(p);
    const pos=t=>[-10+(w+20)*t,y0+4*sag*t*(1-t)];
    for(let i=1;i<=n;i++){
      const [x,y]=pos(i/(n+1)),hue=[38,43,34,47][i%4],b=document.createElement('i');
      b.className='bulb';b.style.cssText=`left:${x}px;top:${y+2}px;--c:hsl(${hue} 100% 76%);--g:hsl(${hue-6} 100% 60% / .5);--d:${i*.17+off}s;--swing:${R(3.2,5.8)}s;--flicker:${R(2.6,6.1)}s;--angle:${R(4,9)}deg`;L.append(b);
    }
    if(strand===0){
      const count=Math.max(4,Math.min(15,Math.round(w/105)));
      for(let i=0;i<count;i++){
        const [x,y]=pos((i+.5)/count),flower=document.createElement('span');
        flower.className='garland-tulip';flower.style.cssText=`left:${x}px;top:${y}px;--tilt:${i%2?34:-32}deg;--flower-delay:${-i*.63}s`;
        // A curved stem crosses the cord; petals and leaves alternate direction.
        flower.innerHTML=`<svg viewBox="0 0 36 58" aria-hidden="true"><path d="M19 54 Q9 43 18 28 Q24 18 18 6" fill="none" stroke="#73835a" stroke-width="2" stroke-linecap="round"/><path d="M17 43 Q4 39 5 26 Q17 30 17 43 M18 36 Q31 34 31 22 Q20 25 18 36" fill="#71845c" stroke="#445b3d" stroke-width=".6"/><path d="M18 29 C4 25 3 12 6 6 Q12 11 17 8 Q23 3 29 6 C33 17 28 27 18 29Z" fill="#9c315b" stroke="#67213f" stroke-width=".9"/><path d="M18 28 Q8 21 9 10 Q16 12 18 20 Q20 9 27 8 Q29 23 18 28" fill="#c4547e"/><path d="M18 28 Q15 19 18 9 Q23 16 18 28" fill="#a63b65"/><path d="M13 14 Q12 21 16 24" stroke="#e48ba6" stroke-width=".8" fill="none"/></svg>`;L.append(flower);
      }
    }
  });
}
lights();addEventListener('resize',lights);

// Sound effects are independent of the ambient/playlist player and ducking.
function soundEffect(id){
  const audio=$(id);
  try { audio.currentTime=0; const pending=audio.play(); if(pending) pending.catch(()=>{}); } catch { /* Unsupported/blocked audio must not block navigation. */ }
}

/* ====================== HERO: свеча + кот открывают скрапбук ====================== */
const hint=$('#hint'),cake=$('#cake'),cat=$('#cat'),done={candle:false,cat:false};let opening=false;
function burst(x,y){const cols=['#c99aa3','#d8c28a','#a9b8a0','#a99bb3','#fcfbf7'];for(let i=0;i<22;i++){const b=document.createElement('i'),a=R(0,6.28),d=R(60,150);b.className='cf';b.style.cssText=`left:${x}px;top:${y}px;background:${cols[i%5]};--dx:${Math.cos(a)*d}px;--dy:${Math.sin(a)*d-40}px`;document.body.append(b);setTimeout(()=>b.remove(),1100)}}
function status(){
  $('#pc').classList.toggle('ok',done.candle);$('#pk').classList.toggle('ok',done.cat);
  if(done.candle&&done.cat){hint.textContent='✨ Opening your scrapbook…';if(!body.classList.contains('open')&&!opening){opening=true;setTimeout(()=>{openBook();opening=false},1300)}}
  else if(done.candle)hint.textContent='I hope you made a wish :) Now say hi to the cat';
  else if(done.cat)hint.textContent='Now make a wish and blow out the candle';
  else hint.textContent='Click on the candle and make a wish';
}
function blow(){const out=cake.classList.toggle('out');if(out){done.candle=true;const r=cake.getBoundingClientRect();burst(r.left+r.width/2,r.top+r.height*.2)}status()}
$('#candle').onclick=blow;$('#candle').onkeydown=e=>{if(e.key=='Enter'||e.key==' '){e.preventDefault();blow()}};
/* «meoww» всплывает слева и выше головы кота и всегда остаётся внутри экрана */
function meow(){const r=cat.getBoundingClientRect(),m=document.createElement('span');m.className='meow';m.textContent='meoww';m.setAttribute('aria-hidden','true');body.append(m);
  const w=m.offsetWidth;m.style.left=Math.max(8,Math.min(innerWidth-w-8,r.left-w*.55))+'px';m.style.top=Math.max(8,r.top-40)+'px';setTimeout(()=>m.remove(),1500)}
cat.onclick=()=>{soundEffect('#sfx-meow');cat.classList.remove('boop');void cat.offsetWidth;cat.classList.add('boop');setTimeout(()=>cat.classList.remove('boop'),720);meow();done.cat=true;status()};

/* Page turn completion is the single point where inside content becomes visible. */
const pgs = $$('.pg');
const bookEl = $('#book');
const stage = $('.stage');
let cur = 0;
let targetPage = 0;
let turning = false;

function waitForMotion(element, properties) {
  // Flush the new style so getAnimations includes the transition just started.
  getComputedStyle(element).transform;
  const transitions = element.getAnimations().filter(a => properties.includes(a.transitionProperty));
  return Promise.allSettled(transitions.map(a => a.finished));
}

function showPage(index) {
  const page = pgs[index];
  // Sort real layout positions, not the legacy hand-assigned --i values.
  const items = [...page.querySelectorAll('.it, .sheet')];
  const top = el => (el.classList.contains('envw') ? el.querySelector('.env') : el).getBoundingClientRect().top;
  items.sort((a,b)=>top(a)-top(b));
  items.forEach((el,i)=>el.style.setProperty('--reveal-delay', `${.10+i*.20}s`));
  page.classList.add('cur');
  page.inert = false;
  page.focus({preventScroll: true});
}

async function turnLeaf(leaf, forward) {
  if (!forward) leaf.classList.remove('stacked');
  leaf.classList.add('turning');
  // Commit the starting transform before starting the reverse transition.
  getComputedStyle(leaf).transform;
  leaf.classList.toggle('turned', forward);
  soundEffect('#sfx-flip');
  await waitForMotion(leaf, ['transform']);
  leaf.classList.remove('turning');
  leaf.classList.toggle('stacked', forward);
}

async function go(index) {
  if (!body.classList.contains('open') || turning || pl.classList.contains('oo')) return;
  targetPage = Math.max(0, Math.min(pgs.length - 1, index));
  if (cur === targetPage) return;
  turning = true;
  zoomOff();
  // Keep the outgoing decoration visible while its own leaf is turning.
  pgs[cur].classList.add('leaving');
  pgs[cur].classList.remove('cur');
  pgs[cur].inert = true;
  while (cur !== targetPage) {
    const forward = targetPage > cur;
    if (forward) stage.classList.add('inside');
    const leaf = pgs[forward ? cur : cur-1];
    await turnLeaf(leaf, forward);
    leaf.classList.remove('leaving');
    cur += forward ? 1 : -1;
    if (!cur) stage.classList.remove('inside');
  }
  pgs.forEach(page => page.classList.remove('leaving'));
  showPage(cur);
  turning = false;
}

pgs.forEach((page, index) => {
  page.style.setProperty('--z', pgs.length - index);
  page.style.setProperty('--n', index);
  page.tabIndex = -1;
  page.inert = true;
  page.setAttribute('aria-label', page.dataset.t);
  for (const [side, step] of [['l', -1], ['r', 1]]) {
    if (!pgs[index + step]) continue;
    const edge = document.createElement('button');
    edge.type = 'button';
    edge.className = 'tz ' + side;
    edge.setAttribute('aria-label', (step < 0 ? 'Previous' : 'Next') + ' page: ' + pgs[index + step].dataset.t);
    edge.onclick = () => go(index + step);
    page.querySelector('.front').append(edge);
  }
});

async function openBook() {
  turning = true;
  cur = targetPage = 0;
  bookEl.inert = false;
  $('#hero').inert = true;
  body.classList.add('open');
  await waitForMotion(bookEl, ['transform', 'opacity']);
  showPage(0);
  turning = false;
  if (targetPage) go(targetPage);
}

function closeBook() {
  if (turning) return;
  body.classList.remove('open');
  bookEl.inert = true;
  $('#hero').inert = false;
  stage.classList.remove('inside');
  pgs.forEach(page => {
    page.inert = true;
    page.classList.remove('cur', 'turned', 'turning', 'stacked', 'leaving');
  });
  other(false);
  hint.textContent = 'Tap the candle or the cat to open the scrapbook again';
  cat.focus({preventScroll: true});
}

$('#again').onclick = () => go(0);
addEventListener('keydown', event => {
  if (!body.classList.contains('open') || event.target.closest('input, textarea, select')) return;
  if (event.key === 'Escape') {
    if ($('#pl').classList.contains('oo')) other(false);
    else if (cur === 3 && $('#lt').classList.contains('open')) closeEnv();
    else if (col.classList.contains('zooming')) zoomOff();
    else closeBook();
  } else if (!pl.classList.contains('oo') && (event.key === 'ArrowRight' || event.key === 'ArrowLeft')) {
    event.preventDefault();
    go(targetPage + (event.key === 'ArrowRight' ? 1 : -1));
  }
});

/* Horizontal touch swipes and mouse drags share the same page-turn path. */
let drag = null;
bookEl.addEventListener('pointerdown', event => {
  if (turning || pl.classList.contains('oo') || !event.isPrimary || event.button !== 0 || event.target.closest('input,label,.wcard,.other,.read,.tracks,.playlist-overlay')) return;
  drag = {id: event.pointerId, x: event.clientX, y: event.clientY};
});
window.addEventListener('pointercancel', () => { drag = null; });
window.addEventListener('pointerup', event => {
  if (!drag || drag.id !== event.pointerId) return;
  const dx = event.clientX - drag.x;
  const dy = event.clientY - drag.y;
  drag = null;
  if (Math.abs(dx) > 55 && Math.abs(dx) > Math.abs(dy) * 1.4) {
    go(targetPage + (dx < 0 ? 1 : -1));
  }
});

/* ====================== WHY I LOVE YOU: 4 листочка ====================== */
/* x,y,w,h: где у листа линейки (в % картинки), p: положение в коллаже [сдвиг по X, по Y, наклон]. Тап = читать крупно */
const SHEETS=[
  {src:'newimg/sheet0.png',x:'17%',y:'9%', w:'76%',h:'62%',tr:'0deg', p:[-24,-20,-6]},
  {src:'img/sheet2.webp',  x:'14%',y:'17%',w:'72%',h:'68%',tr:'0deg', p:[ 24,-17, 4]},
  {src:'img/sheet3.webp',  x:'20%',y:'14%',w:'68%',h:'66%',tr:'0deg', p:[-24, 20, 3]},
  {src:'img/sheet4.webp',  x:'20%',y:'10%',w:'69%',h:'66%',tr:'-2deg',p:[ 24, 22,-4]}];
const GROUPS=[[0,1],[2,3],[4,5],[6]];   /* какие REASONS на каком листе */
const col=$('#collage');
col.innerHTML=SHEETS.map((s,i)=>`<div class="sheet" tabindex="0" role="button" aria-label="Read note ${i+1}" style="--i:${i};--dx0:${s.p[0]}cqw;--dy0:${s.p[1]}cqh;--r0:${s.p[2]}deg;--x:${s.x};--y:${s.y};--w:${s.w};--h:${s.h};--tr:${s.tr}"><img src="${s.src}" alt=""><div class="tx">${(GROUPS[i]||[]).map(k=>REASONS[k]?`<h3>${esc(REASONS[k][0])}</h3><p>${esc(REASONS[k][1])}</p>`:'').join('')}</div></div>`).join('');
/* если у листа не хватает места (другой шрифт, длинный текст), текст чуть уменьшается сам */
function fitText(){$$('.tx').forEach(t=>{let k=1;t.style.setProperty('--k',1);while(t.scrollHeight>t.clientHeight+1&&k>.5){k-=.04;t.style.setProperty('--k',k.toFixed(2))}})}
fitText();addEventListener('resize',fitText);addEventListener('load',fitText);col.querySelectorAll('img').forEach(i=>i.addEventListener('load',fitText));if(document.fonts)document.fonts.ready.then(fitText);
function zoomOff(){$$('.sheet.zoom').forEach(s=>s.classList.remove('zoom'));col.classList.remove('zooming')}
col.addEventListener('click',e=>{const s=e.target.closest('.sheet');if(!s){zoomOff();return}const was=s.classList.contains('zoom');zoomOff();if(!was){s.classList.add('zoom');col.classList.add('zooming')}});
col.addEventListener('keydown',e=>{if((e.key=='Enter'||e.key==' ')&&e.target.classList.contains('sheet')){e.preventDefault();e.target.click()}});

/* Always Forever by Cults. The supplied recording contains AAC audio; the
   full-volume original is packaged with its matching .m4a extension.
   Change src to use another file. quietSrc is a copy mastered at the same
   low level for mobile browsers that keep media-element volume fixed at 1. */
const AMBIENT = {
  src: 'audio/beabadoobee glue song quiet.m4a',
  quietSrc: 'audio/beabadoobee glue song quiet.m4a',
  volume: 0.055
};
const ambient = $('#ambient');
const au = $('#playlist-audio');
const pl = $('#pl');
const art = $('#art');
let ti = 0;
let playRequest = 0;
let startingTrack = false;
let ambientPending = false;
try { ambient.volume = AMBIENT.volume; } catch { /* Hardware-controlled volume. */ }
const adjustableVolume = Math.abs(ambient.volume - AMBIENT.volume) < 0.001;
ambient.src = adjustableVolume ? AMBIENT.src : AMBIENT.quietSrc;

function syncAmbient() {
  if (startingTrack || !au.paused) {
    ambient.pause();
    return;
  }
  if (!ambient.paused || ambientPending) return;
  ambientPending = true;
  ambient.play().then(
    () => { ambientPending = false; },
    error => {
      ambientPending = false;
      // A quick play/pause may have cancelled an in-flight ambient start.
      // Autoplay denials instead wait for the next real gesture.
      if (error.name === 'AbortError') syncAmbient();
    }
  );
}
// Do not reload or seek this element when ducking. Its playhead stays parked.
document.addEventListener('click', syncAmbient, true);
document.addEventListener('keydown', syncAmbient, true);
window.addEventListener('pageshow', syncAmbient);

/* Sample a dominant artwork color. File URLs and some remote hosts restrict
   canvas reads, so the bundled images also have pre-sampled colors. */
const artSwatches = {
  'img/art-mamas.jpg': [221, 166, 115],
  'img/art-soda.jpg': [217, 218, 214],
  'img/art-bowie.jpg': [68, 68, 67],
  'img/art-own.jpg': [78, 27, 37]
};
const colorCache = new Map();

function darkSwatch(rgb) {
  function luminance(channels) {
    const linear = channels.map(v => v / 255 <= 0.04045 ? v / 3294.6 : ((v / 255 + 0.055) / 1.055) ** 2.4);
    return linear[0] * 0.2126 + linear[1] * 0.7152 + linear[2] * 0.0722;
  }
  let color = rgb.map(v => Math.round(v * 0.86));
  while (luminance(color) > 0.103) color = color.map(v => Math.floor(v * 0.94));
  return 'rgb(' + color.join(', ') + ')';
}

function sampleArtwork() {
  const src = art.getAttribute('src');
  if (src !== ALL_TRACKS[ti].art || !art.naturalWidth) return;
  if (!colorCache.has(src)) {
    let rgb = artSwatches[src] || [91, 100, 80];
    try {
      const canvas = document.createElement('canvas');
      canvas.width = canvas.height = 32;
      const ctx = canvas.getContext('2d', {willReadFrequently: true});
      ctx.drawImage(art, 0, 0, 32, 32);
      const pixels = ctx.getImageData(0, 0, 32, 32).data;
      const bins = new Map();
      for (let i = 0; i < pixels.length; i += 4) {
        const [r, g, b, a] = pixels.subarray(i, i + 4);
        const high = Math.max(r, g, b), low = Math.min(r, g, b);
        if (a < 160 || high < 40 || low > 225) continue;
        const key = [r, g, b].map(v => Math.floor(v / 48)).join('/');
        const weight = 1 + (high - low) / 48;
        const bin = bins.get(key) || {weight: 0, sum: [0, 0, 0]};
        bin.weight += weight;
        [r, g, b].forEach((value, j) => { bin.sum[j] += value * weight; });
        bins.set(key, bin);
      }
      const dominant = [...bins.values()].sort((a, b) => b.weight - a.weight)[0];
      if (dominant) rgb = dominant.sum.map(v => v / dominant.weight);
    } catch { /* Keep the pre-sampled color when pixels are unavailable. */ }
    colorCache.set(src, darkSwatch(rgb));
  }
  pl.style.setProperty('--widget', colorCache.get(src));
}
art.addEventListener('load', sampleArtwork);

function trackRow(t,i,number){
  return `<li data-i="${i}" class="${i === ti ? 'on' : ''}"><button type="button" aria-label="Play ${esc(t.t)}" ${i===ti?'aria-current="true"':''}><b>${number}.</b><span class="tt">${esc(t.t)}<small>${esc(t.a)}</small></span><em>${esc(t.d || '')}</em></button></li>`;
}
function renderList() {
  $('#tl').innerHTML = TRACKS.map((t,i)=>trackRow(t,i,i+1)).join('')
    + `<li class="oth" data-o="1"><button type="button" aria-haspopup="dialog" aria-controls="other" aria-expanded="${pl.classList.contains('oo')}"><b>+</b><span class="tt">Other...<small>more music</small></span><em></em></button></li>`;
  $('#extra-tl').innerHTML = EXTRA_TRACKS.map((t,i)=>trackRow(t,MAIN_TRACK_COUNT+i,i+1)).join('') || '<li class="extra-empty">More songs coming soon.</li>';
}

function updateTrack() {
  const track = ALL_TRACKS[ti];
  $('#wt').textContent = track.t;
  $('#wt').removeAttribute('title');
  $('#wt').classList.toggle('long', track.t.length > 17);
  $('#wa').textContent = track.a;
  $('#polcap').textContent = track.t;
  $('#wd').textContent = track.d || '0:00';
  $('#wc').textContent = '0:00';
  $('#wf').style.width = '0%';
  pl.style.setProperty('--widget', colorCache.get(track.art) || darkSwatch(artSwatches[track.art] || [91, 100, 80]));
  if (art.getAttribute('src') !== track.art) {
    art.src = track.art;
    art.classList.remove('dev');
    void art.offsetWidth;
    art.classList.add('dev');
  } else if (art.complete) sampleArtwork();
  renderList();
}

function updatePlayButton() {
  const active = !au.paused && !au.ended;
  body.classList.toggle('on', active);
  $('#wplay').setAttribute('aria-label', active ? 'Pause track' : 'Play track');
}
function playbackError() {
  if (cur === 2 && !turning) other(true);
  note('This track could not play. Check its audio path or choose another song.');
  $('#wt').title = 'Unable to play this track';
}
async function play() {
  const request = ++playRequest;
  startingTrack = true;
  syncAmbient();
  try {
    await au.play();
  } catch (error) {
    if (request === playRequest && error.name !== 'AbortError') playbackError();
  } finally {
    if (request === playRequest) {
      startingTrack = false;
      updatePlayButton();
      syncAmbient();
    }
  }
}
function pause() {
  playRequest++;
  startingTrack = false;
  au.pause();
  updatePlayButton();
  syncAmbient();
}
function setTrack(index, autoplay = !au.paused || startingTrack) {
  playRequest++;
  startingTrack = autoplay;
  ti = (index + ALL_TRACKS.length) % ALL_TRACKS.length;
  // Resolve from the page URL, reset the previous source and explicitly reload.
  // This is more reliable when switching local audio files on mobile browsers.
  au.pause();
  au.src = new URL(ALL_TRACKS[ti].src, document.baseURI).href;
  au.load();
  updateTrack();
  updatePlayButton();
  if (autoplay) play();
  else syncAmbient();
}

au.addEventListener('play', () => { updatePlayButton(); syncAmbient(); });
au.addEventListener('pause', () => {
  updatePlayButton();
  if (!au.ended) syncAmbient();
});
au.addEventListener('error', () => {
  if (!au.error) return;
  pause();
  playbackError();
});
au.addEventListener('ended', () => setTrack(ti + 1, true));
au.addEventListener('timeupdate', () => {
  $('#wf').style.width = (au.duration ? au.currentTime / au.duration * 100 : 0) + '%';
  $('#wc').textContent = fmt(au.currentTime);
});
au.addEventListener('loadedmetadata', () => { $('#wd').textContent = fmt(au.duration); });

$('#wplay').onclick = () => au.paused && !startingTrack ? play() : pause();
$('#wn').onclick = () => setTrack(ti + 1);
$('#wp').onclick = () => setTrack(ti - 1);
$('.wbar').onclick = event => {
  if (!Number.isFinite(au.duration)) return;
  const rect = event.currentTarget.getBoundingClientRect();
  au.currentTime = Math.max(0, Math.min(1, (event.clientX - rect.left) / rect.width)) * au.duration;
};
$('#tl').onclick = event => {
  const row = event.target.closest('li');
  if (!row) return;
  if (row.dataset.o) other(true);
  else setTrack(Number(row.dataset.i), true);
};

/* Extra playlist overlay: uses the same audio element and ambient ducking. */
const overlay = $('#playlist-overlay');
const playlistInner = pl.querySelector('.inner');
$('#extra-cover').src = EXTRA_PLAYLIST.cover;
$('#extra-title').textContent = EXTRA_PLAYLIST.title;
$('#extra-description').textContent = EXTRA_PLAYLIST.description;
function note(message) { $('#onote').textContent = message; }
function other(on) {
  const wasOpen = pl.classList.contains('oo');
  if (on === wasOpen) return;
  pl.classList.toggle('oo',on);
  overlay.hidden = !on;
  playlistInner.inert = on;
  pl.querySelectorAll('.tz').forEach(edge=>edge.inert=on);
  const trigger = $('#tl .oth button');
  if(trigger) trigger.setAttribute('aria-expanded',String(on));
  if(on){ note(''); $('#oc').focus({preventScroll:true}); }
  else if(cur===2 && !turning) trigger?.focus({preventScroll:true});
}
$('#oc').onclick = () => other(false);
overlay.onclick = event => { if(event.target===overlay) other(false); };
$('#extra-tl').onclick = event => {
  const row=event.target.closest('li[data-i]');
  if(!row) return;
  const index=Number(row.dataset.i);
  other(false);
  setTrack(index,true);
  $('#tl .oth button')?.focus({preventScroll:true});
};
overlay.addEventListener('keydown', event=>{
  if(event.key!=='Tab') return;
  const controls=[...overlay.querySelectorAll('button:not([disabled])')];
  const first=controls[0],last=controls.at(-1);
  if(event.shiftKey && document.activeElement===first){event.preventDefault();last.focus();}
  else if(!event.shiftKey && document.activeElement===last){event.preventDefault();first.focus();}
});
setTrack(0, false);

/* Birthday letter. Reverse the paper and flap transitions before accepting
   another open, including when the visitor folds the letter back quickly. */
$('#ltxt').innerHTML = LETTER.map(p => p.startsWith('**')
  ? `<strong>${esc(p.slice(2))}</strong>` : `<p>${esc(p)}</p>`).join('');
const lt = $('#lt'), env = $('#env'), reader = $('#read');
let envelopeVersion = 0;
async function openEnv() {
  if (lt.classList.contains('open')) return;
  const version = ++envelopeVersion;
  lt.classList.add('open');
  env.setAttribute('aria-expanded', 'true');
  await waitForMotion($('.e-card'), ['translate']);
  if (version !== envelopeVersion) return;
  lt.classList.add('reading');
  reader.inert = false;
  $('.sheet2').scrollTop = 0;
  if (lt.closest('.pg').classList.contains('cur')) $('#rc').focus({preventScroll: true});
}
async function closeEnv() {
  const version = ++envelopeVersion;
  lt.classList.remove('reading');
  reader.inert = true;
  await waitForMotion(reader, ['translate', 'opacity']);
  if (version !== envelopeVersion) return;
  lt.classList.remove('open');
  env.setAttribute('aria-expanded', 'false');
  if (lt.closest('.pg').classList.contains('cur')) env.focus({preventScroll: true});
}
env.onclick = openEnv;
env.onkeydown = event => {
  if (event.key === 'Enter' || event.key === ' ') { event.preventDefault(); openEnv(); }
};
$('#rc').onclick = closeEnv;

/* Mobile fallback: handle the letter's vertical finger movement ourselves.
   Some mobile browsers fail to start native scrolling inside a transformed
   page (the scrapbook leaf and the opening-paper animation both use transforms).
   This keeps the gesture local to the letter and does not affect page-turn swipes. */
const letterSheet = $('.sheet2');
let letterTouchY = null;
letterSheet.addEventListener('touchstart', event => {
  if (event.touches.length !== 1 || reader.inert || !lt.classList.contains('reading')) {
    letterTouchY = null;
    return;
  }
  letterTouchY = event.touches[0].clientY;
}, { passive: true });
letterSheet.addEventListener('touchmove', event => {
  if (letterTouchY === null || event.touches.length !== 1 || reader.inert || !lt.classList.contains('reading')) return;
  const currentY = event.touches[0].clientY;
  const deltaY = letterTouchY - currentY;
  letterTouchY = currentY;
  if (letterSheet.scrollHeight > letterSheet.clientHeight + 1) {
    if (event.cancelable) event.preventDefault();
    letterSheet.scrollTop += deltaY;
  }
}, { passive: false });
const resetLetterTouch = () => { letterTouchY = null; };
letterSheet.addEventListener('touchend', resetLetterTouch, { passive: true });
letterSheet.addEventListener('touchcancel', resetLetterTouch, { passive: true });

/* ====================== ФОТО В СЛОТАХ (обложка и два полароида на последней странице) ======================
   • Нажми на слот и выбери снимок: он уменьшится до ~1000 px и запомнится в этом браузере (localStorage).
   • Хочешь заранее положить свои фото в сам сайт? Впиши пути сюда, например cover:'photos/us.jpg'. */
const PHOTOS={cover:'img/ph.jpg',end1:'img/sm1.jpg',end2:'img/sm2.jpg'};
const fin=document.createElement('input');fin.type='file';fin.accept='image/*';
function fillSlot(el,src){el.querySelector('img').src=src;el.classList.add('has')}
function shrink(file,max,cb){const r=new FileReader();r.onload=()=>{const im=new Image();im.onload=()=>{const s=Math.min(1,max/Math.max(im.width,im.height)),c=document.createElement('canvas');c.width=Math.round(im.width*s);c.height=Math.round(im.height*s);c.getContext('2d').drawImage(im,0,0,c.width,c.height);cb(c.toDataURL('image/jpeg',.85))};im.src=r.result};r.readAsDataURL(file)}
$$('.slot').forEach(el=>{
  const k=el.dataset.k;let s=PHOTOS[k];try{s=localStorage.getItem('photo-'+k)||s}catch(e){}
  if(s)fillSlot(el,s);
  el.onclick=()=>{fin.onchange=()=>{const f=fin.files[0];if(!f)return;shrink(f,1000,d=>{fillSlot(el,d);try{localStorage.setItem('photo-'+k,d)}catch(e){}});fin.value=''};fin.click()};
});

status();
