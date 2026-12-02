import { SKIP, visit } from 'unist-util-visit';

/**
 * Match editor previews that accept a standalone $$formula$$ on one line.
 * remark-math otherwise treats this as inline math (including compact fractions).
 * Work on parsed math nodes so code, escapes, MDX expressions and $inline$ math
 * keep their existing meaning. No article source is rewritten.
 */
export function remarkDisplayMath() {
  return (tree, file) => {
    const source = String(file.value);
    visit(tree, 'paragraph', (paragraph, index, parent) => {
      if (!parent || index == null) return;
      const children = paragraph.children.filter((child) => child.type !== 'text' || child.value.trim());
      if (children.length !== 1 || children[0].type !== 'inlineMath') return;
      const math = children[0];
      const start = math.position?.start.offset;
      const end = math.position?.end.offset;
      if (start == null || end == null) return;
      const raw = source.slice(start, end);
      if (!/^\$\$(?!\$)[\s\S]*?\$\$$/.test(raw) || raw.endsWith('$$$')) return;

      parent.children[index] = {
        type: 'math',
        meta: null,
        value: math.value,
        position: paragraph.position,
        data: {
          hName: 'pre',
          hChildren: [
            {
              type: 'element',
              tagName: 'code',
              properties: { className: ['language-math', 'math-display'] },
              children: [{ type: 'text', value: math.value }],
            },
          ],
        },
      };
      return SKIP;
    });
  };
}
