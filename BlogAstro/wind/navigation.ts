import { resolveNavMenuLinks } from '@/utils/nav-menu-utils';
import { siteConfig } from '@/config/siteConfig';
import type { NavBarLink } from '@/types/navBarConfig';
import { getAsset, getPermalink } from '~/utils/permalinks';
import { nativeRoute } from '~site/utils/site-routes';

function menuItem({ name, url, external, icon }: NavBarLink) {
  return {
    text: name,
    href: getPermalink(url),
    external,
    icon,
    reload: url.startsWith('/') && !nativeRoute.test(url),
  };
}

export const headerData = {
  links: resolveNavMenuLinks().map((link) => ({ ...menuItem(link), links: link.children?.map(menuItem) })),
  position: siteConfig.navbar.menuAlign,
  isFullWidth: siteConfig.navbar.widthFull,
  isSticky: siteConfig.navbar.navbarMode !== 'static',
  hideOnScroll: siteConfig.navbar.navbarMode === 'dynamic',
  showSearch: true,
};

export const footerData = {
  links: [],
  secondaryLinks: [],
  socialLinks: [
    { ariaLabel: 'RSS', icon: 'tabler:rss', href: getAsset('/rss.xml') },
    { ariaLabel: 'GitHub', icon: 'tabler:brand-github', href: 'https://github.com/dsyfb437' },
  ],
};
