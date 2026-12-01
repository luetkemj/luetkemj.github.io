# luetkemj.github.io

Built with [Astro](https://astro.build/). Migrated from GatsbyJS in December 2026.

## Development

```bash
npm install
npm run dev        # start dev server at http://localhost:4321
npm run build      # build to dist/
npm run preview    # preview the build locally
```

## Deploy

```bash
npm run deploy     # builds and pushes dist/ to master branch (GitHub Pages)
```

## Structure

```
src/
  content/
    posts/     ← blog posts (markdown, YYYY-MM-DD-slug.md)
    comics/    ← comic pages (markdown)
  components/  ← Astro components
  layouts/     ← page layouts
  pages/       ← route pages
  styles/      ← global SCSS
  theme/       ← CSS variable swatches / base
  assets/      ← static images used in posts
public/
  images/      ← post images (served at /images/*)
  assets/      ← SVG logos, post illustration images
```

## URL scheme

- Blog posts: `/${YYMMDD}/${slug}` derived from the markdown filename
- Comics: `/comics/${slug}` derived from the markdown filename
- RSS: `/feed.xml`

## Notes

- The `layout: post` / `layout: comic` frontmatter in content collection markdown
  files is redirected to passthrough Astro layouts via a Vite plugin in
  `astro.config.mjs`. This is a known Astro 4.x behavior where layout frontmatter
  is still resolved as a module import even in content collections.
- SCSS deprecation warnings (`@import`) are non-fatal; they can be silenced by
  migrating to `@use` / `@forward` syntax.

## Todo

### styles

- [X] 100vh body content - blog nav and footer should be sticky footers
- [X] sticky header and sprinkles
- [X] about and contact layout css
- [x] syntax highlighting
- [x] misc post formatting
- [x] make home page mobile friendly

### content

- [ ] illustrations are missing from early posts (pre-existing: simple filenames like `thoughts.png` point to `/assets/images/` but those images are in `/assets/images/`, not `/images/`)
- [x] update about page

### features

- [ ] break up home page list into years
- [x] categories with icons
- [x] improve seo
- [ ] 404 page template

### chores

- [x] remove Gatsby cruft
- [ ] migrate SCSS @import to @use / @forward (Sass 3.0 deprecation)
- [ ] move all images from imgur (offline mode broken without this for some posts and all comics)

### bugs

- [ ] fix codepens (not working locally - do they work in production?)
- [ ] font flicker?

### devops

- [x] deploy in place of existing Gatsby site
