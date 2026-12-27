/* One function per page. Each returns the markup that goes inside <main>. */
/* One project folder: its tab, the strip you see when it is closed, and the papers inside. */
/* a little card tucked in a pocket */
const note2 = () => `<span class="tuckcard">${mark()}</span>`;
/* The screenshots sit in a little browser window: the small pictures below switch it, and a click shows it large. */
const shotImg = ([file, w, full], sizes, alt) => `<img src="img/${file}.webp"${full > 1300 ? ` srcset="img/${file}.webp ${w}w, img/${file}-lg.webp ${full}w" sizes="${sizes}"` : ` style="max-width:${Math.round(full * 1.3)}px"`} alt="${alt}" loading="lazy">`;
const winBar = (name) => `<span class="winbar">${sewn('heart', '--pink')}${sewn('star', '--butter')}${sewn('flower', '--blue')}<span>${name}</span></span>`;
const viewer = (p) => {
  const all = SHOTS[p.wide || p.id], [, , w, h] = all[0];
  return `<div class="viewer${p.tall ? ' tall' : ''}" style="--ar:${w}/${h}"><button class="window" aria-label="See ${p.name} large">${winBar(p.name)}<span class="screen">${all.map((s, i) => `<span${i ? '' : ' data-on'} style="--fill:${s[4]}">${shotImg(s, '(max-width:980px) 90vw, 680px', '')}</span>`).join('')}</span><i class="zoomy">${icon('zoom')}</i></button>
        <div class="reel" role="group" aria-label="${p.name} screenshots">${all.map((s, i) => `<button aria-pressed="${!i}" aria-label="Screenshot ${i + 1}"><img src="img/${s[0]}.webp" alt="" loading="lazy"></button>`).join('')}</div></div>`;
};
const zoomBox = () => `<dialog class="zoom" aria-label="Screenshot"><div class="window">${winBar('')}<button class="shut" aria-label="Close">${icon('close')}</button><div class="screen"></div></div><button class="arrowbtn back" aria-label="Previous screenshot">${icon('prev')}</button><button class="arrowbtn fwd" aria-label="Next screenshot">${icon('next')}</button></dialog>`;
const EARS = [3, 36, 66, 18, 52, 6, 42];
const folder = (p, i) => `<article class="file f${i % 5}${EARS[i] > 34 ? ' r' : ''}" style="--x:${EARS[i]}%" data-tags="${p.tags}">
  <figure class="peep" aria-hidden="true"><img src="img/${p.wide || p.id}.webp" alt=""></figure>
  <div class="front"><h2 class="ear"><button aria-expanded="false" aria-controls="file-${p.id}">${sewn(['heart', 'flower', 'star'][i % 3], ['--butter', '--pink', '--blue', '--butter', '--pink'][i % 5])}${p.name}</button></h2>
    <p class="strip"><span>${p.kind}</span><i></i>${toolRow(p)}<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M4 8l8 8 8-8"/></svg></p>
    <div class="inside" id="file-${p.id}"><div><div class="papers">
      ${viewer(p)}
      <div class="paper casefile framed"><div class="stamp small">${mark()}</div><p class="big">${p.blurb}</p><p class="role">${p.role}</p><p class="tools">${p.tools.split(', ').map((n) => `<span><img src="img/${TOOL[n]}" alt="">${n}</span>`).join('')}</p><details><summary>Key features</summary><p>${p.features}</p></details><p class="links">${projectLinks(p)}</p></div>
    </div></div></div>
    <div class="cover" aria-hidden="true"><div>${sprig()}${sprig('--pink', '--butter')}${sewn('star', '--butter', 'puff')}${sewn('heart', '--pink', 'puff b')}<div class="paper framed plate">${rule()}<b>${p.name}</b><span>${p.role}</span></div></div></div></div></article>`;

const PAGES = {
  home: ['Home', () => `<section class="desk0 stripe">${diary()}</section>`],

  about: ['About', () => `
  <section class="intro stripe">
    <div class="hello">
      <div class="paper framed intronote lay" style="--r:-1.2deg"><img class="peek" src="img/doodle.webp" alt="Sofia’s doodle of herself in glasses, peeking over the page"><h1>Hello, I’m Sofia</h1>
        <p class="big">I’m a third-year Web Development student who blends clean front-end logic with engaging UI/UX design.</p>
        <p>I love vibrant palettes, sleek dark interfaces and tactics games.</p>
        <p class="acts"><a class="btn" href="resume.html">See my resume</a> <a class="btn quiet" href="contact.html">Say hello</a></p>${bit(sprig(), 'right:20px;bottom:18px;width:84px;rotate:8deg')}</div>
      <div class="center">${laceShape('heart', 'lay')}<figure class="polaroid lay" style="--r:3deg;--d:90ms">${bow('--blue')}<img src="img/sofia.webp" alt="Sofia smiling on a picnic blanket" draggable="false"><figcaption>Pampanga, PH</figcaption>${doodleHeart()}</figure>${pin('heart', '--pink', 'width:76px;right:9%;bottom:7%')}
        <div class="drag b1" style="--r:-10deg">${sewn('star', '--butter')}</div><div class="drag b2" style="--r:12deg">${sewn('flower', '--blue')}</div></div>
    </div>
  </section>

  <section class="kitroom cocoa">${edge()}<h2>My toolkit</h2>${rule()}
    <div class="pouches">${SKILLS.map(([title, list], i) => `<article class="pouch2"><div class="peeks" aria-hidden="true">${[sprig() + note2(), pen() + bow('--pink'), note2() + sprig('--blue', '--pink')][i]}</div><h3>${title}</h3><ul>${list.map(([f, n]) => `<li><span class="disc"><img src="img/t-${f}.webp" alt=""></span>${n}</li>`).join('')}</ul></article>`).join('')}</div>
  </section>

  <section class="prizes sky">${edge()}<h2>Certificates</h2>${rule()}
    <div class="rosettes">${[0, 2, 3, 7].map((n) => CERTS[n]).map(([y, n, by, u]) => `<a class="rosette" href="${u}" target="_blank" rel="noopener"><span class="medal"><i class="tails" aria-hidden="true"></i><img src="img/lace-medal.webp" width="400" height="400" alt=""><b>${y}</b></span><strong>${n}</strong><span>${by}</span></a>`).join('')}</div>
    <p class="after"><a class="more" href="resume.html">See all ${CERTS.length} on my resume</a></p>
  </section>

  <section class="traits" aria-labelledby="traits"><h2 id="traits">How I work</h2><ul>${TRAITS.map(([t, d]) => `<li><b>${t}</b> ${d}</li>`).join('')}</ul></section>`],

  projects: ['Projects', () => `
  <section class="files sky">
    <div class="filehead"><div><h1>My projects</h1><p class="lead">Open a folder to look inside.</p></div>${rule()}
      <div class="filters" role="group" aria-label="Filter projects">${[['', 'All'], ['web', 'Web design'], ['uiux', 'UI/UX'], ['mobile', 'Mobile'], ['dev', 'Development']].map(([k, n], i) => `<button data-filter="${k}" aria-pressed="${!i}"><i>${icon(k || 'all')}</i>${n}</button>`).join('')}</div></div>
    <div class="drawer">${PROJECTS.map(folder).join('')}</div>${zoomBox()}
  </section>`],

  resume: ['Resume', () => `
  <section class="cvtop stripe">
    <div class="pocketrow"><div class="pocket lay"><i class="pocketback" aria-hidden="true"></i>
      <div class="notes" role="group" aria-label="Jump to">${['Experience', 'Languages', 'Education', 'Certificates'].map((n, i) => `<button data-goto="cv-${n.toLowerCase()}"><span>${n}</span>${[sewn('star', '--butter'), sewn('heart', '--pink'), sewn('flower', '--blue'), bow()][i]}<i></i></button>`).join('')}</div>
      <div class="pocketfront"><h1>My resume</h1><p class="big">Front-end developer and UI/UX designer</p>
        <p class="acts"><a class="btn" href="files/creative-resume.pdf" download="Sofia_Sarmiento_Creative_Resume.pdf">${icon('save')}Creative PDF</a> <a class="btn quiet" href="files/ats-resume.pdf" download="Sofia_Sarmiento_ATS_Resume.pdf">${icon('save')}ATS-friendly PDF</a></p></div>
      ${pin('heart', '--pink', 'width:84px;left:-26px;bottom:34px;rotate:-12deg')}${pin('star', '--butter', 'width:96px;right:-30px;bottom:-22px;rotate:10deg')}</div>
    <figure class="print lay" style="--d:90ms">${paperclip()}<img src="img/sofia-car.webp" alt="Sofia with two hair buns and a pearl necklace" draggable="false">${pin('flower', '--blue', 'width:84px;left:-34px;bottom:-26px')}</figure></div>
  </section>
  <section class="cv plaid">${edge()}
    <div class="papersheets">
      <div class="paper framed vita lay" style="--r:-.7deg"><div class="stamp" aria-hidden="true">${mark()}</div>${bit(postmark(), 'right:92px;top:44px;width:150px;rotate:-9deg;color:#54301e80')}
        <h2 id="cv-experience" tabindex="-1">Experience</h2>
        <ol class="jobs2">${JOBS.map(([r, c, y, d], i) => `<li>${bit(sewn(['heart', 'flower', 'star', 'heart'][i], ['--pink', '--blue', '--butter', '--biscuit'][i]), '')}<div><h3>${r}</h3><p class="where"><span>${c}</span><span>${y}</span></p><p>${d}</p><details><summary>What I did</summary><ul>${WORK.find((w) => w[0] === r)[3].map((x) => `<li>${x}</li>`).join('')}</ul></details></div></li>`).join('')}</ol></div>
      <div class="aside">
        <div class="paper card3" style="--r:1.1deg">${paperclip()}${bit(sprig('--blue', '--pink'), 'right:16px;top:-42px;width:74px;rotate:10deg')}<h2 id="cv-education" tabindex="-1">Education</h2>${SCHOOL.map(([y, s, d, a]) => `<h3>${s}</h3><p>${d}<br>${y}</p><p class="stickers">${a.map((x) => `<span>${x}</span>`).join('')}</p>`).join('')}</div>
        <div class="sticky" style="--r:-2deg"><i class="tape" aria-hidden="true"></i><h2 id="cv-languages" tabindex="-1">Languages</h2><p>Filipino, native<br>English, conversational</p>${bit(sewn('heart', '--pink'), 'right:22px;bottom:20px;width:50px;rotate:9deg')}</div></div>
      <div class="paper framed certs2" style="--r:.4deg">${bit(bow('--blue'), 'left:50%;top:-34px;width:96px;margin-left:-48px')}<h2 id="cv-certificates" tabindex="-1">Certificates</h2>${rule()}<ul class="ledger">${CERTS.map(([y, n, by, u]) => `<li><a href="${u}" target="_blank" rel="noopener"><b>${y}</b><span><strong>${n}</strong>${by}</span></a></li>`).join('')}</ul></div>
    </div>
  </section>`],

  contact: ['Contact', () => `
  <section class="write plaid">
    <div class="mail"><i class="envback" aria-hidden="true"></i><i class="flapup" aria-hidden="true"></i>${bit(sprig(), 'left:1%;bottom:250px;width:128px').replace('class="bit"', 'class="bit bloom"')}
      <form class="paper stationery" name="contact" method="POST" style="--r:-.8deg">
        <h1>Dear Sofia,</h1><div class="stamp" aria-hidden="true">${mark()}</div>${bit(postmark(), 'right:88px;top:40px;width:150px;rotate:-8deg;color:#54301e80')}
        <input type="hidden" name="form-name" value="contact"><p hidden><label>Leave this empty <input name="bot-field" tabindex="-1" autocomplete="off"></label></p>
        <label class="msg">Message${sewn('heart', '--pink', 'done')}<textarea name="message" rows="5" required placeholder="I have a project in mind..."></textarea></label>
        <label>Subject${sewn('heart', '--pink', 'done')}<input name="subject" required></label>
        <div class="two"><label>Your name${sewn('heart', '--pink', 'done')}<input name="name" autocomplete="name" required></label><label>Your email${sewn('heart', '--pink', 'done')}<input name="email" type="email" autocomplete="email" required></label></div>
        <div class="acts"><button class="btn">Send letter</button><p class="status" role="status"></p></div>
      </form>
      <div class="sticky hire">${paperclip()}<h2>Open for work</h2><p>Jobs, freelance projects and collaborations</p></div>
      <div class="envfront"><i class="flapdown" aria-hidden="true"></i><i class="waxstar" aria-hidden="true">${mark()}</i>${bit(bow(), 'left:50%;top:58px;width:92px;margin-left:-46px')}<div class="addr"><div><h2>Sofia Sarmiento</h2><ul class="ways"><li>${icon('mail')}<a href="mailto:${EMAIL}">${EMAIL}</a></li><li>${icon('phone')}<a href="tel:${PHONE.replace(/ /g, '')}">${PHONE}</a></li><li>${icon('place')}Pampanga, Philippines</li></ul></div><div class="post">${socials()}</div></div></div>
    </div>
    <div class="thanks" role="status" tabindex="-1" hidden><span class="medal">${laceShape('medal')}<b>${mark()}</b></span><h2>Letter sent!</h2><p>${FORM_SENT}</p><button class="btn">Write another</button></div>
  </section>`],
};
const NAV = ['about', 'projects', 'resume', 'contact'];
const pageHref = (id) => (id === 'home' ? 'index' : id) + '.html';
/* Visitors choose the lettering of the whole site */
const TYPES = { school: 'Schoolbook', pixel: 'Pixel', storybook: 'Storybook' };
const typeSwitch = () => `<div class="typeswitch" role="group" aria-label="Font and sound">${bow('--blue')}${Object.entries(TYPES).map(([t, n]) => `<button data-type-set="${t}" aria-label="${n} font" title="${n} font">Aa</button>`).join('')}<button class="hush" data-sound>${icon('sound')}${icon('muted')}</button></div>`;
const shell = (id) => `
  <header class="cocoa">${edge()}<a class="home" href="index.html" aria-label="Sofia Sarmiento, home">${badge()}<span>Sofia Sarmiento</span></a><nav aria-label="Main">${NAV.map((n) => `<a href="${pageHref(n)}"${n === id ? ' aria-current="page"' : ''}><span>${PAGES[n][0]}</span></a>`).join('')}</nav></header>
  <main class="on-${id}">${PAGES[id][1]()}</main>
  <footer class="cocoa">${edge()}${badge()}<nav aria-label="Footer">${['home', ...NAV].map((n) => `<a href="${pageHref(n)}">${PAGES[n][0]}</a>`).join('')}</nav>${socials()}<p>© 2026 Sofia Sarmiento</p></footer>${typeSwitch()}`;
