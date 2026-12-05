import { SITE, METADATA } from 'astrowind:config';
import { publishedEntries, postPath } from '~/utils/blog';
import { getPermalink } from '~/utils/permalinks';
import { enabledSections, sectionTitles } from '~site/sections';
export async function GET() {
  const absolute = (url: string) => new URL(url, SITE.site).href;
  const entries = (await publishedEntries())
    .filter((p) => !p.data.password)
    .sort((a, b) => +b.data.published - +a.data.published);
  const articles = await Promise.all(
    entries.map(async (p) => '- [' + p.data.title + '](' + absolute(getPermalink(await postPath(p), 'post')) + ')')
  );
  const links = enabledSections.map((s) => '- [' + sectionTitles[s] + '](' + absolute(getPermalink(s)) + ')');
  return new Response(
    ['# ' + SITE.name, '', METADATA.description, '', '## 文章', '', ...articles, '', '## 栏目', '', ...links, ''].join(
      '\n'
    ),
    { headers: { 'Content-Type': 'text/plain; charset=utf-8' } }
  );
}
