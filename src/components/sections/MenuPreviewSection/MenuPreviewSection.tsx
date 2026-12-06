import Image from 'next/image';
import {Link} from '@/i18n/navigation';
import {ArrowRight} from '@/components/ui/Icons';
import styles from './MenuPreviewSection.module.css';

interface PreviewCard {
	readonly id: string;
	readonly title: string;
	readonly lead: string;
	readonly image: {
		src: string;
		width: number;
		height: number;
		alt: string;
	};
}

export default function MenuPreviewSection({
	kicker,
	title,
	subtitle,
	ctaLabel,
	cards,
}: {
	kicker: string;
	title: string;
	subtitle: string;
	ctaLabel: string;
	cards: readonly PreviewCard[];
}) {
	return (
		<section
			className={`section section--sage ${styles.section}`}
			aria-labelledby="menu-preview-title"
		>
			<div className="container">
				<div className={styles.layout}>
					<div className={styles.headingCol}>
						<p className="kicker">{kicker}</p>
						<h2 id="menu-preview-title" className={`display ${styles.title}`}>
							{title}
						</h2>
						<p className={styles.subtitle}>{subtitle}</p>
						<Link href="/menu" className="btn btn--primary">
							<span>{ctaLabel}</span>
							<ArrowRight size={16} />
						</Link>
					</div>

					<div className={styles.grid}>
						{cards.map((card, index) => (
							<Link
								key={card.id}
								href={`/menu?category=${card.id}`}
								className={`${styles.card} ${index === 0 ? styles.cardTall : ''}`}
							>
								<div className={styles.photoWrap}>
									<Image
										src={card.image.src}
										alt={card.image.alt}
										width={card.image.width}
										height={card.image.height}
										sizes="(max-width: 760px) 100vw, 420px"
										className={styles.photo}
									/>
								</div>
								<div className={styles.cardBody}>
									<h3 className={`display ${styles.cardTitle}`}>{card.title}</h3>
									<p className={styles.cardLead}>{card.lead}</p>
								</div>
							</Link>
						))}
					</div>
				</div>
			</div>
		</section>
	);
}
