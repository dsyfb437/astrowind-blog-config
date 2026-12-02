import { fileURLToPath } from 'node:url';
import { join } from 'node:path';
import sirv from 'sirv';
import type { AstroIntegration } from 'astro';
import { close, createIndex } from 'pagefind';

export default function siteSearch(): AstroIntegration {
  return {
    name: 'site-search',
    hooks: {
      'astro:server:setup': ({ server }) => {
        // Reuse the last production index during local editing. Titles always come from live Markdown.
        server.middlewares.use('/pagefind', sirv(join(process.cwd(), 'dist', 'pagefind'), { dev: true }));
      },
      'astro:build:done': async ({ dir }) => {
        const root = fileURLToPath(dir);
        const { index, errors } = await createIndex({ excludeSelectors: ['.katex', '[data-pagefind-ignore]'] });
        try {
          if (!index) throw new Error(errors.join('\n'));
          const added = await index.addDirectory({ path: root });
          if (added.errors.length) throw new Error(added.errors.join('\n'));
          const written = await index.writeFiles({ outputPath: join(root, 'pagefind') });
          if (written.errors.length) throw new Error(written.errors.join('\n'));
        } finally {
          await close();
        }
      },
    },
  };
}
