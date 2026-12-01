import rss from '@astrojs/rss';
import { getCollection } from 'astro:content';
import { getPostParams } from '../utils/dates.ts';

export async function GET(context) {
  const allPosts = await getCollection('posts');

  const items = allPosts
    .sort((a, b) => String(b.data.date).localeCompare(String(a.data.date)))
    .map((entry) => {
      const { dateCode, slug } = getPostParams(entry.id);
      const link = new URL(`${dateCode}/${slug}/`, context.site).href;

      return {
        title: entry.data.title,
        pubDate: new Date(entry.data.date),
        link,
        // Use the raw markdown body as content (HTML rendering isn't available here)
        content: entry.body,
      };
    });

  return rss({
    title: 'luetkemj',
    description: 'Change Is Good',
    site: context.site,
    items,
  });
}
