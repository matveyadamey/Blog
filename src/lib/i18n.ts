import { site } from '../site';

export const locales = ['ru', 'en'] as const;
export type Locale = (typeof locales)[number];

/** Строки интерфейса. Английская статья — `src/content/posts/en/<slug>.md`. */
export const copy = {
  ru: {
    ...site.ru,
    feed: 'Лента',
    updated: 'обновлено',
    search: 'Поиск',
    searchLabel: 'Поиск по постам',
    searchPlaceholder: 'Название или фрагмент статьи…',
    searchHint: 'Начните вводить запрос',
    searchEmpty: 'Ничего не найдено',
    minute: 'мин',
    demo: 'демо',
    allPosts: '← Все посты',
    nextPost: '↑ Следующий пост',
    prevPost: 'Предыдущий пост ↓',
    toc: 'Содержание',
    switchLabel: 'English',
    switchShort: 'EN',
  },
  en: {
    ...site.en,
    feed: 'Feed',
    updated: 'updated',
    search: 'Search',
    searchLabel: 'Search posts',
    searchPlaceholder: 'Title or a fragment of a post…',
    searchHint: 'Start typing',
    searchEmpty: 'Nothing found',
    minute: 'min',
    demo: 'demo',
    allPosts: '← All posts',
    nextPost: '↑ Next post',
    prevPost: 'Previous post ↓',
    toc: 'Contents',
    switchLabel: 'Русский',
    switchShort: 'RU',
  },
} as const;

export function otherLocale(locale: Locale): Locale {
  return locale === 'ru' ? 'en' : 'ru';
}

export function postLocale(id: string): Locale {
  return id === 'en' || id.startsWith('en/') ? 'en' : 'ru';
}

export function postSlug(id: string): string {
  return id.replace(/^en\//, '');
}

export function homePath(locale: Locale): string {
  return locale === 'en' ? '/en/' : '/';
}

export function postPath(locale: Locale, slug: string): string {
  return locale === 'en' ? `/en/posts/${slug}/` : `/posts/${slug}/`;
}

export function searchPath(locale: Locale): string {
  return locale === 'en' ? '/en/search.json' : '/search.json';
}

export function postCount(n: number, locale: Locale): string {
  if (locale === 'en') return n === 1 ? '1 post' : `${n} posts`;
  const mod10 = n % 10;
  const mod100 = n % 100;
  const word =
    mod10 === 1 && mod100 !== 11
      ? 'пост'
      : mod10 >= 2 && mod10 <= 4 && (mod100 < 12 || mod100 > 14)
        ? 'поста'
        : 'постов';
  return `${n} ${word}`;
}
