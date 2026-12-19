import { defineHastPlugin, htmlToHast } from 'satteri';
import type { HastNode } from 'satteri';
import temml from 'temml';

function renderMathML(latex: string, displayMode: boolean): HastNode[] {
  try {
    const mathml = temml.renderToString(latex, {
      displayMode,
      throwOnError: true,
    });
    const tree = htmlToHast(mathml, { fragment: true });
    return 'children' in tree ? tree.children : [tree];
  } catch (error) {
    console.error(`[mathml] Failed to render LaTeX: ${latex}`, error);
    return [
      {
        type: 'element',
        tagName: 'span',
        properties: {
          className: ['mathml-error'],
          title: String(error),
        },
        children: [{ type: 'text', value: latex }],
      },
    ];
  }
}

export const mathmlPlugin = defineHastPlugin({
  name: 'mathml',
  element: {
    filter: ['pre', 'code'],
    visit(node, ctx) {
      if (node.tagName === 'pre') {
        const codeChild = node.children?.find(
          (child) => child.type === 'element' && child.tagName === 'code',
        );
        if (!codeChild || codeChild.type !== 'element') return;
        const classes = Array.isArray(codeChild.properties?.className)
          ? codeChild.properties.className
          : [];
        if (!classes.includes('language-math')) return;
        const latex = ctx.textContent(codeChild);
        ctx.replaceNode(node, renderMathML(latex, true));
        return;
      }

      const classes = Array.isArray(node.properties?.className)
        ? node.properties.className
        : [];
      const languageMath = classes.includes('language-math');
      const mathDisplay = classes.includes('math-display');
      const mathInline = classes.includes('math-inline');
      if (!languageMath && !mathDisplay && !mathInline) return;

      const parent = ctx.parent(node);
      if (
        languageMath &&
        parent?.type === 'element' &&
        parent.tagName === 'pre'
      ) {
        return;
      }

      const latex = ctx.textContent(node);
      ctx.replaceNode(node, renderMathML(latex, mathDisplay));
    },
  },
});
