import {getLocale, getTranslations} from 'next-intl/server';
import {Link} from '@/i18n/navigation';
import type {Locale} from '@/i18n/routing';
import {getCafeInfo} from '@/content';
import {site} from '@/lib/site';
import BrandMark from '@/components/ui/BrandMark';
import {Compass, Instagram, MapPin, Phone} from '@/components/ui/Icons';
import styles from './SiteFooter.module.css';

/**
 * Deep park-ink footer presenting café and travel center contacts, verified
 * address & map links, localized navigation, and studio/author/source credits.
 */
export default async function SiteFooter() {
	const [tFooter, tNav, tCommon, tA11y, locale] = await Promise.all([
		getTranslations('footer'),
		getTranslations('nav'),
		getTranslations('common'),
		getTranslations('a11y'),
		getLocale(),
	]);

	const currentLocale = locale as Locale;
	const info = getCafeInfo(currentLocale);

	const navItems = [
		{href: '/', label: tNav('home')},
		{href: '/menu', label: tNav('menu')},
		{href: '/travel-events', label: tNav('travelEvents')},
		{href: '/gallery', label: tNav('gallery')},
		{href: '/about', label: tNav('about')},
		{href: '/contacts', label: tNav('contacts')},
	] as const;

	return (
		<footer className={`section--forest ${styles.footer}`}>
			<div className="container">
				<div className={styles.top}>
					<div className={styles.brandCol}>
						<Link href="/" className={styles.brand} aria-label={info.name}>
							<BrandMark title={info.brandTitle} eyebrow={info.brandEyebrow} tone="dark" />
						</Link>
						<p className={styles.about}>{tFooter('about')}</p>
					</div>

					<div className={styles.ctaCol}>
						<p className={`label ${styles.ctaNote}`}>{info.hoursDisplay}</p>
						<div className={styles.ctaRow}>
							<a
								href={info.phoneHref}
								className={`btn btn--primary ${styles.ctaButton}`}
								aria-label={tCommon('phoneAria')}
							>
								<Phone size={17} />
								<span>
									{tCommon('bookTable')} · {info.phone}
								</span>
							</a>
							<a
								href={info.travelPhoneHref}
								className={`btn btn--secondary ${styles.ctaButton}`}
								aria-label={tCommon('travelPhoneAria')}
							>
								<Compass size={17} />
								<span>{info.travelPhone}</span>
							</a>
						</div>
					</div>
				</div>

				<div className={styles.grid}>
					<nav className={styles.column} aria-label={tFooter('navLabel')}>
						<h2 className={`kicker kicker--plain ${styles.columnTitle}`}>{tFooter('navLabel')}</h2>
						<ul className={styles.navList}>
							{navItems.map((item) => (
								<li key={item.href}>
									<Link href={item.href} className={`link-underline ${styles.navLink}`}>
										{item.label}
									</Link>
								</li>
							))}
						</ul>
					</nav>

					<div className={styles.column}>
						<h2 className={`kicker kicker--plain ${styles.columnTitle}`}>
							{tFooter('contactsLabel')}
						</h2>
						<dl className={styles.contactList}>
							<div className={styles.contactRow}>
								<dt className="label">{tFooter('addressLabel')}</dt>
								<dd className={styles.contactValue}>
									<address>{info.addressFull}</address>
								</dd>
							</div>
							<div className={styles.contactRow}>
								<dt className="label">{tFooter('hoursLabel')}</dt>
								<dd className={`${styles.contactValue} tabular`}>{info.hoursDisplay}</dd>
							</div>
							<div className={styles.contactRow}>
								<dt className="label">{tFooter('phoneLabel')}</dt>
								<dd className={styles.contactValue}>
									<a href={info.phoneHref} className={`tabular ${styles.inlineLink}`}>
										<Phone size={15} />
										<span>{info.phone}</span>
									</a>
								</dd>
							</div>
							<div className={styles.contactRow}>
								<dt className="label">{tFooter('travelLabel')}</dt>
								<dd className={styles.contactValue}>
									<a href={info.travelPhoneHref} className={`tabular ${styles.inlineLink}`}>
										<Compass size={15} />
										<span>{info.travelPhone}</span>
									</a>
								</dd>
							</div>
							<div className={styles.contactRow}>
								<dt className="label">{tFooter('instagramLabel')}</dt>
								<dd className={styles.contactValue}>
									<a
										href={info.instagram}
										className={styles.inlineLink}
										target="_blank"
										rel="noopener noreferrer"
									>
										<Instagram size={15} />
										<span>{info.instagramHandle}</span>
										<span className="visually-hidden"> ({tA11y('externalLink')})</span>
									</a>
								</dd>
							</div>
							<div className={styles.contactRow}>
								<dt className="label">{tFooter('mapsLabel')}</dt>
								<dd className={styles.contactValue}>
									<a
										href={info.yandexMaps}
										className={styles.inlineLink}
										target="_blank"
										rel="noopener noreferrer"
									>
										<MapPin size={15} />
										<span>{tCommon('openYandexMaps')}</span>
										<span className="visually-hidden"> ({tA11y('externalLink')})</span>
									</a>
								</dd>
							</div>
						</dl>
					</div>
				</div>

				<div className={styles.bottom}>
					<p>{tFooter('copyright')}</p>
					<p>{tFooter('legal')}</p>
				</div>

				<p className={styles.credit}>
					<span>{tFooter('creditProjectPrefix')} </span>
					<a
						href={site.digitalBelarusByLocale[currentLocale]}
						target="_blank"
						rel="noopener noreferrer"
					>
						{tFooter('creditProject')}
						<span className="visually-hidden"> ({tA11y('externalLink')})</span>
					</a>
					<span className={styles.creditSep} aria-hidden="true">
						·
					</span>
					<a href={site.authorUrl} target="_blank" rel="noopener noreferrer">
						{tFooter('creditAuthor')}
						<span className="visually-hidden"> ({tA11y('externalLink')})</span>
					</a>
					<span className={styles.creditSep} aria-hidden="true">
						·
					</span>
					<a href={site.sourceCode} target="_blank" rel="noopener noreferrer">
						{tFooter('creditSource')}
						<span className="visually-hidden"> ({tA11y('externalLink')})</span>
					</a>
				</p>
			</div>
		</footer>
	);
}
