/* Flowers and stationery pieces, drawn in the site's colours. */
const LEAF = '#9db38a';
const svg = (name, box, body) => `<svg class="trim ${name}" viewBox="0 0 ${box}" aria-hidden="true">${body}</svg>`;
const daisy = (x, y, r, tone, heart = 'var(--butter)') => `<g transform="translate(${x} ${y})">${Array.from({ length: 8 }, (_, i) => `<g transform="rotate(${i * 45})"><ellipse cy="${-r * 0.62}" rx="${r * 0.27}" ry="${r * 0.42}" fill="var(${tone})"/><path d="M0 ${-r * 0.34}V${-r * 0.86}" stroke="#2b1206" stroke-opacity=".16" stroke-width="${r * 0.05}"/></g>`).join('')}<circle r="${r * 0.27}" fill="${heart}"/><circle r="${r * 0.27}" fill="none" stroke="#2b1206" stroke-opacity=".28" stroke-width="${r * 0.07}" stroke-dasharray="${r * 0.1} ${r * 0.1}"/></g>`;
const leafAt = (x, y, a, s = 1) => `<g transform="translate(${x} ${y}) rotate(${a}) scale(${s})"><path d="M0 0C9 -9 24 -9 32 0C24 9 9 9 0 0Z" fill="${LEAF}"/><path d="M3 0H28" stroke="#fff" stroke-opacity=".55" stroke-width="1.5" stroke-dasharray="4 3"/></g>`;

const sprig = (a = '--pink', b = '--blue') => svg('sprig', '130 170', `<path d="M66 168C62 128 60 96 66 44M64 122C48 112 38 98 32 82M64 104C80 96 90 84 98 70" fill="none" stroke="${LEAF}" stroke-width="3.4" stroke-linecap="round"/>${leafAt(63, 144, -28)}${leafAt(63, 134, 206, 0.9)}${leafAt(44, 104, 198, 0.7)}${leafAt(86, 90, 18, 0.7)}${daisy(66, 32, 30, a)}${daisy(28, 70, 23, b)}${daisy(102, 60, 22, b)}`);
function postmark() {
  const id = 'm' + uid++;
  return svg('postmark', '210 110', `<defs><path id="${id}" d="M55 14A41 41 0 1 1 54.9 14"/></defs><g fill="none" stroke="currentColor" stroke-width="2.2"><circle cx="55" cy="55" r="51"/><circle cx="55" cy="55" r="31"/><path d="M106 32C122 24 134 40 150 32S180 24 204 32M108 48C124 40 136 56 152 48S182 40 206 48M108 64C124 56 136 72 152 64S182 56 206 64M106 80C122 72 134 88 150 80S180 72 204 80"/></g><g fill="currentColor" font-family="var(--body)" font-weight="600"><text font-size="13.5" letter-spacing="1.5"><textPath href="#${id}" startOffset="4%">PAMPANGA · PHILIPPINES ·</textPath></text></g><polygon points="${starPts(55, 56, 19, 10)}" fill="currentColor" stroke="currentColor" stroke-width="5" stroke-linejoin="round"/>`);
}
/* put any piece somewhere on a card */
const bit = (piece, css) => `<i class="bit" style="${css}" aria-hidden="true">${piece}</i>`;

/* Tools shown as their logos. The words stay in the tooltip and for screen readers. */
const TOOL = { 'Vue.js': 't-vue.webp', 'Node.js': 't-node.webp', Express: 't-ex.webp', Figma: 't-figma.webp', PHP: 't-php.webp', CSS: 't-css.webp', Flutter: 't-flutter.webp', Dart: 't-dart.webp', Angular: 't-angular.webp', MongoDB: 'mongodb.svg', Vercel: 'vercel.svg', WordPress: 'wordpress.svg', 'Google Analytics': 'analytics.svg', MySQL: 'mysql.svg', 'Tailwind CSS': 'tailwind.svg' };
const toolRow = (p) => `<span class="toolrow">${p.tools.split(', ').map((n) => `<img src="img/${TOOL[n]}" alt="${n}" title="${n}">`).join('')}</span>`;
