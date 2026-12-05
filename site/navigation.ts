import { getAsset, getPermalink, taxonomyPages } from '~/utils/permalinks';
import { enabledSections, sectionTitles, type Section } from './sections';
import { preset } from './preset';

const link = (text: string, path: string) => ({ text, href: getPermalink(path) });
const repo = 'https://github.com/dsyfb437/astro-theme-awai';
const group = (text: string, ids: Section[]) => {
  const links = ids.filter((id) => enabledSections.includes(id)).map((id) => link(sectionTitles[id], id));
  return links.length ? [{ text, links }] : [];
};

export const headerData = {
  links:
    preset === 'minimal'
      ? [
          link('文章', '/'),
          link('归档', 'archive'),
          ...enabledSections.map((id) => link(id === 'about' ? '关于' : sectionTitles[id], id)),
        ]
      : [
          link('首页', '/'),
          {
            text: '文章',
            links: [
              link('归档', 'archive'),
              ...taxonomyPages.filter((page) => page.enabled).map(({ title, path }) => link(title, path)),
              link('系列', 'series'),
            ],
          },
          ...group('社交', ['friends', 'guestbook']),
          ...group('我的', ['dynamic', 'projects', 'gallery', 'bangumi', 'booknav']),
          ...group('关于', ['about', 'sponsor']),
          ...(enabledSections.includes('guide') ? [link(sectionTitles.guide, 'guide')] : []),
        ],
  showSearch: true,
  showRssFeed: false,
  isSticky: true,
};

export const footerData = {
  links: [],
  secondaryLinks: [],
  socialLinks: [
    { ariaLabel: 'RSS 订阅', icon: 'tabler:rss', href: getAsset('rss.xml') },
    { ariaLabel: 'Atom 订阅', icon: 'tabler:atom', href: getAsset('atom.xml') },
    { ariaLabel: '站点地图', icon: 'tabler:sitemap', href: getAsset('sitemap-index.xml') },
    { ariaLabel: '主题源码', icon: 'tabler:brand-github', href: repo },
  ],
};
