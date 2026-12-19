import { getCollection } from 'astro:content';
import { type ContentSummary } from '../models/contentSummary';
import { ACTIVITIES } from '../activities';

let cachedPostsPromise: Promise<ContentSummary[]> | undefined;
let cachedAllContentsPromise: Promise<ContentSummary[]> | undefined;

export async function getPosts(): Promise<ContentSummary[]> {
  if (import.meta.env.PROD && cachedPostsPromise) {
    return cachedPostsPromise;
  }
  const promise = (async () =>
    (await getCollection('posts'))
      .map((post) => ({
        platform: null,
        title: post.data.title,
        description: post.data.description,
        publishedDate: post.data.publishedDate,
        tags: post.data.tags,
        url: `/posts/${post.id}/`,
      }))
      .sort((a, b) => b.publishedDate.getTime() - a.publishedDate.getTime()))();
  if (import.meta.env.PROD) {
    cachedPostsPromise = promise;
  }
  return promise;
}

export function getActivities(): ContentSummary[] {
  return ACTIVITIES.map((activity) => ({
    platform: activity.platform,
    title: activity.title,
    description: activity.description,
    publishedDate: new Date(activity.publishedDate),
    tags: activity.tags,
    url: activity.url,
  })).sort((a, b) => b.publishedDate.getTime() - a.publishedDate.getTime());
}

export async function getAllContents(): Promise<ContentSummary[]> {
  if (import.meta.env.PROD && cachedAllContentsPromise) {
    return cachedAllContentsPromise;
  }
  const promise = (async () => {
    const posts = await getPosts();
    const activities = getActivities();
    return [...posts, ...activities].sort(
      (a, b) => b.publishedDate.getTime() - a.publishedDate.getTime(),
    );
  })();
  if (import.meta.env.PROD) {
    cachedAllContentsPromise = promise;
  }
  return promise;
}
