'use client';

import {useEffect} from 'react';
import {usePathname} from '@/i18n/navigation';

/**
 * Progressive below-the-fold reveal for top-level page sections.
 * Skips the first section to keep initial above-the-fold paint immediate,
 * and cleans up attributes on route change or reduced-motion preference.
 */
export default function SectionReveal() {
	const pathname = usePathname();

	useEffect(() => {
		if (typeof window === 'undefined' || typeof IntersectionObserver === 'undefined') {
			return;
		}
		if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
			return;
		}

		const sections = Array.from(document.querySelectorAll<HTMLElement>('main > section'));
		const observed: HTMLElement[] = [];

		const revealSection = (el: HTMLElement) => {
			if (el.dataset.reveal === 'visible') return;
			el.dataset.reveal = 'visible';
			const onEnd = () => {
				delete el.dataset.reveal;
			};
			el.addEventListener('transitionend', onEnd, {once: true});
		};

		const observer = new IntersectionObserver(
			(entries) => {
				for (const entry of entries) {
					const target = entry.target as HTMLElement;
					if (entry.isIntersecting || entry.boundingClientRect.top < window.innerHeight) {
						revealSection(target);
						observer.unobserve(target);
					}
				}
			},
			{threshold: 0, rootMargin: '0px 0px -24px 0px'},
		);

		const viewportCutoff = window.innerHeight * 0.96;
		sections.forEach((section, index) => {
			if (index === 0) return;
			const rect = section.getBoundingClientRect();
			if (rect.top > viewportCutoff) {
				section.dataset.reveal = 'hidden';
				observed.push(section);
				observer.observe(section);
			}
		});

		return () => {
			observer.disconnect();
			for (const section of observed) {
				delete section.dataset.reveal;
			}
		};
	}, [pathname]);

	return null;
}
