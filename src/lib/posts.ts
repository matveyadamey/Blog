import { getCollection, type CollectionEntry } from 'astro:content';
import { homePath, otherLocale, postLocale, postPath, postSlug, type Locale } from './i18n';

export type PostEntry = CollectionEntry<'posts'>;

export async function publishedPosts(locale: Locale): Promise<PostEntry[]> {
  const posts = await getCollection('posts');
  return posts
    .filter((p) => !p.data.draft && postLocale(p.id) === locale)
    .sort((a, b) => b.data.date.getTime() - a.data.date.getTime());
}

export async function pathsFor(locale: Locale) {
  const posts = (await publishedPosts(locale)).filter((p) => !p.data.href);
  const twins = new Set(
    (await publishedPosts(otherLocale(locale)))
      .filter((p) => !p.data.href)
      .map((p) => postSlug(p.id)),
  );
  const other = otherLocale(locale);

  return posts.map((post, i) => {
    const slug = postSlug(post.id);
    const translated = twins.has(slug) ? postPath(other, slug) : undefined;
    return {
      params: { id: slug },
      props: {
        post,
        newer: posts[i - 1] ?? null,
        older: posts[i + 1] ?? null,
        switchPath: translated ?? homePath(other),
        alternatePath: translated,
      },
    };
  });
}
