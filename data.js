/* Content shared by the site. Text comes from the current site. */
const PROJECTS = [
  { id: 'floravia', tags: 'web dev uiux', purpose: 'A seamless online shopping experience for flower enthusiasts, with robust inventory and order management tools for the shop owners.', features: 'User accounts, interactive product catalog, shopping cart, secure checkout and a full admin dashboard.', name: 'Floravia', kind: 'Flower shop system', role: 'Full-stack developer, UI/UX designer', tools: 'Vue.js, Node.js, Express, MongoDB',
    blurb: 'Online shopping for flower lovers, with inventory and order tools for the shop owner.',
    live: 'https://6-wcserver-wd-301-floravia-3gl1.vercel.app', repo: 'https://github.com/seowfie/6WCSERVER-WD-301-FLORAVIA', figma: 'https://www.figma.com/design/Ih2j5JVtXnH7ATCNSgWVph/FLORAVIA' },
  { id: 'aihome', tags: 'web uiux', purpose: 'An engaging, accessible digital hub for the conference that handles ticket registration and shares event information.', features: 'Responsive landing page, interactive event schedule, speaker profiles and a built-in registration form.', wide: 'aiconference', name: 'AI Conference', kind: 'Event website', role: 'UI/UX designer', tools: 'Figma, Vercel',
    blurb: 'A digital hub for the 1st Regional AI Conference: registration, speakers and event information.',
    live: 'https://aiconhau.vercel.app/', figma: 'https://www.figma.com/design/0TXUluXh7Oqy8b8CGGMHBE/AI-Conference' },
  { id: 'acttc', tags: 'web uiux', purpose: 'A strong online presence for the club, made to attract new members and improve its local search rankings.', features: 'SEO-optimized landing pages, blog and news section, membership inquiry forms and Google Analytics.', name: 'Table Tennis Club', kind: 'Club website', role: 'UI/UX designer, SEO associate', tools: 'WordPress, Google Analytics',
    blurb: 'A home online for the Angeles City club, built to attract members and rank in local search.',
    live: 'https://actabletennisclub.pro' },
  { id: 'pocaswap', tags: 'web dev uiux', purpose: 'A secure and user-friendly e-commerce platform dedicated to trading collectible items.', features: 'User accounts, item listings, a secure trade negotiation interface and fully responsive design.', name: 'PoCaSwap', kind: 'Collectibles trading', role: 'Full-stack developer, UI/UX designer', tools: 'PHP, MySQL, CSS, Figma',
    blurb: 'A friendly, secure place to trade photocards and other collectibles.',
    live: 'https://pocaswap.onlinewebshop.net', repo: 'https://github.com/Ricartes18/Trade_E-commerce', figma: 'https://www.figma.com/design/3QG6pD8e5njHdLRXsG8g97/DWEB-Design' },
  { id: 'accesspoint', tags: 'web uiux', purpose: 'A centralized information hub and access portal for university students and faculty.', features: 'Desktop-optimized interface, content management system and a dynamic news feed.', name: 'The Access Point', kind: 'Student publication', role: 'UI/UX designer', tools: 'WordPress',
    blurb: 'An information hub for university students and faculty, rebuilt around clearer content.',
    live: 'https://theaccesspointhau.com' },
  { id: 'curioshop', tags: 'mobile dev uiux', purpose: 'A cohesive mobile shopping experience for unique and curated goods.', features: 'Cross-platform app with intuitive product browsing, an interactive cart and a clean interface.', name: 'Curio Shop', kind: 'Mobile app', role: 'Mobile developer, UI/UX designer', tools: 'Flutter, Dart, Figma', tall: true,
    blurb: 'A cohesive mobile shopping experience for unique, curated goods.',
    repo: 'https://github.com/seowfie/CurioShop', figma: 'https://www.figma.com/design/X3ncTj3uHh3edaaTD8ckwr/CURIO-SHOP' },
  { id: 'pokemon', tags: 'web dev uiux', purpose: 'A modern, high-performance interface for browsing Pokémon data from external APIs.', features: 'REST API integration, responsive Tailwind styling, and dynamic search and filtering.', name: 'Pokémon Center', kind: 'Front-end build', role: 'Front-end developer, UI/UX designer', tools: 'Angular, Tailwind CSS',
    blurb: 'A fast, modern interface for browsing Pokémon data from external APIs.',
    live: 'https://69357a82bc13a95bcebfa262--prelimprojgroup1.netlify.app', repo: 'https://github.com/katdzy/prelim-project-group-1' },
];
const JOBS = [
  ['Front-end Developer Intern', 'ITBS Corporation', '2026', 'Figma prototypes and a drag-and-drop CMS page builder.'],
  ['UI/UX Staff', 'Google Developer Groups on Campus, HAU', '2025 to now', 'Interfaces, wireframes and prototypes for events.'],
  ['Senior Chief Editor', 'The Access Point', '2024 to now', 'Rebuilt the publication’s website and leads its editors.'],
  ['Core Volunteer', 'DevCon Pampanga', '2024 to now', 'Hosts events from small meetups to Code in the Dark.'],
];
const SKILLS = [
  ['Front-end and deployment', [['html', 'HTML'], ['css', 'CSS'], ['js', 'JavaScript'], ['ts', 'TypeScript'], ['php', 'PHP'], ['angular', 'Angular'], ['vue', 'Vue.js'], ['node', 'Node.js'], ['ex', 'Express.js'], ['dart', 'Dart'], ['flutter', 'Flutter']]],
  ['Design and UX', [['figma', 'Figma'], ['canva', 'Canva'], ['procreate', 'Procreate'], ['capcut', 'CapCut'], ['filmora', 'Filmora']]],
  ['Everyday tools', [['git', 'Git'], ['github', 'GitHub'], ['vscode', 'VS Code'], ['notion', 'Notion']]],
];
const TRAITS = [['Leadership and collaboration', 'Team-oriented and supportive.'], ['Proactive and inquisitive', 'Self-starter and eager learner.'], ['Attention to detail', 'Pixel-perfect design focus.'], ['Critical thinking', 'Strong design judgment.']];
const SCHOOL = [
  ['2023 to now', 'Holy Angel University, School of Computing', 'BS Information Technology, specializing in Web Development', ['President’s Lister']],
  ['2011 to 2023', 'Holy Angel University, Basic Education', 'Senior High School, Information and Communication Technology strand', ['Salutatorian', 'Best in Animation, CSS', 'CHED Scholar']],
];
const WORK = [
  ['Front-end Developer Intern', 'ITBS Information Technology Business Solutions Corporation', '2026', ['Designed responsive UI/UX mockups and prototypes in Figma for internal and client websites and systems.', 'Developed a drag-and-drop CMS page builder for more flexible and efficient page editing.', 'Tested software, documented bugs and worked with backend developers on system quality.']],
  ['UI/UX Staff', 'Google Developer Groups on Campus, HAU', '2025 to now', ['Designed and refined user interfaces to improve usability and visual consistency.', 'Created wireframes and prototypes for events and internal projects.', 'Worked with developers and organizers to align design with technical goals.']],
  ['Core Volunteer', 'DevCon Pampanga', '2024 to now', ['Hosted and organized gatherings from small meetups to large events like “Code in the Dark.”', 'Worked with designers, developers and speakers to match the event flow to its learning goals.']],
  ['Senior Chief Editor', 'The Access Point', '2024 to now', ['Solely rebuilt and optimized the publication’s website, focusing on content layout and user experience.', 'Directed content strategy to keep quality, accuracy and relevance.', 'Led and supervised the executive editorial board and writers.']],
];
const CERTS = [
 [
  "2024",
  "Responsive Web Design",
  "freeCodeCamp",
  "https://www.freecodecamp.org/certification/sarmientosof/responsive-web-design"
 ],
 [
  "2025",
  "JavaScript Algorithms and Data Structures",
  "freeCodeCamp",
  "https://www.freecodecamp.org/certification/sarmientosof/javascript-algorithms-and-data-structures"
 ],
 [
  "2025",
  "Back End Development and APIs",
  "freeCodeCamp",
  "https://www.freecodecamp.org/certification/sarmientosof/back-end-development-and-apis"
 ],
 [
  "2025",
  "Website UI/UX Designing",
  "Simplilearn",
  "https://www.simplilearn.com/skillup-certificate-landing?token=eyJjb3Vyc2VfaWQiOiIzMjM3IiwiY2VydGlmaWNhdGVfdXJsIjoiaHR0cHM6XC9cL2NlcnRpZmljYXRlcy5zaW1wbGljZG4ubmV0XC9zaGFyZVwvODgzNzMwM183NDU5NDYwMTc1NjAwOTg3NTgyNC5wbmciLCJ1c2VybmFtZSI6IlNvZmlhIEFubmUgVC4gU2FybWllbnRvIn0%3D&utm_source=shared-certificate&utm_medium=lms&utm_campaign=shared-certificate-promotion&referrer=https%3A%2F%2Flms.simplilearn.com%2Fcourses%2F6024%2FWebsite-UI%252FUX-Designing-using-ChatGPT-%3A-Become-a-UI-UX-designer%2Fcertificate%2Fdownload-skillup&%24web_only=true&_branch_match_id=1337777435763994916&_branch_referrer=H4sIAAAAAAAAA8soKSkottLXL87MLcjJ1EssKNDLyczL1k%2FVt4woTQpxz8kyDUuyrytKTUstKsrMS49PKsovL04tsvUBqkpN8cwDAMjpApFBAAAA"
 ],
 [
  "2025",
  "Introduction to PHP Basics",
  "Simplilearn",
  "https://www.simplilearn.com/skillup-certificate-landing?token=eyJjb3Vyc2VfaWQiOiIxOTY4IiwiY2VydGlmaWNhdGVfdXJsIjoiaHR0cHM6XC9cL2NlcnRpZmljYXRlcy5zaW1wbGljZG4ubmV0XC9zaGFyZVwvNzg2NTUwMV83NDU5NDYwMTczODg0NzY2NjA3Ni5wbmciLCJ1c2VybmFtZSI6IlNvZmlhIEFubmUgVC4gU2FybWllbnRvIn0%3D&utm_source=shared-certificate&utm_medium=lms&utm_campaign=shared-certificate-promotion&referrer=https%3A%2F%2Flms.simplilearn.com%2Fcourses%2F4587%2FIntroduction-to-PHP%2Fcertificate%2Fdownload-skillup&%24web_only=true&_branch_match_id=1337777435763994916&_branch_referrer=H4sIAAAAAAAAA8soKSkottLXL87MLcjJ1EssKNDLyczL1k%2FVz4wscKtMj3T2CUyyrytKTUstKsrMS49PKsovL04tsvUBqkpN8cwDAEMRRylBAAAA"
 ],
 [
  "2025",
  "Introduction to Graphic Design",
  "Simplilearn",
  "https://simpli-web.app.link/e/ujDHzaHLEZb"
 ],
 [
  "2025",
  "Content Marketing",
  "HubSpot Academy",
  "https://app-na2.hubspot.com/academy/achievements/5cyr9gbm/en/1/sofia-sarmiento/content-marketing"
 ],
 [
  "2025",
  "Design Thinking for Beginners",
  "Simplilearn",
  "https://www.simplilearn.com/skillup-certificate-landing?token=eyJjb3Vyc2VfaWQiOiIxNzgwIiwiY2VydGlmaWNhdGVfdXJsIjoiaHR0cHM6XC9cL2NlcnRpZmljYXRlcy5zaW1wbGljZG4ubmV0XC9zaGFyZVwvODY4OTQyMF83NDU5NDYwMTc1MzUzNDU1MTIyNC5wbmciLCJ1c2VybmFtZSI6IlNvZmlhIEFubmUgVC4gU2FybWllbnRvIn0%3D&utm_source=shared-certificate&utm_medium=lms&utm_campaign=shared-certificate-promotion&referrer=https%3A%2F%2Flms.simplilearn.com%2Fcourses%2F4299%2FDesign-Thinking-for-Beginners%2Fcertificate%2Fdownload-skillup&%24web_only=true&_branch_match_id=1337777435763994916&_branch_referrer=H4sIAAAAAAAAA8soKSkottLXL87MLcjJ1EssKNDLyczL1k%2FVTzROCjaOSPLJCkuyrytKTUstKsrMS49PKsovL04tsvUBqkpN8cwDAKGiGvVBAAAA"
 ],
 [
  "2025",
  "Digital Marketing",
  "HubSpot Academy",
  "https://app-na2.hubspot.com/academy/achievements/r4g9pxw6/en/1/sofia-sarmiento/digital-marketing"
 ],
 [
  "2025",
  "Digital Advertising",
  "HubSpot Academy",
  "https://app-na2.hubspot.com/academy/achievements/5mtdxg5w/en/1/sofia-sarmiento/digital-advertising"
 ]
];
const PHONE = '+63 922 949 5255';
const FORM_SENT = 'Thank you! I’ll get back to you soon.';
const EMAIL = 'sarmiento21sofia@gmail.com';
const SOCIAL = [['LinkedIn', 'https://www.linkedin.com/in/sofsarmiento'], ['GitHub', 'https://github.com/seowfie'], ['Facebook', 'https://www.facebook.com/sarmientosof'], ['Instagram', 'https://www.instagram.com/srmntsof']];

const link = (href, text, cls = '') => `<a class="${cls}" href="${href}" target="_blank" rel="noopener">${text}</a>`;
const projectLinks = (p) => [[p.live, 'Visit site', 'site'], [p.repo, 'Code', 'github'], [p.figma, 'Figma', 'figma']].filter((l) => l[0]).map(([u, n, i]) => link(u, icon(i) + n)).join('');
const socials = () => `<ul class="soc">${SOCIAL.map(([n, u]) => `<li><a href="${u}" target="_blank" rel="noopener" aria-label="${n}" title="${n}">${icon(n.toLowerCase())}</a></li>`).join('')}</ul>`;
const calm = () => matchMedia('(prefers-reduced-motion: reduce)').matches;
const clamp = (v, a, b) => Math.min(b, Math.max(a, v));

/* A number that follows the finger while dragging and settles with a spring on release. */
function springNumber(start, render) {
  let value = start, run;
  return {
    get: () => value,
    set(v) { run?.stop(); value = v; render(v); },
    to(target, velocity = 0, bounce = 0, seconds = 0.6) {
      run?.stop();
      if (calm()) { value = target; render(target); return; }
      run = Motion.animate(value, target, { type: 'spring', visualDuration: seconds, bounce, velocity, onUpdate: (v) => { value = v; render(v); } });
    },
    stop() { run?.stop(); },
  };
}
/* screenshots: file, its width, the full width and height, and the colour around it. A full width over 1300 has a sharper -lg copy. */
const SHOTS = {
  floravia: [['floravia', 856, 856, 371, '#90887f'], ['floravia-2', 1000, 1847, 761, '#cecdb4']],
  aiconference: [['aiconference', 1200, 1668, 856, '#000204'], ['aiconference-2', 417, 417, 247, '#000000']],
  acttc: [['acttc', 1200, 1804, 823, '#ab1523'], ['acttc-2', 1000, 1681, 901, '#d6d5d4']],
  pocaswap: [['pocaswap', 1200, 1856, 914, '#ff69b4'], ['pocaswap-2', 1000, 1855, 918, '#a778c1']],
  accesspoint: [['accesspoint', 1200, 1792, 880, '#e1e1e1'], ['accesspoint-2', 1000, 1836, 874, '#f8f8f8']],
  curioshop: [['curioshop', 384, 384, 544, '#0d131b'], ['curioshop-2', 376, 376, 313, '#040011']],
  pokemon: [['pokemon', 1200, 1707, 900, '#c6feff'], ['pokemon-2', 417, 417, 247, '#d1c79a']],
};
