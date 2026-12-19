import { markdownToHtml } from 'satteri';
import { adjustAkiPlugin } from '../markdown';

export function adjustText(text: string): string {
  const { html } = markdownToHtml(text, {
    features: {
      smartPunctuation: { quotes: true, dashes: false, ellipses: false },
    },
    hastPlugins: [adjustAkiPlugin],
  });
  return html
    .trim()
    .replace(/^<p(?:\s[^>]*)?>((?:(?!<\/p>)[\s\S])*)<\/p>$/, '$1')
    .trim();
}

export function stripBackticks(text: string): string {
  return text.replaceAll('`', '');
}
