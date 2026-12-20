import type { CollectionEntry } from 'astro:content';
import { SITE_URL } from '../consts';

export type ResolveImageUrl = (
  relativePath: string,
) => Promise<string | undefined>;

// Keep extensions in sync with `import.meta.glob` in `src/pages/posts/[...id].md.ts`
const IMAGE_EXT_PATTERN = /\.(?:png|jpe?g|webp|avif|gif|svg)$/i;
// Matches top-level MDX imports; capture group 1 captures default import names for images
const IMPORT_PATTERN =
  /^import\s+(?:(?:([A-Za-z_$][\w$]*)|\{[\s\S]*?\}|[^\n]+?)\s+from\s+)?(['"])([^'"\n]+)\2;?[ \t]*\n?/gm;

// Matches Markdown link/image labels with escaped chars and up to one nested `[...]`
const MD_LABEL = String.raw`(?:\\.|[^[\]\n]|\[(?:\\.|[^[\]\n])*\])*`;
const MD_TITLE = String.raw`(\s+(?:"[^"]*"|'[^']*'))?`;
const RELATIVE_IMAGE_PATTERN = new RegExp(
  String.raw`!\[(${MD_LABEL})\]\((\.[^)\s]+)${MD_TITLE}\)`,
  'g',
);
const ROOT_RELATIVE_IMAGE_PATTERN = new RegExp(
  String.raw`!\[(${MD_LABEL})\]\((\/(?!\/)[^)\s]*)${MD_TITLE}\)`,
  'g',
);
const ROOT_RELATIVE_LINK_PATTERN = new RegExp(
  String.raw`(?<!!)\[(${MD_LABEL})\]\((\/(?!\/)[^)\s]*)${MD_TITLE}\)`,
  'g',
);

const dateFormatter = new Intl.DateTimeFormat('ja-JP', {
  timeZone: 'Asia/Tokyo',
  year: 'numeric',
  month: '2-digit',
  day: '2-digit',
});

function formatDate(date: Date): string {
  return dateFormatter.format(date).replaceAll('/', '-');
}

function normalizeSiteUrl(siteUrl: string): string {
  return siteUrl.endsWith('/') ? siteUrl : `${siteUrl}/`;
}

function formatPostScope(postId: string): string {
  return postId ? ` in post "${postId}"` : '';
}

interface Segment {
  type: 'code' | 'prose';
  content: string;
}

function splitFencedCodeBlocks(input: string): Segment[] {
  const segments: Segment[] = [];
  let buffer: string[] = [];
  let fenceChar: '`' | '~' | null = null;
  let fenceLen = 0;

  const flush = (type: 'code' | 'prose') => {
    if (buffer.length === 0) return;
    segments.push({ type, content: buffer.join('\n') });
    buffer = [];
  };

  for (const line of input.split('\n')) {
    if (fenceChar !== null) {
      buffer.push(line);
      const closeMatch = line.match(/^[ \t]*(`{3,}|~{3,})[ \t]*$/);
      if (
        closeMatch &&
        closeMatch[1][0] === fenceChar &&
        closeMatch[1].length >= fenceLen
      ) {
        flush('code');
        fenceChar = null;
        fenceLen = 0;
      }
      continue;
    }

    const openMatch = line.match(/^[ \t]*(`{3,}|~{3,})(.*)$/);
    if (openMatch && !(openMatch[1][0] === '`' && openMatch[2].includes('`'))) {
      flush('prose');
      fenceChar = openMatch[1][0] as '`' | '~';
      fenceLen = openMatch[1].length;
    }
    buffer.push(line);
  }

  flush(fenceChar !== null ? 'code' : 'prose');
  return segments;
}

function maskInlineCode(input: string) {
  const spans: string[] = [];
  // Match single-line inline code spans with exact matching backtick runs
  const masked = input.replace(
    /(?<![\\`])(`+)(?!`)([^\n]*?)(?<!`)\1(?!`)/g,
    (match) => {
      const idx = spans.length;
      spans.push(match);
      return `\uE000CODE_${idx}\uE001`;
    },
  );
  const restore = (text: string): string =>
    text.replace(
      /\uE000CODE_(\d+)\uE001/g,
      (_match, idx: string) => spans[Number(idx)] ?? '',
    );

  return { masked, restore };
}

async function replaceAsync(
  input: string,
  pattern: RegExp,
  replacer: (match: RegExpExecArray) => Promise<string>,
): Promise<string> {
  const matches = Array.from(input.matchAll(pattern));
  if (matches.length === 0) return input;

  const replacements = await Promise.all(matches.map(replacer));
  let result = '';
  let lastIndex = 0;
  for (let i = 0; i < matches.length; i++) {
    const match = matches[i];
    const index = match.index;
    result += input.slice(lastIndex, index) + replacements[i];
    lastIndex = index + match[0].length;
  }
  return result + input.slice(lastIndex);
}

async function mustResolveImage(
  relPath: string,
  resolveImageUrl: ResolveImageUrl,
  postId: string,
): Promise<string> {
  const resolved = await resolveImageUrl(relPath);
  if (!resolved) {
    throw new Error(
      `[markdown] Could not resolve image "${relPath}"${formatPostScope(postId)}`,
    );
  }
  return resolved;
}

async function replaceImageComponents(
  input: string,
  imageImports: Map<string, string>,
  resolveImageUrl: ResolveImageUrl,
  restore: (text: string) => string,
  postId: string,
): Promise<string> {
  const scope = formatPostScope(postId);
  return replaceAsync(input, /<Image\b([\s\S]*?)\/>/g, async (match) => {
    // Restore inline-code placeholders inside attributes (e.g. `alt={`...`}`)
    const attrs = restore(match[1]);
    const srcIdent = attrs.match(
      /\bsrc\s*=\s*\{\s*([A-Za-z_$][\w$]*)\s*\}/,
    )?.[1];
    if (!srcIdent) {
      throw new Error(
        `[markdown] Unsupported <Image> src attribute${scope}: ${restore(match[0])}`,
      );
    }

    const relPath = imageImports.get(srcIdent);
    if (!relPath) {
      throw new Error(
        `[markdown] Unresolved image import "${srcIdent}"${scope}`,
      );
    }

    const resolved = await mustResolveImage(relPath, resolveImageUrl, postId);
    const altMatch = attrs.match(
      /(?<![-\w])alt\s*=\s*(?:\{\s*)?(?:"([^"]*)"|'([^']*)'|`([^`]*)`)(?:\s*\})?/,
    );
    const rawAlt = altMatch?.slice(1).find((v) => v !== undefined) ?? '';
    return `![${rawAlt.replaceAll(']', '\\]')}](${resolved})`;
  });
}

async function transformProseSegment(
  input: string,
  imageImports: Map<string, string>,
  resolveImageUrl: ResolveImageUrl,
  siteUrl: string,
  postId: string,
): Promise<string> {
  const { masked, restore } = maskInlineCode(input);
  let text = masked;

  // Strip MDX comments
  text = text.replace(/\{\/\*[\s\S]*?\*\/\}/g, '');

  // Strip or replace custom MDX components
  text = text.replace(/<JwAki\s*\/>/g, '');
  text = text.replace(/<TeX\s*\/>/g, 'TeX');
  text = text.replace(/<LaTeX\s*\/>/g, 'LaTeX');
  text = text.replace(/<Color\b[^>]*\bvalue=(["'])([^"']+)\1[^>]*\/>/g, '`$2`');

  let prev: string;
  do {
    prev = text;
    text = text.replace(
      /<(Footnotesize|Sc|Sl)(?:\s+[^>]*)?>([\s\S]*?)<\/\1>/g,
      '$2',
    );
  } while (text !== prev);

  // Convert Astro <Image ... /> components
  text = await replaceImageComponents(
    text,
    imageImports,
    resolveImageUrl,
    restore,
    postId,
  );

  // Convert relative Markdown images ![alt](./...) to absolute URLs
  text = await replaceAsync(text, RELATIVE_IMAGE_PATTERN, async (match) => {
    const [, alt, relPath, titlePart] = match;
    const resolved = await mustResolveImage(relPath, resolveImageUrl, postId);
    return `![${alt}](${resolved}${titlePart ?? ''})`;
  });

  // Convert root-relative images before links so `[![alt](/img.png)](/post/)` resolves both
  text = text.replace(
    ROOT_RELATIVE_IMAGE_PATTERN,
    (_match, alt: string, href: string, titlePart: string | undefined) =>
      `![${alt}](${new URL(href, siteUrl).href}${titlePart ?? ''})`,
  );
  text = text.replace(
    ROOT_RELATIVE_LINK_PATTERN,
    (_match, label: string, href: string, titlePart: string | undefined) =>
      `[${label}](${new URL(href, siteUrl).href}${titlePart ?? ''})`,
  );

  return restore(text).replace(/\n{3,}/g, '\n\n');
}

export async function convertMdxBodyToMarkdown(
  body: string,
  resolveImageUrl: ResolveImageUrl,
  siteUrl: string = SITE_URL,
  postId: string = '',
): Promise<string> {
  const imageImports = new Map<string, string>();
  const segments = splitFencedCodeBlocks(body.replace(/\r\n?/g, '\n'));

  // Collect image imports and strip all MDX import lines outside code blocks
  const strippedSegments: Segment[] = segments.map((segment) => {
    if (segment.type === 'code') return segment;
    const content = segment.content.replace(
      IMPORT_PATTERN,
      (
        _match,
        ident: string | undefined,
        _quote: string | undefined,
        source: string | undefined,
      ) => {
        if (
          ident &&
          source &&
          source.startsWith('.') &&
          IMAGE_EXT_PATTERN.test(source)
        ) {
          imageImports.set(ident, source);
        }
        return '';
      },
    );
    return { type: 'prose', content };
  });

  const transformed = await Promise.all(
    strippedSegments.map((segment) =>
      segment.type === 'code'
        ? segment.content
        : transformProseSegment(
            segment.content,
            imageImports,
            resolveImageUrl,
            siteUrl,
            postId,
          ),
    ),
  );

  return transformed.join('\n').trim();
}

export async function formatPostMarkdown(
  post: CollectionEntry<'posts'>,
  resolveImageUrl: ResolveImageUrl,
  siteUrl: string = SITE_URL,
): Promise<string> {
  const normalizedSiteUrl = normalizeSiteUrl(siteUrl);
  const { title, description, publishedDate, updatedDate, tags } = post.data;
  const canonicalUrl = new URL(`posts/${post.id}/`, normalizedSiteUrl).href;
  const headingTitle = title.replace(/[\r\n]+/g, ' ');

  const frontmatterLines = [
    `title: ${JSON.stringify(title)}`,
    `description: ${JSON.stringify(description)}`,
    `publishedDate: ${formatDate(publishedDate)}`,
  ];
  if (updatedDate) {
    frontmatterLines.push(`updatedDate: ${formatDate(updatedDate)}`);
  }
  if (tags && tags.length > 0) {
    frontmatterLines.push('tags:');
    for (const tag of tags) {
      frontmatterLines.push(`  - ${JSON.stringify(tag.name)}`);
    }
  }
  frontmatterLines.push(`url: ${canonicalUrl}`);

  const body = await convertMdxBodyToMarkdown(
    post.body ?? '',
    resolveImageUrl,
    normalizedSiteUrl,
    post.id,
  );

  return `---\n${frontmatterLines.join('\n')}\n---\n\n# ${headingTitle}\n\n${body}\n`;
}
