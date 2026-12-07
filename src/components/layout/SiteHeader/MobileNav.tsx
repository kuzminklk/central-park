'use client';

import {useEffect, useRef, useState, useSyncExternalStore} from 'react';
import {createPortal} from 'react-dom';
import {Link, usePathname} from '@/i18n/navigation';
import LocaleSwitcher from '@/components/ui/LocaleSwitcher';
import {CloseIcon, MenuIcon, Phone} from '@/components/ui/Icons';
import styles from './MobileNav.module.css';

interface NavItem {
	readonly href: string;
	readonly label: string;
}

const emptySubscribe = () => () => {};

export default function MobileNav({
	items,
	openLabel,
	closeLabel,
	navLabel,
	languageLabel,
	bookLabel,
	phoneHref,
	phoneAria,
	hoursDisplay,
	addressDisplay,
}: {
	items: readonly NavItem[];
	openLabel: string;
	closeLabel: string;
	navLabel: string;
	languageLabel: string;
	bookLabel: string;
	phoneHref: string;
	phoneAria: string;
	hoursDisplay: string;
	addressDisplay: string;
}) {
	const pathname = usePathname();
	const [openForPath, setOpenForPath] = useState<string | null>(null);
	const open = openForPath === pathname;
	const mounted = useSyncExternalStore(
		emptySubscribe,
		() => true,
		() => false,
	);
	const triggerRef = useRef<HTMLButtonElement>(null);
	const closeRef = useRef<HTMLButtonElement>(null);

	useEffect(() => {
		if (!open) return;
		const root = document.documentElement;
		const body = document.body;
		const scrollY = window.scrollY;
		const openedLocationPath = window.location.pathname;

		const prevHtmlOverflow = root.style.overflow;
		const prevHtmlOverscroll = root.style.overscrollBehavior;
		const prevBodyOverflow = body.style.overflow;
		const prevBodyOverscroll = body.style.overscrollBehavior;
		const prevBodyPosition = body.style.position;
		const prevBodyTop = body.style.top;
		const prevBodyLeft = body.style.left;
		const prevBodyRight = body.style.right;
		const prevBodyWidth = body.style.width;

		root.style.overflow = 'hidden';
		root.style.overscrollBehavior = 'none';
		body.style.overflow = 'hidden';
		body.style.overscrollBehavior = 'none';
		body.style.position = 'fixed';
		body.style.top = `-${scrollY}px`;
		body.style.left = '0';
		body.style.right = '0';
		body.style.width = '100%';

		const frame = window.requestAnimationFrame(() => {
			closeRef.current?.focus();
		});

		const onKey = (event: KeyboardEvent) => {
			if (event.key === 'Escape') {
				setOpenForPath(null);
				triggerRef.current?.focus();
			}
		};
		window.addEventListener('keydown', onKey);
		return () => {
			window.cancelAnimationFrame(frame);
			root.style.overflow = prevHtmlOverflow;
			root.style.overscrollBehavior = prevHtmlOverscroll;
			body.style.overflow = prevBodyOverflow;
			body.style.overscrollBehavior = prevBodyOverscroll;
			body.style.position = prevBodyPosition;
			body.style.top = prevBodyTop;
			body.style.left = prevBodyLeft;
			body.style.right = prevBodyRight;
			body.style.width = prevBodyWidth;

			if (window.location.pathname === openedLocationPath) {
				const prevScrollBehavior = root.style.scrollBehavior;
				root.style.scrollBehavior = 'auto';
				window.scrollTo(0, scrollY);
				root.style.scrollBehavior = prevScrollBehavior;
			}
			window.removeEventListener('keydown', onKey);
		};
	}, [open]);

	const handleClose = () => {
		setOpenForPath(null);
		triggerRef.current?.focus();
	};

	return (
		<div className={styles.root}>
			<button
				ref={triggerRef}
				type="button"
				className={styles.trigger}
				aria-label={openLabel}
				aria-expanded={open}
				aria-controls="mobile-drawer"
				onClick={() => setOpenForPath(pathname)}
			>
				<MenuIcon size={22} />
			</button>

			{mounted
				? createPortal(
						<>
							<div
								aria-hidden="true"
								className={`${styles.backdrop} ${open ? styles.backdropOpen : ''}`}
							/>
							<div
								id="mobile-drawer"
								role="dialog"
								aria-modal="true"
								aria-label={navLabel}
								aria-hidden={!open}
								inert={!open}
								className={`${styles.drawer} ${open ? styles.drawerOpen : ''}`}
							>
								<div className={styles.drawerHeader}>
									<LocaleSwitcher ariaLabel={languageLabel} />
									<button
										ref={closeRef}
										type="button"
										className={styles.closeBtn}
										aria-label={closeLabel}
										onClick={handleClose}
									>
										<CloseIcon size={24} />
									</button>
								</div>

								<nav aria-label={navLabel} className={styles.drawerNav}>
									<ul className={styles.drawerList}>
										{items.map((item) => {
											const active = pathname === item.href;
											return (
												<li key={item.href}>
													<Link
														href={item.href}
														className={`${styles.drawerLink} ${active ? styles.active : ''}`}
														onClick={() => setOpenForPath(null)}
													>
														{item.label}
													</Link>
												</li>
											);
										})}
									</ul>
								</nav>

								<div className={styles.drawerFooter}>
									<p className={styles.meta}>{hoursDisplay}</p>
									<p className={styles.meta}>{addressDisplay}</p>
									<a
										href={phoneHref}
										className={`btn btn--primary ${styles.drawerCta}`}
										aria-label={phoneAria}
									>
										<Phone size={18} />
										<span>{bookLabel}</span>
									</a>
								</div>
							</div>
						</>,
						document.body,
					)
				: null}
		</div>
	);
}
