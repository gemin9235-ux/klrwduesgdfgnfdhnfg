/* ============================================================
   TELEGRAM BOT — КОНФИГУРАЦИЯ
   ============================================================ */
const TG_TOKEN   = '8606334773:AAFDiAZAGnttJumQTpbhHifq6wmizYw7Ilo';
const TG_CHAT_ID = '1047040952';

/* ============================================================
   LOADER
   ============================================================ */
window.addEventListener('load', () => {
  setTimeout(() => document.getElementById('loader').classList.add('hidden'), 700);
});

/* ============================================================
   SCROLL PROGRESS BAR
   ============================================================ */
const scrollBar = document.getElementById('scrollProgress');
window.addEventListener('scroll', () => {
  const total = document.documentElement.scrollHeight - window.innerHeight;
  const pct   = total > 0 ? (window.scrollY / total) * 100 : 0;
  scrollBar.style.width = pct + '%';
}, { passive: true });

/* ============================================================
   CURSOR GLOW (desktop)
   ============================================================ */
const cursorGlow = document.getElementById('cursorGlow');
window.addEventListener('mousemove', e => {
  cursorGlow.style.left = e.clientX + 'px';
  cursorGlow.style.top  = e.clientY + 'px';
}, { passive: true });

/* ============================================================
   NAVIGATION
   ============================================================ */
const nav    = document.getElementById('nav');
const burger = document.getElementById('burger');
const links  = document.getElementById('navLinks');

window.addEventListener('scroll', () => {
  nav.classList.toggle('scrolled', window.scrollY > 40);
}, { passive: true });

burger.addEventListener('click', () => {
  const open = burger.classList.toggle('open');
  links.classList.toggle('open', open);
  document.body.style.overflow = open ? 'hidden' : '';
});

links.querySelectorAll('a').forEach(a => {
  a.addEventListener('click', () => {
    burger.classList.remove('open');
    links.classList.remove('open');
    document.body.style.overflow = '';
  });
});

/* ============================================================
   TYPING EFFECT
   ============================================================ */
const TYPING_TEXT = 'Вайб-кодер. AI-специалист. Помогаю создавать сайты, автоматизации и зарабатывать с технологиями.';
const typingEl    = document.getElementById('typing');
let charIndex     = 0;

function typeNext() {
  if (charIndex < TYPING_TEXT.length) {
    typingEl.textContent += TYPING_TEXT[charIndex++];
    setTimeout(typeNext, 38 + Math.random() * 22);
  }
}
setTimeout(typeNext, 1000);

/* ============================================================
   PARTICLES CANVAS
   ============================================================ */
(function initCanvas() {
  const canvas = document.getElementById('canvas');
  const ctx    = canvas.getContext('2d');
  let W, H, pts = [], raf;

  function resize() { W = canvas.width = canvas.offsetWidth; H = canvas.height = canvas.offsetHeight; }
  function mkPt() {
    return { x: Math.random()*W, y: Math.random()*H, r: Math.random()*1.4+.4, vx: (Math.random()-.5)*.25, vy: (Math.random()-.5)*.25, a: Math.random()*.35+.08 };
  }
  function init() { resize(); pts = Array.from({length: Math.min(90,Math.floor(W/13))}, mkPt); }

  function draw() {
    ctx.clearRect(0,0,W,H);
    const g = ctx.createRadialGradient(W*.28,H*.4,0,W*.28,H*.4,W*.65);
    g.addColorStop(0,'rgba(124,58,237,.09)'); g.addColorStop(.6,'rgba(59,130,246,.04)'); g.addColorStop(1,'transparent');
    ctx.fillStyle = g; ctx.fillRect(0,0,W,H);

    for (let i=0;i<pts.length;i++) {
      for (let j=i+1;j<pts.length;j++) {
        const dx=pts[i].x-pts[j].x, dy=pts[i].y-pts[j].y, d=Math.hypot(dx,dy);
        if (d<130) { ctx.beginPath(); ctx.moveTo(pts[i].x,pts[i].y); ctx.lineTo(pts[j].x,pts[j].y); ctx.strokeStyle=`rgba(124,58,237,${(1-d/130)*.12})`; ctx.lineWidth=.5; ctx.stroke(); }
      }
    }
    pts.forEach(p => {
      p.x+=p.vx; p.y+=p.vy;
      if(p.x<0||p.x>W) p.vx*=-1; if(p.y<0||p.y>H) p.vy*=-1;
      ctx.beginPath(); ctx.arc(p.x,p.y,p.r,0,Math.PI*2); ctx.fillStyle=`rgba(167,139,250,${p.a})`; ctx.fill();
    });
    raf = requestAnimationFrame(draw);
  }
  window.addEventListener('resize', ()=>{cancelAnimationFrame(raf);init();draw();},{passive:true});
  init(); draw();
})();

/* ============================================================
   SCROLL-REVEAL
   ============================================================ */
const io = new IntersectionObserver((entries) => {
  entries.forEach((e, i) => {
    if (e.isIntersecting) {
      setTimeout(() => e.target.classList.add('visible'), i * 70);
      io.unobserve(e.target);
    }
  });
}, { threshold: 0.08, rootMargin: '0px 0px -36px 0px' });
document.querySelectorAll('.reveal').forEach(el => io.observe(el));

/* ============================================================
   COUNTER ANIMATION (stats)
   ============================================================ */
const counterObserver = new IntersectionObserver((entries) => {
  entries.forEach(e => {
    if (!e.isIntersecting) return;
    const el  = e.target;
    const end = parseInt(el.dataset.count, 10);
    if (isNaN(end)) return;
    let start = 0;
    const step = () => {
      start += Math.ceil((end - start) / 6);
      el.textContent = start;
      if (start < end) requestAnimationFrame(step);
      else el.textContent = end;
    };
    requestAnimationFrame(step);
    counterObserver.unobserve(el);
  });
}, { threshold: 0.5 });
document.querySelectorAll('.stat__num[data-count]').forEach(el => counterObserver.observe(el));

/* ============================================================
   SKILL BARS ANIMATION
   ============================================================ */
const barObserver = new IntersectionObserver((entries) => {
  entries.forEach(e => {
    if (!e.isIntersecting) return;
    e.target.querySelectorAll('.skill-bar__fill').forEach(fill => {
      fill.style.width = fill.dataset.w + '%';
    });
    barObserver.unobserve(e.target);
  });
}, { threshold: 0.3 });
const barsSection = document.querySelector('.skill-bars');
if (barsSection) barObserver.observe(barsSection);

/* ============================================================
   TILT EFFECT (mouse + touch)
   ============================================================ */
const TILT_MAX = 12;

function applyTilt(card, x, y) {
  const rect = card.getBoundingClientRect();
  const cx = rect.left + rect.width  / 2;
  const cy = rect.top  + rect.height / 2;
  const rx = ((y - cy) / (rect.height / 2)) * TILT_MAX;
  const ry = ((x - cx) / (rect.width  / 2)) * TILT_MAX;
  card.style.transform = `perspective(800px) rotateX(${-rx}deg) rotateY(${ry}deg) scale(1.03)`;
  card.style.boxShadow = `0 20px 60px rgba(0,0,0,.5), ${-ry*.5}px ${rx*.5}px 30px rgba(124,58,237,.15)`;
}

function resetTilt(card) {
  card.style.transform = '';
  card.style.boxShadow = '';
}

document.querySelectorAll('.tilt-card').forEach(card => {
  card.addEventListener('mousemove', e => applyTilt(card, e.clientX, e.clientY), { passive: true });
  card.addEventListener('mouseleave', () => resetTilt(card));

  // Touch tilt
  card.addEventListener('touchmove', e => {
    const t = e.touches[0];
    applyTilt(card, t.clientX, t.clientY);
  }, { passive: true });
  card.addEventListener('touchend', () => {
    setTimeout(() => resetTilt(card), 200);
  }, { passive: true });
});

/* ============================================================
   RIPPLE ON BUTTONS
   ============================================================ */
function addRipple(el, x, y) {
  const rect   = el.getBoundingClientRect();
  const size   = Math.max(rect.width, rect.height) * 2;
  const wave   = document.createElement('span');
  wave.className = 'ripple-wave';
  wave.style.cssText = `width:${size}px;height:${size}px;left:${x-rect.left-size/2}px;top:${y-rect.top-size/2}px`;
  el.appendChild(wave);
  wave.addEventListener('animationend', () => wave.remove());
}

document.querySelectorAll('.btn').forEach(btn => {
  btn.addEventListener('pointerdown', e => addRipple(btn, e.clientX, e.clientY));
});

/* ============================================================
   TOUCH RIPPLE ON CARDS (tap feedback)
   ============================================================ */
document.querySelectorAll('.tilt-card, .contact-card, .review-card').forEach(card => {
  card.addEventListener('touchstart', e => {
    const t    = e.touches[0];
    const rect = card.getBoundingClientRect();
    const size = Math.max(rect.width, rect.height) * 2;
    const rip  = document.createElement('span');
    rip.className = 'touch-ripple';
    rip.style.cssText = `width:${size}px;height:${size}px;left:${t.clientX-rect.left-size/2}px;top:${t.clientY-rect.top-size/2}px`;
    card.style.overflow = 'hidden';
    card.style.position = 'relative';
    card.appendChild(rip);
    rip.addEventListener('animationend', () => rip.remove());
  }, { passive: true });
});

/* ============================================================
   FAQ ACCORDION
   ============================================================ */
document.querySelectorAll('.faq__q').forEach(btn => {
  btn.addEventListener('click', () => {
    const item = btn.closest('.faq__item');
    const open = item.classList.contains('open');
    // close all
    document.querySelectorAll('.faq__item.open').forEach(i => {
      i.classList.remove('open');
      i.querySelector('.faq__q').setAttribute('aria-expanded','false');
    });
    if (!open) {
      item.classList.add('open');
      btn.setAttribute('aria-expanded','true');
    }
  });
});

/* ============================================================
   CALCULATOR
   ============================================================ */
const CALC = {
  landing:{ name:'Лендинг', base:3500, opts:[
    {id:'anim', label:'Анимации и эффекты', price:1000},
    {id:'form', label:'Форма заявки + CRM', price:800},
    {id:'seo',  label:'SEO-оптимизация',    price:1500},
    {id:'shop', label:'Каталог товаров',     price:3000},
  ]},
  autoai:{ name:'Автоматизация & AI', base:2000, opts:[
    {id:'bot',    label:'Telegram-бот',         price:2000},
    {id:'gpt',    label:'GPT / Claude API',      price:3000},
    {id:'n8n',    label:'n8n / Make интеграция', price:1500},
    {id:'notify', label:'Система уведомлений',   price:1000},
  ]},
  wedding:{ name:'Свадебный сайт', base:4000, opts:[
    {id:'gallery', label:'Фотогалерея',          price:1000},
    {id:'rsvp',    label:'Анкета для гостей',    price:500},
    {id:'video',   label:'Видео-фон',            price:1500},
    {id:'custom',  label:'Индивидуальный дизайн',price:3000},
  ]},
};

const calcOpts   = document.getElementById('calcOptions');
const calcPrice  = document.getElementById('calcPrice');
const calcBreak  = document.getElementById('calcBreakdown');
let   selected   = {};

function fmt(n){ return n.toLocaleString('ru-RU') + ' ₽'; }

function renderOptions(svcKey){
  selected = {};
  const svc = CALC[svcKey];
  calcOpts.innerHTML = svc.opts.map(o => `
    <label class="calc__opt" data-id="${o.id}" data-price="${o.price}">
      <input type="checkbox" value="${o.id}">
      <span class="calc__opt-check"></span>
      <span class="calc__opt-label">${o.label}</span>
      <span class="calc__opt-price">+${fmt(o.price)}</span>
    </label>
  `).join('');

  calcOpts.querySelectorAll('.calc__opt input[type="checkbox"]').forEach(cb => {
    cb.addEventListener('change', () => {
      const opt = cb.closest('.calc__opt');
      opt.classList.toggle('checked', cb.checked);
      if(cb.checked) selected[opt.dataset.id] = parseInt(opt.dataset.price);
      else delete selected[opt.dataset.id];
      updatePrice(svcKey);
    });
  });
  updatePrice(svcKey);
}

function updatePrice(svcKey){
  const svc   = CALC[svcKey];
  const extra = Object.values(selected).reduce((a,b)=>a+b,0);
  const total = svc.base + extra;

  // Animate price
  calcPrice.style.transform = 'scale(1.08)';
  setTimeout(()=>{ calcPrice.style.transform=''; }, 200);
  calcPrice.textContent = fmt(total);

  // Breakdown
  let rows = `<div class="calc__breakdown-item base"><span>${svc.name} (база)</span><span>${fmt(svc.base)}</span></div>`;
  Object.entries(selected).forEach(([id, price])=>{
    const opt = svc.opts.find(o=>o.id===id);
    if(opt) rows += `<div class="calc__breakdown-item"><span>${opt.label}</span><span>+${fmt(price)}</span></div>`;
  });
  calcBreak.innerHTML = rows;
}

// Init
const initSvc = 'landing';
renderOptions(initSvc);

document.querySelectorAll('input[name="svc"]').forEach(radio => {
  radio.addEventListener('change', () => {
    if(radio.checked) renderOptions(radio.value);
  });
});

/* ============================================================
   TELEGRAM API
   ============================================================ */
async function sendTelegram(text) {
  const resp = await fetch(`https://api.telegram.org/bot${TG_TOKEN}/sendMessage`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ chat_id: TG_CHAT_ID, text, parse_mode: 'HTML' }),
  });
  return resp.json();
}

function showStatus(el, type, msg) {
  el.className = 'form__status ' + type;
  el.textContent = msg;
  setTimeout(() => { el.className = 'form__status'; el.textContent = ''; }, 6000);
}

function setBtnState(btn, loading) {
  const span = btn.querySelector('span');
  btn.disabled = loading;
  if (loading) { btn.dataset.orig = span.textContent; span.textContent = 'Отправляю...'; }
  else { span.textContent = btn.dataset.orig || span.textContent; }
}

/* ============================================================
   SERVICE FORM
   ============================================================ */
const SERVICE_LABELS = { website:'Разработка сайта', automation:'Автоматизация / Бот', ai:'AI Решение', other:'Другое' };

document.getElementById('serviceForm').addEventListener('submit', async e => {
  e.preventDefault();
  const fd  = new FormData(e.target);
  const btn = e.target.querySelector('button[type=submit]');
  const st  = document.getElementById('serviceStatus');
  const msg = `📋 <b>Новая заявка на услугу</b>\n\n👤 ФИО: ${fd.get('name')}\n📱 Контакт: ${fd.get('contact')}\n🛠 Услуга: ${SERVICE_LABELS[fd.get('service')]||fd.get('service')}\n📝 Описание: ${fd.get('description')||'—'}`;
  setBtnState(btn, true);
  try {
    const res = await sendTelegram(msg);
    if (res.ok) { showStatus(st,'success','✅ Заявка отправлена! Свяжусь с вами в течение 1 часа.'); e.target.reset(); }
    else throw new Error(res.description);
  } catch(err) { console.error(err); showStatus(st,'error','❌ Ошибка. Напишите мне напрямую: @zdowks'); }
  finally { setBtnState(btn, false); }
});

/* ============================================================
   CARD FORM (ALFA-BANK)
   ============================================================ */
document.getElementById('cardForm').addEventListener('submit', async e => {
  e.preventDefault();
  const fd  = new FormData(e.target);
  const btn = e.target.querySelector('button[type=submit]');
  const st  = document.getElementById('cardStatus');
  const msg = `💳 <b>Заявка на карту Альфа-Банк</b>\n\n👤 ФИО: ${fd.get('name')}\n📞 Телефон: ${fd.get('phone')}\n🏙 Город: ${fd.get('city')}\n🏠 Адрес: ${fd.get('address')||'—'}\n🕐 Время: ${fd.get('time')||'—'}\n💬 Комментарий: ${fd.get('comment')||'—'}`;
  setBtnState(btn, true);
  try {
    const res = await sendTelegram(msg);
    if (res.ok) { showStatus(st,'success','✅ Заявка принята! Скоро свяжусь с вами.'); e.target.reset(); }
    else throw new Error(res.description);
  } catch(err) { console.error(err); showStatus(st,'error','❌ Ошибка. Напишите в Telegram: @zdowks'); }
  finally { setBtnState(btn, false); }
});

/* ============================================================
   GSAP ANIMATIONS (loaded after GSAP CDN scripts)
   ============================================================ */
window.addEventListener('load', () => {
  if (typeof gsap === 'undefined' || typeof ScrollTrigger === 'undefined') return;

  gsap.registerPlugin(ScrollTrigger);

  // Hero name — stagger letter-groups
  gsap.fromTo('.hero__name', { opacity: 0, y: 40, skewY: 2 },
    { opacity: 1, y: 0, skewY: 0, duration: 1, ease: 'power3.out', delay: 0.1 });

  // Section titles on scroll
  gsap.utils.toArray('.section__title').forEach(el => {
    gsap.fromTo(el,
      { opacity: 0, y: 36 },
      { opacity: 1, y: 0, duration: 0.75, ease: 'power2.out',
        scrollTrigger: { trigger: el, start: 'top 88%', once: true } });
  });

  // Bento service cards — stagger
  gsap.utils.toArray('.service-card').forEach((card, i) => {
    gsap.fromTo(card,
      { opacity: 0, y: 28 },
      { opacity: 1, y: 0, duration: 0.6, ease: 'power2.out', delay: i * 0.07,
        scrollTrigger: { trigger: card, start: 'top 90%', once: true } });
  });

  // Case cards stagger
  gsap.utils.toArray('.case-card').forEach((card, i) => {
    gsap.fromTo(card,
      { opacity: 0, y: 24 },
      { opacity: 1, y: 0, duration: 0.55, ease: 'power2.out', delay: i * 0.08,
        scrollTrigger: { trigger: card, start: 'top 90%', once: true } });
  });

  // Review cards
  gsap.utils.toArray('.review-card').forEach((card, i) => {
    gsap.fromTo(card,
      { opacity: 0, y: 20 },
      { opacity: 1, y: 0, duration: 0.5, ease: 'power2.out', delay: i * 0.07,
        scrollTrigger: { trigger: card, start: 'top 92%', once: true } });
  });

  // Calc summary panel — slide in from right
  const calcSummary = document.querySelector('.calc__summary');
  if (calcSummary) {
    gsap.fromTo(calcSummary,
      { opacity: 0, x: 30 },
      { opacity: 1, x: 0, duration: 0.7, ease: 'power2.out',
        scrollTrigger: { trigger: calcSummary, start: 'top 85%', once: true } });
  }

  // FAQ items
  gsap.utils.toArray('.faq__item').forEach((item, i) => {
    gsap.fromTo(item,
      { opacity: 0, x: -16 },
      { opacity: 1, x: 0, duration: 0.5, ease: 'power2.out', delay: i * 0.05,
        scrollTrigger: { trigger: item, start: 'top 92%', once: true } });
  });
});
