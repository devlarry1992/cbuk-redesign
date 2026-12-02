# Child Bereavement UK website

A fresh, fast build of the Child Bereavement UK website, made by Lawrence Francis for Child Bereavement UK.

It keeps the CBUK brand (sunrise yellow `#FFCC33` / `#FFAC2A`, red `#D1212E`, Parkinsans and Inter) in a calm layout of soft pastel cards, with modern SEO built in: one clear heading per page, meta descriptions, canonical links, Open Graph cards, `schema.org` data (charity, website, articles, breadcrumbs), a sitemap and robots file, responsive WebP images and accessible markup.

## Pages

| Page | Path |
| --- | --- |
| Home | `/` |
| Contact us | `/contact-us/` |
| Get support | `/support/` |
| Supporting bereaved children (guide) | `/supporting-bereaved-children-and-young-people/` |
| Professionals | `/professionals/` |
| Get involved | `/get-involved/` |
| Donate | `/donate/` |
| About us | `/about-us/` |
| News: RHS Chelsea show garden | `/news/show-garden-rhs-chelsea-flower-show-2027/` |

## Run it

Needs [Node.js](https://nodejs.org) 18 or newer. There are no packages to install.

```bash
node build.mjs        # writes the pages into site/
node serve.mjs 4610   # then open http://localhost:4610
```

`PREVIEW=1 node build.mjs` builds a copy marked `noindex`, for sharing previews.

`site/` is a plain static website (HTML, CSS, JS, images), so it can be uploaded as it is to any host, or its pages and styles moved into a CMS.

## How it is put together

- `pages/*.mjs`: the content of each page.
- `build.mjs`: the shared layout (navigation, footer, preloader, cookie banner, SEO tags) and the build.
- `nav-menu.mjs`: the menu and its dropdowns.
- `site/css/site.css`: all styles. `site/js/`: the menu, reveals, globe, cookie banner and small interactions.
- `tools/pages.mjs`: prepares `site/` for hosting under a sub-path (used by the GitHub Pages preview).
