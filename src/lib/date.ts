import type { Locale } from './i18n';

const MONTHS: Record<Locale, string[]> = {
  ru: ['ЯНВ', 'ФЕВ', 'МАР', 'АПР', 'МАЙ', 'ИЮН', 'ИЮЛ', 'АВГ', 'СЕН', 'ОКТ', 'НОЯ', 'ДЕК'],
  en: ['JAN', 'FEB', 'MAR', 'APR', 'MAY', 'JUN', 'JUL', 'AUG', 'SEP', 'OCT', 'NOV', 'DEC'],
};

/** «17 АВГ 2026» — UTC, чтобы дата из frontmatter не съезжала на сутки. */
export function formatDate(d: Date, locale: Locale = 'ru'): string {
  const months = MONTHS[locale];
  return `${d.getUTCDate()} ${months[d.getUTCMonth()]} ${d.getUTCFullYear()}`;
}
