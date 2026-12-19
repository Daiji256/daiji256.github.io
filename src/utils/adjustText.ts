import { markdownToHtml } from 'satteri';
import { adjustAkiPlugin } from '../markdown';

export function adjustText(text: string): string {
  const { html } = markdownToHtml(text, {
    features: {
      smartPunctuation: { quotes: true, dashes: false, ellipses: false },
    },
    hastPlugins: [adjustAkiPlugin],
  });
  return html.replace(/<\/?p>/g, '').trim();
}
