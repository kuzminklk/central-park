import {afterEach, describe, expect, it} from 'vitest';
import {
	THEME_STORAGE_KEY,
	applyTheme,
	readClientTheme,
	resetMemoryThemeForTests,
	resolveTheme,
	syncDomTheme,
} from '@/components/theme/theme';

describe('theme resolution', () => {
	const originalWindow = globalThis.window;
	const originalDocument = globalThis.document;

	afterEach(() => {
		resetMemoryThemeForTests();
		Object.defineProperty(globalThis, 'window', {value: originalWindow, configurable: true});
		Object.defineProperty(globalThis, 'document', {value: originalDocument, configurable: true});
	});

	it('respects explicit stored light or dark choices', () => {
		expect(resolveTheme('light', true)).toBe('light');
		expect(resolveTheme('dark', false)).toBe('dark');
	});

	it('falls back to OS preference when storage is empty or invalid', () => {
		expect(resolveTheme(null, false)).toBe('light');
		expect(resolveTheme(null, true)).toBe('dark');
		expect(resolveTheme('invalid', true)).toBe('dark');
		expect(resolveTheme(undefined, false)).toBe('light');
	});

	it('preserves and restores dark theme after html reconciliation strips data-theme', () => {
		const store = new Map<string, string>();
		const root = {
			dataset: {} as Record<string, string | undefined>,
			style: {colorScheme: ''},
		};

		Object.defineProperty(globalThis, 'document', {
			value: {documentElement: root},
			configurable: true,
		});
		Object.defineProperty(globalThis, 'window', {
			value: {
				localStorage: {
					getItem: (key: string) => store.get(key) ?? null,
					setItem: (key: string, val: string) => {
						store.set(key, val);
					},
				},
				matchMedia: () => ({matches: false}),
				dispatchEvent: () => true,
			},
			configurable: true,
		});

		applyTheme('dark');
		expect(store.get(THEME_STORAGE_KEY)).toBe('dark');
		expect(root.dataset.theme).toBe('dark');

		// Simulate Next.js root layout reconciliation stripping data-theme & colorScheme on locale change
		delete root.dataset.theme;
		root.style.colorScheme = '';

		expect(readClientTheme()).toBe('dark');
		syncDomTheme(readClientTheme());
		expect(root.dataset.theme).toBe('dark');
		expect(root.style.colorScheme).toBe('dark');
	});

	it('keeps selected theme in memory when localStorage throws', () => {
		const root = {
			dataset: {} as Record<string, string | undefined>,
			style: {colorScheme: ''},
		};

		Object.defineProperty(globalThis, 'document', {
			value: {documentElement: root},
			configurable: true,
		});
		Object.defineProperty(globalThis, 'window', {
			value: {
				localStorage: {
					getItem: () => {
						throw new Error('storage blocked');
					},
					setItem: () => {
						throw new Error('storage blocked');
					},
				},
				matchMedia: () => ({matches: false}),
				dispatchEvent: () => true,
			},
			configurable: true,
		});

		applyTheme('dark');
		delete root.dataset.theme;
		root.style.colorScheme = '';

		expect(readClientTheme()).toBe('dark');
		syncDomTheme(readClientTheme());
		expect(root.dataset.theme).toBe('dark');
		expect(root.style.colorScheme).toBe('dark');
	});
});
