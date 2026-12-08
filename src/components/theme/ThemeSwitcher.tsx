'use client';

import {useEffect, useLayoutEffect, useSyncExternalStore} from 'react';
import {Moon, Sun} from '@/components/ui/Icons';
import {
	PREFERS_DARK_QUERY,
	THEME_EVENT,
	THEME_STORAGE_KEY,
	applyTheme,
	readClientTheme,
	syncDomTheme,
	type Theme,
} from './theme';
import styles from './ThemeSwitcher.module.css';

const useIsomorphicLayoutEffect = typeof window !== 'undefined' ? useLayoutEffect : useEffect;

function subscribe(callback: () => void) {
	if (typeof window === 'undefined') return () => {};
	const media = window.matchMedia?.(PREFERS_DARK_QUERY);
	const onStorage = (event: StorageEvent) => {
		if (event.key === THEME_STORAGE_KEY) {
			syncDomTheme(readClientTheme());
			callback();
		}
	};
	const onMediaChange = () => {
		syncDomTheme(readClientTheme());
		callback();
	};

	window.addEventListener(THEME_EVENT, callback);
	window.addEventListener('storage', onStorage);
	media?.addEventListener('change', onMediaChange);

	return () => {
		window.removeEventListener(THEME_EVENT, callback);
		window.removeEventListener('storage', onStorage);
		media?.removeEventListener('change', onMediaChange);
	};
}

const getServerSnapshot = (): Theme => 'light';

export default function ThemeSwitcher({
	toDarkLabel,
	toLightLabel,
}: {
	toDarkLabel: string;
	toLightLabel: string;
}) {
	const theme = useSyncExternalStore(subscribe, readClientTheme, getServerSnapshot);
	const isDark = theme === 'dark';
	const nextLabel = isDark ? toLightLabel : toDarkLabel;

	useIsomorphicLayoutEffect(() => {
		const root = document.documentElement;
		// Always sync from readClientTheme() rather than the render-time `theme`
		// snapshot: during initial hydration, useSyncExternalStore still holds the
		// server snapshot ('light'), which would otherwise flash light mode for a
		// frame before the client snapshot ('dark') commits.
		syncDomTheme(readClientTheme());

		if (typeof MutationObserver === 'undefined') return;
		const observer = new MutationObserver(() => {
			const authoritative = readClientTheme();
			if (root.dataset.theme !== authoritative || root.style.colorScheme !== authoritative) {
				syncDomTheme(authoritative);
			}
		});
		observer.observe(root, {
			attributes: true,
			attributeFilter: ['data-theme', 'lang', 'style'],
		});

		return () => observer.disconnect();
	}, [theme]);

	const handleToggle = () => {
		applyTheme(isDark ? 'light' : 'dark');
	};

	return (
		<button
			type="button"
			className={styles.button}
			onClick={handleToggle}
			aria-label={nextLabel}
			aria-pressed={isDark}
			title={nextLabel}
		>
			{isDark ? <Sun size={17} /> : <Moon size={17} />}
		</button>
	);
}
