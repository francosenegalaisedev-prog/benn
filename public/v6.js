/* benn · site v6.8 : film d’ouverture (time-lapse de baobab ou vidéo d’une nuée d’oiseaux), cartes 3D des pôles, mode sombre ou clair. Sans dépendance. */
(() => {
  'use strict';
  const d = document;
  const RM = matchMedia('(prefers-reduced-motion: reduce)');
  const FINE = matchMedia('(hover: hover) and (pointer: fine)');
  let reduced = RM.matches;
  const RESUME = 6500; // après une prise en main : pause de 6,5 s, puis reprise automatique
  const clamp = (v, a, b) => Math.min(b, Math.max(a, v));
  const smooth = (a, b, x) => { const t = clamp((x - a) / (b - a), 0, 1); return t * t * (3 - 2 * t); };
  const ease = t => (t < .5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2);
  const now = () => performance.now();
  const $ = (s, r = d) => r.querySelector(s);
  const $$ = (s, r = d) => [...r.querySelectorAll(s)];
  const FILM = { solid: 0, hold: false }; // film d'ouverture : hauteur épinglée, en-tête retenu

  /* une seule boucle d'animation pour toute la page */
  const tasks = new Set();
  let raf = 0, last = 0;
  const tick = t => {
    const dt = Math.min(.05, Math.max(0, (t - last) / 1000)) || .016;
    last = t;
    tasks.forEach(f => f(t, dt));
    raf = tasks.size ? requestAnimationFrame(tick) : 0;
  };
  const run = f => { tasks.add(f); if (!raf) { last = now(); raf = requestAnimationFrame(tick); } };
  const halt = f => tasks.delete(f);
  const whenVisible = (el, f, margin = '120px') => {
    let on = false;
    const sync = () => { if (on && !d.hidden) run(f); else halt(f); };
    new IntersectionObserver(([e]) => { on = e.isIntersecting; sync(); }, { rootMargin: margin }).observe(el);
    d.addEventListener('visibilitychange', sync);
  };

  /* défilement : position et vitesse, partagées */
  let sy = scrollY, sv = 0;
  addEventListener('scroll', () => { const y = scrollY; sv = y - sy; sy = y; }, { passive: true });

  /* ------------------------------------------------ thème : sombre par défaut, clair au choix (même réglage que les pages intérieures) */
  const thb = $('#theme');
  const setTheme = (t, save) => {
    d.documentElement.dataset.theme = t;
    if (thb) thb.setAttribute('aria-pressed', String(t === 'dark'));
    if (save) { try { localStorage.setItem('benn-theme-v7', t); } catch (e) { /* sans stockage */ } }
  };
  setTheme(d.documentElement.dataset.theme === 'dark' ? 'dark' : 'light');
  if (thb) thb.addEventListener('click', () => {
    const t = d.documentElement.dataset.theme === 'light' ? 'dark' : 'light';
    if (d.startViewTransition && !reduced) d.startViewTransition(() => setTheme(t, true)); else setTheme(t, true);
  });

  /* ------------------------------------------------ en-tête */
  const hd = $('#hd');
  if (hd) {
    let ly = scrollY;
    const onScroll = () => {
      const y = scrollY;
      hd.classList.toggle('is-solid', y > FILM.solid + 40);
      if (!d.body.classList.contains('mm-open')) hd.classList.toggle('is-up', !FILM.hold && y > FILM.solid + 320 && y > ly + 4);
      if (y < ly - 4 || y < 320) hd.classList.remove('is-up');
      ly = y;
    };
    addEventListener('scroll', onScroll, { passive: true }); onScroll();
    const mb = $('.hd-menu'), mm = $('#mm');
    const setMenu = open => {
      mb.setAttribute('aria-expanded', open); mm.hidden = !open; d.body.classList.toggle('mm-open', open);
      const lab = mb.querySelector('span'); if (lab) lab.textContent = open ? 'Fermer' : 'Menu';
      hd.classList.add('is-solid'); if (open) hd.classList.remove('is-up');
    };
    mb && mb.addEventListener('click', () => setMenu(mm.hidden));
    mm && mm.addEventListener('click', e => { if (e.target.closest('a')) setMenu(false); });
    const db = $('.dd-b'), dp = $('#dd-poles');
    const setDd = open => { db.setAttribute('aria-expanded', open); dp.hidden = !open; };
    db && db.addEventListener('click', () => setDd(dp.hidden));
    d.addEventListener('click', e => { if (db && !e.target.closest('.dd')) setDd(false); });
    d.addEventListener('keydown', e => { if (e.key === 'Escape') { if (db) setDd(false); if (mm && !mm.hidden) { setMenu(false); mb.focus(); } } });
  }

  /* ------------------------------------------------ bouton pause commun */
  const pauseButton = (btn, labels, onToggle, start = false) => {
    if (!btn) return;
    const set = v => { btn.setAttribute('aria-pressed', v); btn.setAttribute('aria-label', v ? labels[1] : labels[0]); btn.title = v ? labels[1] : labels[0]; onToggle(v); };
    btn.addEventListener('click', () => set(btn.getAttribute('aria-pressed') !== 'true'));
    set(start);
  };

  /* ------------------------------------------------ 1. film d'ouverture
     écran de chargement → logo découpé sur le coucher de soleil → plongée dans la lettre →
     « Une agence. Cinq pôles. » → les cinq pôles, un à un (un trait de couleur, un nom) → logo recomposé sous les étoiles → accueil.
     Le décor est un time-lapse de douze images entières, du coucher de soleil à la nuit ; peu d'effets, une caméra qui avance à peine.
     Le film se joue seul (22 s) ; en défilant, on le pilote ; la lecture reprend 6,5 s après le dernier geste. */
  const fm = $('.fm');
  if (fm) {
    const root = d.documentElement;
    const pin = $('.fm-pin', fm), world = $('.fm-world', fm), bgBox = $('.fm-bg', fm);
    const T1 = $('.fm-t1', fm), T2 = $('.fm-t2', fm), T3 = $('.fm-t3', fm), TP = $$('.fm-p', fm);
    const cut = $('.fm-cut', fm), ctx = cut.getContext('2d');
    const lw = $('.fm-lw', fm), logoSvg = $('.fm-logo', fm), shade = $('.fm-shade', fm);
    const hero = $('.fm-hero', fm), hK = $('.tl-slogan', hero), hH = $('.tl-h', hero), hA = $('.tl-act', hero), hG = $('.tl-gc', hero), hS = $('.tl-stat', hero), num = $('.tl-num', hero);
    const bar = $('.tl-bar', fm), skipBtn = $('.tl-skip', fm), hdLogo = $('.hd-logo'), hdEl = $('#hd');
    // version « oiseaux » : une vidéo remplace les douze images. v7 : la vidéo de 22 s donne le temps du film, elle n'est vue qu'une fois ;
    // à la fin, son image (l'envol) reste fixe derrière l'accueil (fm-fixe). L'attribut data-boucle (v6.9) n'est plus utilisé.
    const vid = $('.fm-v', fm), VID = !!vid, LOOPV = VID && vid.hasAttribute('data-boucle'), fixe = $('.fm-fixe', fm);
    const fixeOn = on => { if (!fixe) return; fixe.classList.toggle('is-on', on); fixe.classList.toggle('is-off', !on); };
    const hB = $('.tl-big', hero), bNum = $('.tb-num', hero);
    let vidOk = false, vidFail = false, vidBlocked = false;

    const DUR = 22, NB = 12, LAST = NB - 1, P = [42, -346.5], HZP = .72;
    // les deux séries d'images : paysage (ordinateur) et 9:16 prolongé vers le haut (téléphone). hz : haut de la bande de l'horizon ; cx : axe du baobab
    const IMG = VID ? { L: { iw: 1920, ih: 1080, hz: 540, cx: .5 }, P: { iw: 1080, ih: 1920, hz: 960, cx: .5 } }
      : { L: { iw: 1672, ih: 941, hz: 611, cx: .563 }, P: { iw: 941, ih: 2048, hz: 1450, cx: .581 } };
    // avancement du film → image du time-lapse : le soleil finit de se coucher pendant « Une agence. », la nuit tombe pendant les pôles
    const FK = [[0, 0], [.161, 1], [.237, 2], [.329, 3], [.414, 4], [.489, 5], [.56, 6], [.629, 7], [.698, 8], [.766, 9], [.836, 10], [1, 11]];
    const S0 = .40, SP = .07;
    const CH = [0, .13, .4, .75, .86, 1]; // chapitres : logo, « Une agence. Cinq pôles. », les pôles, logo, accueil
    const NOMS = TP.map(p => $$('.w', p).map(w => w.textContent).join(' '));
    const label = u => (u < .13 ? 'benn' : u < .40 ? 'Une agence, cinq pôles' : u < .75 ? NOMS[clamp(Math.floor((u - S0) / SP), 0, 4)] : u < .86 ? 'benn' : 'Accueil');
    const eo = x => 1 - Math.pow(1 - x, 3);
    const eio = x => (x < .5 ? 4 * x * x * x : 1 - Math.pow(-2 * x + 2, 3) / 2);
    const lerp = (a, b, x) => a + (b - a) * x;
    const fOf = u => { for (let i = 1; i < FK.length; i++) if (u <= FK[i][0]) return lerp(FK[i - 1][1], FK[i][1], (u - FK[i - 1][0]) / (FK[i][0] - FK[i - 1][0])); return LAST; };
    const tOf = f => { for (let i = 1; i < FK.length; i++) if (f <= FK[i][1]) return lerp(FK[i - 1][0], FK[i][0], (f - FK[i - 1][1]) / (FK[i][1] - FK[i - 1][1])); return 1; };
    const SKY = VID ? [[226, 178, 118], [234, 196, 150], [240, 214, 178]] : [[242, 163, 94], [236, 128, 116], [169, 182, 255]];
    const skyAt = u => { const k = u < .5 ? 0 : 1, f = u < .5 ? u * 2 : (u - .5) * 2, a = SKY[k], b = SKY[k + 1]; return `rgb(${a.map((v, j) => Math.round(v + (b[j] - v) * f)).join(',')})`; };

    /* images : douze moments entiers (ciel, baobab et sol ensemble), chargés dans l'ordre où le film en a besoin */
    const portrait = matchMedia('(orientation: portrait)');
    const src = i => `timelapse/baobab-${i + 1}${portrait.matches ? '-portrait' : ''}.webp`;
    const mk = (cls, box) => { const f = d.createElement('div'); f.className = cls; const im = new Image(); im.alt = ''; im.decoding = 'async'; im.draggable = false; f.appendChild(im); box.appendChild(f); return f; };
    const bgF = [$('.fm-f', fm)], okB = [false];
    if (!VID) for (let i = 1; i < NB; i++) { bgF.push(mk('fm-f', bgBox)); okB.push(false); }
    const imgOf = i => bgF[i].querySelector('img');
    bgF[0]._on = true;
    let mode = root.classList.contains('intro') ? 'intro' : root.classList.contains('fm-done') ? 'done' : 'play';
    // premier passage : la suite immédiate, puis la nuit (pour « Passer l'intro »), puis le reste dans l'ordre
    const queue = VID ? [] : mode === 'intro' ? [1, 2, LAST, 3, 4, 5, 6, 7, 8, 9, 10] : [1, 2, 3, 4, 5, 6, 7, 8, 9, 10, LAST];
    let qi = 0, dirty = true;
    const loadNext = () => {
      while (qi < queue.length) {
        const i = queue[qi++];
        if (okB[i]) continue;
        const im = imgOf(i);
        im.onload = () => { (im.decode ? im.decode() : Promise.resolve()).catch(() => {}).then(() => { okB[i] = true; dirty = true; loadNext(); }); };
        im.onerror = () => loadNext();
        im.src = src(i);
        return;
      }
    };
    const first = imgOf(0);
    const startLoad = () => { okB[0] = true; dirty = true; loadNext(); };
    if (first.complete && first.naturalWidth) startLoad(); else { first.addEventListener('load', startLoad, { once: true }); first.addEventListener('error', startLoad, { once: true }); }
    const vsrc = () => (portrait.matches ? vid.dataset.srcP : vid.dataset.srcL);
    portrait.addEventListener && portrait.addEventListener('change', () => {
      if (VID) {                                            // téléphone tourné : l'autre cadrage de la vidéo, au même instant
        if (!vid.getAttribute('src')) return;
        const ct = vid.currentTime, was = !vid.paused;
        vid.src = vsrc();
        vid.addEventListener('loadedmetadata', () => { try { vid.currentTime = ct; } catch (e) { /* rien */ } if (was) playV(); }, { once: true });
        return;
      }
      for (let i = 1; i < NB; i++) { const im = imgOf(i); if (im.getAttribute('src')) im.src = src(i); }
    });
    const bufF = () => { if (VID) return vidOk ? LAST : 0; let k = 0; while (k < LAST && okB[k + 1]) k++; return k; };
    const tLimit = () => (VID ? (vidOk || vidFail ? 1 : 0) : bufF() >= LAST ? 1 : Math.max(.11, tOf(bufF())));
    const playV = () => { const pr = vid.play(); if (pr && pr.catch) pr.catch(() => { vidBlocked = true; }); };
    const loadV = () => { if (!VID || reduced || vid.getAttribute('src')) return; vid.preload = 'auto'; vid.src = vsrc(); vid.load(); };
    if (VID) {
      vid.muted = true; vid.defaultMuted = true; vid.playsInline = true; vid.loop = LOOPV;
      const ok = () => { if (!vidOk && vid.readyState >= 2) { vidOk = true; vidFail = false; vid.classList.add('is-on'); if (LOOPV) { fixeOn(false); if (!reduced && !userPaused) playV(); } dirty = true; } };
      vid.addEventListener('loadeddata', ok); vid.addEventListener('canplay', ok);
      vid.addEventListener('error', () => { vidFail = true; });
      vid.addEventListener('seeked', () => { dirty = true; });
      if (!LOOPV) vid.addEventListener('ended', () => { if (mode === 'play' && !manual && !dragging) { t = target = 1; dirty = true; } });
      // si le serveur ne permet pas de se déplacer dans la vidéo (pas de requêtes partielles), on la reprend entière en mémoire : on peut alors la piloter au défilement
      const ensureSeekable = () => {
        const cs = vid.currentSrc || '';
        if (!cs || cs.startsWith('blob:') || vid._blobFor === cs) return;
        const sk = vid.seekable;
        if (sk.length && sk.end(sk.length - 1) > DUR - 1) return;
        vid._blobFor = cs;
        fetch(cs).then(r => (r.ok ? r.blob() : null)).then(b => {
          if (!b || vid.currentSrc !== cs) return;
          const ct = vid.currentTime, was = !vid.paused;
          vid.src = URL.createObjectURL(b);
          vid.addEventListener('loadeddata', () => { try { vid.currentTime = ct; } catch (e) { /* rien */ } if (was) playV(); dirty = true; }, { once: true });
        }).catch(() => { /* la lecture continue, sans pilotage précis */ });
      };
      if (!LOOPV) vid.addEventListener('loadedmetadata', () => setTimeout(ensureSeekable, 60));
      // la vidéo ne se charge que si le film va être joué ou si la boucle libre est active
      if (mode !== 'done' || LOOPV) loadV();
      // hors de l'écran ou onglet caché : la vidéo s'arrête
      new IntersectionObserver(([e]) => { if (!e.isIntersecting && !vid.paused) vid.pause(); }).observe(pin);
      d.addEventListener('visibilitychange', () => { if (d.hidden && !vid.paused) vid.pause(); });
    }

    /* mise en page : tout se calcule sur la taille de la scène */
    const heroMain = $('.tl-main', fm);
    let tilt = 0;
    let W = 1, H = 1, WW = 1, WH = 1, dpr = 1, M = { sc: 1, ox: 0, oy: 0, iw: 1672, ih: 941, hz: 682, port: false };
    let boxCut = { x: 0, y: 0, w: 1 }, boxMid = { x: 0, y: 0, w: 1 }, boxHd = { x: 20, y: 20, w: 92 };
    const layout = () => {
      const r = pin.getBoundingClientRect();
      W = r.width || innerWidth; H = r.height || innerHeight; WW = W * 1.06; WH = H * 1.06;
      const port = portrait.matches, G = port ? IMG.P : IMG.L, iw = G.iw, ih = G.ih, sc = Math.max(WW / iw, WH / ih);
      const slX = WW - iw * sc, slY = WH - ih * sc;
      let ox = slX * .51, oy = slY * .5;
      if (port && !VID) { ox = clamp(WW / 2 - G.cx * iw * sc, slX, 0); oy = clamp(WH * HZP - G.hz * sc, slY, 0); } // téléphone : le baobab au centre, l'horizon à hauteur fixe
      M = { sc, iw, ih, port, ox, oy, hz: G.hz };
      world.style.setProperty('--opx', (slX < -.5 ? ox / slX * 100 : 50).toFixed(2) + '%');
      world.style.setProperty('--opy', (slY < -.5 ? oy / slY * 100 : 50).toFixed(2) + '%');
      const hzW = oy + G.hz * sc;                                   // horizon, dans le repère de la scène
      world.style.setProperty('--ooy', port && !VID ? (hzW / WH * 100).toFixed(2) + '%' : VID ? '50%' : '58%');
      tilt = 0;
      if (port && heroMain && !VID) {
        const hzPin = hzW - .03 * H, top = heroMain.getBoundingClientRect().top - r.top;
        tilt = Math.max(0, hzPin - clamp(top - 12, H * .34, hzPin));
      }
      // ordinateur : un logo à l'échelle de l'écran, sans le remplir (760 px au plus en creux, 400 px au plus quand il se recompose)
      const wc = port ? W * .86 : Math.min(W * .52, 760), kc = wc / 2163;
      boxCut = { w: wc, x: (W - wc) / 2, y: H * .44 - 703.5 * kc / 2 };
      const wm = port ? W * .7 : Math.min(W * .28, 400), km = wm / 2163;
      boxMid = { w: wm, x: (W - wm) / 2, y: H * (port ? .3 : .34) - 703.5 * km / 2 };
      const below = (boxCut.y + 703.5 * kc + Math.max(28, H * .05)).toFixed(1) + 'px';
      fm.style.setProperty('--t1y', below); fm.style.setProperty('--sly', below);
      if (hdLogo) {
        const lr = hdLogo.getBoundingClientRect(), hr = hdEl ? hdEl.getBoundingClientRect() : { top: 0 };
        boxHd = { x: lr.left, y: lr.top - hr.top, w: lr.width };
      }
      dpr = Math.min(devicePixelRatio || 1, port ? 2 : 1.75);
      cut.width = Math.max(1, Math.round(W * dpr)); cut.height = Math.max(1, Math.round(H * dpr)); cutKey = '';
      flip = null;
      FILM.solid = fm.classList.contains('is-short') || root.classList.contains('fm-done') ? 0 : Math.max(0, fm.offsetHeight - innerHeight);
      dirty = true;
    };

    /* feuille découpée : le logo en creux, puis la plongée dans le fût du b */
    const LP = $$('path', logoSvg).map(p => new Path2D(p.getAttribute('d')));
    let cutKey = '';
    const drawCut = (holes, z, ax, ay) => {
      const key = `${holes}|${z.toFixed(4)}|${ax.toFixed(1)}|${ay.toFixed(1)}|${cut.width}`;
      if (key === cutKey) return;
      cutKey = key;
      ctx.setTransform(1, 0, 0, 1, 0, 0);
      ctx.globalCompositeOperation = 'source-over';
      ctx.clearRect(0, 0, cut.width, cut.height);
      ctx.fillStyle = '#0A0A10'; ctx.fillRect(0, 0, cut.width, cut.height);
      if (!holes) return;
      const a = boxCut.w / 2163 * z;
      ctx.setTransform(dpr * a, 0, 0, dpr * a, dpr * (ax - P[0] * a), dpr * (ay - P[1] * a));
      ctx.globalCompositeOperation = 'destination-out';
      ctx.fillStyle = '#000';
      LP.forEach(p => ctx.fill(p));
      ctx.globalCompositeOperation = 'source-over';
    };
    const setOn = (el, on) => { if (el._on !== on) { el._on = on; el.classList.toggle('is-on', on); } };
    const vis = (el, on) => { if (el._v !== on) { el._v = on; el.style.visibility = on ? 'visible' : 'hidden'; } };
    const setT = (el, e, x) => {
      const on = e > .001 && x < .999;
      vis(el, on);
      if (!on) return;
      el.style.setProperty('--e', e.toFixed(3));
      el.style.setProperty('--x', x.toFixed(3));
    };
    const setV = (el, k, v, p = 3) => { const s = typeof v === 'number' ? v.toFixed(p) : v; if (el['_' + k] !== s) { el['_' + k] = s; el.style.setProperty(k, s); } };

    /* état du film */
    let t = mode === 'done' ? 1 : 0, target = t, manual = false, dragging = false, ff = false, userPaused = reduced;
    let resumeAt = 0, lastUser = -1e9, ignoreUntil = 0, anchorP = 0, anchorT = 0, msrc = '';
    let collapsed = mode === 'done' || fm.classList.contains('is-short'), introE = mode === 'intro' ? 0 : 1, introStart = 0;
    let fDisp = 0, fIdle = 0, idleDir = 1, idleHold = 1.4;
    let lastNum = -1, lastBig = -1;
    // accueil, v6.9 : le 90 % arrive d'abord en grand à la place du titre, reste quelques secondes, puis descend en rétrécissant
    // vers sa place ; le titre prend la sienne. swapT : secondes écoulées depuis la fin du film (99 : accueil direct, sans film)
    let swapT = mode === 'done' ? 99 : 0, skipHold = false, flip = null, lastMode = mode, autoScrolled = false;
    const HOLD = 3, HOLD_SKIP = .9, SWD = 1.2;
    const measureFlip = () => {                             // le grand chiffre se pose sur le petit : mêmes coins, échelle des corps
      if (!hB || !bNum || !num) return null;
      const prev = hB.style.transform, prevS = hS.style.transform; hB.style.transform = 'none'; hS.style.transform = 'none';
      const a = bNum.getBoundingClientRect(), b = num.getBoundingClientRect(), o = hB.getBoundingClientRect();
      hB.style.transform = prev; hS.style.transform = prevS;
      if (!a.height || !b.height) return null;
      const ox = a.left - o.left, oy = a.top - o.top;
      hB.style.transformOrigin = `${ox.toFixed(1)}px ${oy.toFixed(1)}px`;
      return { k: b.height / a.height, dx: b.left - a.left, dy: b.top - a.top };
    };

    // deux images au plus à l'écran : celle du moment, pleine, et la suivante qui monte par-dessus (fondu enchaîné)
    const renderFrames = f => {
      const e0 = clamp(f, 0, Math.max(0, bufF()));
      const i = Math.floor(e0), fr = e0 - i;
      const e = Math.min(LAST, i + smooth(.08, .92, fr));
      const a = Math.floor(e), fb = e - a, b = Math.min(LAST, a + 1);
      for (let k = 0; k < NB; k++) {
        const o = k === a ? 1 : (k === b && fb > .002 ? fb : 0);
        const fr2 = bgF[k];
        if (o > 0) { if (!fr2._on) { fr2._on = true; fr2.classList.add('is-on'); } setV(fr2, 'opacity', o); }
        else if (fr2._on || k === 0) { fr2._on = false; fr2.classList.remove('is-on'); fr2.style.opacity = 0; fr2._opacity = '0'; }
      }
      return e;
    };

    const apply = (time, dt) => {
      const film = mode !== 'done';
      const u = film ? t : 1;
      const fT = film ? fOf(u) : fIdle;
      if (Math.abs(fT - fDisp) > .015) { fDisp += (fT - fDisp) * (1 - Math.exp(-dt * 6)); dirty = true; } else fDisp = fT;
      const e = VID ? 0 : renderFrames(fDisp);
      setV(fm, '--sky', skyAt(VID ? u : e / LAST), 0);
      setV(bar, '--t', u, 4);
      bar.setAttribute('aria-valuenow', Math.round(u * 100));
      bar.setAttribute('aria-valuetext', label(u));

      // 1. le logo en creux, puis la plongée
      const dv = smooth(.045, .13, u);
      if (mode === 'intro') drawCut(false, 1, 0, 0);
      if (mode === 'intro' || (film && dv < .999)) {
        setOn(cut, true);
        const k = boxCut.w / 2163, a0x = boxCut.x + P[0] * k, a0y = boxCut.y + (P[1] + 693) * k;
        const zmax = 1.1 * Math.max(W / (84 * k), H / (693 * k));
        const z = Math.pow(zmax, eio(dv)), m = eio(Math.min(1, dv * 1.5));
        if (mode !== 'intro') drawCut(true, z, lerp(a0x, W / 2, m), lerp(a0y, H / 2, m));
      } else setOn(cut, false);
      setT(T1, mode === 'intro' ? 0 : Math.min(introE, 1), smooth(.045, .08, u));

      // caméra fixe : pas de zoom ni de décalage qui déforme la vidéo
      setV(world, '--ws', 1, 4);
      setV(world, '--wy', '0px', 0);
      setV(world, '--tl', 0);

      // 2. « Une agence. », puis « Cinq pôles. » dessous : les deux lignes restent ensemble, puis s'effacent
      const xa = smooth(.355, .385, u);
      setT(T2, film ? smooth(.14, .19, u) : 0, xa);
      setT(T3, film ? smooth(.225, .275, u) : 0, xa);
      setV(shade, '--ls', film ? smooth(.13, .19, u) * (1 - smooth(.74, .8, u)) : 0);

      // 3. les cinq pôles, un à un : un trait à la couleur du pôle, puis son nom
      for (let i = 0; i < 5; i++) {
        const s = S0 + i * SP;
        setT(TP[i], film ? smooth(s, s + .028, u) : 0, i < 4 ? smooth(s + .05, s + .066, u) : smooth(.73, .75, u));
      }

      // 4. le logo se recompose sous les étoiles, 5. il rejoint l'en-tête
      if (mode !== 'intro') {
        const lgOn = film && u > .755 && u < .956;
        setOn(lw, lgOn);
        if (lgOn) {
          const g = eio(smooth(.86, .94, u));
          const bx = lerp(boxMid.x, boxHd.x, g), by = lerp(boxMid.y, boxHd.y, g), bw = lerp(boxMid.w, boxHd.w, g);
          setV(lw, '--lx', bx.toFixed(2) + 'px', 0); setV(lw, '--ly', (by + 44 * (1 - eo(smooth(.765, .84, u)))).toFixed(2) + 'px', 0); setV(lw, '--lk', bw / 1000, 5);
          setV(lw, '--lgo', 1 - smooth(.935, .955, u));
          for (let k = 0; k < 5; k++) setV(logoSvg, '--r' + (k + 1), eo(smooth(.765 + k * .011, .805 + k * .011, u)));
          setV(logoSvg, '--lo', smooth(.8, .835, u));
        }
        if (hdLogo) { const o = film ? (u < .9 ? 0 : smooth(.935, .955, u)) : 1; setV(hdLogo, 'opacity', o); }
      } else {
        const k = boxCut.w / 1000;
        setV(lw, '--lx', boxCut.x.toFixed(2) + 'px', 0); setV(lw, '--ly', boxCut.y.toFixed(2) + 'px', 0); setV(lw, '--lk', k, 5);
      }

      // l'accueil : d'abord le 90 % en grand, à la place du titre (le compteur part dès que le logo rejoint l'en-tête et monte en 2,8 s),
      // puis, quelques secondes après la fin du film, il descend en rétrécissant vers sa place ; le titre et les boutons arrivent à la sienne
      const hv = film ? u : 1;
      setV(shade, '--hs', smooth(.84, .93, hv));
      const heroOn = hv > .855;
      vis(hero, heroOn && mode !== 'intro');
      const hold = skipHold ? HOLD_SKIP : HOLD;
      const sw = film ? 0 : reduced ? (swapT >= hold ? 1 : 0) : clamp((swapT - hold) / SWD, 0, 1);
      const se = eio(sw);
      hero.style.pointerEvents = !film && sw > .6 ? '' : 'none';
      if (hB) {
        setV(hB, '--be', film ? smooth(.86, .905, hv) : 1);
        setV(hB, '--bo', 1 - smooth(.5, .92, sw));
        if (sw > 0 && sw < 1) {
          if (!flip) flip = measureFlip();
          if (flip) hB.style.transform = `translate3d(${(flip.dx * se).toFixed(1)}px,${(flip.dy * se).toFixed(1)}px,0) scale(${(1 - (1 - flip.k) * se).toFixed(4)})`;
        } else if (hB.style.transform) { hB.style.transform = ''; if (sw <= 0) flip = null; }
        vis(hB, sw < .999);
        const to = +bNum.dataset.to || +num.dataset.to || 90;
        const bn = film ? Math.round(to * eo(smooth(.862, .99, hv))) : to;
        if (bn !== lastBig) { lastBig = bn; bNum.textContent = bn; }
      }
      setV(hK, '--e', smooth(.28, .68, sw)); setV(hH, '--e', smooth(.34, .9, sw)); setV(hA, '--e', smooth(.56, .96, sw));
      setV(hG, '--e', smooth(.68, 1, sw)); setV(hS, '--e', smooth(.6, .98, sw));
      const live = !film && sw > .6;
      if (hA._live !== live) { hA._live = live; $$('a,button', heroMain).forEach(a => { a.tabIndex = live ? 0 : -1; }); }
      hero.classList.toggle('is-rest', sw >= .999);
      const n = +num.dataset.to || 90;
      if (n !== lastNum) { lastNum = n; num.textContent = n; }
      if (skipBtn) { const sk = film && u < .999 ? 'Passer l’intro' : 'Revoir le film'; if (skipBtn.textContent !== sk) skipBtn.textContent = sk; }
      FILM.hold = film && u > .8;
    };

    /* lecture, prise en main, fin */
    const insidePinned = () => { const r = fm.getBoundingClientRect(); return r.top <= .5 && r.top >= -(fm.offsetHeight - innerHeight) - .5; };
    const collapse = () => {
      if (collapsed) return;
      collapsed = true; fm.classList.add('is-short');
      if (scrollY > 0) { ignoreUntil = now() + 400; scrollTo(0, 0); }
      layout();
    };
    const finish = () => {
      mode = 'done'; t = 1; target = 1; ff = false; swapT = 0; flip = null;
      fIdle = LAST; idleDir = -1; idleHold = 6;
      try { sessionStorage.setItem('benn-film', '1'); } catch (e) { /* sans stockage */ }
      dirty = true;
    };
    const play = () => { if (mode === 'done') { mode = 'play'; } dirty = true; };
    const step = (time, dt) => {
      if (mode !== lastMode) {
        if (mode === 'play') { swapT = 0; flip = null; fixeOn(false); loadV(); } else if (mode === 'done') fixeOn(!LOOPV);
        lastMode = mode;
      }
      if (mode === 'done' && swapT < 99) { swapT += dt; if (swapT < HOLD + SWD + 8) dirty = true; else { if (!autoScrolled && scrollY < 40 && !reduced) { autoScrolled = true; const p = $('#poles'); if (p) p.scrollIntoView({ behavior: 'smooth' }); } if (LOOPV && !reduced && !userPaused) { mode = 'play'; t = 0; target = 0; swapT = 0; flip = null; if (VID && vidOk) { try { vid.currentTime = 0; } catch (e) { /* rien */ } playV(); } dirty = true; } else { swapT = 99; skipHold = false; dirty = true; } } }
      if (mode === 'opening') { introE = clamp((time - introStart) / 900, 0, 1); dirty = true; }
      else if (mode === 'play') {
        if (ff) { t = Math.min(1, t + dt / 1.3); target = t; dirty = true; if (t >= 1) ff = false; }
        else if (manual || dragging) {
          const nt = t + (target - t) * (1 - Math.exp(-dt * 7));
          t = Math.abs(target - nt) < 1e-4 ? target : nt; dirty = true;
          if (!dragging && time > resumeAt && !userPaused) { manual = false; msrc = ''; }
        } else if (!userPaused) {
          if (VID && !LOOPV && vidOk && !vidBlocked && !vid.paused && !vid.seeking && vid.readyState >= 2) { t = clamp(vid.currentTime / DUR, 0, 1); dirty = true; }
          else if (!VID || LOOPV || !vidOk || vidBlocked) { const lim = tLimit(); if (t < lim) { t = Math.min(lim, t + dt / DUR); dirty = true; } }
        }
        if (t >= 1 && !manual && !dragging && !ff) finish();
      } else if (mode === 'done') {
        if (!VID && !userPaused && !reduced) {
          if (idleHold > 0) idleHold -= dt;
          else {
            let nf = fIdle + idleDir * dt / 1.3;
            const lim = bufF();
            if (idleDir > 0 && nf > lim) nf = Math.max(fIdle, lim);
            fIdle = nf;
            if (fIdle >= LAST) { fIdle = LAST; idleDir = -1; idleHold = 5; } else if (fIdle <= 0) { fIdle = 0; idleDir = 1; idleHold = 2.5; }
          }
          dirty = true;
        }
        if (!collapsed && time - lastUser > 900 && insidePinned()) collapse();
      }
      if (VID) syncVid();
      if (dirty) { dirty = false; apply(time, dt); }
    };
    // la vidéo suit le film : elle joue seule pendant la lecture et à l'accueil (en boucle) ; quand on défile ou qu'on tire le curseur, elle se cale sur le film
    const syncVid = () => {
      if (!vidOk || reduced) return;
      if (LOOPV) {                                          // lecture pendant le film, pause calme sur la dernière image pendant la lecture du texte, puis redémarrage synchronisé
        const want = mode === 'play' && !userPaused && !vidBlocked;
        vid.loop = false;
        if (want && vid.paused && !vid.ended) playV(); else if (!want && !vid.paused) vid.pause();
        return;
      }
      if (mode === 'done') {                                // v7 : plus de boucle, l'image fixe prend le relais
        vid.loop = false;
        if (!vid.paused) vid.pause();
        return;
      }
      vid.loop = false;
      if (mode !== 'play') { if (!vid.paused) vid.pause(); return; }
      const want = Math.min(t * DUR, DUR - .04);
      if (!manual && !dragging && !ff && !userPaused && !vidBlocked) {
        if (vid.paused && t < 1) { if (Math.abs(vid.currentTime - want) > .12) vid.currentTime = want; playV(); }
      } else {
        if (!vid.paused) vid.pause();
        if (!vid.seeking && Math.abs(vid.currentTime - want) > .03) vid.currentTime = want;
      }
    };

    const progress = () => { const r = fm.getBoundingClientRect(), range = fm.offsetHeight - innerHeight; return range > 0 ? clamp(-r.top / range, 0, 1) : 0; };
    let lp = progress();
    const mapP = p => (p >= anchorP ? anchorT + (p - anchorP) * (1 - anchorT) / Math.max(1e-4, 1 - anchorP) : anchorT * p / Math.max(1e-4, anchorP));
    addEventListener('scroll', () => {
      const p = progress();
      if (Math.abs(p - lp) < .0002) return;
      if (now() < ignoreUntil || collapsed || mode === 'intro' || mode === 'opening') { lp = p; return; }
      lastUser = now();
      if (fm.getBoundingClientRect().bottom <= 0) { lp = p; return; }
      if (!manual || msrc !== 'scroll') { manual = true; msrc = 'scroll'; anchorP = lp; anchorT = t; ff = false; }
      if (mode === 'done') mode = 'play';
      target = clamp(mapP(p), 0, 1); resumeAt = now() + RESUME; lp = p; dirty = true;
    }, { passive: true });

    const takeBar = v => { if (mode === 'intro' || mode === 'opening') return; play(); manual = true; msrc = 'bar'; ff = false; target = clamp(v, 0, 1); resumeAt = now() + RESUME; lastUser = now(); dirty = true; };
    const fromX = x => { const r = bar.getBoundingClientRect(); return clamp((x - r.left) / r.width, 0, 1); };
    bar.addEventListener('pointerdown', e => { dragging = true; try { bar.setPointerCapture(e.pointerId); } catch (er) { /* rien */ } takeBar(fromX(e.clientX)); });
    bar.addEventListener('pointermove', e => { if (dragging) { target = fromX(e.clientX); resumeAt = now() + RESUME; dirty = true; } });
    const up = () => { if (dragging) { dragging = false; resumeAt = now() + RESUME; } };
    bar.addEventListener('pointerup', up); bar.addEventListener('pointercancel', up);
    bar.addEventListener('keydown', e => {
      const k = e.key, base = manual ? target : t;
      let v = null;
      if (k === 'ArrowRight' || k === 'ArrowUp') v = CH.find(c => c > base + .001) ?? 1;
      else if (k === 'ArrowLeft' || k === 'ArrowDown') v = [...CH].reverse().find(c => c < base - .001) ?? 0;
      else if (k === 'Home') v = 0; else if (k === 'End') v = 1;
      if (v !== null) { e.preventDefault(); takeBar(v); }
    });
    pauseButton($('.tl-pp', fm), ['Mettre le film en pause', 'Relancer le film'], v => { userPaused = v; if (!v) { manual = false; idleHold = .2; } dirty = true; }, reduced);
    skipBtn && skipBtn.addEventListener('click', () => {
      if (mode === 'play' && t < .999) { ff = true; skipHold = true; manual = false; dragging = false; }
      else if (mode === 'done' || t >= .999) {
        mode = 'play'; t = 0; target = 0; manual = false; ff = false; userPaused = false;
        if (VID && vidOk) { vid.pause(); vid.loop = LOOPV; try { vid.currentTime = 0; } catch (e) { /* rien */ } }
        fixeOn(false); loadV();
        const pp = $('.tl-pp', fm); if (pp && pp.getAttribute('aria-pressed') === 'true') pp.click();
      }
      dirty = true;
    });

    /* écran de chargement : le logo monte (comme en v5), puis ses lettres s'ouvrent sur le coucher de soleil */
    let rz = 0;
    addEventListener('resize', () => { cancelAnimationFrame(rz); rz = requestAnimationFrame(layout); });
    layout();
    if (d.fonts && d.fonts.ready) d.fonts.ready.then(layout);
    if (mode === 'intro') {
      const t0 = now();
      const ready = () => (VID ? okB[0] && vidOk : okB[0] && okB[1]);
      const open = () => {
        if (mode !== 'intro') return;
        mode = 'opening'; introStart = now(); root.classList.add('fm-open'); cutKey = ''; dirty = true;
        setTimeout(() => { root.classList.remove('intro', 'fm-open'); mode = 'play'; t = 0; target = 0; layout(); }, 950);
      };
      const wait = () => { const el = now() - t0; if ((el > 2300 && ready()) || el > 7000) { if (VID && !vidOk) vidFail = true; open(); } else setTimeout(wait, 120); };
      setTimeout(wait, 300);
      pin.addEventListener('click', () => { if (mode === 'intro' && now() - t0 > 900 && okB[0]) open(); });
    }
    whenVisible(pin, step, '0px');
    window.__bennFilm = { get: () => ({ t, mode, collapsed, f: fDisp, buf: bufF(), last: LAST, okG: [], okB: okB.slice(), vid: VID, seeking: VID ? vid.seeking : false, vt: VID ? vid.currentTime : 0 }), set: v => { if (mode === 'intro' || mode === 'opening') { root.classList.remove('intro', 'fm-open'); } mode = 'play'; userPaused = true; manual = false; ff = false; t = target = clamp(v, 0, 1); fDisp = fOf(t); dirty = true; apply(now(), .016); } };
  }

  /* ------------------------------------------------ le phygital, concrètement : les mots s'éclairent au défilement */
  const words = $('[data-words]');
  if (words) {
    // on découpe sur les espaces ordinaires : les espaces insécables gardent « : » avec son mot
    const parts = words.textContent.trim().split(/ +/);
    words.innerHTML = parts.map((w, i) => `<span class="w" style="--i:${i}">${w.replace(/&/g, '&amp;').replace(/</g, '&lt;')}</span>`).join(' ');
    words.style.setProperty('--n', parts.length);
    const upd = () => {
      const r = words.getBoundingClientRect(), H = innerHeight;
      // v7.1 : le texte finit de s'éclairer plus tôt, quand le bas du paragraphe atteint 80 % de l'écran (avant : 52 %)
      const p = clamp((H * .95 - r.top) / (r.height + H * .15), 0, 1);
      words.style.setProperty('--p', reduced ? 1 : p.toFixed(4));
    };
    addEventListener('scroll', upd, { passive: true }); addEventListener('resize', upd); upd();
  }

  /* ------------------------------------------------ l'agence : le « n » en filigrane se dessine à l'arrivée de la section */
  const wm = $('.wm');
  if (wm) {
    if (reduced || !('IntersectionObserver' in window)) wm.classList.add('is-in');
    else new IntersectionObserver(([e], o) => { if (e.isIntersecting) { wm.classList.add('is-in'); o.disconnect(); } }, { rootMargin: '0px 0px -20% 0px' }).observe(wm.parentElement);
  }

  /* ------------------------------------------------ l'agence : les cinq cartes qui défilent seules */
  const pl = $('.pl');
  if (pl) {
    const stage = $('.pl-stage', pl), cards = $$('.pc', pl), dots = $$('.pc-dot', pl), live = $('.pl-live', pl);
    const n = cards.length, DWELL = 4800;
    let pos = 0, target = 0, anim = null, dragging = false, hover = false, userPaused = reduced, pausedUntil = 0, timer = 0, sx = 0, sp = 0, vx = 0, lx = 0, lt = 0, moved = false, cw = 300;
    const mod = (a, m) => ((a % m) + m) % m;
    // hauteur des cartes : jamais moins que le contenu de la plus remplie (pas de texte qui déborde)
    const measure = () => {
      cw = cards[0].offsetWidth;
      let need = 0;
      cards.forEach(c => {
        const f = c.querySelector('.pc-face'), cs = getComputedStyle(f);
        // en haut de la carte, la place du « n » en filigrane (la même réserve qu'avant, quand le chiffre du pôle s'y trouvait)
        const h = parseFloat(cs.paddingTop) + parseFloat(cs.paddingBottom) + (innerWidth < 641 ? 84 : 81)
          + c.querySelector('.pc-b').offsetHeight + parseFloat(getComputedStyle(c.querySelector('.pc-foot')).marginTop) + c.querySelector('.pc-foot').offsetHeight;
        need = Math.max(need, h);
      });
      pl.style.setProperty('--ch', Math.ceil(Math.max(cw * 1.3, need)) + 'px');
    };
    measure(); addEventListener('resize', measure);
    d.fonts && d.fonts.ready.then(measure);
    const go = (to, user) => {
      const from = pos;
      target = to;
      anim = { from, to, t0: now(), dur: user ? 700 : 1050 };
      timer = 0;
      if (user) { pausedUntil = now() + RESUME; announce(); }
    };
    const announce = () => { const i = mod(Math.round(target), n), c = cards[i]; live.textContent = c.getAttribute('aria-label'); };
    const layout = () => {
      const narrow = innerWidth < 640;
      const gap = cw * (narrow ? .86 : .74), depth = narrow ? 260 : 230;
      cards.forEach((c, i) => {
        let o = i - pos; o = o - n * Math.round(o / n);
        const a = Math.abs(o);
        const x = o * gap * (a > 1 ? .92 : 1);
        const z = -Math.min(a, 2.6) * depth;
        const ry = -clamp(o, -1.7, 1.7) * (narrow ? 26 : 30);
        const sc = 1 - Math.min(a, 2) * .05;
        const op = a > 2.45 ? 0 : 1 - Math.max(0, a - 1.55) * 1.05;
        c.style.transform = `translate3d(${x.toFixed(1)}px,0,${z.toFixed(1)}px) rotateY(${ry.toFixed(2)}deg) scale(${sc.toFixed(3)})`;
        c.style.opacity = op.toFixed(3);
        c.style.zIndex = 100 - Math.round(a * 10);
        c.style.setProperty('--dim', Math.min(a * .42, .62).toFixed(3));
        c.style.setProperty('--sx', (o * -38).toFixed(1) + '%');
        const front = a < .5;
        if (c.dataset.front === undefined || front !== (c.dataset.front === '1')) {
          c.dataset.front = front ? '1' : '0';
          c.setAttribute('aria-hidden', front ? 'false' : 'true');
          const l = c.querySelector('.pc-a'); if (l) l.tabIndex = front ? 0 : -1;
        }
      });
      const cur = mod(Math.round(pos), n);
      dots.forEach((b, i) => { b.classList.toggle('is-on', i === cur); b.setAttribute('aria-current', i === cur ? 'true' : 'false'); });
    };
    const step = (time, dt) => {
      if (anim && !dragging) {
        const p = clamp((time - anim.t0) / anim.dur, 0, 1);
        pos = anim.from + (anim.to - anim.from) * ease(p);
        if (p >= 1) { pos = anim.to; anim = null; }
      }
      const auto = !userPaused && !hover && !dragging && time > pausedUntil && !reduced;
      if (auto && !anim) {
        timer += dt * 1000;
        if (timer >= DWELL) go(Math.round(target) + 1, false);
      }
      const cur = dots[mod(Math.round(target), n)];
      dots.forEach(b => b.style.setProperty('--prog', b === cur && auto ? (timer / DWELL).toFixed(3) : 0));
      layout();
    };
    layout();
    whenVisible(stage, step, '200px');

    $$('[data-step]', pl).forEach(b => b.addEventListener('click', () => go(Math.round(target) + +b.dataset.step, true)));
    dots.forEach((b, i) => b.addEventListener('click', () => {
      const cur = Math.round(target); let off = i - mod(cur, n); off = off - n * Math.round(off / n); go(cur + off, true);
    }));
    stage.addEventListener('keydown', e => {
      if (e.key === 'ArrowRight') { e.preventDefault(); go(Math.round(target) + 1, true); }
      if (e.key === 'ArrowLeft') { e.preventDefault(); go(Math.round(target) - 1, true); }
    });
    if (FINE.matches) {
      stage.addEventListener('pointerenter', () => { hover = true; });
      stage.addEventListener('pointerleave', () => { hover = false; timer = Math.min(timer, DWELL * .5); });
    }
    stage.addEventListener('focusin', () => { pausedUntil = now() + RESUME; });
    let down = false, pid = 0;
    stage.addEventListener('pointerdown', e => {
      if (e.button !== 0) return;
      down = true; moved = false; pid = e.pointerId; sx = e.clientX; sp = pos; lx = e.clientX; lt = now(); vx = 0;
    });
    stage.addEventListener('pointermove', e => {
      if (!down) return;
      const dx = e.clientX - sx;
      if (!moved && Math.abs(dx) > 7) {
        moved = true; dragging = true; anim = null; sp = pos; sx = e.clientX;
        try { stage.setPointerCapture(pid); } catch (_) {}
        stage.classList.add('is-drag');
      }
      if (!dragging) return;
      const tn = now(); vx = (e.clientX - lx) / Math.max(1, tn - lt); lx = e.clientX; lt = tn;
      pos = sp - (e.clientX - sx) / (cw * .78);
    });
    const end = () => {
      if (!down) return;
      down = false;
      if (!dragging) return;
      dragging = false; stage.classList.remove('is-drag');
      let to = Math.round(pos);
      if (Math.abs(vx) > .35 && to === Math.round(sp)) to += vx < 0 ? 1 : -1;
      go(to, true);
    };
    stage.addEventListener('pointerup', end); stage.addEventListener('pointercancel', end);
    stage.addEventListener('click', e => {
      if (moved) { e.preventDefault(); e.stopPropagation(); moved = false; return; }
      // un clic sur une carte de côté l'amène devant
      const c = e.target.closest('.pc');
      if (c && c.dataset.front !== '1') {
        e.preventDefault(); e.stopPropagation();
        const i = cards.indexOf(c); let off = i - mod(Math.round(target), n); off = off - n * Math.round(off / n); go(Math.round(target) + off, true);
      }
    }, true);
    pauseButton($('.pl-pp', pl), ['Mettre le défilement des cartes en pause', 'Relancer le défilement des cartes'], v => { userPaused = v; timer = 0; }, reduced);
  }

  /* ------------------------------------------------ parcours : onglets */
  const tabs = $$('.tab');
  if (tabs.length) {
    const show = (b, focus) => {
      tabs.forEach(x => {
        const on = x === b, p = d.getElementById(x.getAttribute('aria-controls'));
        x.setAttribute('aria-selected', on); x.tabIndex = on ? 0 : -1;
        p.hidden = !on; p.classList.toggle('is-in', on);
      });
      if (focus) b.focus();
      b.scrollIntoView({ block: 'nearest', inline: 'nearest', behavior: reduced ? 'auto' : 'smooth' });
    };
    tabs.forEach((b, i) => {
      b.addEventListener('click', () => show(b));
      b.addEventListener('keydown', e => {
        const k = e.key; let j = null;
        if (k === 'ArrowRight') j = (i + 1) % tabs.length; else if (k === 'ArrowLeft') j = (i - 1 + tabs.length) % tabs.length;
        else if (k === 'Home') j = 0; else if (k === 'End') j = tabs.length - 1;
        if (j !== null) { e.preventDefault(); show(tabs[j], true); }
      });
    });
    const firstPanel = $('.jp.is-on');
    if (firstPanel) {
      firstPanel.classList.remove('is-in');
      new IntersectionObserver(([e], o) => { if (e.isIntersecting) { firstPanel.classList.add('is-in'); o.disconnect(); } }, { threshold: .2 }).observe(firstPanel);
    }
  }

  /* ------------------------------------------------ parcours : les exemples restent repliés, un bouton les ouvre */
  const paBtn = $('.pa-s'), paBox = $('#pa-x');
  if (paBtn && paBox) {
    const setOpen = (on, back) => {
      paBox.hidden = !on; paBox.classList.toggle('is-open', on && !reduced);
      paBtn.setAttribute('aria-expanded', on);
      if (!on && back) {                                    // refermé depuis le bas des exemples : on revient au titre de la section
        const y = $('#parcours').getBoundingClientRect().top + scrollY - 70;
        if (scrollY > y) scrollTo({ top: y, behavior: 'auto' });
        paBtn.focus({ preventScroll: true });
      }
    };
    paBtn.addEventListener('click', () => setOpen(paBox.hidden, false));
    const paClose = $('.pa-c', paBox);
    if (paClose) paClose.addEventListener('click', () => setOpen(false, true));
  }

  /* ------------------------------------------------ enseigne connectée : l'enseigne tourne doucement, suit le pointeur */
  const sg = $('.sg');
  if (sg) {
    const sc = sg.closest('.sg-scene'), sh = $('.sg-shadow', sc), gl = $('.sg-gloss', sg);
    let mx = 0, my = 0, cx = 0, cy = 0;
    if (FINE.matches) {
      sc.addEventListener('pointermove', e => { const r = sc.getBoundingClientRect(); mx = ((e.clientX - r.left) / r.width - .5) * 34; my = ((e.clientY - r.top) / r.height - .5) * -14; });
      sc.addEventListener('pointerleave', () => { mx = 0; my = 0; });
    }
    if (!reduced) {
      whenVisible(sc, time => {
        cx += (mx - cx) * .07; cy += (my - cy) * .07;
        const s = time / 1000;
        const ry = -14 + Math.sin(s * .42) * 13 + cx, rx = 3 + Math.sin(s * .31) * 3 + cy;
        sg.style.setProperty('--ry', ry.toFixed(2) + 'deg');
        sg.style.setProperty('--rx', rx.toFixed(2) + 'deg');
        gl.style.setProperty('--gx', (ry * 2.2).toFixed(1) + '%');
        sh.style.setProperty('--sw', (1 - Math.abs(ry) / 120).toFixed(3));
      });
    }
  }

  /* ------------------------------------------------ enseigne : au toucher comme au clic, la fiche s'ouvre dans un petit téléphone (v6.9) */
  const phD = $('#ph-dlg'), sgA = $('.sg-front');
  if (phD && sgA && phD.showModal) {
    const fr = $('iframe', phD);
    // toute l'enseigne répond (elle tourne : le toucher peut tomber sur un côté) ; le lien reste pour le clavier et ctrl+clic
    (sgA.closest('.sg-scene') || sgA).addEventListener('click', e => {
      if (e.metaKey || e.ctrlKey || e.shiftKey || e.altKey || e.button > 0) return;   // ouverture dans un onglet : comportement habituel
      e.preventDefault();
      if (!fr.getAttribute('src')) fr.src = fr.dataset.src;
      phD.showModal();
    });
    // dans l'aperçu, un lien de la fiche vers un autre site s'ouvre dans un nouvel onglet plutôt que dans le petit écran
    fr.addEventListener('load', () => {
      try {
        const doc = fr.contentDocument;
        doc.addEventListener('click', e => {
          const a = e.target.closest && e.target.closest('a[href]');
          if (!a || e.defaultPrevented || a.target === '_blank') return;
          const u = new URL(a.getAttribute('href'), doc.baseURI);
          if (!/^https?:$/.test(u.protocol) || (u.href.split('#')[0] === doc.baseURI.split('#')[0] && u.hash)) return;
          e.preventDefault(); window.open(u.href, '_blank', 'noopener');
        });
      } catch (err) { /* autre origine : rien à faire */ }
    });
    $('.ph-close', phD).addEventListener('click', () => phD.close());
    phD.addEventListener('click', e => { if (e.target === phD) phD.close(); });
    phD.addEventListener('close', () => sgA.focus({ preventScroll: true }));
  }

  /* ------------------------------------------------ réalisations : galerie courbe, glisser, agrandir */
  const tr = $('.rz-track');
  if (tr) {
    const items = $$('.rz-b', tr);
    const upd = () => {
      const r = tr.getBoundingClientRect(), c = r.left + r.width / 2, half = r.width / 2;
      items.forEach(b => {
        const q = b.parentElement.getBoundingClientRect();
        const o = clamp((q.left + q.width / 2 - c) / half, -1.3, 1.3);
        b.style.setProperty('--ry', (reduced ? 0 : -o * 24).toFixed(2) + 'deg');
        b.style.setProperty('--tz', (reduced ? 0 : Math.abs(o) * 56).toFixed(1) + 'px');
      });
    };
    let q = 0;
    const later = () => { if (!q) q = requestAnimationFrame(() => { q = 0; upd(); }); };
    tr.addEventListener('scroll', later, { passive: true }); addEventListener('resize', later); upd();
    const step = () => { const it = tr.querySelector('.rz-i'); return it ? it.offsetWidth + parseFloat(getComputedStyle(tr).columnGap || 16) : 300; };
    $$('[data-rz]').forEach(b => b.addEventListener('click', () => tr.scrollBy({ left: step() * +b.dataset.rz, behavior: reduced ? 'auto' : 'smooth' })));
    let down = false, sx = 0, sl = 0, moved = false;
    tr.addEventListener('pointerdown', e => { if (e.pointerType !== 'mouse' || e.button !== 0) return; down = true; moved = false; sx = e.clientX; sl = tr.scrollLeft; });
    addEventListener('pointermove', e => { if (!down) return; const dx = e.clientX - sx; if (!moved && Math.abs(dx) > 5) { moved = true; tr.classList.add('is-drag'); } if (moved) tr.scrollLeft = sl - dx; });
    addEventListener('pointerup', () => {
      if (!down) return; down = false;
      if (moved) { const it = step(), to = Math.round(tr.scrollLeft / it) * it; tr.classList.remove('is-drag'); tr.scrollTo({ left: to, behavior: reduced ? 'auto' : 'smooth' }); }
    });
    tr.addEventListener('click', e => { if (moved) { e.preventDefault(); e.stopPropagation(); moved = false; } }, true);

    const dlg = $('#dlg');
    if (dlg && dlg.showModal) {
      const box = $('.dlg-m', dlg);
      [...items, ...$$('.pf-b')].forEach(b => b.addEventListener('click', () => {
        if (b.closest('.is-drag') || b._moved) { b._moved = false; return; }
        const v = b.dataset.type === 'video';
        box.innerHTML = v
          ? `<video src="${b.dataset.src}" poster="${b.dataset.poster}" controls controlslist="nodownload noplaybackrate" disablepictureinpicture disableremoteplayback playsinline autoplay></video>`
          : `<img src="${b.dataset.src}" alt="${b.dataset.title}" draggable="false">`;
        $('.dlg-t', dlg).textContent = b.dataset.title;
        $('.dlg-x', dlg).textContent = b.dataset.text;
        dlg.showModal();
      }));
      const close = () => dlg.close();
      $('.dlg-close', dlg).addEventListener('click', close);
      dlg.addEventListener('click', e => { if (e.target === dlg) close(); });
      dlg.addEventListener('close', () => { box.innerHTML = ''; });
    }
  }

  /* ------------------------------------------------ réalisations : onglets Portfolio et Galerie (flèches du clavier, Début, Fin) */
  const rzs = $('.rz'), rtabs = $$('.rz-tab');
  if (rzs && rtabs.length) {
    const showTab = (b, focus) => {
      rtabs.forEach(x => {
        const on = x === b, p = d.getElementById(x.getAttribute('aria-controls'));
        x.setAttribute('aria-selected', String(on)); x.tabIndex = on ? 0 : -1;
        if (p) { p.classList.toggle('is-on', on); p.inert = !on; }
      });
      rzs.dataset.tab = b.id === 'rzt-pf' ? 'pf' : 'ga';
      if (focus) b.focus();
    };
    rtabs.forEach((b, i) => {
      b.addEventListener('click', () => showTab(b));
      b.addEventListener('keydown', e => {
        const k = e.key; let j = null;
        if (k === 'ArrowRight') j = (i + 1) % rtabs.length; else if (k === 'ArrowLeft') j = (i - 1 + rtabs.length) % rtabs.length;
        else if (k === 'Home') j = 0; else if (k === 'End') j = rtabs.length - 1;
        if (j !== null) { e.preventDefault(); showTab(rtabs[j], true); }
      });
    });
    showTab(rtabs.find(x => x.getAttribute('aria-selected') === 'true') || rtabs[rtabs.length - 1]);
  }

  /* ------------------------------------------------ portfolio : flèches, glisser à la souris */
  const pf = $('.pf-track');
  if (pf) {
    const pstep = () => { const it = pf.querySelector('.pf-i'); return it ? it.offsetWidth + parseFloat(getComputedStyle(pf).columnGap || 16) : 300; };
    $$('[data-pf]').forEach(b => b.addEventListener('click', () => pf.scrollBy({ left: pstep() * +b.dataset.pf, behavior: reduced ? 'auto' : 'smooth' })));
    let down = false, sx = 0, sl = 0, moved = false;
    pf.addEventListener('pointerdown', e => { if (e.pointerType !== 'mouse' || e.button !== 0) return; down = true; moved = false; sx = e.clientX; sl = pf.scrollLeft; });
    addEventListener('pointermove', e => { if (!down) return; const dx = e.clientX - sx; if (!moved && Math.abs(dx) > 5) { moved = true; pf.classList.add('is-drag'); } if (moved) pf.scrollLeft = sl - dx; });
    addEventListener('pointerup', () => {
      if (!down) return; down = false;
      if (moved) { const it = pstep(), to = Math.round(pf.scrollLeft / it) * it; pf.classList.remove('is-drag'); pf.scrollTo({ left: to, behavior: reduced ? 'auto' : 'smooth' }); }
    });
    pf.addEventListener('click', e => { if (moved) { e.preventDefault(); e.stopPropagation(); moved = false; } }, true);
  }

  /* ------------------------------------------------ LogCard : légère inclinaison au pointeur */
  const lc = $('.lc');
  if (lc && FINE.matches && !reduced) {
    lc.addEventListener('pointermove', e => { const r = lc.getBoundingClientRect(); lc.style.setProperty('--ty', (((e.clientX - r.left) / r.width - .5) * 6).toFixed(2) + 'deg'); lc.style.setProperty('--tx', (((e.clientY - r.top) / r.height - .5) * -6).toFixed(2) + 'deg'); });
    lc.addEventListener('pointerleave', () => { lc.style.setProperty('--tx', '0deg'); lc.style.setProperty('--ty', '0deg'); });
  }

  /* ------------------------------------------------ que peut faire benn pour vous ? : le ciel étoilé glisse moins vite que la page */
  const fin = $('.fin');
  if (fin && !reduced) {
    const sky = $('.fin-sky', fin);
    const upd = () => { const r = fin.getBoundingClientRect(), H = innerHeight; const q = clamp((H - r.top) / (r.height + H), 0, 1); sky.style.setProperty('--fy', ((q - .5) * -90).toFixed(1) + 'px'); };
    addEventListener('scroll', upd, { passive: true }); addEventListener('resize', upd); upd();
  }

  /* ------------------------------------------------ pied de page : le logo se redresse */
  const fl = $('.ft-logo');
  if (fl && !reduced) {
    const upd = () => {
      const r = fl.getBoundingClientRect(), H = innerHeight;
      const p = clamp((H - r.top) / (r.height * .85), 0, 1);
      fl.style.setProperty('--fx', ((1 - p) * 72).toFixed(2) + 'deg');
      fl.style.setProperty('--fo', (.25 + p * .75).toFixed(3));
    };
    addEventListener('scroll', upd, { passive: true }); addEventListener('resize', upd); upd();
  }

  /* ------------------------------------------------ apparitions */
  const rv = $$('.rv');
  if (rv.length) {
    if (reduced || !('IntersectionObserver' in window)) rv.forEach(e => e.classList.add('is-in'));
    else {
      const io = new IntersectionObserver(es => es.forEach(e => { if (e.isIntersecting) { e.target.classList.add('is-in'); io.unobserve(e.target); } }), { rootMargin: '0px 0px -8% 0px' });
      rv.forEach(e => io.observe(e));
    }
  }

  /* protection clic droit, glisser-déposer et raccourcis d'inspection/enregistrement */
  const blockMedia = e => { if (e.target.closest && e.target.closest('img,video,picture,canvas,.fm-stage,.rz-b,.pf-b,.dlg-m')) e.preventDefault(); };
  d.addEventListener('contextmenu', blockMedia);
  d.addEventListener('dragstart', blockMedia);
  d.addEventListener('keydown', e => {
    const k = (e.key || '').toLowerCase(), mod = e.ctrlKey || e.metaKey;
    if (e.key === 'F12' || (mod && (k === 's' || k === 'u')) || (mod && (e.shiftKey || e.altKey) && (k === 'i' || k === 'j' || k === 'c'))) e.preventDefault();
  });

  RM.addEventListener && RM.addEventListener('change', () => location.reload());
})();
