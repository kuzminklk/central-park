import Image from 'next/image';
import {Link} from '@/i18n/navigation';
import {ArrowRight} from '@/components/ui/Icons';
import styles from './TravelEventsSpotlight.module.css';

interface RoutePreview {
	readonly id: string;
	readonly title: string;
	readonly route: string;
	readonly duration: string;
	readonly priceLabel?: string;
}

interface EventPreview {
	readonly id: string;
	readonly title: string;
	readonly scheduleNote: string;
	readonly priceLabel?: string;
}

export default function TravelEventsSpotlight({
	kicker,
	title,
	lead,
	routes,
	events,
	certificateBadge,
	certificateTitle,
	certificateDesc,
	ctaLabel,
	travelImageAlt,
	eventsImageAlt,
}: {
	kicker: string;
	title: string;
	lead: string;
	routes: readonly RoutePreview[];
	events: readonly EventPreview[];
	certificateBadge: string;
	certificateTitle: string;
	certificateDesc: string;
	ctaLabel: string;
	travelImageAlt: string;
	eventsImageAlt: string;
}) {
	return (
		<section
			className={`section ${styles.section}`}
			aria-labelledby="travel-events-spotlight-title"
		>
			<div className="container">
				<div className={styles.header}>
					<p className="kicker">{kicker}</p>
					<h2 id="travel-events-spotlight-title" className={`display ${styles.title}`}>
						{title}
					</h2>
					<p className={styles.lead}>{lead}</p>
				</div>

				<div className={styles.grid}>
					<div className={styles.panel}>
						<div className={styles.thumbWrap}>
							<Image
								src="/images/kayaking-river.jpg"
								alt={travelImageAlt}
								width={1200}
								height={1600}
								sizes="(max-width: 900px) 100vw, 480px"
								className={styles.thumb}
							/>
						</div>
						<ul className={styles.list}>
							{routes.map((route) => (
								<li key={route.id} className={styles.item}>
									<div>
										<h3 className={`display ${styles.itemTitle}`}>{route.title}</h3>
										<p className={styles.itemMeta}>
											{route.route} · {route.duration}
										</p>
									</div>
									{route.priceLabel ? (
										<span className={`tabular ${styles.price}`}>{route.priceLabel}</span>
									) : null}
								</li>
							))}
						</ul>
					</div>

					<div className={styles.panel}>
						<div className={styles.thumbWrap}>
							<Image
								src="/images/literary-salon.jpg"
								alt={eventsImageAlt}
								width={1229}
								height={1600}
								sizes="(max-width: 900px) 100vw, 480px"
								className={styles.thumb}
							/>
						</div>
						<ul className={styles.list}>
							{events.map((ev) => (
								<li key={ev.id} className={styles.item}>
									<div>
										<h3 className={`display ${styles.itemTitle}`}>{ev.title}</h3>
										<p className={styles.itemMeta}>{ev.scheduleNote}</p>
									</div>
									{ev.priceLabel ? (
										<span className={`tabular ${styles.price}`}>{ev.priceLabel}</span>
									) : null}
								</li>
							))}
						</ul>
					</div>
				</div>

				<div className={styles.certificate}>
					<div className={styles.certificateCopy}>
						<span className={styles.certBadge}>{certificateBadge}</span>
						<h3 className={`display ${styles.certTitle}`}>{certificateTitle}</h3>
						<p className={styles.certDesc}>{certificateDesc}</p>
					</div>
					<Link href="/travel-events" className="btn btn--lime">
						<span>{ctaLabel}</span>
						<ArrowRight size={16} />
					</Link>
				</div>
			</div>
		</section>
	);
}
