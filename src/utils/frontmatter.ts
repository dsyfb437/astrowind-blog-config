import getReadingTime from 'reading-time';
import { toString } from 'mdast-util-to-string';
import type { RehypePlugin, RemarkPlugin } from '@astrojs/markdown-remark';
import rehypeAutolinkHeadings from 'rehype-autolink-headings';

export const readingTimeRemarkPlugin: RemarkPlugin = () => {
  return function (tree, file) {
    const textOnPage = toString(tree);
    const readingTime = Math.ceil(getReadingTime(textOnPage).minutes);

    if (typeof file?.data?.astro?.frontmatter !== 'undefined') {
      file.data.astro.frontmatter.readingTime = readingTime;
    }
  };
};

export const responsiveTablesRehypePlugin: RehypePlugin = () => {
  return function (tree) {
    if (!tree.children) return;

    for (let i = 0; i < tree.children.length; i++) {
      const child = tree.children[i];

      if (child.type === 'element' && child.tagName === 'table') {
        tree.children[i] = {
          type: 'element',
          tagName: 'div',
          properties: {
            style: 'overflow:auto',
          },
          children: [child],
        };

        i++;
      }
    }
  };
};

export const postHeadingLinks: RehypePlugin = () => {
  const addLinks = rehypeAutolinkHeadings({
    behavior: 'append',
    properties: (heading) => ({
      className: ['heading-permalink'],
      ariaLabel: `复制小节链接，${toString(heading)}`,
      title: '复制小节链接',
      dataPagefindIgnore: true,
    }),
    // CSS supplies the visible # so the heading text stays usable in search and the outline.
    content: [],
  });
  return (tree, file) => {
    if (/(?:^|\/)src\/content\/posts\//.test(file.path.replaceAll('\\', '/'))) addLinks(tree);
  };
};
