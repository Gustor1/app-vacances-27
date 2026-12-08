// Lot ship 09: languages, dates and translation without the dictionaries. The app loads the
// dictionary of the language it shows with loadLanguage(); French, the source language, needs none.
import { isValidDate } from './lib.ts';
export const interfaceLanguages = [
  { id: 'fr', label: 'Français', dateLocale: 'fr-FR' },
  { id: 'en', label: 'English', dateLocale: 'en-GB' },
  { id: 'zh-CN', label: '中文（简体）', dateLocale: 'zh-CN' },
  { id: 'es', label: 'Español', dateLocale: 'es-ES' },
] as const;
export type Language = typeof interfaceLanguages[number]['id'];
export function localeFor(language: Language): string {
  return interfaceLanguages.find(option => option.id === language)!.dateLocale;
}
/** A civil date has no instant or device timezone. Preserve its day during localization. */
export function formatCivilDate(value: string, language: Language): string {
  if (!isValidDate(value)) return value;
  return new Intl.DateTimeFormat(localeFor(language), { timeZone: 'UTC', year: 'numeric', month: 'long', day: 'numeric' }).format(new Date(`${value}T00:00:00Z`));
}
export type Theme = 'system' | 'light' | 'dark';
export type TranslationValues = Record<string, string | number>;
export const PREFERENCES_KEY = 'a-l-est-preferences-v1';
export type Preferences = { language: Language; theme: Theme };
export const defaults: Preferences = { language: 'fr', theme: 'system' };

export function parsePreferences(raw: string | null): Preferences {
  try {
    const value: unknown = JSON.parse(raw || 'null');
    if (!value || typeof value !== 'object') return defaults;
    const item = value as Record<string, unknown>;
    return {
      language: interfaceLanguages.find(option => option.id === item.language)?.id ?? 'fr',
      theme: item.theme === 'dark' || item.theme === 'light' ? item.theme : 'system',
    };
  } catch { return defaults; }
}
type ForeignLanguage = Exclude<Language, 'fr'>;
const dictionaries: Partial<Record<ForeignLanguage, Record<string, string>>> = {};
const loaders: Record<ForeignLanguage, () => Promise<{ default: Record<string, string> }>> = {
  en: () => import('./locales/lang-en.ts'),
  'zh-CN': () => import('./locales/lang-zh.ts'),
  es: () => import('./locales/lang-es.ts'),
};
const loading = new Map<ForeignLanguage, Promise<void>>();
export function registerDictionary(language: ForeignLanguage, dictionary: Record<string, string>) { dictionaries[language] = dictionary; }
export function hasLanguage(language: Language): boolean { return language === 'fr' || !!dictionaries[language]; }
/** Loads one language once; a failed load (offline, missing chunk) can be retried later. */
export function loadLanguage(language: Language): Promise<void> {
  if (hasLanguage(language)) return Promise.resolve();
  const foreign = language as ForeignLanguage;
  let pending = loading.get(foreign);
  if (!pending) {
    pending = loaders[foreign]().then(module => registerDictionary(foreign, module.default)).finally(() => loading.delete(foreign));
    loading.set(foreign, pending);
  }
  return pending;
}
export function translate(text: string, language: Language, values: TranslationValues = {}): string {
  const selected = language === 'fr' ? undefined : dictionaries[language];
  const translated = selected && Object.hasOwn(selected, text) ? selected[text] : text;
  return translated.replace(/\{(\w+)\}/g, (match, key: string) => values[key] !== undefined ? String(values[key]) : match);
}
/** Capital on the first letter only: « Vendredi 2 avril 2027 », never « Vendredi 2 Avril 2027 ». */
export function upperFirst(text: string, locale: string): string { return text.charAt(0).toLocaleUpperCase(locale) + text.slice(1); }
const pluralRules = new Map<Language, Intl.PluralRules>();
/** Picks the French source form with the displayed language's own plural rules, then translates it:
 * « 0 activité » / « 1 activité » in French, "0 activities" / "1 activity" in English, one form in Chinese. */
export function translatePlural(count: number, one: string, other: string, language: Language, values: TranslationValues = {}): string {
  let rules = pluralRules.get(language);
  if (!rules) { rules = new Intl.PluralRules(localeFor(language)); pluralRules.set(language, rules); }
  return translate(rules.select(count) === 'one' ? one : other, language, { count, ...values });
}
