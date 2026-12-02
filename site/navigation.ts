import { getAsset, getPermalink } from '~/utils/permalinks';

export const headerData = {
  links: [
    ['文章', '/'],
    ['归档', '/archive'],
    ['分类', '/categories'],
    ['标签', '/tags'],
    ['系列', '/series'],
  ].map(([text, path]) => ({ text, href: getPermalink(path) })),
  showSearch: true,
  isSticky: true,
};
export const footerData = {
  links: [],
  secondaryLinks: [],
  socialLinks: [{ ariaLabel: 'RSS', icon: 'tabler:rss', href: getAsset('rss.xml') }],
};
