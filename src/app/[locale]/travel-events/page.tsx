import type {Metadata} from 'next';
import Image from 'next/image';
import {hasLocale} from 'next-intl';
import {getTranslations, setRequestLocale} from 'next-intl/server';
import {notFound} from 'next/navigation';
import {routing, type Locale} from '@/i18n/routing';
import {pageMetadata} from '@/lib/metadata';
import {getCafeInfo, getLocalizedTravelAndEvents} from '@/content';
import {Compass, Instagram} from '@/components/ui/Icons';
import shellStyles from '../page-shell.module.css';
import styles from './travel-events.module.css';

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
		path: 'travel-events',
		title: tSeo('travelEventsTitle'),
		description: tSeo('travelEventsDescription'),
	});
}

export default async function TravelEventsPage({params}: {params: Promise<{locale: string}>}) {
	const {locale: requested} = await params;
	if (!hasLocale(routing.locales, requested)) notFound();
	const locale = requested as Locale;
	setRequestLocale(locale);

	const [tPage, tCommon, tA11y] = await Promise.all([
		getTranslations({locale, namespace: 'travelEvents'}),
		getTranslations({locale, namespace: 'common'}),
		getTranslations({locale, namespace: 'a11y'}),
	]);

	const info = getCafeInfo(locale);
	const {routes, events} = getLocalizedTravelAndEvents(locale);

	return (
		<>
			<section className={shellStyles.headerBand}>
				<div className={`container ${shellStyles.headerInner}`}>
					<p className="kicker">{tPage('kicker')}</p>
					<h1 className={`display ${shellStyles.title}`}>{tPage('title')}</h1>
					<p className={shellStyles.lead}>{tPage('lead')}</p>
				</div>
			</section>

			<section className="section" aria-labelledby="travel-section-title">
				<div className="container">
					<div className={styles.sectionHead}>
						<p className="kicker">{tPage('travelKicker')}</p>
						<h2 id="travel-section-title" className={`display ${styles.sectionTitle}`}>
							{tPage('travelTitle')}
						</h2>
						<p className={styles.sectionLead}>{tPage('travelLead')}</p>
					</div>

					<div className={styles.grid}>
						{routes.map((route) => (
							<article key={route.id} className={styles.card}>
								{route.image ? (
									<div className={styles.frame}>
										<Image
											src={route.image.src}
											alt={route.image.alt}
											width={route.image.width}
											height={route.image.height}
											sizes="(max-width: 720px) 100vw, 420px"
											className={styles.image}
										/>
									</div>
								) : null}
								<div className={styles.body}>
									<div className={styles.topRow}>
										<span className="label">{route.duration}</span>
										{route.priceLabel ? (
											<span className={`tabular ${styles.price}`}>{route.priceLabel}</span>
										) : null}
									</div>
									<h3 className={`display ${styles.cardTitle}`}>{route.title}</h3>
									<p className={styles.routeLine}>{route.route}</p>
									<p className={styles.cardDesc}>{route.description}</p>
								</div>
							</article>
						))}
					</div>

					<div className={styles.callout}>
						<div className={styles.calloutCopy}>
							<h3 className={`display ${styles.calloutTitle}`}>{tPage('internationalTitle')}</h3>
							<p className={styles.calloutDesc}>{tPage('internationalDesc')}</p>
						</div>
						<a
							href={info.travelPhoneHref}
							className="btn btn--primary"
							aria-label={tCommon('travelPhoneAria')}
						>
							<Compass size={17} />
							<span>
								{tPage('travelCta')} · {info.travelPhone}
							</span>
						</a>
					</div>
				</div>
			</section>

			<section
				id="events"
				className="section section--cream"
				aria-labelledby="events-section-title"
			>
				<div className="container">
					<div className={styles.sectionHead}>
						<p className="kicker">{tPage('eventsKicker')}</p>
						<h2 id="events-section-title" className={`display ${styles.sectionTitle}`}>
							{tPage('eventsTitle')}
						</h2>
						<p className={styles.sectionLead}>{tPage('eventsLead')}</p>
					</div>

					<div className={styles.grid}>
						{events.map((ev) => (
							<article key={ev.id} className={`${styles.card} ${styles.cardPaper}`}>
								{ev.image ? (
									<div className={styles.frame}>
										<Image
											src={ev.image.src}
											alt={ev.image.alt}
											width={ev.image.width}
											height={ev.image.height}
											sizes="(max-width: 720px) 100vw, 420px"
											className={styles.image}
										/>
									</div>
								) : null}
								<div className={styles.body}>
									<div className={styles.topRow}>
										<span className="label">{ev.scheduleNote}</span>
										{ev.priceLabel ? (
											<span className={`tabular ${styles.price}`}>{ev.priceLabel}</span>
										) : null}
									</div>
									<h3 className={`display ${styles.cardTitle}`}>{ev.title}</h3>
									<p className={styles.cardDesc}>{ev.description}</p>
								</div>
							</article>
						))}
					</div>
				</div>
			</section>

			<section className="section section--forest" aria-labelledby="certificate-section-title">
				<div className={`container ${styles.certBox}`}>
					<div className={styles.certCopy}>
						<p className="kicker">{tPage('certificateKicker')}</p>
						<h2 id="certificate-section-title" className={`display ${styles.sectionTitle}`}>
							{tPage('certificateTitle')}
						</h2>
						<p className={styles.certDesc}>{tPage('certificateDesc')}</p>
					</div>
					<a
						href={info.instagram}
						target="_blank"
						rel="noopener noreferrer"
						className="btn btn--primary"
					>
						<Instagram size={17} />
						<span>{tCommon('openInstagram')}</span>
						<span className="visually-hidden"> ({tA11y('externalLink')})</span>
					</a>
				</div>
			</section>
		</>
	);
}
