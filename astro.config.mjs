import { defineConfig } from 'astro/config';
import { fileURLToPath } from 'url';
import path from 'path';

const __dirname = path.dirname(fileURLToPath(import.meta.url));

// Content Collection markdown files have `layout: post` or `layout: comic` in
// frontmatter. Astro's Vite plugin still resolves these as module imports even
// for content collection entries. Redirect them to passthrough Astro layouts so
// the build succeeds and rendering is a transparent no-op.
const mdLayoutRedirect = {
  name: 'md-layout-redirect',
  resolveId(id) {
    if (id === 'post') {
      return path.resolve(__dirname, 'src/layouts/PostPassthrough.astro');
    }
    if (id === 'comic') {
      return path.resolve(__dirname, 'src/layouts/ComicPassthrough.astro');
    }
  },
};

// https://astro.build/config
export default defineConfig({
  site: 'https://luetkemj.github.io',
  markdown: {
    syntaxHighlight: 'prism',
  },
  vite: {
    plugins: [mdLayoutRedirect],
  },
});
