import type {MetadataRoute} from 'next';
import {locales} from '@/i18n/routing';
import {site} from '@/lib/site';

const routes = ['', '/menu', '/travel-events', '/gallery', '/about', '/contacts'];

export default function sitemap(): MetadataRoute.Sitemap {
	const languagesFor = (route: string) =>
		Object.fromEntries([
			...locales.map((loc) => [loc, `${site.url}/${loc}${route}`]),
			['x-default', `${site.url}/ru${route}`],
		]);

	return locales.flatMap((locale) =>
		routes.map((route) => ({
			url: `${site.url}/${locale}${route}`,
			lastModified: new Date(),
			changeFrequency:
				route === '' || route === '/menu' || route === '/travel-events'
					? ('weekly' as const)
					: ('monthly' as const),
			priority: route === '' ? 1 : 0.8,
			alternates: {
				languages: languagesFor(route),
			},
		})),
	);
}
