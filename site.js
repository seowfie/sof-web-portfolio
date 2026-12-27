{
  const root = document.getElementById('site');
  let life, page;
  const $ = (q) => root.querySelector(q), $$ = (q) => [...root.querySelectorAll(q)];

  const behave = {
    home(signal) { openDiary($('.desk0'), signal); },
    projects(signal) {
      const files = $$('.file');
      const swap = (fn) => (document.startViewTransition && !calm() ? document.startViewTransition(fn) : fn());
      const set = (f, on) => { f.toggleAttribute('data-open', on); f.querySelector('.ear button').setAttribute('aria-expanded', on); };
      files.forEach((f, i) => { f.style.viewTransitionName = 'file' + i; }); set(files[0], true);
      const last = () => { const seen = files.filter((f) => !f.hidden); files.forEach((f) => f.toggleAttribute('data-last', f === seen.at(-1))); };
      last();
      $('.filters').addEventListener('click', (e) => {
        const b = e.target.closest('button'); if (!b) return;
        Sound.play('tap'); swap(() => { $$('.filters button').forEach((x) => x.setAttribute('aria-pressed', x === b)); files.forEach((f) => { f.hidden = !!b.dataset.filter && !f.dataset.tags.split(' ').includes(b.dataset.filter); }); last(); });
      }, { signal });
      /* screenshots: switch them in the window, or open them large */
      const zoom = $('.zoom'), stage = zoom.querySelector('.screen'); let set0 = [], at = 0;
      const show = (n) => { at = (n + set0.length) % set0.length; const s = set0[at], big = s[2] > 1300; stage.innerHTML = `<img src="img/${s[0]}${big ? '-lg' : ''}.webp" width="${s[2]}" height="${s[3]}" alt="${zoom.dataset.name}, screenshot ${at + 1} of ${set0.length}">`; stage.style.cssText = `--fill:${s[4]};--w:${big ? s[2] : Math.round(s[2] * 1.7)}px;--ar:${s[2]} / ${s[3]};--n:${s[2] / s[3]};--pan:${big ? 200 : 100}vw`; stage.scrollTo((stage.scrollWidth - stage.clientWidth) / 2, 0); };
      const pick = (view, n) => { [...view.querySelectorAll('.reel button')].forEach((b, i) => b.setAttribute('aria-pressed', i === n)); [...view.querySelectorAll('.screen>span')].forEach((s, i) => s.toggleAttribute('data-on', i === n)); };
      const enlarge = (view) => {
        Sound.play('swish'); const p = PROJECTS[files.indexOf(view.closest('.file'))], from = view.querySelector('.window').getBoundingClientRect(), box = zoom.querySelector('.window');
        set0 = SHOTS[p.wide || p.id]; zoom.dataset.name = p.name; zoom.querySelector('.winbar>span').textContent = p.name; zoom.from = view;
        show([...view.querySelectorAll('.reel button')].findIndex((b) => b.getAttribute('aria-pressed') === 'true')); zoom.showModal(); stage.scrollTo((stage.scrollWidth - stage.clientWidth) / 2, 0);
        if (calm()) return; const to = box.getBoundingClientRect();
        box.animate([{ transform: `translate(${from.x + from.width / 2 - to.x - to.width / 2}px,${from.y + from.height / 2 - to.y - to.height / 2}px) scale(${from.width / to.width})`, opacity: 0.4 }, { transform: 'none', opacity: 1 }], { duration: 340, easing: 'cubic-bezier(.23,1,.32,1)' });
      };
      zoom.addEventListener('click', (e) => { if (e.target.closest('.back')) show(at - 1); else if (e.target.closest('.fwd')) show(at + 1); else if (e.target === zoom || e.target.closest('.shut')) zoom.close(); }, { signal });
      zoom.addEventListener('keydown', (e) => { if (e.key === 'ArrowLeft') show(at - 1); if (e.key === 'ArrowRight') show(at + 1); }, { signal });
      zoom.addEventListener('close', () => { pick(zoom.from, at); zoom.from.querySelector('.window').focus({ preventScroll: true }); }, { signal });

      $('.drawer').addEventListener('click', (e) => {
        const view = e.target.closest('.viewer');
        if (view) { const thumb = e.target.closest('.reel button'); if (thumb) Sound.play('tap'); if (thumb) pick(view, [...thumb.parentElement.children].indexOf(thumb)); else if (e.target.closest('.window')) enlarge(view); return; }
        const hit = e.target.closest('.ear, .strip, .cover'); if (!hit) return;
        const file = hit.closest('.file'), tab = file.querySelector('.ear'), top = tab.getBoundingClientRect().top, until = performance.now() + (calm() ? 0 : 600), on = !file.hasAttribute('data-open');
        Sound.play(on ? 'slide' : 'touch'); files.forEach((f) => set(f, f === file && on));
        /* A folder closing above would pull this one away, so the page scrolls along and its tab stays under the pointer. */
        const hold = () => { if (signal.aborted) return; scrollBy({ top: tab.getBoundingClientRect().top - top, behavior: 'instant' }); if (performance.now() < until) requestAnimationFrame(hold); };
        hold();
      }, { signal });
    },
    resume(signal) {
      $('.notes').addEventListener('click', (e) => {
        const id = e.target.closest('[data-goto]')?.dataset.goto; if (!id) return; Sound.play('slide'); const h = document.getElementById(id);
        h.scrollIntoView({ behavior: calm() ? 'auto' : 'smooth', block: 'start' }); h.focus({ preventScroll: true });
      }, { signal });
    },
    contact(signal) {
      const form = $('.stationery'), say = $('.status'), send = form.querySelector('.btn'), mail = $('.mail'), front = $('.envfront'), thanks = $('.thanks');
      const wait = (ms) => new Promise((r) => { setTimeout(r, calm() ? 0 : ms); });
      $$('.post li').forEach((li, i) => li.style.setProperty('--i', i));
      const seen = new IntersectionObserver(([x]) => { if (x.isIntersecting) { $('.post').dataset.seen = ''; seen.disconnect(); } }, { threshold: 0.6 });
      const size = new ResizeObserver(() => mail.style.setProperty('--front', `${front.offsetHeight}px`)); size.observe(front);
      signal.addEventListener('abort', () => { seen.disconnect(); size.disconnect(); });

      /* A sealed envelope waits in the middle of the page, opens, and slides off its letter. A tap, a key or a scroll finishes it at once. */
      const opening = async () => {
        if (calm()) return;
        mail.style.opacity = 0; await Promise.race([document.fonts.ready, wait(700)]); mail.style.opacity = '';
        if (signal.aborted) return;
        const T = 3300, OUT = 'cubic-bezier(.23,1,.32,1)', MOVE = 'cubic-bezier(.77,0,.175,1)', lift = 'cubic-bezier(.5,0,.9,.5)', runs = [];
        const play = (el, ...steps) => runs.push(el.animate(steps.map(([at, frame, easing = 'linear']) => ({ ...frame, offset: at / T, easing })), { duration: T, fill: 'backwards' }));
        const F = front.offsetHeight, shown = Math.min(F, Math.max(270, front.offsetWidth * 0.72)), h = form.offsetHeight, down = h - 18, hide = h - 150;
        const box = front.getBoundingClientRect(), roof = innerWidth > 600 ? 205 : 150, flap = $('.flapup').offsetHeight;
        /* The closed envelope is drawn a little smaller on short screens, so its open flap clears the lace. */
        const s = Math.max(0.7, Math.min(1, (innerHeight - roof - 26) / (shown + flap))), up = Math.max(innerHeight * 0.54, roof + flap * s + (shown * s) / 2) - (box.top + shown / 2);
        mail.style.transformOrigin = `50% calc(100% - ${F - shown / 2}px)`;
        const rise = Math.min(Math.max(up + h + 12, 150), 280);
        const at = (y) => ({ transform: `translateY(${y}px)`, clipPath: `inset(-30px -30px ${-30 + ((hide + 30) * y) / down}px -30px)` });
        const turn = (deg) => ({ transform: `perspective(1100px) rotateX(${deg}deg)` }), closed = `translateY(${up}px)`;
        play(mail, [0, { opacity: 0, transform: `translateY(${up + 60}px) scale(${s * 0.9})` }, OUT], [480, { opacity: 1, transform: `${closed} scale(${s})` }], [2080, { opacity: 1, transform: `${closed} scale(${s})` }, MOVE], [T, { opacity: 1, transform: 'translateY(0) scale(1)' }]);
        play(mail, [0, { rotate: '0deg' }], [640, { rotate: '0deg' }, OUT], [730, { rotate: '-1.6deg' }], [830, { rotate: '1.4deg' }], [920, { rotate: '-.7deg' }], [1000, { rotate: '0deg' }], [T, { rotate: '0deg' }]);
        play($('.waxstar'), [0, { scale: 1, rotate: '0deg' }], [1000, { scale: 1, rotate: '0deg' }, OUT], [1120, { scale: 1.2, rotate: '-10deg' }, 'ease-in'], [1280, { scale: 0, rotate: '40deg' }], [T, { scale: 0, rotate: '40deg' }]);
        play($('.flapdown'), [0, turn(0)], [1220, turn(0), lift], [1460, turn(90)], [T, turn(90)]);
        play($('.flapup'), [0, turn(-90)], [1460, turn(-90), OUT], [1880, turn(0)], [T, turn(0)]);
        play(form, [0, at(down)], [1580, at(down), 'cubic-bezier(.65,0,.35,1)'], [2080, at(down - rise), MOVE], [T, at(0)]);
        for (const el of [$('.addr'), front.querySelector('.bow').parentElement]) play(el, [0, { opacity: 0 }], [2500, { opacity: 0 }], [3100, { opacity: 1 }], [T, { opacity: 1 }]);
        for (const el of [$('.hire'), $('.bloom')]) play(el, [0, { opacity: 0, transform: 'translateY(80px)' }], [2600, { opacity: 0, transform: 'translateY(80px)' }, OUT], [T, { opacity: 1, transform: 'none' }]);
        if (F - shown > 8) for (const el of [front, $('.envback')]) play(el, ...[[0, F - shown], [2080, F - shown, MOVE], [T, 0]].map(([k, cut, ease]) => [k, { clipPath: `inset(-20px 0 ${cut}px 0 round 14px)` }, ease]));
        for (const [k, ms] of [['pick', 1080], ['touch', 1240], ['slide', 1600], ['slide', 2200]]) setTimeout(() => { if (!signal.aborted && runs[0].playState === 'running') Sound.play(k); }, ms);
        for (const k of ['pointerdown', 'keydown', 'wheel', 'touchmove']) addEventListener(k, () => runs.forEach((r) => r.finish()), { signal, once: true, passive: true });
        await Promise.allSettled(runs.map((r) => r.finished));
      };
      opening().then(() => { if (!signal.aborted) seen.observe($('.post')); });

      const tuck = async () => {
        const h = form.offsetHeight; mail.style.setProperty('--tuck', `${h - 18}px`); mail.style.setProperty('--hide', `${h - 150}px`);
        mail.dataset.tucked = ''; Sound.play('slide'); await wait(480); mail.dataset.shut = ''; Sound.play('touch', { after: 240 }); Sound.play('place', { after: 640 }); await wait(1100);
      };
      const untuck = async () => { delete mail.dataset.shut; Sound.play('touch'); await wait(480); Sound.play('slide'); delete mail.dataset.tucked; };
      const fly = async () => {
        if (calm()) return;
        for (let i = 0; i < 9; i++) {
          const b = document.createElement('i'); b.className = 'petal'; b.innerHTML = sewn(['heart', 'flower', 'star'][i % 3], ['--pink', '--blue', '--butter'][i % 3]); b.style.cssText = `left:${22 + i * 7}%;bottom:260px`; mail.append(b);
          b.animate([{ transform: 'scale(0)' }, { transform: `translate(${(i - 4) * 34}px,-${150 + (i % 3) * 60}px) rotate(${(i - 4) * 40}deg)`, offset: 0.55 }, { transform: `translate(${(i - 4) * 44}px,-${40 + (i % 3) * 30}px) rotate(${(i - 4) * 70}deg)`, opacity: 0 }], { duration: 1300, delay: i * 35, easing: 'cubic-bezier(.23,1,.32,1)', fill: 'both' }).finished.then(() => b.remove(), () => {});
        }
        Sound.play('swish', { after: 700 });
        await mail.animate([{ transform: 'none' }, { transform: 'rotate(-2deg)', offset: 0.12 }, { transform: 'rotate(2deg)', offset: 0.24 }, { transform: 'translateY(26px) scale(.96)', offset: 0.45 }, { transform: 'translate(46vw,-420px) rotate(16deg) scale(.4)', opacity: 0 }], { duration: 1500, easing: 'cubic-bezier(.77,0,.175,1)' }).finished;
      };

      form.addEventListener('submit', async (e) => {
        e.preventDefault(); const data = new FormData(form); send.disabled = true; send.textContent = 'Sending'; say.textContent = '';
        /* Netlify collects this form once the site is deployed there, as it does on the current site. */
        const [ok] = await Promise.all([fetch('/', { method: 'POST', headers: { 'Content-Type': 'application/x-www-form-urlencoded' }, body: new URLSearchParams(data) }).then((r) => r.ok, () => false), tuck()]);
        if (signal.aborted) return;
        send.disabled = false; send.textContent = 'Send letter';
        if (ok) { await fly(); if (signal.aborted) return; form.reset(); mail.dataset.gone = ''; thanks.hidden = false; Sound.play('sparkle'); thanks.focus({ preventScroll: true }); thanks.scrollIntoView({ block: 'center', behavior: calm() ? 'auto' : 'smooth' }); return; }
        await untuck();
        const link = `mailto:${EMAIL}?subject=${encodeURIComponent(data.get('subject'))}&body=${encodeURIComponent(data.get('message') + '\n\n' + data.get('name'))}`;
        say.innerHTML = `Your letter didn’t send. <a href="${link}">Send it by email instead</a>`;
      }, { signal });
      thanks.querySelector('button').addEventListener('click', async () => { thanks.hidden = true; delete mail.dataset.gone; await untuck(); requestAnimationFrame(() => form.elements.message.focus()); }, { signal });
    },
  };

  function draggables(signal) {
    /* Buttons can be picked up and dropped anywhere nearby; a flick carries a little. */
    $$('.drag').forEach((el) => {
      let from, vx = 0, vy = 0, t = 0, lx, ly;
      const place = () => { el.style.translate = `${x.get()}px ${y.get()}px`; };
      const x = springNumber(0, () => place()), y = springNumber(0, () => place());
      el.addEventListener('pointerdown', (e) => { el.setPointerCapture(e.pointerId); x.stop(); y.stop(); from = [e.clientX - x.get(), e.clientY - y.get()]; [lx, ly, t] = [e.clientX, e.clientY, performance.now()]; vx = vy = 0; el.dataset.up = ''; }, { signal });
      el.addEventListener('pointermove', (e) => {
        if (!from) return; const n = performance.now(), dt = Math.max(n - t, 8); vx = ((e.clientX - lx) / dt) * 1000; vy = ((e.clientY - ly) / dt) * 1000; [lx, ly, t] = [e.clientX, e.clientY, n];
        x.set(e.clientX - from[0]); y.set(e.clientY - from[1]);
      }, { signal });
      for (const k of ['pointerup', 'pointercancel']) el.addEventListener(k, () => {
        if (!from) return; from = null; delete el.dataset.up;
        if (performance.now() - t > 50) vx = vy = 0;
        if (Math.hypot(vx, vy) > 120) { x.to(x.get() + clamp(vx * 0.12, -120, 120), vx, 0.15, 0.45); y.to(y.get() + clamp(vy * 0.12, -120, 120), vy, 0.15, 0.45); }
      }, { signal });
    });
  }

  /* data-next marks the one font button that phones show, so each tap moves to the next font. */
  const showType = () => {
    const all = Object.keys(TYPES), now = document.documentElement.dataset.type, next = all[(all.indexOf(now) + 1) % all.length];
    $$('[data-type-set]').forEach((b) => { b.setAttribute('aria-pressed', b.dataset.typeSet === now); b.toggleAttribute('data-next', b.dataset.typeSet === next); });
  };
  try { const kept = localStorage.getItem('sof-type'); if (Object.hasOwn(TYPES, kept)) document.documentElement.dataset.type = kept; } catch { /* private mode */ }
  const showSound = () => { const b = $('[data-sound]'); b.hidden = !Sound.works; b.toggleAttribute('data-off', !Sound.on); b.title = Sound.on ? 'Mute sound' : 'Turn sound on'; b.setAttribute('aria-label', b.title); };
  root.addEventListener('click', (e) => { if (e.target.closest('[data-sound]')) { Sound.set(!Sound.on); showSound(); } });
  root.addEventListener('click', (e) => {
    const b = e.target.closest('[data-type-set]'); if (!b) return;
    document.documentElement.dataset.type = b.dataset.typeSet; Sound.play('tap'); showType();
    try { localStorage.setItem('sof-type', b.dataset.typeSet); } catch { /* private mode: the choice lasts until the page closes */ }
    if (!b.offsetParent) $('[data-next]').focus();
  });

  function open(id) {
    life?.abort(); life = new AbortController(); page = id;
    root.innerHTML = shell(id); showType(); showSound(); document.title = id === 'home' ? 'Sofia Sarmiento, UI/UX designer and front-end developer' : `${PAGES[id][0]} | Sofia Sarmiento`;
    behave[id]?.(life.signal); draggables(life.signal);
  }

  /* Pages swap in place, so the lace and pictures stay loaded. Every page also works as its own file. */
  const read = () => { const p = location.hash.slice(1); return Object.hasOwn(PAGES, p) ? p : document.body.dataset.page; };
  root.addEventListener('click', (e) => {
    const a = e.target.closest('a[href$=".html"]'); if (!a || e.metaKey || e.ctrlKey || e.shiftKey) return;
    e.preventDefault(); const id = a.getAttribute('href').replace('.html', '').replace('index', 'home');
    history.pushState(null, '', `#${id}`); Sound.play('flip', { loud: 0.7 }); open(id); scrollTo(0, 0); $('.home').focus({ preventScroll: true });
  });
  addEventListener('popstate', () => { const p = read(); if (p !== page) { open(p); scrollTo(0, 0); } });
  open(read());
}
