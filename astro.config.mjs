import { defineConfig } from 'astro/config';

// GitHub Pages: if the repository is named <username>.github.io, no `base` is needed.
// For a repository with another name (e.g. "portfolio"), add: base: '/portfolio'
// Links in this site are relative, so they work either way.
export default defineConfig({
  site: 'https://SakshiShah710.github.io',
  build: { format: 'file', inlineStylesheets: 'always' },
});
