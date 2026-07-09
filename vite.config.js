const { defineConfig } = require('vite');
const path = require('path');
const fs = require('fs');
const { promises: fsp } = fs;
const nunjucks = require('nunjucks');

function renderNunjucksPages() {
  return {
    name: 'vite-nunjucks-pages',
    async generateBundle() {
      const templatesDir = path.resolve(__dirname, 'src/templates');
      const pagesDir = path.resolve(templatesDir, 'pages');
      const env = nunjucks.configure(templatesDir, { autoescape: false, trimBlocks: true, lstripBlocks: true });
      const files = await fsp.readdir(pagesDir);

      for (const file of files.filter(f => f.endsWith('.njk'))) {
        const pageName = path.basename(file, '.njk');
        const html = env.render(`pages/${file}`, { pageName });
        this.emitFile({ type: 'asset', fileName: `${pageName}.html`, source: html });
      }
    },
    async writeBundle() {
      const srcAssets = path.resolve(__dirname, 'src/assets');
      const outAssets = path.resolve(__dirname, 'dist/assets');
      await fsp.rm(outAssets, { recursive: true, force: true });
      await fsp.cp(srcAssets, outAssets, { recursive: true });

      const helperAssets = path.resolve(__dirname, 'dist/assets_build');
      await fsp.rm(helperAssets, { recursive: true, force: true });
    }
  };
}

module.exports = defineConfig({
  plugins: [renderNunjucksPages()],
  publicDir: false,
  build: {
    outDir: 'dist',
    emptyOutDir: true,
    assetsDir: 'assets_build',
    rollupOptions: {
      input: path.resolve(__dirname, 'src/empty.js'),
    },
  },
});
