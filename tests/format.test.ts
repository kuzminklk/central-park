import {describe, expect, it} from 'vitest';
import {formatByn, formatCoordinates} from '@/lib/format';
import {buildCafeJsonLd} from '@/lib/jsonld';
import {pageMetadata} from '@/lib/metadata';

describe('formatters and SEO helpers', () => {
	it('formats BYN amounts and coordinates per locale', () => {
		expect(formatByn(8, 'ru')).toBe('8 BYN');
		expect(formatByn(8.5, 'ru')).toBe('8,50 BYN');
		expect(formatByn(8.5, 'be')).toBe('8,50 BYN');
		expect(formatByn(8.5, 'en')).toBe('8.50 BYN');
		expect(formatCoordinates(53.163802, 24.460322)).toBe('53.1638° N, 24.4603° E');
	});

	it('builds valid CafeOrCoffeeShop JSON-LD with verified facts', () => {
		const ld = buildCafeJsonLd('ru');
		expect(ld['@type']).toBe('CafeOrCoffeeShop');
		expect(ld.telephone).toBe('+375 33 917-44-49');
		expect(ld.openingHoursSpecification[0].opens).toBe('09:00');
		expect(ld.openingHoursSpecification[0].closes).toBe('22:00');
		expect(ld.geo.latitude).toBeCloseTo(53.163802);
		expect(ld.geo.longitude).toBeCloseTo(24.460322);
	});

	it('builds canonical and hreflang alternates for all locales', () => {
		const meta = pageMetadata({
			locale: 'be',
			path: 'travel-events',
			title: 'Падарожжы і падзеі',
			description: 'Апісанне',
		});
		expect(meta.alternates?.canonical).toBe('/be/travel-events');
		expect(meta.alternates?.languages).toMatchObject({
			ru: '/ru/travel-events',
			be: '/be/travel-events',
			en: '/en/travel-events',
			'x-default': '/ru/travel-events',
		});
	});
});
