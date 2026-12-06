import {defineRouting} from 'next-intl/routing';

export const locales = ['ru', 'be', 'en'] as const;
export type Locale = (typeof locales)[number];

export const defaultLocale: Locale = 'ru';

export const localeNames: Record<Locale, {short: string; native: string}> = {
	ru: {short: 'RU', native: 'Русский'},
	be: {short: 'BE', native: 'Беларуская'},
	en: {short: 'EN', native: 'English'},
};

export const routing = defineRouting({
	locales,
	defaultLocale,
	localePrefix: 'always',
	localeCookie: false,
});
