import path from 'node:path';
import type { AstroIntegration } from 'astro';
import { commentsEnabled } from '../../site/settings';
import { activity, enabledSections, type Section } from '../../site/sections';

export function sectionRoutes(root: string): AstroIntegration {
  const routes: Partial<Record<Section, string[]>> = {
    projects: ['projects', 'projects/[...slug]'],
    gallery: ['gallery', 'gallery/[album]'],
    dynamic: ['dynamic', 'dynamic/comments', 'api/dynamic.json'],
  };
  const shared: Record<string, string> = { friends: 'directory', booknav: 'directory' };
  return {
    name: 'blog-sections',
    hooks: {
      'astro:config:setup': ({ injectRoute }) => {
        for (const section of enabledSections) {
          for (const pattern of routes[section] ?? [section]) {
            if (pattern === 'dynamic/comments' && (!activity.showComments || !commentsEnabled)) continue;
            const file = shared[pattern] ?? pattern;
            injectRoute({
              pattern: '/' + pattern,
              entrypoint: path.join(root, 'src/sections', file + (file.endsWith('.json') ? '.ts' : '.astro')),
            });
          }
        }
      },
    },
  };
}
