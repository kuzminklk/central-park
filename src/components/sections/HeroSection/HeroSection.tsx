import Image from 'next/image';
import {Link} from '@/i18n/navigation';
import {ArrowRight, Phone} from '@/components/ui/Icons';
import styles from './HeroSection.module.css';

export default function HeroSection({
	eyebrow,
	titleLine1,
	titleEmphasis,
	lead,
	bookLabel,
	phoneHref,
	phoneAria,
	menuLabel,
	cardLabel,
	cardPlace,
	cardHours,
	stampTop,
	stampBottom,
	imageAlt,
}: {
	eyebrow: string;
	titleLine1: string;
	titleEmphasis: string;
	lead: string;
	bookLabel: string;
	phoneHref: string;
	phoneAria: string;
	menuLabel: string;
	cardLabel: string;
	cardPlace: string;
	cardHours: string;
	stampTop: string;
	stampBottom: string;
	imageAlt: string;
}) {
	return (
		<section className={styles.hero} aria-labelledby="hero-title">
			<div className={styles.copy}>
				<p className="kicker">{eyebrow}</p>
				<h1 id="hero-title" className={`display ${styles.title}`}>
					{titleLine1}
					<br />
					<em>{titleEmphasis}</em>
				</h1>
				<p className={styles.lead}>{lead}</p>
				<div className={styles.actions}>
					<a href={phoneHref} className="btn btn--primary" aria-label={phoneAria}>
						<Phone size={16} />
						<span>{bookLabel}</span>
					</a>
					<Link href="/menu" className={`link-underline ${styles.secondaryLink}`}>
						<span>{menuLabel}</span>
						<ArrowRight size={16} />
					</Link>
				</div>
			</div>

			<div className={styles.visual}>
				<div className={styles.frame}>
					<Image
						src="/images/hero-cabin.jpg"
						alt={imageAlt}
						width={1200}
						height={1600}
						priority
						sizes="(max-width: 900px) 100vw, 50vw"
						className={styles.image}
					/>
				</div>

				<div className={styles.openCard}>
					<span className={styles.cardSmall}>{cardLabel}</span>
					<strong className={`display ${styles.cardStrong}`}>{cardPlace}</strong>
					<span className={`tabular ${styles.cardHours}`}>{cardHours}</span>
				</div>

				<div className={styles.stamp} aria-hidden="true">
					<span>{stampTop}</span>
					<span className={styles.stampStar}>✳</span>
					<span className="tabular">{stampBottom}</span>
				</div>
			</div>
		</section>
	);
}
