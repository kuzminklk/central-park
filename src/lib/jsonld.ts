import type {Locale} from '@/i18n/routing';
import {cafe} from '@/content/cafe';
import {site} from './site';

/**
 * Builds Schema.org `CafeOrCoffeeShop` structured data from verified café facts.
 */
export function buildCafeJsonLd(locale: Locale) {
	return {
		'@context': 'https://schema.org',
		'@type': 'CafeOrCoffeeShop',
		'@id': `${site.url}/#cafe`,
		name: cafe.nameLocalized[locale],
		url: `${site.url}/${locale}`,
		image: `${site.url}${site.ogImages[locale]}`,
		telephone: cafe.phone,
		servesCuisine: ['Coffee', 'Breakfast', 'Roman Pizza', 'Bakery', 'European'],
		address: {
			'@type': 'PostalAddress',
			streetAddress: cafe.streetAddress[locale],
			addressLocality: cafe.city[locale],
			addressRegion: cafe.region[locale],
			postalCode: cafe.postalCode,
			addressCountry: 'BY',
		},
		geo: {
			'@type': 'GeoCoordinates',
			latitude: cafe.coordinates.lat,
			longitude: cafe.coordinates.lng,
		},
		openingHoursSpecification: [
			{
				'@type': 'OpeningHoursSpecification',
				dayOfWeek: [
					'Monday',
					'Tuesday',
					'Wednesday',
					'Thursday',
					'Friday',
					'Saturday',
					'Sunday',
				],
				opens: cafe.hours.opens,
				closes: cafe.hours.closes,
			},
		],
		sameAs: [cafe.instagram, cafe.osmUrl],
	};
}
