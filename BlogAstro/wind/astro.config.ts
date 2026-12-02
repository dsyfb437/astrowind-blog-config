import { realpathSync } from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { defineTheme } from '../../BlogTheme/astro.config';
import { expressiveCodeConfig } from '../src/config/expressiveCodeConfig';
import { codeConfig } from '../../BlogTheme/site/code';

const profile = path.dirname(fileURLToPath(import.meta.url));
const site = path.resolve(profile, '..');
const src = path.join(site, 'src');
process.env.AZUSA_CONTENT_ROOT = site;
const personalRoutes = [
  'about',
  'bangumi',
  'booknav',
  'friends',
  'guestbook',
  'sponsor',
  'gallery/index',
  'gallery/[album]',
  'projects/index',
  'projects/[slug]',
  'dynamic/index',
  'dynamic/comments',
];
const action = process.argv.find((arg) => ['build', 'check', 'sync', 'preview', 'dev'].includes(arg)) ?? 'dev';
const cache = path.join('.astro', 'site-' + action);
const endpoints = ['api/dynamic.json', 'api/allPostMeta.json', 'llms.txt', 'og/[...slug]'];

export default defineTheme({
  profile,
  cacheDir: cache,
  sitemapFilter: (url) =>
    !/^\/(?:404(?:\.html)?|bilibili|vndb|myanimelist|dynamic\/comments)\/?$/.test(new URL(url).pathname),
  posts: path.join(src, 'content/posts'),
  iconDir: path.join(src, 'icons'),
  publicDir: path.join(site, 'public'),
  code: {
    ...codeConfig,
    ...expressiveCodeConfig,
    pluginCollapsible: expressiveCodeConfig.pluginCollapsible ?? codeConfig.pluginCollapsible,
    pluginLanguageBadge: expressiveCodeConfig.pluginLanguageBadge ?? codeConfig.pluginLanguageBadge,
  },
  aliases: {
    '@': src,
    '@i18n': path.join(src, 'i18n'),
    '@utils': path.join(src, 'utils'),
    '@components': path.join(src, 'components'),
    '@constants': path.join(src, 'constants'),
    '@assets': path.join(src, 'assets'),
  },
  extra: [
    {
      name: 'azusa-site-pages',
      hooks: {
        'astro:config:setup': ({ injectRoute, updateConfig }) => {
          updateConfig({
            redirects: { '/bilibili': '/404.html', '/vndb': '/404.html', '/myanimelist': '/404.html' },
            vite: {
              cacheDir: path.resolve(cache, 'vite'),
              server: {
                fs: {
                  allow: [
                    site,
                    process.cwd(),
                    path.resolve(site, 'node_modules'),
                    ...[site, process.cwd()].map((root) => realpathSync(path.join(root, 'node_modules'))),
                  ],
                },
              },
            },
          });
          for (const page of personalRoutes)
            injectRoute({
              pattern: '/' + page.replace(/\/index$/, ''),
              entrypoint: path.join(profile, 'pages', page + '.astro'),
            });
          for (const endpoint of endpoints)
            injectRoute({ pattern: '/' + endpoint, entrypoint: path.join(src, 'pages', endpoint + '.ts') });
        },
      },
    },
  ],
});
