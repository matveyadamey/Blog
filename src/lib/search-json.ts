import { publishedPosts } from './posts';
import { postSlug, type Locale } from './i18n';

export async function searchResponse(locale: Locale) {
  const posts = await publishedPosts(locale);
  const payload = posts.map((p) => ({
    id: postSlug(p.id),
    title: p.data.title,
    excerpt: p.data.excerpt ?? '',
    date: p.data.date.toISOString(),
    href: p.data.href ?? null,
  }));

  return new Response(JSON.stringify(payload), {
    headers: { 'Content-Type': 'application/json; charset=utf-8' },
  });
}
