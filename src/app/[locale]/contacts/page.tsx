import type {Metadata} from 'next';
import {hasLocale} from 'next-intl';
import {getTranslations, setRequestLocale} from 'next-intl/server';
import {notFound} from 'next/navigation';
import {routing, type Locale} from '@/i18n/routing';
import {pageMetadata} from '@/lib/metadata';
import {getCafeInfo} from '@/content';
import {ArrowUpRight, Clock, Compass, Instagram, MapPin, Phone} from '@/components/ui/Icons';
import shellStyles from '../page-shell.module.css';
import styles from './contacts.module.css';

export async function generateMetadata({
	params,
}: {
	params: Promise<{locale: string}>;
}): Promise<Metadata> {
	const {locale: requested} = await params;
	if (!hasLocale(routing.locales, requested)) return {};
	const locale = requested as Locale;
	const tSeo = await getTranslations({locale, namespace: 'seo'});

	return pageMetadata({
		locale,
		path: 'contacts',
		title: tSeo('contactsTitle'),
		description: tSeo('contactsDescription'),
	});
}

export default async function ContactsPage({params}: {params: Promise<{locale: string}>}) {
	const {locale: requested} = await params;
	if (!hasLocale(routing.locales, requested)) notFound();
	const locale = requested as Locale;
	setRequestLocale(locale);

	const [tContacts, tCommon, tA11y] = await Promise.all([
		getTranslations({locale, namespace: 'contacts'}),
		getTranslations({locale, namespace: 'common'}),
		getTranslations({locale, namespace: 'a11y'}),
	]);

	const info = getCafeInfo(locale);

	return (
		<>
			<section className={shellStyles.headerBand}>
				<div className={`container ${shellStyles.headerInner}`}>
					<p className="kicker">{tContacts('kicker')}</p>
					<h1 className={`display ${shellStyles.title}`}>{tContacts('title')}</h1>
					<p className={shellStyles.lead}>{tContacts('lead')}</p>
				</div>
			</section>

			<section className="section">
				<div className="container">
					<div className={styles.grid}>
						<article className={styles.card}>
							<span className="label">{tContacts('hoursTitle')}</span>
							<h2 className={`display ${styles.cardTitle}`}>{tContacts('cafeCardTitle')}</h2>
							<p className={styles.cardDesc}>{tContacts('cafeCardDesc')}</p>
							<p className={`tabular ${styles.metaRow}`}>
								<Clock size={16} />
								<span>{info.hoursDisplay}</span>
							</p>
							<p className={`tabular ${styles.metaRow}`}>
								<Phone size={16} />
								<span>{info.phone}</span>
							</p>
							<p className={styles.subNote}>{info.seasonalHoursNote}</p>
							<div className={styles.cardAction}>
								<a
									href={info.phoneHref}
									className="btn btn--primary"
									aria-label={tCommon('phoneAria')}
								>
									<Phone size={16} />
									<span>{tCommon('bookTable')}</span>
								</a>
							</div>
						</article>

						<article className={styles.card}>
							<span className="label">{info.travelHoursDisplay}</span>
							<h2 className={`display ${styles.cardTitle}`}>{tContacts('travelCardTitle')}</h2>
							<p className={styles.cardDesc}>{tContacts('travelCardDesc')}</p>
							<p className={`tabular ${styles.metaRow}`}>
								<Phone size={16} />
								<span>{info.travelPhone}</span>
							</p>
							<div className={styles.cardAction}>
								<a
									href={info.travelPhoneHref}
									className="btn btn--secondary"
									aria-label={tCommon('travelPhoneAria')}
								>
									<Compass size={16} />
									<span>{tCommon('callTravel')}</span>
								</a>
							</div>
						</article>

						<article className={styles.card}>
							<span className="label">{tContacts('coordinatesLabel')}</span>
							<h2 className={`display ${styles.cardTitle}`}>{tContacts('locationTitle')}</h2>
							<address className={styles.address}>{info.addressFull}</address>
							<p className={`tabular ${styles.metaRow}`}>
								<MapPin size={16} />
								<span>{info.coordinatesLabel}</span>
							</p>
							<div className={styles.mapLinks}>
								<a
									href={info.yandexMaps}
									target="_blank"
									rel="noopener noreferrer"
									className="link-underline"
								>
									<span>{tCommon('openYandexMaps')}</span>
									<ArrowUpRight size={15} />
									<span className="visually-hidden"> ({tA11y('externalLink')})</span>
								</a>
								<a
									href={info.googleMaps}
									target="_blank"
									rel="noopener noreferrer"
									className="link-underline"
								>
									<span>{tCommon('openGoogleMaps')}</span>
									<ArrowUpRight size={15} />
									<span className="visually-hidden"> ({tA11y('externalLink')})</span>
								</a>
								<a
									href={info.osmUrl}
									target="_blank"
									rel="noopener noreferrer"
									className="link-underline"
								>
									<span>{tCommon('openOsm')}</span>
									<ArrowUpRight size={15} />
									<span className="visually-hidden"> ({tA11y('externalLink')})</span>
								</a>
							</div>
						</article>

						<article className={styles.card}>
							<span className="label">{info.instagramHandle}</span>
							<h2 className={`display ${styles.cardTitle}`}>{tContacts('instagramCardTitle')}</h2>
							<p className={styles.cardDesc}>{tContacts('instagramCardDesc')}</p>
							<div className={styles.cardAction}>
								<a
									href={info.instagram}
									target="_blank"
									rel="noopener noreferrer"
									className="btn btn--secondary"
								>
									<Instagram size={16} />
									<span>{tCommon('openInstagram')}</span>
									<span className="visually-hidden"> ({tA11y('externalLink')})</span>
								</a>
							</div>
						</article>
					</div>

					<div className={styles.noteBand}>
						<h2 className={`display ${styles.noteTitle}`}>{tContacts('tableClothTitle')}</h2>
						<p className={styles.noteDesc}>{tContacts('tableClothDesc')}</p>
						<p className={styles.petBadge}>{tCommon('petFriendly')}</p>
					</div>
				</div>
			</section>
		</>
	);
}
