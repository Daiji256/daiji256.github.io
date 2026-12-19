import { defineHastPlugin } from 'satteri';
import { SITE_URL } from '../consts';

const SITE_ORIGIN = new URL(SITE_URL).origin;

export const externalLinksPlugin = defineHastPlugin({
  name: 'external-links',
  element: {
    filter: ['a'],
    visit(node, ctx) {
      const href = node.properties?.href;
      if (typeof href !== 'string' || !/^https?:\/\//i.test(href)) return;
      try {
        if (new URL(href).origin === SITE_ORIGIN) return;
      } catch {
        return;
      }
      ctx.setProperty(node, 'target', '_blank');
      ctx.setProperty(node, 'rel', ['nofollow', 'noopener']);
    },
  },
});
