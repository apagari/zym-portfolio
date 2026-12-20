# Zym Makinano Portfolio

My personal portfolio website, with my background, skills, projects and contact details.

**Live site:** https://zym-makinano.vercel.app

## Sections

- **Home:** introduction, projects and skills
- **About:** my story, skills, certificates and education
- **Projects:** all projects, with a filter by technology and a page for each one
- **Contact:** a message form, my email address and GitHub

## Built with

- [Astro](https://astro.build/) and TypeScript
- Plain CSS with Flexbox, Grid and media queries
- [Figtree](https://fontsource.org/fonts/figtree) font and [Phosphor](https://phosphoricons.com/) icons
- Vercel for hosting

Built on the Astro Portfolio starter (MIT). See [LICENSE](LICENSE).

## Run it locally

You need Node.js 22.23.4 or newer.

```sh
npm install
npm run dev
```

Then open http://localhost:4321.

| Command | What it does |
| :-- | :-- |
| `npm run dev` | Starts the development server |
| `npm run build` | Builds the site into `dist/` |
| `npm run preview` | Previews the built site |

## Add a project

1. Copy a file in `src/content/work/` and rename it. The file name becomes the page address.
2. Change the details at the top and the text below them.
3. Add a screenshot to `src/assets/projects/` and point `img` to it.
4. Set `order`. The project with the lowest number gets the large card.

## Deployment

The GitHub repository is connected to Vercel. Every push to `main` builds the site and puts the new version online.

## Author

Zym Makinano, BSIT student at Caraga State University
