'use client';

import {useEffect} from 'react';
import {usePathname} from '@/i18n/navigation';

/**
 * Progressive below-the-fold reveal for section inner containers.
 *
 * Animates only inner `.container` wrappers inside strictly off-screen
 * sections so full-bleed section backgrounds and document layout never flash,
 * blink, or collapse after hydration.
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

		const revealTarget = (el: HTMLElement) => {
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
						revealTarget(target);
						observer.unobserve(target);
					}
				}
			},
			{threshold: 0, rootMargin: '0px 0px -16px 0px'},
		);

		const viewportCutoff = window.innerHeight + 80;
		sections.forEach((section, index) => {
			if (index === 0) return;
			const target = section.querySelector<HTMLElement>(':scope > .container');
			if (!target) return;
			const rect = section.getBoundingClientRect();
			if (rect.top >= viewportCutoff) {
				target.dataset.reveal = 'hidden';
				observed.push(target);
				observer.observe(target);
			}
		});

		return () => {
			observer.disconnect();
			for (const target of observed) {
				delete target.dataset.reveal;
			}
		};
	}, [pathname]);

	return null;
}
