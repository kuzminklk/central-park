import type {Locale} from '@/i18n/routing';

export type Localized<T = string> = Record<Locale, T>;

export interface LocalImage {
	readonly src: string;
	readonly width: number;
	readonly height: number;
	readonly alt: Localized;
}

/**
 * Verified café, travel center, and city-events identity sourced from
 * `@central.park.volkovysk` on Instagram and OpenStreetMap (`way/1363535127`).
 */
export const cafe = {
	nameLocalized: {
		ru: 'Кафе «Централ Парк»',
		be: 'Кафэ «Цэнтрал Парк»',
		en: 'Central Park Café',
	} satisfies Localized,
	brandTitle: {
		ru: 'Централ Парк',
		be: 'Цэнтрал Парк',
		en: 'Central Park',
	} satisfies Localized,
	brandEyebrow: {
		ru: 'Волковыск · Городской парк',
		be: 'Ваўкавыск · Гарадскі парк',
		en: 'Volkovysk · City Park',
	} satisfies Localized,
	phone: '+375 33 917-44-49',
	phoneHref: 'tel:+375339174449',
	travelPhone: '+375 33 654-44-40',
	travelPhoneHref: 'tel:+375336544440',
	instagramHandle: '@central.park.volkovysk',
	instagram: 'https://www.instagram.com/central.park.volkovysk/',
	yandexMaps: 'https://yandex.by/maps/?pt=24.460322,53.163802&z=17&l=map',
	googleMaps: 'https://maps.google.com/?q=53.163802,24.460322',
	osmUrl: 'https://www.openstreetmap.org/way/1363535127',
	coordinates: {
		lat: 53.163802,
		lng: 24.460322,
	},
	openedYear: '2024',
	postalCode: '231896',
	city: {
		ru: 'Волковыск',
		be: 'Ваўкавыск',
		en: 'Volkovysk',
	} satisfies Localized,
	region: {
		ru: 'Гродненская область',
		be: 'Гродзенская вобласць',
		en: 'Grodno Region',
	} satisfies Localized,
	streetAddress: {
		ru: 'ул. Панковой, 24',
		be: 'вул. Панковай, 24',
		en: '24 Pankovoy St',
	} satisfies Localized,
	hours: {
		opens: '09:00',
		closes: '22:00',
		display: {
			ru: 'Ежедневно 09:00–22:00',
			be: 'Штодзень 09:00–22:00',
			en: 'Daily 09:00–22:00',
		} satisfies Localized,
		seasonalNote: {
			ru: 'В пятницу и субботу, а также в летний сезон — до 23:00',
			be: 'У пятніцу і суботу, а таксама ў летні сезон — да 23:00',
			en: 'Until 23:00 on Fridays, Saturdays, and during the summer season',
		} satisfies Localized,
	},
	travelHours: {
		display: {
			ru: 'Пн–Пт 10:00–18:00 · Viber / Telegram',
			be: 'Пн–Пт 10:00–18:00 · Viber / Telegram',
			en: 'Mon–Fri 10:00–18:00 · Viber / Telegram',
		} satisfies Localized,
	},
	address: {
		ru: 'ул. Панковой, 24, Волковыск',
		be: 'вул. Панковай, 24, Ваўкавыск',
		en: '24 Pankovoy St, Volkovysk',
	} satisfies Localized,
	addressFull: {
		ru: 'г. Волковыск, ул. Панковой, 24 (Городской парк)',
		be: 'г. Ваўкавыск, вул. Панковай, 24 (Гарадскі парк)',
		en: '24 Pankovoy St (City Park), Volkovysk, Belarus',
	} satisfies Localized,
} as const;
