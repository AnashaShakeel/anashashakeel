/* ===== EDIT HERE: PHOTOS (6 is perfect) — put files in /photos ===== */
const PHOTOS = ["photos/1.jpg","photos/2.jpg","photos/3.jpg","photos/4.jpg","photos/5.jpg","photos/6.jpg"];

/* ===== EDIT HERE: VIDEOS (6 is perfect) =====
   video files   -> videos/1.mp4 ... videos/6.mp4
   cover pictures -> videos/covers/1.jpg ... videos/covers/6.jpg   */
const VIDEOS = [1,2,3,4,5,6].map(n => ({ video:`videos/${n}.mp4`, cover:`videos/covers/${n}.jpg` }));

/* ===== EDIT HERE: KIND WORDS chats (3 screenshots) — put files in /images ===== */
const REVIEWS = ["images/review-chat.jpg","images/review-chat-2.jpg","images/review-chat-3.jpg"];

/* ---- photos + videos + lightbox ---- */
const lb = document.getElementById('lb'), lbImg = lb.querySelector('img'), lbVid = lb.querySelector('video');
const closeLB = () => { lb.classList.remove('on','tall'); lbVid.pause(); lbVid.removeAttribute('src'); lbVid.load(); };
function openImg(src, tall){ lbVid.style.display='none'; lbImg.style.display='block'; lbImg.src = src; lb.classList.toggle('tall', !!tall); lb.classList.add('on'); }
function openVid(src){ lbImg.style.display='none'; lbVid.style.display='block'; lbVid.src = src; lb.classList.remove('tall'); lb.classList.add('on'); lbVid.play().catch(()=>{}); }
document.getElementById('gallery').innerHTML = PHOTOS.map(p => `<figure><img src="${p}" alt="" onerror="this.remove()"></figure>`).join('');
document.getElementById('gallery').addEventListener('click', e => {
  const i = e.target.closest('figure')?.querySelector('img'); if(!i) return; openImg(i.src);
});
const reviewsEl = document.getElementById('reviews');
reviewsEl.innerHTML = REVIEWS.map((r,n) => `
  <figure class="proof">
    <img src="${r}" alt="Client chat ${n+1}" onerror="this.parentNode.classList.add('empty');this.remove()">
    <span class="ph"><b>💬</b>Chat ${n+1}<small>${r}</small></span>
  </figure>`).join('');
reviewsEl.addEventListener('click', e => {
  const i = e.target.closest('.proof')?.querySelector('img'); if(i) openImg(i.src, true);
});

document.getElementById('vgrid').innerHTML = VIDEOS.map((v,n) => `
  <figure class="vid" data-src="${v.video}">
    <span class="ph"><b>▶</b>Video ${n+1}<small>${v.cover}</small></span>
    <img src="${v.cover}" alt="Video ${n+1} cover" onerror="this.remove()">
    <i class="play">▶</i>
  </figure>`).join('');
document.getElementById('vgrid').addEventListener('click', e => {
  const f = e.target.closest('.vid'); if(f && f.querySelector('img')) openVid(f.dataset.src);
});
lb.addEventListener('click', e => { if(e.target !== lbVid) closeLB(); });
document.addEventListener('keydown', e => e.key === 'Escape' && closeLB());

/* ---- count-up numbers ---- */
const fmt = n => n >= 1e6 ? (n/1e6).toFixed(1).replace('.0','')+'M' : n >= 1e4 ? Math.round(n/1e3)+'K' : n;
const io = new IntersectionObserver(es => es.forEach(e => {
  if(!e.isIntersecting) return; io.unobserve(e.target);
  const el = e.target, end = +el.dataset.n, s = el.dataset.s || ''; let t0;
  const step = t => { t0 ??= t; const p = Math.min((t-t0)/1400,1);
    el.textContent = fmt(Math.round(end*(1-Math.pow(1-p,3)))) + (p===1?s:''); if(p<1) requestAnimationFrame(step); };
  requestAnimationFrame(step);
}), {threshold:.6});
document.querySelectorAll('[data-n]').forEach(el => io.observe(el));

/* ===== SOFT ANIMATIONS ===== */
const still = matchMedia('(prefers-reduced-motion: reduce)').matches;

/* scroll progress bar + hero parallax */
const bar = document.getElementById('bar'), h1 = document.querySelector('.hero h1');
addEventListener('scroll', () => {
  const max = document.documentElement.scrollHeight - innerHeight;
  bar.style.transform = `scaleX(${max ? scrollY / max : 0})`;
  if(!still && scrollY < innerHeight) h1.style.transform = `translateY(${scrollY * .18}px)`;
}, {passive:true});

/* soft reveal on scroll, with a little stagger */
document.querySelectorAll('section h2, .tile, .wall span, .services article, .stats div, blockquote, .gallery figure, .vid, .baitem, .proof, .sub, footer h2, footer .socials, .cform')
  .forEach((el, i) => { el.classList.add('rv'); el.style.setProperty('--d', (i % 4) * .08 + 's'); });
const rv = new IntersectionObserver(es => es.forEach(e => {
  if(e.isIntersecting){ e.target.classList.add('in'); rv.unobserve(e.target); }
}), {threshold:.15});
document.querySelectorAll('.rv').forEach(el => rv.observe(el));

/* highlight current section in nav */
const links = [...document.querySelectorAll('.nav a')];
const spy = new IntersectionObserver(es => es.forEach(e => {
  if(e.isIntersecting) links.forEach(a => a.classList.toggle('act', a.getAttribute('href') === '#' + e.target.id));
}), {rootMargin:'-45% 0px -50% 0px'});
document.querySelectorAll('header[id], section[id], footer[id]').forEach(s => spy.observe(s));

/* soft glow that follows the cursor (desktop only) */
const glow = document.getElementById('glow');
if(!still && matchMedia('(hover:hover)').matches)
  addEventListener('mousemove', e => glow.style.transform = `translate(${e.clientX}px,${e.clientY}px)`, {passive:true});

/* before / after slider (3 clients) */
const BA = [
  {name:"Mufliha’s Kitchen", handle:"@muflihas_kitchen", before:"images/grid-before.jpg", after:"images/grid-after.jpg"},
  {name:"Students Wings", handle:"@studentswings_", before:"images/ba-sw-before.jpg", after:"images/ba-sw-after.jpg"},
  {name:"Esero", handle:"@esero.pk", before:"images/ba-esero-before.jpg", after:"images/ba-esero-after.jpg"}
];
document.getElementById('bas').innerHTML = BA.map(c => `
  <figure class="baitem">
    <div class="ba">
      <img src="${c.after}" alt="${c.name} Instagram grid after">
      <img src="${c.before}" alt="${c.name} Instagram grid before" class="top">
      <span class="lab l">Before</span><span class="lab r">After</span>
      <input type="range" min="0" max="100" value="50" aria-label="Before and after slider for ${c.name}">
    </div>
    <figcaption><strong>${c.name}</strong><span>${c.handle}</span></figcaption>
  </figure>`).join('');
document.querySelectorAll('.ba').forEach(el => {
  el.querySelector('input').addEventListener('input', e => el.style.setProperty('--r', (100 - e.target.value) + '%'));
});

/* ---- contact form: sends the message to Anasha's Gmail via FormSubmit ---- */
const cform = document.getElementById('cform'), fstatus = document.getElementById('fstatus');
cform.addEventListener('submit', async e => {
  e.preventDefault();
  const btn = cform.querySelector('button'); btn.disabled = true; btn.textContent = 'Sending…'; fstatus.className = 'fstatus';
  try {
    const r = await fetch(cform.action, {method:'POST', headers:{Accept:'application/json'}, body:new FormData(cform)});
    const d = await r.json();
    if(!r.ok || d.success === 'false') throw new Error();
    cform.reset(); fstatus.textContent = 'Thank you! Your message has been sent ✨'; fstatus.className = 'fstatus ok';
  } catch(err) {
    fstatus.textContent = 'Oops, something went wrong. Please email me directly instead.'; fstatus.className = 'fstatus bad';
  }
  btn.disabled = false; btn.textContent = 'Send message';
});
