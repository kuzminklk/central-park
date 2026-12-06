import type {Locale} from '@/i18n/routing';

/**
 * Formats a Belarusian ruble amount cleanly per locale.
 */
export function formatByn(amount: number, locale: Locale): string {
	const value = Number.isInteger(amount) ? String(amount) : amount.toFixed(2).replace('.', ',');
	if (locale === 'en') {
		const enValue = Number.isInteger(amount) ? String(amount) : amount.toFixed(2);
		return `${enValue} BYN`;
	}
	return `${value} BYN`;
}

/**
 * Formats decimal coordinates as readable degrees string.
 */
export function formatCoordinates(lat: number, lng: number): string {
	const latStr = `${Math.abs(lat).toFixed(4)}° ${lat >= 0 ? 'N' : 'S'}`;
	const lngStr = `${Math.abs(lng).toFixed(4)}° ${lng >= 0 ? 'E' : 'W'}`;
	return `${latStr}, ${lngStr}`;
}
