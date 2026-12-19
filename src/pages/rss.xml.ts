import rss from '@astrojs/rss';
import type { APIContext } from 'astro';
import { getPosts } from '../utils/contents';
import { SITE_TITLE, SITE_DESCRIPTION, SITE_URL } from '../consts';

export async function GET(context: APIContext) {
  const posts = await getPosts();
  return rss({
    title: SITE_TITLE,
    description: SITE_DESCRIPTION,
    site: context.site ?? SITE_URL,
    customData: '<language>ja</language>',
    items: posts.map((post) => ({
      title: post.title,
      link: post.url,
      description: post.description,
      pubDate: post.publishedDate,
    })),
  });
}
