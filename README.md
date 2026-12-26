# Bell & Sons Butchers

Website for Bell & Sons Butchers, Bermondsey, with a second shop opening in Hextable.

## Running it

```sh
npm install
npm run dev
```

## Editing content

Every fact on the site (addresses, phone, opening hours, the Christmas notice, the team, what's on the counter) lives in `src/content/site.ts`. The Hextable shop has `null` placeholders marked `TODO` for its address, phone, hours and opening date; fill them in and the page shows them.

Photos and the logo are in `src/assets/` and came from the current site, bellandsonsbutchers.co.uk.

## Preview

Every push to `main` publishes a static copy to GitHub Pages at https://samdb.github.io/bell-and-sons-butchers/ (see `.github/workflows/pages.yml`). That copy carries a `noindex` tag so search engines leave it alone.
