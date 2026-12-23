# Rahul Singh: Applied AI / Machine Learning Engineer

A personal portfolio for Rahul Singh, an Applied AI / Machine Learning Engineer at Intangles in Pune, India. The homepage presents his professional profile, employment experience, education, and technical skills; the Projects page lists his independent work, with a separate detailed case-study page for each project.

## Pages

- `/` — Introduction, Intangles experience, resume, and contact links.
- `/projects` — the personal projects, as game cards.
- `/projects/[slug]` — one project: the story, a playable demo, a map of how it works, results and sources.
- `/Rahul_Singh_Applied_AI_ML_Engineer_Resume.pdf` — current resume PDF.

Older experience, project, and resume URLs redirect to their current destinations. Contact and writing URLs also redirect to their current destinations.

## Development

```sh
npm install
npm run dev
```

Run checks with:

```sh
npm test -- --run
npm run lint
npx tsc --noEmit
npm run build
```

With the site running, check its routes, project pages, resume, redirects, and sitemap with:

```sh
node scripts/check-site-routes.mjs http://localhost:3000
```

## Stack

Next.js App Router, React, TypeScript, semantic HTML, and global CSS. Tests use Vitest, Testing Library, and jsdom. No component library or animation dependency is used, and every font is served from the site itself.

### Fonts

The files in `src/app/fonts` hold only ASCII and the punctuation the site uses, which cuts them from about 110 KB to 65 KB. A test fails if the site starts using a character they lack. To add one, download the full font and cut it again:

```sh
uvx --from "fonttools[woff]" pyftsubset full.woff2 --flavor=woff2 --layout-features+=tnum,pnum \
  --unicodes="U+20-7E,U+A0,U+A2,U+A9,U+B1,U+B7,U+D7,U+E9,U+2013,U+2014,U+2018,U+2019,U+201C,U+201D,U+2026,U+2191,U+2193,U+2212"
```

Arrows and check marks come from the visitor's own fonts.

## Contact

- GitHub: <https://github.com/rahul2-byte>
- LinkedIn: <https://www.linkedin.com/in/-rahul-singh22/>
- Email: <rahulchand4299@gmail.com>
