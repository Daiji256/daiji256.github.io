import path from 'node:path';
import type { APIRoute, GetStaticPaths, ImageMetadata } from 'astro';
import { type CollectionEntry, getCollection } from 'astro:content';
import { getImage } from 'astro:assets';
import { SITE_URL } from '../../consts';
import { formatPostMarkdown } from '../../utils/markdown';

// Keep extensions in sync with `IMAGE_EXT_PATTERN` in `src/utils/markdown.ts`
const postImages = import.meta.glob<{ default: ImageMetadata }>(
  '/src/content/posts/**/*.{png,jpg,jpeg,webp,avif,gif,svg,PNG,JPG,JPEG,WEBP,AVIF,GIF,SVG}',
);

export const getStaticPaths: GetStaticPaths = async () => {
  const posts = await getCollection('posts');
  return posts.map((post) => ({
    params: { id: post.id },
    props: { post },
  }));
};

interface Props {
  post: CollectionEntry<'posts'>;
}

export const GET: APIRoute<Props> = async ({ props, site }) => {
  const { post } = props;
  const siteUrl = site?.href ?? SITE_URL;
  const postDir = post.filePath
    ? path.posix.dirname(post.filePath)
    : `src/content/posts/${post.id}`;

  const markdown = await formatPostMarkdown(
    post,
    async (relativePath: string) => {
      const resolvedPath = path.posix.normalize(
        path.posix.join(postDir, relativePath),
      );
      const loadImage = postImages[`/${resolvedPath}`];
      if (!loadImage) return undefined;

      const imageModule = await loadImage();
      const optimized = await getImage({ src: imageModule.default });
      return new URL(optimized.src, siteUrl).href;
    },
    siteUrl,
  );

  return new Response(markdown, {
    headers: {
      'Content-Type': 'text/markdown; charset=utf-8',
    },
  });
};
