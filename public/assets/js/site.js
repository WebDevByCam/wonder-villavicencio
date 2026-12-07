/*
 * Wonder Villavicencio — comportamiento de la página principal.
 * Todo vive dentro de un bloque { } para que las variables no queden globales.
 * Depende de Lenis (assets/js/lenis.min.js), que se carga antes que este archivo.
 */
{
  /* ============ CONFIGURACIÓN DE RESERVAS ============
   modo 'whatsapp': los botones abren el panel de reserva con el aviso de diciembre y envían el mensaje por WhatsApp.
   modo 'online':   los botones abren directamente el sistema de reservas (sari-plus) en otra pestaña.
   Cuando Wonder vuelva a su sistema propio, cambia modo a 'online'. */
  const RESERVA = {
    modo: 'whatsapp',
    whatsapp: '573150777799',
    online:
      'https://app.sari-plus.com/reservationOnline?owner=e6d5ccae-f69a-493e-bcb8-00a901a60592',
  };

  const $ = (s, c = document) => c.querySelector(s),
    $$ = (s, c = document) => [...c.querySelectorAll(s)];
  const root = document.documentElement;
  const RM = matchMedia('(prefers-reduced-motion: reduce)').matches;
  const FINE = matchMedia('(pointer: fine)').matches;
  const clamp = (v, a = 0, b = 1) => Math.min(b, Math.max(a, v));
  $('#yr').textContent = new Date().getFullYear();

  /* Scroll suave (Lenis) */
  let lenis = null;
  if (!RM && window.Lenis) {
    lenis = new Lenis({ lerp: 0.085, smoothWheel: true });
    root.classList.add('lenis');
  }
  /* Los enlaces internos aterrizan en el contenido de la sección (no en su relleno superior),
   dejando espacio para la barra superior. La galería fija en escritorio va a su inicio exacto. */
  const goTo = (el) => {
    let y = 0;
    if (el !== 0) {
      const pin = el.querySelector(':scope>.work-pin'),
        box = pin && getComputedStyle(pin).position !== 'sticky' ? pin : el;
      const pt = parseFloat(getComputedStyle(box).paddingTop) || 0;
      const gap = Math.min($('#hdr').offsetHeight, 72) + 28;
      y = el.getBoundingClientRect().top + scrollY + (pt > gap ? pt - gap : 0);
    }
    if (lenis) lenis.scrollTo(y, { duration: 1.6 });
    else scrollTo({ top: y, behavior: RM ? 'auto' : 'smooth' });
  };
  let locks = 0;
  const lock = (on) => {
    locks = Math.max(0, locks + (on ? 1 : -1));
    const l = locks > 0;
    root.classList.toggle('ov', l);
    document.body.style.overflow = l ? 'hidden' : '';
    if (lenis) l ? lenis.stop() : lenis.start();
  };

  /* Preloader: el porcentaje avanza con la foto principal, las fuentes y un tiempo mínimo */
  const pre = $('#pre'),
    bar = $('#preBar'),
    pct = $('#prePct');
  let done = false,
    target = 0,
    shown = 0;
  const tickPct = () => {
    if (!pre.isConnected) return;
    shown += (target - shown) * 0.12;
    pct.textContent = Math.round(shown * 100) + '%';
    if (!done || shown < 0.995) requestAnimationFrame(tickPct);
  };
  const finish = () => {
    if (done) return;
    done = true;
    target = 1;
    bar.style.setProperty('--p', 1);
    setTimeout(
      () => {
        pre.classList.add('out');
        root.classList.add('is-ready');
        setTimeout(() => pre.remove(), 1200);
      },
      RM ? 0 : 420,
    );
  };
  if (RM) {
    finish();
  } else {
    requestAnimationFrame(tickPct);
    const heroImg = $('.hero-media img');
    const waits = [
      heroImg.complete
        ? Promise.resolve()
        : new Promise((r) => {
            heroImg.addEventListener('load', r, { once: true });
            heroImg.addEventListener('error', r, { once: true });
          }),
    ];
    if (document.fonts) waits.push(document.fonts.ready);
    waits.push(new Promise((r) => setTimeout(r, 700)));
    let n = 0;
    const t0 = performance.now();
    waits.forEach((p) =>
      p.then(() => {
        n++;
        target = (n / waits.length) * 0.92;
        bar.style.setProperty('--p', target);
      }),
    );
    Promise.all(waits).then(() => setTimeout(finish, Math.max(0, 1900 - (performance.now() - t0))));
    setTimeout(finish, 4500);
  }

  /* Barra superior y menú móvil */
  const hdr = $('#hdr'),
    burger = $('#burger'),
    mnav = $('#mnav');
  const setMenu = (o) => {
    root.classList.toggle('menu-open', o);
    burger.setAttribute('aria-expanded', o);
    burger.setAttribute('aria-label', o ? 'Cerrar menú' : 'Abrir menú');
    mnav.inert = !o;
    if (lenis) o ? lenis.stop() : lenis.start();
  };
  burger.addEventListener('click', () => setMenu(!root.classList.contains('menu-open')));
  document.addEventListener('click', (e) => {
    const a = e.target.closest('a[href^="#"]');
    if (!a) return;
    const id = a.getAttribute('href');
    const el = id === '#top' ? 0 : $(id);
    if (el === null) return;
    e.preventDefault();
    if (root.classList.contains('menu-open')) setMenu(false);
    if (a.dataset.tab) setTab(a.dataset.tab);
    goTo(el);
  });

  /* Horarios y estado en vivo (America/Bogota) */
  const HOURS = {
    Buque: { 1: [9, 18], 2: [9, 18], 3: [9, 18], 4: [9, 18], 5: [9, 18], 6: [9, 17] },
    Caudal: { 1: [10, 20], 2: [10, 20], 3: [10, 20], 4: [10, 20], 5: [10, 20], 6: [10, 20] },
  };
  const DAYS = ['domingo', 'lunes', 'martes', 'miércoles', 'jueves', 'viernes', 'sábado'];
  const fmtH = (h) => (h === 12 ? '12:00 m.' : h < 12 ? h + ':00 a. m.' : h - 12 + ':00 p. m.');
  const nowBog = () => {
    const p = {};
    new Intl.DateTimeFormat('en-US', {
      timeZone: 'America/Bogota',
      weekday: 'short',
      hour: 'numeric',
      minute: 'numeric',
      hourCycle: 'h23',
    })
      .formatToParts(new Date())
      .forEach((x) => (p[x.type] = x.value));
    return {
      d: ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'].indexOf(p.weekday),
      h: (+p.hour % 24) + +p.minute / 60,
    };
  };
  const status = (s, short) => {
    const { d, h } = nowBog(),
      t = HOURS[s][d];
    if (t && h >= t[0] && h < t[1])
      return {
        open: true,
        txt: short
          ? 'Abierta hasta las ' + fmtH(t[1])
          : 'Abierta ahora, cierra a las ' + fmtH(t[1]),
      };
    if (t && h < t[0])
      return {
        open: false,
        txt: (short ? 'Abre hoy a las ' : 'Cerrada, abre hoy a las ') + fmtH(t[0]),
      };
    for (let i = 1; i <= 7; i++) {
      const nd = (d + i) % 7,
        n = HOURS[s][nd];
      if (n) {
        const day = i === 1 ? 'mañana' : 'el ' + DAYS[nd];
        return {
          open: false,
          txt: (short ? 'Abre ' : 'Cerrada, abre ') + day + ' a las ' + fmtH(n[0]),
        };
      }
    }
    return { open: false, txt: 'Cerrada' };
  };
  const paintStatus = () =>
    $$('.status[data-sede]').forEach((el) => {
      const r = status(el.dataset.sede, el.hasAttribute('data-short'));
      el.classList.toggle('open', r.open);
      el.lastElementChild.textContent = r.txt;
    });
  try {
    paintStatus();
    setInterval(paintStatus, 60000);
  } catch (e) {}

  /* Aparición de elementos al hacer scroll */
  const rev = $$('[data-r]');
  if ('IntersectionObserver' in window && !RM) {
    const io = new IntersectionObserver(
      (es) =>
        es.forEach((en) => {
          if (en.isIntersecting) {
            en.target.classList.add('in');
            io.unobserve(en.target);
          }
        }),
      { threshold: 0.12, rootMargin: '0px 0px -6% 0px' },
    );
    rev.forEach((el) => io.observe(el));
  } else rev.forEach((el) => el.classList.add('in'));
  const vis = new Set();
  const vio =
    'IntersectionObserver' in window
      ? new IntersectionObserver(
          (es) =>
            es.forEach((en) => (en.isIntersecting ? vis.add(en.target) : vis.delete(en.target))),
          { rootMargin: '100px' },
        )
      : null;

  /* Manifiesto: palabras que se iluminan con el scroll */
  const mf = $('#mfText');
  mf.innerHTML = mf.textContent
    .trim()
    .split(/\s+/)
    .map(
      (w) =>
        '<span class="w">' +
        w.replace(/[&<>]/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;' })[c]) +
        '</span>',
    )
    .join(' ');
  const words = $$('.w', mf);
  let lit = -1;
  if (RM) words.forEach((w) => w.classList.add('on'));

  /* Experiencias */
  const panels = $$('.acc-p');
  const openP = (p) => panels.forEach((x) => x.classList.toggle('open', x === p));
  panels.forEach((p) => {
    p.addEventListener('click', (e) => {
      if (!e.target.closest('a')) openP(p);
    });
    p.addEventListener('keydown', (e) => {
      if ((e.key === 'Enter' || e.key === ' ') && e.target === p) {
        e.preventDefault();
        openP(p);
      }
    });
    p.addEventListener('focusin', () => openP(p));
    if (FINE) p.addEventListener('mouseenter', () => openP(p));
  });

  /* Carta tabs (móvil) */
  $('#card').classList.add('has-tabs');
  function setTab(t) {
    $$('.tabs button').forEach((b) => b.setAttribute('aria-selected', b.dataset.t === t));
    $$('.col').forEach((c) => c.classList.toggle('on', c.dataset.c === t));
  }
  $$('.tabs button').forEach((b) => b.addEventListener('click', () => setTab(b.dataset.t)));

  /* Reseñas: bloques de 3 (2 o 1 según pantalla). Cada 4 s las tarjetas salen una a una
   y el bloque siguiente entra desde la derecha, también escalonado. */
  const voices = $('#opiniones'),
    rvTrack = $('#rvTrack'),
    rvProg = $('#rvProg');
  const rvCards = $$('.rc', rvTrack),
    RN = rvCards.length,
    RV_HOLD = 4000;
  let rs = 0,
    rT = null,
    rvInView = false,
    rvHover = false,
    rvBusy = false,
    rvPV = 1;
  const pvNow = () =>
    Math.min(RN, parseInt(getComputedStyle(rvTrack).getPropertyValue('--pv')) || 1);
  const rvIdx = (s) => Array.from({ length: rvPV }, (_, k) => (s + k) % RN);
  const rvShow = (list) => {
    rvCards.forEach((c) => {
      c.classList.remove('show', 'out', 'pre', 'enter');
      c.style.order = '';
    });
    list.forEach((i, k) => {
      const c = rvCards[i];
      c.classList.add('show');
      c.style.order = k;
      c.style.setProperty('--k', k);
    });
  };
  const rvMeasure = () => {
    rvTrack.style.removeProperty('--rh');
    rvTrack.classList.add('meas');
    let m = 0;
    rvCards.forEach((c) => {
      m = Math.max(m, c.offsetHeight);
    });
    rvTrack.classList.remove('meas');
    rvTrack.style.setProperty('--rh', m + 'px');
  };
  const rvLayout = () => {
    if (rvBusy) return;
    rvPV = pvNow();
    rvShow(rvIdx(rs));
    rvMeasure();
  };
  const rvProgress = () => {
    rvProg.classList.remove('run');
    void rvProg.offsetWidth;
    if (!RM) rvProg.classList.add('run');
  };
  const rvArm = () => {
    clearTimeout(rT);
    if (rvBusy) return;
    const run = rvInView && !rvHover && !RM && !document.hidden;
    voices.classList.toggle('paused', !run);
    if (run) rT = setTimeout(() => rvGo(1), RV_HOLD);
  };
  const rvGo = (dir) => {
    if (rvBusy) return;
    clearTimeout(rT);
    const n = rvPV,
      cur = rvIdx(rs).map((i) => rvCards[i]);
    rs = (((rs + dir * n) % RN) + RN) % RN;
    const nxt = rvIdx(rs);
    if (RM) {
      rvShow(nxt);
      return;
    }
    rvBusy = true;
    rvProg.classList.remove('run');
    rvTrack.classList.toggle('back', dir < 0);
    const ord = (k) => (dir > 0 ? k : n - 1 - k);
    cur.forEach((c, k) => {
      c.style.setProperty('--k', ord(k));
      c.classList.add('out');
    });
    setTimeout(
      () => {
        rvShow(nxt);
        const els = nxt.map((i) => rvCards[i]);
        els.forEach((c, k) => {
          c.style.setProperty('--k', ord(k));
          c.classList.add('pre');
        });
        void rvTrack.offsetWidth;
        els.forEach((c) => {
          c.classList.remove('pre');
          c.classList.add('enter');
        });
        setTimeout(
          () => {
            els.forEach((c) => c.classList.remove('enter'));
            rvBusy = false;
            if (pvNow() !== rvPV) rvLayout();
            rvHover = els.some((c) => c.matches(':hover'));
            rvProgress();
            rvArm();
          },
          950 + (n - 1) * 180 + 60,
        );
      },
      600 + (n - 1) * 150 + 80,
    );
  };
  rvLayout();
  if (document.fonts) document.fonts.ready.then(rvMeasure);
  $('#rvNext').addEventListener('click', () => rvGo(1));
  $('#rvPrev').addEventListener('click', () => rvGo(-1));
  /* Pausa solo con el cursor encima de una tarjeta (no en toda la sección) */
  rvCards.forEach((c) => {
    c.addEventListener('mouseenter', () => {
      rvHover = true;
      rvArm();
    });
    c.addEventListener('mouseleave', () => {
      rvHover = false;
      rvProgress();
      rvArm();
    });
  });
  let sx = null;
  const vp = $('.rv-vp');
  vp.addEventListener('pointerdown', (e) => {
    sx = e.clientX;
  });
  vp.addEventListener('pointerup', (e) => {
    if (sx === null) return;
    const dx = e.clientX - sx;
    sx = null;
    if (Math.abs(dx) > 40) rvGo(dx < 0 ? 1 : -1);
  });
  if ('IntersectionObserver' in window)
    new IntersectionObserver(
      (es) => {
        rvInView = es[0].isIntersecting;
        if (rvInView) rvProgress();
        rvArm();
      },
      { threshold: 0.3 },
    ).observe(voices);
  document.addEventListener('visibilitychange', rvArm);
  let rvRz = 0;
  addEventListener('resize', () => {
    clearTimeout(rvRz);
    rvRz = setTimeout(rvLayout, 150);
  });

  /* Brillo que sigue al cursor en las tarjetas de sedes */
  $$('.sede').forEach((s) =>
    s.addEventListener('pointermove', (e) => {
      const r = s.getBoundingClientRect();
      s.style.setProperty('--mx', e.clientX - r.left + 'px');
      s.style.setProperty('--my', e.clientY - r.top + 'px');
    }),
  );

  /* Panel de reserva */
  const book = $('#book'),
    bMsg = $('#bMsg'),
    bGo = $('#bGo'),
    bName = $('#bName'),
    bOtros = $('#bOtros'),
    otrosWrap = $('#otrosWrap'),
    fsSvc = $('#fsSvc');
  const today = new Date();
  today.setHours(0, 0, 0, 0);
  const maxDate = new Date(today);
  maxDate.setDate(maxDate.getDate() + 90);
  let selDate = null,
    view = new Date(today.getFullYear(), today.getMonth(), 1);
  const sedeV = () => $('input[name=sede]:checked').value;
  const isOpen = (d) => !!HOURS[sedeV()][d.getDay()];
  const sameDay = (a, b) => a && b && a.getTime() === b.getTime();
  const fmtLong = (d) =>
    d.toLocaleDateString('es-CO', { weekday: 'long', day: 'numeric', month: 'long' });
  const renderCal = () => {
    const mt = view.toLocaleDateString('es-CO', { month: 'long' });
    $('#calTitle').textContent =
      mt.charAt(0).toUpperCase() + mt.slice(1) + ' ' + view.getFullYear();
    $('#calPrev').disabled = view <= new Date(today.getFullYear(), today.getMonth(), 1);
    $('#calNext').disabled = new Date(view.getFullYear(), view.getMonth() + 1, 1) > maxDate;
    const first = (view.getDay() + 6) % 7,
      days = new Date(view.getFullYear(), view.getMonth() + 1, 0).getDate();
    let h = '';
    for (let i = 0; i < first; i++) h += '<span></span>';
    for (let d = 1; d <= days; d++) {
      const dt = new Date(view.getFullYear(), view.getMonth(), d);
      const off = dt < today || dt > maxDate || !isOpen(dt);
      h +=
        '<button type="button" data-d="' +
        d +
        '"' +
        (off ? ' disabled' : '') +
        ' class="' +
        (sameDay(dt, today) ? 'today' : '') +
        '" aria-pressed="' +
        (sameDay(dt, selDate) ? 'true' : 'false') +
        '" aria-label="' +
        fmtLong(dt) +
        (off ? ', no disponible' : '') +
        '">' +
        d +
        '</button>';
    }
    $('#calGrid').innerHTML = h;
  };
  $('#calGrid').addEventListener('click', (e) => {
    const b = e.target.closest('button[data-d]');
    if (!b || b.disabled) return;
    const dt = new Date(view.getFullYear(), view.getMonth(), +b.dataset.d);
    selDate = sameDay(dt, selDate) ? null : dt;
    renderCal();
    buildMsg();
  });
  $('#calPrev').addEventListener('click', () => {
    view = new Date(view.getFullYear(), view.getMonth() - 1, 1);
    renderCal();
  });
  $('#calNext').addEventListener('click', () => {
    view = new Date(view.getFullYear(), view.getMonth() + 1, 1);
    renderCal();
  });
  const FRANJAS = {
    Buque: [
      ['mañana', 'Mañana'],
      ['tarde', 'Tarde'],
    ],
    Caudal: [
      ['mañana', 'Mañana'],
      ['tarde', 'Tarde'],
      ['noche', 'Noche'],
    ],
  };
  const renderFranjas = () => {
    const prev = ($('input[name=fr]:checked') || {}).value;
    $('#franjas').innerHTML = FRANJAS[sedeV()]
      .map(
        ([v, l]) =>
          '<label><input type="radio" name="fr" id="fr-' +
          v +
          '" value="' +
          v +
          '"' +
          (v === prev ? ' checked' : '') +
          '><span class="ch"><span class="t">' +
          l +
          '</span></span></label>',
      )
      .join('');
  };
  const listJoin = (a) =>
    a.length < 2 ? a.join('') : a.slice(0, -1).join(', ') + ' y ' + a[a.length - 1];
  const buildMsg = () => {
    const svcs = $$('input[name=svc]:checked').map((i) => i.value);
    otrosWrap.hidden = !svcs.includes('otros');
    const parts = svcs.filter((v) => v !== 'otros');
    if (svcs.includes('otros')) {
      const o = bOtros.value.trim();
      parts.push(o ? 'otro servicio (' + o + ')' : 'otro servicio');
    }
    const name = bName.value.trim(),
      fr = ($('input[name=fr]:checked') || {}).value;
    const ok = parts.length > 0;
    bGo.setAttribute('aria-disabled', ok ? 'false' : 'true');
    if (!ok) {
      bMsg.textContent = 'Elige al menos un servicio para armar tu mensaje.';
      bGo.href = '#';
      return;
    }
    const msg =
      'Hola Wonder, ' +
      (name ? 'soy ' + name + '. Q' : 'q') +
      'uiero reservar ' +
      listJoin(parts) +
      ' en la sede ' +
      sedeV() +
      (selDate ? ' para el ' + fmtLong(selDate) : '') +
      (fr ? ', en la ' + fr : '') +
      '.';
    bMsg.textContent = msg;
    bGo.href = 'https://wa.me/' + RESERVA.whatsapp + '?text=' + encodeURIComponent(msg);
  };
  book.addEventListener('change', (e) => {
    if (e.target.name === 'sede') {
      if (selDate && !isOpen(selDate)) selDate = null;
      renderCal();
      renderFranjas();
    }
    buildMsg();
  });
  book.addEventListener('input', (e) => {
    if (e.target.type === 'text') buildMsg();
  });
  bGo.addEventListener('click', (e) => {
    if (bGo.getAttribute('aria-disabled') === 'true') {
      e.preventDefault();
      fsSvc.classList.remove('need');
      void fsSvc.offsetWidth;
      fsSvc.classList.add('need');
      $('#svc-cabello').focus();
    }
  });
  renderCal();
  renderFranjas();
  buildMsg();
  let lastFocus = null;
  const openBook = (s) => {
    if (RESERVA.modo === 'online') {
      window.open(RESERVA.online, '_blank', 'noopener');
      return;
    }
    lastFocus = document.activeElement;
    if (s) {
      const r = $('#sede-' + s.toLowerCase());
      if (r && !r.checked) {
        r.checked = true;
        if (selDate && !isOpen(selDate)) selDate = null;
        renderCal();
        renderFranjas();
        buildMsg();
      }
    }
    book.classList.add('on');
    book.setAttribute('aria-hidden', 'false');
    lock(true);
    setTimeout(() => $('#svc-cabello').focus({ preventScroll: true }), 450);
  };
  const closeBook = () => {
    if (!book.classList.contains('on')) return;
    book.classList.remove('on');
    book.setAttribute('aria-hidden', 'true');
    lock(false);
    if (lastFocus) lastFocus.focus({ preventScroll: true });
  };
  $$('[data-book]').forEach((b) => b.addEventListener('click', () => openBook(b.dataset.s)));
  $$('[data-close]', book).forEach((b) => b.addEventListener('click', closeBook));
  book.addEventListener('keydown', (e) => {
    if (e.key !== 'Tab') return;
    const f = $$('button:not([disabled]),input:not([disabled]),a[href]', book).filter(
      (x) => x.offsetParent !== null,
    );
    if (!f.length) return;
    const a = f[0],
      z = f[f.length - 1];
    if (e.shiftKey && document.activeElement === a) {
      e.preventDefault();
      z.focus();
    } else if (!e.shiftKey && document.activeElement === z) {
      e.preventDefault();
      a.focus();
    }
  });

  /* Lightbox */
  const figs = $$('.wk img'),
    lb = $('#lb'),
    lbImg = $('#lbImg');
  let li = 0;
  const useAvif = () => figs.some((f) => (f.currentSrc || '').endsWith('.avif'));
  const showLb = (i) => {
    li = (i + figs.length) % figs.length;
    const f = figs[li];
    lbImg.src = f.dataset.full + (useAvif() ? '.avif' : '.webp');
    lbImg.alt = f.alt;
    lbImg.width = f.width;
    lbImg.height = f.height;
    $('#lbCount').textContent = li + 1 + ' de ' + figs.length;
  };
  const openLb = (i) => {
    showLb(i);
    lb.classList.add('on');
    lb.setAttribute('aria-hidden', 'false');
    lock(true);
    $('[data-lbclose]').focus({ preventScroll: true });
  };
  const closeLb = () => {
    if (!lb.classList.contains('on')) return;
    lb.classList.remove('on');
    lb.setAttribute('aria-hidden', 'true');
    lock(false);
  };
  figs.forEach((f, i) => f.closest('.wk').addEventListener('click', () => openLb(i)));
  $('[data-lbclose]').addEventListener('click', closeLb);
  $('#lbPrev').addEventListener('click', () => showLb(li - 1));
  $('#lbNext').addEventListener('click', () => showLb(li + 1));
  lb.addEventListener('click', (e) => {
    if (e.target === lb) closeLb();
  });
  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape') {
      closeBook();
      closeLb();
      if (root.classList.contains('menu-open')) setMenu(false);
    }
    if (lb.classList.contains('on')) {
      if (e.key === 'ArrowRight') showLb(li + 1);
      if (e.key === 'ArrowLeft') showLb(li - 1);
    }
  });

  /* Botones magnéticos + cursor */
  let curTick = null;
  if (FINE && !RM) {
    $$('[data-mag]').forEach((b) => {
      b.addEventListener('pointermove', (e) => {
        const r = b.getBoundingClientRect();
        b.style.transform =
          'translate(' +
          (e.clientX - r.left - r.width / 2) * 0.22 +
          'px,' +
          (e.clientY - r.top - r.height / 2) * 0.32 +
          'px)';
      });
      b.addEventListener('pointerleave', () => {
        b.style.transform = '';
      });
    });
    root.classList.add('has-cur');
    const cur = $('#cur'),
      cr = $('#curR'),
      cd = $('#curD');
    let mx = -100,
      my = -100,
      rx = -100,
      ry = -100;
    addEventListener('pointermove', (e) => {
      mx = e.clientX;
      my = e.clientY;
      cd.style.transform = 'translate3d(' + mx + 'px,' + my + 'px,0)';
      const tg = e.target && e.target.closest ? e.target : null;
      const v = tg && tg.closest('.wk'),
        h = tg && tg.closest('a,button,.acc-p,label,input');
      cur.classList.toggle('view', !!v);
      cur.classList.toggle('hov', !v && !!h);
    });
    root.addEventListener('mouseleave', () => {
      mx = my = -100;
      cd.style.transform = 'translate3d(-100px,-100px,0)';
    });
    curTick = () => {
      if (Math.abs(mx - rx) + Math.abs(my - ry) < 0.1) return;
      rx += (mx - rx) * 0.16;
      ry += (my - ry) * 0.16;
      cr.style.transform = 'translate3d(' + rx + 'px,' + ry + 'px,0)';
    };
  }

  /* Galería horizontal: el recorrido termina justo después del último bloque */
  const work = $('#trabajo'),
    track = $('#track'),
    wprog = $('#workProg'),
    workEnd = $('#workEnd');
  const desk = () => innerWidth > 1000 && !RM;
  let span = 0;
  const sizeWork = () => {
    if (!desk()) {
      span = 0;
      work.style.height = '';
      track.style.transform = '';
      return;
    }
    const tr = track.getBoundingClientRect(),
      er = workEnd.getBoundingClientRect();
    const pad = parseFloat(getComputedStyle(track).paddingLeft) || 0;
    span = Math.max(0, Math.ceil(er.right - tr.left + pad - innerWidth));
    work.style.height = span + innerHeight + 'px';
  };
  addEventListener('resize', sizeWork);
  addEventListener('load', sizeWork);
  if (document.fonts) document.fonts.ready.then(sizeWork);
  sizeWork();
  figs.forEach((f) => f.addEventListener('load', sizeWork, { once: true }));

  /* Bucle principal */
  const mq = $('#mq'),
    heroMedia = $('#heroMedia'),
    heroInner = $('#heroInner'),
    pars = $$('[data-par]'),
    wkImgs = figs;
  if (vio) {
    vio.observe(mq);
    vio.observe(mf);
    vio.observe(work);
    pars.forEach((p) => vio.observe(p.parentElement));
  }
  let mqX = 0,
    lastY = scrollY,
    vel = 0,
    dir = 1,
    lastHdr = scrollY;
  const loop = (time) => {
    if (lenis) lenis.raf(time);
    const y = scrollY,
      vh = innerHeight;
    const dy = y - lastY;
    lastY = y;
    vel += (dy - vel) * 0.12;
    if (Math.abs(dy) > 0.5) dir = dy > 0 ? 1 : -1;
    hdr.classList.toggle('solid', y > 40);
    if (!root.classList.contains('menu-open')) {
      if (y > lastHdr + 6 && y > 500) hdr.classList.add('hide');
      else if (y < lastHdr - 6) hdr.classList.remove('hide');
    }
    lastHdr = y;
    if (!RM) {
      if (y < vh * 1.2) {
        heroMedia.style.transform = 'translate3d(0,' + (y * 0.28).toFixed(1) + 'px,0)';
        heroInner.style.opacity = clamp(1 - y / (vh * 0.75)).toFixed(3);
      }
      if (!vio || vis.has(mq)) {
        const half = mq.scrollWidth / 2;
        mqX -= (0.6 + Math.min(Math.abs(vel) * 0.35, 14)) * dir;
        if (mqX <= -half) mqX += half;
        if (mqX > 0) mqX -= half;
        mq.style.transform = 'translate3d(' + mqX.toFixed(1) + 'px,0,0)';
      }
      if (!vio || vis.has(mf)) {
        const mr = mf.getBoundingClientRect();
        const p = clamp((vh * 0.82 - mr.top) / (mr.height + vh * 0.25));
        const n = Math.round(p * words.length * 1.08);
        if (n !== lit) {
          lit = n;
          words.forEach((w, i) => w.classList.toggle('on', i < n));
        }
      }
      if (span && (!vio || vis.has(work))) {
        const r = work.getBoundingClientRect();
        const p = clamp(-r.top / (r.height - vh));
        track.style.transform = 'translate3d(' + (-p * span).toFixed(1) + 'px,0,0)';
        wprog.style.setProperty('--p', p.toFixed(4));
        wkImgs.forEach((im) => {
          const b = im.closest('.wk').getBoundingClientRect();
          if (b.right > 0 && b.left < innerWidth) {
            const c = (b.left + b.width / 2 - innerWidth / 2) / innerWidth;
            im.style.setProperty('--px', (c * -34).toFixed(1) + 'px');
          }
        });
      } else if (!span && innerWidth <= 1000) {
        const max = track.scrollWidth - track.clientWidth;
        wprog.style.setProperty('--p', max > 0 ? (track.scrollLeft / max).toFixed(4) : 0);
      }
      if (innerWidth > 720)
        pars.forEach((el) => {
          if (vio && !vis.has(el.parentElement)) return;
          const b = el.parentElement.getBoundingClientRect();
          el.style.transform =
            'translate3d(0,' +
            ((b.top + b.height / 2 - vh / 2) * parseFloat(el.dataset.par)).toFixed(1) +
            'px,0)';
        });
    }
    if (curTick) curTick();
    requestAnimationFrame(loop);
  };
  requestAnimationFrame(loop);
}
