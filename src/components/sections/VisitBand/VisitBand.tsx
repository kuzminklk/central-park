import Image from 'next/image';
import {Link} from '@/i18n/navigation';
import {ArrowRight, Compass, MapPin, Phone} from '@/components/ui/Icons';
import styles from './VisitBand.module.css';

export default function VisitBand({
	kicker,
	title,
	description,
	cafeLabel,
	phone,
	phoneHref,
	phoneAria,
	travelLabel,
	travelPhone,
	travelPhoneHref,
	travelPhoneAria,
	address,
	hours,
	contactsLabel,
	imageAlt,
}: {
	kicker: string;
	title: string;
	description: string;
	cafeLabel: string;
	phone: string;
	phoneHref: string;
	phoneAria: string;
	travelLabel: string;
	travelPhone: string;
	travelPhoneHref: string;
	travelPhoneAria: string;
	address: string;
	hours: string;
	contactsLabel: string;
	imageAlt: string;
}) {
	return (
		<section className={styles.band} aria-labelledby="visit-band-title">
			<div className={styles.media}>
				<Image
					src="/images/clothed-dinner.jpg"
					alt={imageAlt}
					width={1280}
					height={1600}
					sizes="(max-width: 900px) 100vw, 54vw"
					className={styles.image}
				/>
			</div>

			<div className={styles.panel}>
				<p className={styles.kicker}>{kicker}</p>
				<h2 id="visit-band-title" className={`display ${styles.title}`}>
					{title}
				</h2>
				<p className={styles.desc}>{description}</p>

				<div className={styles.actions}>
					<a href={phoneHref} className={styles.primaryBtn} aria-label={phoneAria}>
						<Phone size={16} />
						<span>
							{cafeLabel} · {phone}
						</span>
					</a>
					<a href={travelPhoneHref} className={styles.secondaryBtn} aria-label={travelPhoneAria}>
						<Compass size={16} />
						<span>
							{travelLabel} · {travelPhone}
						</span>
					</a>
				</div>

				<div className={styles.meta}>
					<p className={styles.metaLine}>
						<MapPin size={15} />
						<span>{address}</span>
					</p>
					<p className={`tabular ${styles.metaLine}`}>{hours}</p>
					<Link href="/contacts" className={`link-underline ${styles.contactsLink}`}>
						<span>{contactsLabel}</span>
						<ArrowRight size={15} />
					</Link>
				</div>
			</div>
		</section>
	);
}
