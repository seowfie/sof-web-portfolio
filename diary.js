/* The home page is one open diary. Visitors turn its pages, draw on them and stick things on them. */
const KEEP = {
  /* Drawings and stickers stay in the visitor's own browser. The site works the same without it. */
  get(key, fallback) { try { return JSON.parse(localStorage.getItem(key)) ?? fallback; } catch { return fallback; } },
  set(key, value) { try { localStorage.setItem(key, JSON.stringify(value)); } catch { /* private mode */ } },
};

/* ---------- stickers ---------- */
const washi = (a, b) => `<svg viewBox="0 0 120 34" aria-hidden="true"><path d="M4 2L0 8L4 13L0 19L4 25L1 32H119L116 26L120 20L116 14L120 8L116 2Z" fill="${a}"/><g fill="${b}">${Array.from({ length: 9 }, (_, i) => `<path d="M${6 + i * 13} 32L${16 + i * 13} 2H${21 + i * 13}L${11 + i * 13} 32Z"/>`).join('')}</g></svg>`;
const pic = (src, w) => `<img src="img/${src}" width="${w}" height="${w}" alt="" draggable="false">`;
/* name, width on the page in percent, drawing */
const STICKERS = {
  bow: ['Brown bow', 17, () => bow()], heart: ['Puffy heart', 12, () => sewn('heart', '--pink')], lace: ['Lace heart', 28, () => pic('lace-heart.webp', 1000)], star: ['Puffy star', 13, () => sewn('star', '--butter')],
  bowblue: ['Blue bow', 17, () => bow('--blue')], flower: ['Puffy flower', 13, () => sewn('flower', '--blue')], logo: ['Cursor star', 14, () => pic('logo.svg', 640)], tape: ['Butter tape', 24, () => washi('#f3dd97', '#fff6d8')],
  photo: ['Photo of Sofia', 25, () => '<span class="snap"><img src="img/sofia-car.webp" alt="" draggable="false"></span>'], doily: ['Lace circle', 26, () => pic('lace-medal.webp', 400)], tapeblue: ['Blue tape', 24, () => washi('#bfdae8', '#eaf5fa')], bowpink: ['Pink bow', 17, () => bow('--pink')],
};

const pageCurl = () => '<svg viewBox="0 0 44 44" aria-hidden="true"><path d="M5 4H39V24L24 40H5Z" fill="#fff" stroke="#9c6b47" stroke-width="2" stroke-linejoin="round"/><path d="M39 24C32 23 27 25 24 40Z" fill="#e6cfa9" stroke="#9c6b47" stroke-width="2" stroke-linejoin="round"/><path d="M12 13H31M12 20H27" stroke="#9c6b47" stroke-opacity=".5" stroke-width="2" stroke-linecap="round"/></svg>';
/* ---------- the pages ---------- */
const SHEETS = [
  { id: 'welcome', group: 'Hello', note: 'Welcome', html: () => `<div class="hi"><h1><span>welcome to the diary of</span>Sofia Sarmiento</h1>
    <div class="hirow">${laceShape('round')}<figure class="taped">${bow()}<img src="img/sofia.webp" alt="Sofia smiling on a picnic blanket" draggable="false"></figure>${bit(sprig(), 'left:2%;bottom:-6%;rotate:-12deg')}${bit(sewn('flower', '--blue'), 'right:9%;top:2%;width:11%;rotate:12deg')}${bit(sewn('star', '--butter'), 'right:5%;bottom:4%;width:13%;rotate:-8deg')}</div>
    <p class="openfor">Open for work and freelance projects</p>
    <ul class="hints"><li><i>${pageCurl()}</i>Turn the pages</li><li><i>${pen().replace('<svg', '<svg class="pencil"')}</i>Draw with my pen</li><li><i>${bow('--blue')}</i>Add stickers</li></ul></div>` },
  { id: 'about', group: 'Hello', note: 'About me', html: () => `<h2>A little about me</h2><p>I’m a Web Development student who mixes clean front-end logic with friendly design. Off the clock, I play tactics games.</p>${bit(sprig('--blue', '--pink'), 'right:8%;bottom:7%;width:17%;rotate:9deg')}
    <div class="scraps"><figure class="taped"><i class="tape" aria-hidden="true"></i><img src="img/sofia-car.webp" alt="Sofia with two hair buns" draggable="false"></figure><div class="sticky" style="--r:-2deg"><p>BS Information Technology, Web Development</p><p>Holy Angel University<br>President’s Lister</p></div><div class="clock"><small>It’s</small><b data-clock>${clockNow()}</b><small>in Pampanga</small></div></div><p class="links"><a href="about.html">More about me</a></p>` },
  ...PROJECTS.map((p) => ({ id: p.id, group: 'Projects', note: p.name, html: () => `<h2>${p.name}</h2><p class="kind">${p.kind}</p><figure class="print${p.tall ? ' tall' : ''}"><i class="tape" aria-hidden="true"></i><img src="img/${p.wide || p.id}.webp" alt="${p.name} screenshot" draggable="false"></figure><p class="big">${p.blurb}</p><dl><div><dt>Role</dt><dd>${p.role}</dd></div><div><dt>Made with</dt><dd>${toolRow(p)}</dd></div></dl><p class="links">${projectLinks(p)}</p>` })),
  { id: 'work', group: 'Work', note: 'Experience', html: () => `<h2>Where I’ve worked</h2><ul class="jobs">${JOBS.map(([r, c, y, d]) => `<li><b>${r}</b><span>${y}</span><p>${c}. ${d}</p></li>`).join('')}</ul>${bit(bow('--pink'), 'right:14%;bottom:7%;width:17%;rotate:8deg')}<p class="links"><a href="resume.html">See my full resume</a></p>` },
  { id: 'tools', group: 'Work', note: 'My toolkit', html: () => `<h2>My toolkit</h2><ul class="buttons">${[['figma', 'Figma'], ['html', 'HTML'], ['css', 'CSS'], ['js', 'JavaScript'], ['ts', 'TypeScript'], ['vue', 'Vue.js'], ['angular', 'Angular'], ['node', 'Node.js'], ['flutter', 'Flutter'], ['php', 'PHP'], ['canva', 'Canva'], ['github', 'GitHub']].map(([f, n]) => `<li><span class="disc"><img src="img/t-${f}.webp" alt=""></span>${n}</li>`).join('')}</ul>` },
  { id: 'yours', group: 'For you', note: 'A page for you', html: () => `<div class="leafhead"><span>Dear diary,</span><time>${new Date().toLocaleDateString('en', { month: 'long', day: 'numeric' })}</time></div><textarea id="diary-note" maxlength="260" aria-label="Write on this page" placeholder="Today I visited Sofia’s diary..."></textarea>` },
  { id: 'letter', group: 'For you', note: 'Write to me', html: () => `<h2>Let’s make something</h2><div class="env" data-env><div class="back"></div><div class="letter"><p>Dear visitor,</p><p>Tell me about your job or project!</p><p class="sign">Sofia</p></div><div class="body"></div><div class="lid"></div><button class="seal" aria-label="Open or close the envelope">${mark()}</button></div><p class="acts"><a class="btn" href="contact.html">Write me a letter</a></p><p class="mailto"><a href="mailto:${EMAIL}">${icon('mail')}${EMAIL}</a></p>` },
];
const GROUPS = ['Hello', 'Projects', 'Work', 'For you'];
const INKS = [['#54301e', 'Cocoa'], ['#5b93b0', 'Blue'], ['#d9796a', 'Pink'], ['#d9a92f', 'Butter']];

/* a fountain pen: cocoa cap, pearly blue barrel, gold trim and nib. Light falls from the left on every part. */
function pen() {
  const id = 'p' + uid++, across = (k, stops) => `<linearGradient id="${id}${k}" x2="1" y2="0">${stops.map(([o, c]) => `<stop offset="${o}" stop-color="${c}"/>`).join('')}</linearGradient>`;
  const fill = (k) => `fill="url(#${id}${k})"`, gold = fill('g');
  const petal = (x, y, r) => `<g transform="translate(${x} ${y})" fill="#fffaf0" fill-opacity=".85">${[0, 72, 144, 216, 288].map((a) => `<circle r="${r * 0.42}" cy="${-r * 0.55}" transform="rotate(${a})"/>`).join('')}<circle r="${r * 0.3}" fill="#e8bf62"/></g>`;
  return `<svg viewBox="0 0 60 330" aria-hidden="true"><defs>
    ${across('c', [[0, '#3a1d0f'], [0.16, '#6d3f27'], [0.3, '#c08a68'], [0.38, '#8a5538'], [0.7, '#5a3320'], [0.9, '#34190c'], [1, '#6b4028']])}
    ${across('b', [[0, '#7fa9bf'], [0.16, '#b7d6e5'], [0.3, '#ffffff'], [0.42, '#cfe5ef'], [0.72, '#9cc3d6'], [0.9, '#6f9ab0'], [1, '#a9cbdb']])}
    ${across('g', [[0, '#8f6424'], [0.2, '#dcb05a'], [0.34, '#fff3cf'], [0.5, '#e3b963'], [0.8, '#a97a30'], [1, '#d8ad5b']])}
    <radialGradient id="${id}p" cx=".35" cy=".3" r=".8"><stop stop-color="#fff"/><stop offset=".55" stop-color="#f3e6dc"/><stop offset="1" stop-color="#c3a593"/></radialGradient>
    <clipPath id="${id}k"><path d="M16 26C16 14 22 10 30 10S44 14 44 26V226H16Z"/></clipPath></defs>
    <circle cx="30" cy="6" r="6" ${fill('p')}/><path d="M23 14C23 9 37 9 37 14V17H23Z" ${gold}/>
    <path d="M16 28C16 18 21 15 30 15S44 18 44 28V118H16Z" ${fill('c')}/>
    <path d="M17 124H43L41 224H19Z" ${fill('b')}/>${petal(25, 146, 7)}${petal(35, 166, 6)}${petal(25, 188, 6.5)}${petal(34, 208, 5.5)}
    <rect x="14.5" y="113" width="31" height="5" rx="2" ${gold}/><rect x="14.5" y="120" width="31" height="7" rx="2.5" ${gold}/><path d="M15 118.5H45M15 127.5H45" stroke="#2b1206" stroke-opacity=".45" stroke-width="1.2"/>
    <rect x="17.5" y="221" width="25" height="6" rx="2.5" ${gold}/><path d="M20 227H40L37 254H23Z" ${fill('c')}/><rect x="21.5" y="251" width="17" height="4.5" rx="2" ${gold}/>
    <path d="M23 255.5H37C41 270 38 288 30 320C22 288 19 270 23 255.5Z" ${gold}/><path d="M26 259H34C36 270 34 282 30 298C26 282 24 270 26 259Z" fill="#fffaf0" fill-opacity=".5"/><path d="M30 277V318" stroke="#6b451a" stroke-width="1.3"/><circle cx="30" cy="275" r="2.6" fill="#6b451a"/><path d="M25.5 266C28 263 32 263 34.5 266" fill="none" stroke="#8f6424" stroke-width="1"/>
    <path d="M37.5 24V94" stroke="#2b1206" stroke-opacity=".35" stroke-width="5" stroke-linecap="round"/><path d="M32 21H39.5C41 21 41.5 22 41.5 24V90C41.5 97 35.5 97 35.5 90V27H32Z" ${gold}/><circle cx="38.5" cy="93" r="4.6" ${gold}/>
    <g clip-path="url(#${id}k)"><path class="gleam" d="M-10 -40L70 -80V-60L-10 -20Z" fill="#fff" fill-opacity=".75"/></g>
    ${bow('--pink').replace('<svg', '<svg x="6" y="98" width="48" height="34"')}</svg>`;
}

const diary = () => {
  return `
  <div class="diary">
    <div class="flap">
      <div class="tucked"><i class="cloth" aria-hidden="true"></i><nav class="memo" aria-label="Diary pages">${GROUPS.map((g) => `<div class="list" data-g="${g}"><h3>${g}</h3>${rule()}<ul>${SHEETS.map((s, i) => (s.group === g ? `<li><button data-page="${i}"><span>${s.note}</span></button></li>` : '')).join('')}</ul></div>`).join('')}</nav></div>
      <div class="pouch"><p class="hand"><span class="wide">drag me onto a page</span><span class="slim">tap one to stick it on the page</span></p><div class="tray">${Object.keys(STICKERS).map((k) => `<button class="tile" data-k="${k}" aria-label="${STICKERS[k][0]}">${STICKERS[k][2]()}</button>`).join('')}</div></div>
    </div>
    <div class="liner" aria-hidden="true"><i class="slip"></i>${bit(sprig(), 'left:9%;top:39%;width:46%;rotate:-7deg')}${bit(washi('#f3dd97', '#fff6d8'), 'left:17%;top:64%;width:33%;rotate:-14deg')}${bit(sewn('heart', '--pink'), 'left:20%;top:78%;width:24%;rotate:-10deg')}</div>
    <div class="charm" aria-hidden="true"><i class="string"></i>${bow()}${mark()}</div>
    <div class="block">
      <div class="flags">${GROUPS.map((g) => `<button data-page="${SHEETS.findIndex((s) => s.group === g)}" data-g="${g}">${g}</button>`).join('')}</div>
      <div class="sheets">${SHEETS.map((s, i) => `<article class="sheet on-${s.id}" data-i="${i}" aria-label="${s.note}"${i ? ' hidden' : ''}><div class="face"><div class="inner">${s.html()}</div><svg class="ink" viewBox="0 0 100 100" preserveAspectRatio="none" aria-hidden="true"></svg><div class="stuck" role="group" aria-label="Stickers on this page"></div></div><i class="verso" aria-hidden="true"></i></article>`).join('')}
        <div class="turn" role="toolbar" aria-label="Change this sticker" hidden><button data-do="left" aria-label="Turn left">↺</button><button data-do="right" aria-label="Turn right">↻</button><button data-do="small" aria-label="Smaller">−</button><button data-do="big" aria-label="Bigger">+</button><button data-do="off">Peel off</button></div>
        <button class="corner prev" data-step="-1" aria-label="Previous page"></button><button class="corner next" data-step="1" aria-label="Next page"></button></div>
    </div>
    <button class="pen" aria-pressed="false" aria-label="Pick up the pen">${pen()}</button><i class="loop" aria-hidden="true"></i>
  </div>
  <div class="under">
    <div class="inks" role="toolbar" aria-label="Pen" hidden>${INKS.map(([c, n], i) => `<button data-ink="${c}" aria-label="${n} ink" aria-pressed="${!i}" style="--c:${c}"></button>`).join('')}<button data-ink="" aria-pressed="false">Eraser</button><button data-undo>Undo</button><button data-penback>Done</button></div>
    <p class="heard" aria-live="polite"></p>
  </div>`;
};

/* ---------- how it behaves ---------- */
function openDiary(root, signal) {
  const $ = (q) => root.querySelector(q), $$ = (q) => [...root.querySelectorAll(q)];
  const on = (el, type, fn, opt) => el.addEventListener(type, fn, { signal, ...opt });
  const stack = $('.sheets'), sheets = $$('.sheet'), bar = $('.turn'), note = $('#diary-note'), last = SHEETS.length - 1;
  const saved = KEEP.get('sof-diary', {}), book = { note: typeof saved.note === 'string' ? saved.note : '', pages: saved.pages && typeof saved.pages === 'object' ? saved.pages : {} };
  if (!book.pages.yours) book.pages.yours = { on: [['lace', 78, 72, 1, -6], ['bow', 78, 59, 1, 4], ['tape', 88, 3, 1, 14], ['logo', 14, 88, 1, -10]], ink: [] };
  const save = () => KEEP.set('sof-diary', book);
  let cur = 0, pick = -1, drawing = false;
  const leafOf = (i = cur) => { const id = SHEETS[i].id, p = (book.pages[id] ??= { on: [], ink: [] }); p.on = (p.on || []).filter((s) => STICKERS[s[0]]); p.ink ||= []; return p; };

  /* --- turning pages --- */
  let turning = null;
  const angle = springNumber(0, (a) => {
    if (!turning) return; const el = sheets[turning.lift];
    el.style.transform = `rotateY(${a.toFixed(2)}deg)`; el.style.setProperty('--fade', clamp(1 - (-a - 112) / 38, 0, 1).toFixed(3)); stack.style.setProperty('--shade', clamp(1 + a / 120, 0, 1).toFixed(3));
    if (turning.goal !== undefined && Math.abs(a - turning.goal) < 0.6) finish();
  });
  function lift(to) {
    const ahead = to > cur; turning = { from: cur, to, lift: ahead ? cur : to, ahead };
    choose(-1); sheets[to].hidden = false; sheets[turning.lift].classList.add('lifted'); stack.toggleAttribute('data-turning', true); angle.set(ahead ? 0 : -150);
  }
  function finish() {
    const t = turning; if (!t) return; turning = null; angle.stop();
    const el = sheets[t.lift]; el.classList.remove('lifted'); el.removeAttribute('style'); stack.removeAttribute('data-turning');
    const done = t.goal === (t.ahead ? -150 : 0); show(done ? t.to : t.from);
  }
  /* The tab and the list change as soon as a page starts to turn. */
  function point(i) {
    const g = SHEETS[i].group; $('.diary').dataset.group = g; $$('.list').forEach((l) => { l.hidden = l.dataset.g !== g; });
    $$('.flags button').forEach((f) => f.toggleAttribute('data-here', f.dataset.g === g));
    $$('.memo button').forEach((m) => { if (+m.dataset.page === i) m.setAttribute('aria-current', 'page'); else m.removeAttribute('aria-current'); });
    $('.heard').textContent = SHEETS[i].note;
  }
  function show(i) {
    cur = i; sheets.forEach((s, j) => { s.hidden = j !== i; }); point(i);
    $('.prev').hidden = i === 0; $('.next').hidden = i === last;
    if (SHEETS[i].id === 'letter') $('.env').setAttribute('data-open', '');
  }
  function settle(goal, speed = 0) { turning.goal = goal; point(goal === (turning.ahead ? -150 : 0) ? turning.to : turning.from); angle.to(goal, speed, 0, goal === 0 && turning.ahead ? 0.35 : 0.62); if (calm()) finish(); }
  function turnTo(i) { if (turning) finish(); i = clamp(i, 0, last); if (i === cur) return; Sound.play('flip'); lift(i); settle(turning.ahead ? -150 : 0); }

  /* A page can be pulled over by its corner, or swiped on a touch screen. */
  let pull = null;
  on(stack, 'pointerdown', (e) => {
    const corner = e.target.closest('.corner'); if (e.button || drawing && !corner || (!corner && (e.pointerType === 'mouse' || e.target.closest('.stk,.turn,button,textarea')))) return;
    pull = { id: e.pointerId, x: e.clientX, w: stack.clientWidth, lx: e.clientX, t: performance.now(), v: 0, corner }; if (corner) corner.setPointerCapture(e.pointerId);
  });
  on(stack, 'pointermove', (e) => {
    if (!pull || e.pointerId !== pull.id) return; const dx = e.clientX - pull.x, n = performance.now(); pull.v = (e.clientX - pull.lx) / Math.max(n - pull.t, 8); pull.lx = e.clientX; pull.t = n;
    if (!pull.live) { if (Math.abs(dx) < 9) return; const to = cur + (dx < 0 ? 1 : -1); if (to < 0 || to > last) return; if (turning) finish(); lift(to); pull.live = true; stack.setPointerCapture(e.pointerId); }
    const k = clamp(Math.abs(dx) / (pull.w * 1.15), 0, 1) * 150, right = turning && (turning.ahead ? dx < 0 : dx > 0); if (turning) angle.set(turning.ahead ? (right ? -k : 0) : right ? k - 150 : -150);
  });
  const let_go = (e) => {
    if (!pull || e.pointerId !== pull.id) return; const p = pull; pull = null; if (!p.live || !turning) return;
    pulled = true; setTimeout(() => { pulled = false; }, 0);
    const far = Math.abs(e.clientX - p.x) / p.w > 0.3 || Math.abs(p.v) > 0.45, way = turning.ahead ? p.v <= 0.2 : p.v >= -0.2, go = e.type === 'pointerup' && far && way;
    Sound.play(go ? 'flip' : 'touch'); settle(turning.ahead ? (go ? -150 : 0) : go ? 0 : -150);
  };
  let pulled = false; on(stack, 'pointerup', let_go); on(stack, 'pointercancel', let_go);

  /* --- stickers --- */
  const place = (el, [k, x, y, s, r]) => { el.style.cssText = `left:${x}%;top:${y}%;width:${STICKERS[k][1] * s}%;--r:${r}deg`; };
  function draw(i = cur) {
    const box = sheets[i].querySelector('.stuck'), p = leafOf(i);
    box.innerHTML = p.on.map((s, j) => `<button class="stk" data-j="${j}" aria-label="${STICKERS[s[0]][0]}. Arrow keys move it, Delete peels it off.">${STICKERS[s[0]][2]()}</button>`).join('');
    [...box.children].forEach((el, j) => place(el, p.on[j]));
    sheets[i].querySelector('.ink').innerHTML = p.ink.map((l, j) => { const pts = l.p.length === 1 ? [l.p[0], [l.p[0][0] + 0.01, l.p[0][1]]] : l.p, d = 'M' + pts.map((q) => q.join(' ')).join('L'); return `<path d="${d}" stroke="${/^#[0-9a-f]{6}$/.test(l.c) ? l.c : '#54301e'}"/><path class="grab" data-l="${j}" d="${d}"/>`; }).join('');
  }
  const stks = () => [...sheets[cur].querySelectorAll('.stk')];
  function choose(j) {
    pick = leafOf().on[j] ? j : -1; bar.hidden = pick < 0; stks().forEach((el, n) => el.toggleAttribute('data-pick', n === pick)); if (pick < 0) return;
    const [, x, y] = leafOf().on[pick], half = (bar.offsetWidth / 2 / (stack.clientWidth || 1)) * 100 + 1; bar.style.left = `${clamp(x, half, 100 - half)}%`; bar.style.top = y > 46 ? `${y - 15}%` : `${y + 14}%`; bar.toggleAttribute('data-over', y > 46);
  }
  const past = [];
  const remember = () => { past.push([SHEETS[cur].id, JSON.stringify(leafOf())]); if (past.length > 40) past.shift(); };
  function undo() { const p = past.pop(); if (!p) return; const i = SHEETS.findIndex((s) => s.id === p[0]); book.pages[p[0]] = JSON.parse(p[1]); draw(i); choose(-1); save(); if (i !== cur) turnTo(i); }
  const add = (k, x, y) => { if (turning) finish(); remember(); leafOf().on.push([k, x, y, 1, Math.round(Math.random() * 20 - 10)]); draw(); choose(leafOf().on.length - 1); save(); Sound.play('place'); };
  const pct = (e) => { const r = stack.getBoundingClientRect(); return [+(((e.clientX - r.left) / r.width) * 100).toFixed(2), +(((e.clientY - r.top) / r.height) * 100).toFixed(2)]; };
  function change(what) {
    const s = leafOf().on[pick], j = pick; remember();
    if (what === 'left') s[4] -= 12; if (what === 'right') s[4] += 12; if (what === 'small') s[3] = Math.max(0.5, s[3] / 1.18); if (what === 'big') s[3] = Math.min(2.4, s[3] * 1.18);
    if (what === 'off') { leafOf().on.splice(j, 1); draw(); choose(-1); Sound.play('peel'); } else { place(stks()[j], s); choose(j); } save();
  }
  let moving = null, dragged = false;
  on(root, 'pointerdown', (e) => {
    if (e.button || drawing && !e.target.closest('.tile')) return; const t = e.target.closest('.tile'), s = e.target.closest('.stk');
    if (t) { moving = { k: t.dataset.k, id: e.pointerId, sx: e.clientX, sy: e.clientY }; t.setPointerCapture(e.pointerId); }
    if (s) { const j = +s.dataset.j, [x, y] = pct(e), o = leafOf().on[j]; s.setPointerCapture(e.pointerId); moving = { j, id: e.pointerId, sx: e.clientX, sy: e.clientY, ox: x - o[1], oy: y - o[2] }; choose(j); }
  });
  on(root, 'pointermove', (e) => {
    if (!moving || e.pointerId !== moving.id) return; const far = Math.hypot(e.clientX - moving.sx, e.clientY - moving.sy);
    if (moving.j !== undefined) {
      if (!moving.went) { if (far < 4) return; moving.went = true; Sound.play('pick'); remember(); bar.hidden = true; }
      const [x, y] = pct(e), s = leafOf().on[moving.j]; s[1] = clamp(x - moving.ox, 1, 99); s[2] = clamp(y - moving.oy, 1, 99); place(stks()[moving.j], s); return;
    }
    if (!moving.ghost) { if (far < 7) return; const g = document.createElement('div'); g.className = 'ghost'; g.innerHTML = STICKERS[moving.k][2](); g.style.width = `${(stack.clientWidth * STICKERS[moving.k][1]) / 100}px`; document.body.append(g); moving.ghost = g; Sound.play('pick'); }
    moving.ghost.style.left = `${e.clientX}px`; moving.ghost.style.top = `${e.clientY}px`;
  });
  const drop = (e) => {
    if (!moving || e.pointerId !== moving.id) return; const m = moving; moving = null;
    if (m.j !== undefined) { if (m.went) { choose(m.j); save(); Sound.play('place'); } return; }
    if (!m.ghost) return; m.ghost.remove(); dragged = true; setTimeout(() => { dragged = false; }, 0); if (e.type !== 'pointerup') return;
    const [x, y] = pct(e); if (x > -4 && x < 104 && y > -4 && y < 104) add(m.k, clamp(x, 2, 98), clamp(y, 2, 98));
  };
  on(root, 'pointerup', drop); on(root, 'pointercancel', drop); signal.addEventListener('abort', () => moving?.ghost?.remove());

  /* --- the pen --- */
  let ink = INKS[0][0], line = null;
  function hold(up) { drawing = up; Sound.play('tick'); choose(-1); $('.pen').setAttribute('aria-pressed', up); $('.pen').setAttribute('aria-label', up ? 'Put the pen back' : 'Pick up the pen'); root.toggleAttribute('data-drawing', up); $('.inks').hidden = !up; }
  function dip(c) { ink = c; root.toggleAttribute('data-erasing', !c); $$('[data-ink]').forEach((b) => b.setAttribute('aria-pressed', b.dataset.ink === c)); }
  const rub = (e) => { const hit = document.elementsFromPoint(e.clientX, e.clientY).find((n) => n.matches?.('.grab') && sheets[cur].contains(n)); if (hit) { Sound.play('touch'); remember(); leafOf().ink.splice(+hit.dataset.l, 1); draw(); save(); } };
  on(stack, 'pointerdown', (e) => {
    if (!drawing || e.button || turning || e.target.closest('.corner')) return; e.preventDefault(); stack.setPointerCapture(e.pointerId); if (!ink) { line = { rub: 1 }; rub(e); return; }
    remember(); line = { c: ink, p: [pct(e)] }; leafOf().ink.push(line); draw(); line.el = sheets[cur].querySelectorAll('.ink path:not(.grab)')[leafOf().ink.length - 1];
  });
  on(stack, 'pointermove', (e) => { if (!line) return; if (line.rub) { rub(e); return; } Sound.scratch(true); clearTimeout(line.quiet); line.quiet = setTimeout(() => Sound.scratch(false), 120); for (const q of e.getCoalescedEvents?.().length ? e.getCoalescedEvents() : [e]) { const p = pct(q), l = line.p.at(-1); if (Math.hypot(p[0] - l[0], p[1] - l[1]) > 0.35 && line.p.length < 900) line.p.push(p); } line.el.setAttribute('d', 'M' + line.p.map((q) => q.join(' ')).join('L')); });
  const penUp = () => { if (!line) return; const l = line; line = null; if (l.rub) return; clearTimeout(l.quiet); Sound.scratch(false); const p = leafOf().ink.at(-1); leafOf().ink[leafOf().ink.length - 1] = { c: p.c, p: p.p }; draw(); save(); };
  on(stack, 'pointerup', penUp); on(stack, 'pointercancel', penUp);

  /* --- the charm swings when it is touched --- */
  const charm = $('.charm'); let held = null, lastX = 0;
  const swing = springNumber(0, (a) => { charm.style.rotate = `${a}deg`; });
  on(charm, 'dragstart', (e) => e.preventDefault());
  on(charm, 'pointerdown', (e) => { held = e.clientX - swing.get() * -4; charm.setPointerCapture(e.pointerId); swing.stop(); });
  on(charm, 'pointermove', (e) => { if (held !== null) swing.set(clamp((held - e.clientX) / 4, -32, 32)); else if (e.pointerType === 'mouse' && !calm()) { const v = e.clientX - lastX; if (Math.abs(v) > 2 && Math.abs(v) < 60) swing.to(0, clamp(-v * 16, -220, 220), 0.7, 1.1); } lastX = e.clientX; });
  for (const t of ['pointerup', 'pointercancel']) on(charm, t, () => { if (held === null) return; held = null; swing.to(0, 0, 0.72, 1.2); });

  /* --- taps and keys --- */
  on(root, 'click', (e) => {
    const q = (s) => e.target.closest(s), t = q('.tile'), pg = q('button[data-page]'), st = q('[data-step]'), d = q('[data-do]'), i = q('[data-ink]');
    if (t && !dragged) add(t.dataset.k, 24 + Math.random() * 52, 34 + Math.random() * 40);
    if (pg) turnTo(+pg.dataset.page);
    /* On phones and tablets the list and the stickers sit below the page, so go back up to show what changed. */
    if (pg || (t && !dragged)) { const top = stack.getBoundingClientRect().top; if (top < 0 || top > innerHeight * 0.5) $('.block').scrollIntoView({ behavior: calm() ? 'auto' : 'smooth' }); }
    if (st && !pulled) turnTo((turning ? turning.to : cur) + +st.dataset.step);
    if (d && pick >= 0) change(d.dataset.do); if (i) dip(i.dataset.ink); if (q('[data-undo]')) undo(); if (q('.pen')) hold(!drawing); if (q('[data-penback]')) { hold(false); $('.pen').focus({ preventScroll: true }); }
    if (q('.seal')) { $('.env').toggleAttribute('data-open'); Sound.play('slide'); } if (!q('.stk,.turn,.tile')) choose(-1);
  });
  on(stack, 'focusin', (e) => { const el = e.target.closest('.stk'); if (el && !moving) choose(+el.dataset.j); });
  on(document, 'keydown', (e) => {
    if (e.target.matches('textarea,input') || e.metaKey || e.ctrlKey || e.altKey) return; const stk = e.target.closest?.('.stk'), way = { ArrowLeft: [-2, 0], ArrowRight: [2, 0], ArrowUp: [0, -2], ArrowDown: [0, 2] }[e.key];
    if (stk && way) { e.preventDefault(); const s = leafOf().on[pick]; if (!s) return; s[1] = clamp(s[1] + way[0], 1, 99); s[2] = clamp(s[2] + way[1], 1, 99); place(stk, s); choose(pick); save(); return; }
    if (stk && /^(Delete|Backspace)$/.test(e.key)) { e.preventDefault(); change('off'); return; }
    if (e.key === 'Escape' && drawing) hold(false); if (way && way[0]) { e.preventDefault(); turnTo((turning ? turning.to : cur) + Math.sign(way[0])); }
  });
  note.value = book.note; on(note, 'input', () => { book.note = note.value; save(); });
  const tick = setInterval(() => { $('[data-clock]').textContent = clockNow(); }, 15000); signal.addEventListener('abort', () => clearInterval(tick));
  SHEETS.forEach((_, i) => draw(i)); show(0);
}
