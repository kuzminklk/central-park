export type Theme = 'light' | 'dark';

export const THEME_STORAGE_KEY = 'cp-theme';
export const PREFERS_DARK_QUERY = '(prefers-color-scheme: dark)';
export const THEME_EVENT = 'cp-theme-change';

let memoryTheme: Theme | null = null;

/**
 * Resolve active theme from a stored user choice and OS colour preference.
 */
export function resolveTheme(stored: string | null | undefined, prefersDark: boolean): Theme {
	if (stored === 'light' || stored === 'dark') return stored;
	return prefersDark ? 'dark' : 'light';
}

/**
 * Synchronize `<html data-theme>` and `color-scheme` with the active theme
 * only when values differ, avoiding redundant attribute mutations.
 */
export function syncDomTheme(theme: Theme): void {
	if (typeof document === 'undefined') return;
	const root = document.documentElement;
	if (root.dataset.theme !== theme) {
		root.dataset.theme = theme;
	}
	if (root.style.colorScheme !== theme) {
		root.style.colorScheme = theme;
	}
}

/**
 * Read the authoritative client theme from `localStorage` (or in-memory
 * fallback if storage is unavailable) and OS colour preference.
 */
export function readClientTheme(): Theme {
	if (typeof document === 'undefined') return 'light';
	const prefersDark =
		typeof window !== 'undefined' && Boolean(window.matchMedia?.(PREFERS_DARK_QUERY).matches);

	try {
		const stored = window.localStorage.getItem(THEME_STORAGE_KEY);
		if (stored === 'light' || stored === 'dark') {
			memoryTheme = stored;
			return stored;
		}
		if (memoryTheme) return memoryTheme;
		return resolveTheme(stored, prefersDark);
	} catch {
		if (memoryTheme) return memoryTheme;
		const attr = document.documentElement.dataset.theme;
		if (attr === 'light' || attr === 'dark') return attr;
		return prefersDark ? 'dark' : 'light';
	}
}

/**
 * Apply and persist the selected theme across tabs/components without cookies.
 */
export function applyTheme(theme: Theme): void {
	memoryTheme = theme;
	if (typeof document === 'undefined') return;
	syncDomTheme(theme);
	try {
		window.localStorage.setItem(THEME_STORAGE_KEY, theme);
	} catch {
		// Storage may be disabled in private browsing; memory + attribute state still apply.
	}
	if (typeof window !== 'undefined') {
		window.dispatchEvent(new Event(THEME_EVENT));
	}
}

/**
 * Reset in-memory fallback state (for deterministic unit testing).
 */
export function resetMemoryThemeForTests(): void {
	memoryTheme = null;
}
