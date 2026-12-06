import type {Locale} from '@/i18n/routing';

/** Deployment-level site metadata that is not user-facing copy. */
export const site = {
	url: process.env.NEXT_PUBLIC_SITE_URL ?? 'https://central-park-volkovysk.vercel.app',
	name: 'Central Park',
	/** Localized social cards generated from the brand lockup. */
	ogImages: {
		ru: '/og/og-ru.jpg',
		be: '/og/og-be.jpg',
		en: '/og/og-en.jpg',
	},
	ogImageWidth: 1200,
	ogImageHeight: 630,
	instagram: 'https://www.instagram.com/central.park.volkovysk/',
	/** Project credit links shown in the footer small print. */
	sourceCode: 'https://github.com/kuzminklk/central-park',
	authorUrl: 'https://kuzminklk.vercel.app/about',
	digitalBelarusBase: 'https://digital-belarus.vercel.app',
	digitalBelarusByLocale: {
		ru: 'https://digital-belarus.vercel.app/ru',
		be: 'https://digital-belarus.vercel.app/be',
		en: 'https://digital-belarus.vercel.app/en',
	} satisfies Record<Locale, string>,
} as const;
