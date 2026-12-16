import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';

function inlineBundleCssPlugin() {
  return {
    name: 'inline-bundle-css',
    enforce: 'post',
    apply: 'build',
    generateBundle(_, bundle) {
      const htmlAsset = bundle['index.html'];
      if (!htmlAsset || typeof htmlAsset.source !== 'string') return;

      let html = htmlAsset.source;
      for (const [fileName, chunk] of Object.entries(bundle)) {
        if (chunk.type === 'asset' && fileName.endsWith('.css')) {
          const cssPath = `/${fileName}`;
          const linkPattern = new RegExp(
            `<link[^>]*href=["']${cssPath.replace(/[.*+?^${}()|[\]\\]/g, '\\$&')}["'][^>]*>\\s*`,
            'i'
          );
          if (linkPattern.test(html)) {
            html = html.replace(linkPattern, `<style>${chunk.source}</style>\n    `);
            delete bundle[fileName];
          }
        }
      }
      htmlAsset.source = html;
    },
  };
}

export default defineConfig({
  plugins: [react(), inlineBundleCssPlugin()],
  build: {
    cssCodeSplit: false,
  },
});
