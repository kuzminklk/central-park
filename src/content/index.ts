import type {Locale} from '@/i18n/routing';
import {formatByn, formatCoordinates} from '@/lib/format';
import {cafe, type Localized} from './cafe';
import {galleryItems} from './gallery';
import {menuCategories, menuItems} from './menu';
import {cafeSpaces} from './spaces';
import {cityEvents, travelRoutes} from './travel-events';

export function pick<T>(localized: Localized<T>, locale: Locale): T {
	return localized[locale];
}

export function getCafeInfo(locale: Locale) {
	return {
		name: cafe.nameLocalized[locale],
		brandTitle: cafe.brandTitle[locale],
		brandEyebrow: cafe.brandEyebrow[locale],
		phone: cafe.phone,
		phoneHref: cafe.phoneHref,
		travelPhone: cafe.travelPhone,
		travelPhoneHref: cafe.travelPhoneHref,
		instagramHandle: cafe.instagramHandle,
		instagram: cafe.instagram,
		yandexMaps: cafe.yandexMaps,
		googleMaps: cafe.googleMaps,
		osmUrl: cafe.osmUrl,
		openedYear: cafe.openedYear,
		coordinates: cafe.coordinates,
		coordinatesLabel: formatCoordinates(cafe.coordinates.lat, cafe.coordinates.lng),
		hoursDisplay: cafe.hours.display[locale],
		seasonalHoursNote: cafe.hours.seasonalNote[locale],
		travelHoursDisplay: cafe.travelHours.display[locale],
		addressShort: cafe.address[locale],
		addressFull: cafe.addressFull[locale],
	};
}

export function getLocalizedMenu(locale: Locale) {
	const categories = menuCategories.map((category) => ({
		id: category.id,
		title: category.title[locale],
		lead: category.lead[locale],
		note: category.note?.[locale],
		image: {
			src: category.image.src,
			width: category.image.width,
			height: category.image.height,
			alt: category.image.alt[locale],
		},
	}));

	const items = menuItems.map((item) => ({
		id: item.id,
		category: item.category,
		name: item.name[locale],
		description: item.description[locale],
		tags: item.tags,
		priceLabel: item.priceByn !== undefined ? formatByn(item.priceByn, locale) : undefined,
		image: item.image
			? {
					src: item.image.src,
					width: item.image.width,
					height: item.image.height,
					alt: item.image.alt[locale],
				}
			: undefined,
	}));

	return {categories, items};
}

export function getLocalizedSpaces(locale: Locale) {
	return cafeSpaces.map((space) => ({
		id: space.id,
		title: space.title[locale],
		badge: space.badge[locale],
		description: space.description[locale],
		image: {
			src: space.image.src,
			width: space.image.width,
			height: space.image.height,
			alt: space.image.alt[locale],
		},
	}));
}

export function getLocalizedTravelAndEvents(locale: Locale) {
	const routes = travelRoutes.map((route) => ({
		id: route.id,
		title: route.title[locale],
		route: route.route[locale],
		description: route.description[locale],
		duration: route.duration[locale],
		priceLabel: route.priceByn !== undefined ? formatByn(route.priceByn, locale) : undefined,
		image: route.image
			? {
					src: route.image.src,
					width: route.image.width,
					height: route.image.height,
					alt: route.image.alt[locale],
				}
			: undefined,
	}));

	const events = cityEvents.map((ev) => ({
		id: ev.id,
		title: ev.title[locale],
		description: ev.description[locale],
		scheduleNote: ev.scheduleNote[locale],
		priceLabel: ev.priceByn !== undefined ? formatByn(ev.priceByn, locale) : undefined,
		image: ev.image
			? {
					src: ev.image.src,
					width: ev.image.width,
					height: ev.image.height,
					alt: ev.image.alt[locale],
				}
			: undefined,
	}));

	return {routes, events};
}

export function getLocalizedGallery(locale: Locale) {
	return galleryItems.map((item) => ({
		id: item.id,
		category: item.category,
		src: item.src,
		width: item.width,
		height: item.height,
		alt: item.alt[locale],
		caption: item.caption[locale],
		postUrl: item.postUrl,
		dateLabel: item.dateLabel,
	}));
}
