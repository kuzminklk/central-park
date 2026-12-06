import Image from 'next/image';
import {Link} from '@/i18n/navigation';
import {ArrowRight} from '@/components/ui/Icons';
import styles from './SpacesAndMomentsSection.module.css';

interface MomentPhoto {
	readonly id: string;
	readonly src: string;
	readonly width: number;
	readonly height: number;
	readonly alt: string;
	readonly caption: string;
}

export default function SpacesAndMomentsSection({
	kicker,
	title,
	ctaLabel,
	photos,
}: {
	kicker: string;
	title: string;
	ctaLabel: string;
	photos: readonly MomentPhoto[];
}) {
	return (
		<section
			className={`section section--cream ${styles.section}`}
			aria-labelledby="spaces-moments-title"
		>
			<div className="container">
				<div className={styles.header}>
					<div>
						<p className="kicker">{kicker}</p>
						<h2 id="spaces-moments-title" className={`display ${styles.title}`}>
							{title}
						</h2>
					</div>
					<Link href="/gallery" className="btn btn--secondary">
						<span>{ctaLabel}</span>
						<ArrowRight size={16} />
					</Link>
				</div>

				<div className={styles.grid}>
					{photos.map((photo) => (
						<figure key={photo.id} className={styles.card}>
							<div className={styles.frame}>
								<Image
									src={photo.src}
									alt={photo.alt}
									width={photo.width}
									height={photo.height}
									sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 25vw"
									className={styles.image}
								/>
							</div>
							<figcaption className={styles.caption}>{photo.caption}</figcaption>
						</figure>
					))}
				</div>
			</div>
		</section>
	);
}
