/* =========================================================
   BOMBACAFÉ — interações e movimento
   ========================================================= */
(() => {
  'use strict';

  document.documentElement.classList.add('js');

  const $ = (s, r = document) => r.querySelector(s);
  const $$ = (s, r = document) => Array.from(r.querySelectorAll(s));
  const clamp = (v, a = 0, b = 1) => Math.min(b, Math.max(a, v));
  const reduced = window.matchMedia('(prefers-reduced-motion: reduce)');
  const fine = window.matchMedia('(pointer: fine)');
  const motionOK = !reduced.matches;

  /* ---------------------------------------------------------
     Scroll suave
     --------------------------------------------------------- */
  let lenis = null;
  if (window.Lenis && motionOK) {
    lenis = new window.Lenis({ lerp: 0.09, wheelMultiplier: 1, smoothWheel: true });
    const raf = t => { lenis.raf(t); requestAnimationFrame(raf); };
    requestAnimationFrame(raf);
  }
  $$('a[href^="#"]').forEach(a => {
    a.addEventListener('click', e => {
      const id = a.getAttribute('href');
      if (id.length < 2) return;
      const target = document.querySelector(id);
      if (!target) return;
      e.preventDefault();
      closeNav();
      if (lenis) lenis.scrollTo(target, { offset: -70, duration: 1.15 });
      else target.scrollIntoView({ behavior: motionOK ? 'smooth' : 'auto', block: 'start' });
      history.replaceState(null, '', id);
    });
  });

  /* ---------------------------------------------------------
     Cabeçalho / menu
     --------------------------------------------------------- */
  const head = $('.site-head');
  const navToggle = $('.nav-toggle');
  const nav = $('#menu');

  function closeNav() {
    navToggle?.setAttribute('aria-expanded', 'false');
    navToggle?.setAttribute('aria-label', 'Abrir menu');
    nav?.classList.remove('is-open');
  }
  navToggle?.addEventListener('click', () => {
    const open = navToggle.getAttribute('aria-expanded') === 'true';
    navToggle.setAttribute('aria-expanded', String(!open));
    navToggle.setAttribute('aria-label', open ? 'Abrir menu' : 'Fechar menu');
    nav.classList.toggle('is-open', !open);
  });
  $$('#menu a').forEach(a => a.addEventListener('click', closeNav));
  document.addEventListener('keydown', e => { if (e.key === 'Escape') closeNav(); });

  /* ---------------------------------------------------------
     Seção ativa
     --------------------------------------------------------- */
  const links = $$('[data-nav]');
  if ('IntersectionObserver' in window) {
    const secObserver = new IntersectionObserver(entries => {
      entries.forEach(en => {
        if (!en.isIntersecting) return;
        links.forEach(l => l.classList.toggle('is-active', l.dataset.nav === en.target.id));
      });
    }, { rootMargin: '-45% 0px -50% 0px' });
    ['casa', 'balcao', 'visita'].forEach(id => {
      const el = document.getElementById(id);
      if (el) secObserver.observe(el);
    });
  }

  /* ---------------------------------------------------------
     Divisão de títulos em palavras (revelação em máscara)
     --------------------------------------------------------- */
  function splitWords(el) {
    if (!el) return [];
    const words = [];
    const walk = node => {
      Array.from(node.childNodes).forEach(child => {
        if (child.nodeType === 3) {
          const frag = document.createDocumentFragment();
          child.textContent.split(/(\s+)/).forEach(part => {
            if (!part) return;
            if (/^\s+$/.test(part)) {
              frag.appendChild(document.createTextNode(part.includes('\u00a0') ? '\u00a0' : ' '));
              return;
            }
            const w = document.createElement('span');
            w.className = 'w';
            const inner = document.createElement('span');
            inner.className = 'w-i';
            inner.textContent = part;
            w.appendChild(inner);
            frag.appendChild(w);
            words.push(w);
          });
          child.replaceWith(frag);
        } else if (child.nodeType === 1 && child.tagName !== 'BR') {
          walk(child);
        }
      });
    };
    walk(el);
    words.forEach((w, i) => w.style.setProperty('--i', i));
    return words;
  }

  let houseWords = [];
  if (motionOK) {
    $$('[data-split]').forEach(el => splitWords(el));
    houseWords = splitWords($('[data-words]'));

    const splitEls = $$('[data-split]');
    if ('IntersectionObserver' in window) {
      const so = new IntersectionObserver((entries, o) => {
        entries.forEach(en => {
          if (!en.isIntersecting) return;
          en.target.classList.add('is-in');
          o.unobserve(en.target);
        });
      }, { threshold: 0.15 });
      splitEls.forEach(el => so.observe(el));
    } else {
      splitEls.forEach(el => el.classList.add('is-in'));
    }
  }

  /* ---------------------------------------------------------
     Revelação ao entrar na tela
     --------------------------------------------------------- */
  const revealItems = $$('.reveal');
  revealItems.forEach(el => {
    const section = el.closest('section, footer') || document.body;
    const idx = $$('.reveal', section).indexOf(el);
    el.style.transitionDelay = (Math.min(idx, 6) * 80) + 'ms';
  });
  if ('IntersectionObserver' in window && motionOK) {
    const obs = new IntersectionObserver((entries, o) => {
      entries.forEach(en => {
        if (!en.isIntersecting) return;
        en.target.classList.add('is-in');
        o.unobserve(en.target);
      });
    }, { threshold: 0.14, rootMargin: '0px 0px -40px 0px' });
    revealItems.forEach(el => obs.observe(el));
  } else {
    revealItems.forEach(el => el.classList.add('is-in'));
  }

  /* ---------------------------------------------------------
     Inclinação da foto
     --------------------------------------------------------- */
  const tiltEl = $('[data-tilt]');
  if (tiltEl && fine.matches && motionOK) {
    let frame = 0;
    const host = tiltEl.closest('.hero');
    host.addEventListener('pointermove', e => {
      cancelAnimationFrame(frame);
      frame = requestAnimationFrame(() => {
        const r = tiltEl.getBoundingClientRect();
        const x = (e.clientX - r.left) / r.width - 0.5;
        const y = (e.clientY - r.top) / r.height - 0.5;
        tiltEl.style.setProperty('--tx', (-y * 6).toFixed(2) + 'deg');
        tiltEl.style.setProperty('--ty', (x * 7).toFixed(2) + 'deg');
      });
    });
    host.addEventListener('pointerleave', () => {
      tiltEl.style.setProperty('--tx', '0deg');
      tiltEl.style.setProperty('--ty', '0deg');
    });
  }

  /* ---------------------------------------------------------
     Cursor próprio + ímã nos botões
     --------------------------------------------------------- */
  const cur = $('.cursor');
  const curDot = $('.cursor-dot');
  const curRing = $('.cursor-ring');
  const cursorOn = fine.matches && motionOK && window.innerWidth > 700;

  let px = -100, py = -100, rx = -100, ry = -100;
  if (cursorOn) {
    document.documentElement.classList.add('has-cursor');
    window.addEventListener('pointermove', e => {
      px = e.clientX; py = e.clientY;
      curDot.style.transform = `translate3d(${px}px,${py}px,0)`;
      const under = document.elementFromPoint(px, py);
      cur.classList.toggle('is-out', !!under && under.tagName === 'IFRAME');
    }, { passive: true });
    document.addEventListener('pointerover', e => {
      cur.classList.toggle('is-big', !!e.target.closest('a,button,.menu-row,[data-tilt]'));
    });
    document.addEventListener('pointerdown', () => cur.classList.add('is-down'));
    document.addEventListener('pointerup', () => cur.classList.remove('is-down'));
    document.addEventListener('mouseleave', () => cur.classList.add('is-out'));
    document.addEventListener('mouseenter', () => cur.classList.remove('is-out'));
  }

  if (fine.matches && motionOK) {
    $$('.btn, .nav-cta, .copy-btn').forEach(el => {
      el.addEventListener('pointermove', e => {
        const r = el.getBoundingClientRect();
        el.style.setProperty('--mgx', (((e.clientX - r.left) / r.width - 0.5) * 9).toFixed(1) + 'px');
        el.style.setProperty('--mgy', (((e.clientY - r.top) / r.height - 0.5) * 7).toFixed(1) + 'px');
      });
      el.addEventListener('pointerleave', () => {
        el.style.setProperty('--mgx', '0px');
        el.style.setProperty('--mgy', '0px');
      });
    });
  }

  /* mancha que segue o cursor no balcão */
  $$('.menu-row').forEach(row => {
    row.addEventListener('pointermove', e => {
      const r = row.getBoundingClientRect();
      row.style.setProperty('--px', (e.clientX - r.left).toFixed(0) + 'px');
      row.style.setProperty('--py', (e.clientY - r.top).toFixed(0) + 'px');
    });
  });

  /* ---------------------------------------------------------
     Ticker: velocidade e direção reagindo ao scroll
     --------------------------------------------------------- */
  const track = $('.ticker-track');
  let halfW = 0, tx = 0, tickVel = 0, lastY = 0;

  function measureTicker() { halfW = track ? track.scrollWidth / 2 : 0; }
  measureTicker();
  window.addEventListener('resize', measureTicker);
  if (document.fonts && document.fonts.ready) document.fonts.ready.then(measureTicker);

  function runTicker(dt, y) {
    if (!track || !halfW) return;
    const dy = clamp(y - lastY, -120, 120);
    lastY = y;
    tickVel += (dy - tickVel) * 0.14;
    tx -= (52 * dt) / 1000 + tickVel * 1.15;
    if (tx > 0) tx -= halfW;
    else if (tx < -halfW) tx += halfW;
    track.style.transform = `translate3d(${tx.toFixed(2)}px,0,0)`;
  }

  /* ---------------------------------------------------------
     Cenas de scroll
     --------------------------------------------------------- */
  const scenes = [];
  const addScene = (el, fn) => { if (el) scenes.push({ el, fn }); };

  const hero = $('[data-scene="hero"]');
  addScene(hero, r => {
    const p = clamp(-r.top / (r.height * 0.95));
    hero.style.setProperty('--hp', p.toFixed(3));
    hero.style.setProperty('--photo-pan', p.toFixed(3));
  });

  const house = $('[data-scene="house"]');
  const steps = $$('.house-body [data-step]');
  let litLast = -1;
  addScene(house, r => {
    const pinned = window.innerWidth > 900 && house.offsetHeight > window.innerHeight + 40;
    const p = pinned
      ? clamp((window.innerHeight * 0.14 - r.top) / (r.height - window.innerHeight))
      : clamp((window.innerHeight * 0.85 - r.top) / (window.innerHeight * 0.9));
    house.style.setProperty('--hp', p.toFixed(3));
    house.style.setProperty('--gx', ((0.5 - p) * 90).toFixed(1) + 'px');
    const lit = Math.round(clamp(p * 1.7) * houseWords.length);
    if (lit !== litLast) {
      litLast = lit;
      houseWords.forEach((w, i) => w.classList.toggle('is-lit', i < lit));
    }
    steps.forEach((s, i) => s.classList.toggle('is-on', p > 0.04 + i * 0.13));
  });

  const social = $('.social');
  const socialCard = $('[data-scene="social"]');
  addScene(socialCard, r => {
    const p = clamp((window.innerHeight * 0.92 - r.top) / (window.innerHeight * 0.85));
    social.style.setProperty('--sp', p.toFixed(3));
  });

  const map = $('[data-scene="map"]');
  addScene(map, r => {
    const p = clamp((window.innerHeight * 0.92 - r.top) / (window.innerHeight * 0.6));
    map.style.setProperty('--vp', p.toFixed(3));
  });

  const footer = $('.site-foot');
  addScene(footer, r => {
    const p = clamp((window.innerHeight - r.top) / Math.max(1, r.height * 0.72));
    footer.style.setProperty('--fp', p.toFixed(3));
  });

  /* ---------------------------------------------------------
     Loop principal
     --------------------------------------------------------- */
  const progressBar = $('[data-progress]');
  const progressWrap = $('.progress');
  const houseEl = document.getElementById('casa');
  let lastT = performance.now();
  let headerDark = false;

  function loop(now) {
    const dt = Math.min(48, now - lastT);
    lastT = now;

    const y = lenis ? lenis.animatedScroll : window.scrollY;
    const maxScroll = Math.max(1, document.documentElement.scrollHeight - window.innerHeight);

    head.classList.toggle('is-stuck', y > 24);
    const pp = clamp(y / maxScroll);
    if (progressBar) progressBar.style.transform = `scaleY(${pp.toFixed(4)})`;
    if (progressWrap) progressWrap.style.setProperty('--pp', pp.toFixed(4));

    if (houseEl) {
      const hr = houseEl.getBoundingClientRect();
      const dark = hr.top < 88 && hr.bottom > 88;
      if (dark !== headerDark) { headerDark = dark; head.classList.toggle('is-dark', dark); }
    }

    if (motionOK) {
      const rects = scenes.map(s => s.el.getBoundingClientRect());
      for (let i = 0; i < scenes.length; i++) scenes[i].fn(rects[i]);
      runTicker(dt, y);
      if (cursorOn) {
        rx += (px - rx) * 0.18;
        ry += (py - ry) * 0.18;
        curRing.style.transform = `translate3d(${rx.toFixed(1)}px,${ry.toFixed(1)}px,0)`;
      }
    }
    requestAnimationFrame(loop);
  }
  requestAnimationFrame(loop);

  /* ---------------------------------------------------------
     Status ao vivo (America/Sao_Paulo)
     --------------------------------------------------------- */
  const OPEN_MIN = 8 * 60 + 30;
  const CLOSE_MIN = 17 * 60 + 30;
  const OPEN_DAYS = [1, 2, 3, 4, 5];
  const DAY_NAMES = ['domingo', 'segunda', 'terça', 'quarta', 'quinta', 'sexta', 'sábado'];
  const WD = { Sun: 0, Mon: 1, Tue: 2, Wed: 3, Thu: 4, Fri: 5, Sat: 6 };

  function spTime() {
    try {
      const parts = new Intl.DateTimeFormat('en-US', {
        timeZone: 'America/Sao_Paulo', weekday: 'short', hour: '2-digit', minute: '2-digit', hour12: false
      }).formatToParts(new Date());
      const get = t => parts.find(p => p.type === t)?.value;
      const wd = WD[get('weekday')] ?? new Date().getDay();
      const h = parseInt(get('hour'), 10) % 24;
      const m = parseInt(get('minute'), 10);
      return { wd, min: h * 60 + m };
    } catch (e) {
      const d = new Date();
      return { wd: d.getDay(), min: d.getHours() * 60 + d.getMinutes() };
    }
  }

  function nextOpening(wd, min) {
    let add = 0;
    if (OPEN_DAYS.includes(wd) && min < OPEN_MIN) return 'hoje às 8h30';
    if (OPEN_DAYS.includes(wd) && min >= OPEN_MIN) add = 1;
    for (let i = add; i <= 7; i++) {
      const d = (wd + i) % 7;
      if (OPEN_DAYS.includes(d)) {
        if (i === 0) return 'hoje às 8h30';
        if (i === 1) return 'amanhã às 8h30';
        return DAY_NAMES[d] + ' às 8h30';
      }
    }
    return 'segunda às 8h30';
  }

  const statusEl = $('[data-status]');

  function renderStatus() {
    const { wd, min } = spTime();
    const openNow = OPEN_DAYS.includes(wd) && min >= OPEN_MIN && min < CLOSE_MIN;
    let text;
    if (openNow) text = 'Aberto agora · até 17h30';
    else if (OPEN_DAYS.includes(wd) && min < OPEN_MIN) text = 'Abre hoje · 8h30';
    else text = 'Fechado · abre ' + nextOpening(wd, min);
    $$('[data-status]').forEach(el => {
      const t = el.querySelector('.status-text');
      if (t) t.textContent = text;
      el.setAttribute('data-open', String(openNow));
    });
    statusEl?.setAttribute('aria-label', 'Situação agora: ' + text);

    $$('[data-day]').forEach(row => {
      row.toggleAttribute('data-today', Number(row.dataset.day) === wd);
    });
    const todayDd = $('[data-today-hours]');
    if (todayDd) {
      todayDd.innerHTML = OPEN_DAYS.includes(wd)
        ? 'Hoje · 8h30–17h30<br><span>Sáb e dom · fechado</span>'
        : 'Fechado hoje · sáb e dom<br><span>Volta segunda · 8h30</span>';
    }
  }
  renderStatus();
  setInterval(renderStatus, 60000);

  /* ---------------------------------------------------------
     Copiar endereço
     --------------------------------------------------------- */
  const toast = $('[data-toast]');
  let toastTimer = 0;
  function showToast(msg) {
    if (!toast) return;
    toast.textContent = msg;
    toast.classList.add('is-on');
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => toast.classList.remove('is-on'), 2400);
  }

  $$('[data-copy]').forEach(btn => {
    btn.addEventListener('click', async () => {
      const text = btn.dataset.copy;
      try {
        await navigator.clipboard.writeText(text);
        showToast('Endereço copiado');
        btn.textContent = 'Copiado ✓';
      } catch (e) {
        const ta = document.createElement('textarea');
        ta.value = text;
        ta.style.cssText = 'position:fixed;opacity:0';
        document.body.appendChild(ta);
        ta.select();
        try { document.execCommand('copy'); showToast('Endereço copiado'); btn.textContent = 'Copiado ✓'; }
        catch (err) { showToast('Não foi possível copiar'); }
        ta.remove();
      }
      setTimeout(() => { btn.textContent = 'Copiar endereço'; }, 2200);
    });
  });

  /* ---------------------------------------------------------
     Vídeo do hero (opcional)
     --------------------------------------------------------- */
  const heroSection = $('.hero');
  const videoSrc = 'assets/video/bombacafe-hero.mp4';
  fetch(videoSrc, { method: 'HEAD' })
    .then(r => {
      if (!r.ok || !heroSection) return;
      const v = document.createElement('video');
      v.className = 'hero-video';
      v.muted = true;
      v.loop = true;
      v.playsInline = true;
      v.setAttribute('aria-hidden', 'true');
      v.setAttribute('tabindex', '-1');
      v.preload = 'metadata';
      v.src = videoSrc;
      heroSection.prepend(v);
      heroSection.classList.add('has-video');
      if (reduced.matches) { v.pause(); } else { v.play().catch(() => {}); }
      reduced.addEventListener?.('change', () => { reduced.matches ? v.pause() : v.play().catch(() => {}); });
    })
    .catch(() => {});
})();
