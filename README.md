# Sofia Sarmiento | Creative Web Portfolio

The portfolio of Sofia Sarmiento, a UI/UX designer and front-end developer in Pampanga, Philippines. It has a handmade, papercraft look, and the home page is a diary you can flip through and decorate.

## Features

- **Interactive diary:** turn the pages, draw on them, and add stickers. Your decorations are saved in your own browser.
- **Three font styles:** switch between Schoolbook, Pixel, and Storybook
- **Music and sound effects:** a quiet music box and paper sounds, with a mute button
- **Project archive:** filter by category, open any project for details, and zoom in on screenshots
- **Resume downloads:** creative and ATS-friendly versions
- **Reduced motion:** animations are toned down for visitors who ask for less motion

## Featured projects

| Project | Role | Built with | Links |
| --- | --- | --- | --- |
| Floravia, a flower shop management system | Full stack developer, UI/UX designer | MongoDB, Express.js, Vue.js, Node.js | [Live](https://6-wcserver-wd-301-floravia-3gl1.vercel.app) · [Code](https://github.com/seowfie/6WCSERVER-WD-301-FLORAVIA) |
| 1st Regional AI Conference | UI/UX design | Figma, Vercel | [Live](https://aiconhau.vercel.app/) |
| Angeles City Table Tennis Club | UI/UX designer, SEO associate | WordPress, Google Analytics | [Live](https://actabletennisclub.pro) |
| PoCaSwap, a collectibles trading platform | Full stack developer, UI/UX designer | PHP, MySQL, CSS, Figma | [Live](https://pocaswap.onlinewebshop.net) · [Code](https://github.com/Ricartes18/Trade_E-commerce) |
| The Access Point | UI/UX designer | WordPress | [Live](https://theaccesspointhau.com) |
| Curio Shop, a mobile shopping app | Mobile developer, UI/UX designer | Flutter, Dart, Figma | [Code](https://github.com/seowfie/CurioShop) |
| Pokémon Center | Front-end developer, UI/UX designer | Angular, Tailwind CSS | [Live](https://69357a82bc13a95bcebfa262--prelimprojgroup1.netlify.app) · [Code](https://github.com/katdzy/prelim-project-group-1) |

## Built with

- HTML, CSS, and vanilla JavaScript, with no build step
- [Motion](https://motion.dev) for animation, included in the repo
- Netlify Forms for the contact form

## Run it locally

There is nothing to install or build. Clone the repo and open `index.html` in your browser:

```bash
git clone https://github.com/seowfie/sof-web-portfolio.git
```

The contact form only sends messages when the site is hosted on Netlify with form detection enabled.

## Project structure

```text
├── *.html                 Home, about, projects, resume, and contact pages
├── data.js                Site content: projects, experience, skills, links
├── pages.js               Page layouts
├── site.js                Page behavior: filters, contact form, font switch
├── diary.js, diary.css    The home page diary
├── crafts.js, trims.js    Papercraft and flower illustrations
├── sounds.js              Music and sound effects
├── motion.js              Motion animation library
├── style.css, pages.css   Shared and page styles
├── fonts.css, fonts/      The three font sets
├── img/                   Images and icons
└── files/                 Resume PDFs
```

To update projects, experience, or links, edit `data.js`.

## Contact

Find me on [GitHub](https://github.com/seowfie), or use the contact page on the site.

## Credits

- Motion, under the [MIT License](motion-LICENSE.md)
- Fonts from Google Fonts, under the SIL Open Font License
- Sound clips from SFX Kit by Wyzowl and the Kenney RPG Audio pack, under CC0
