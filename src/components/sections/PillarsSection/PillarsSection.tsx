import {Link} from '@/i18n/navigation';
import {ArrowRight} from '@/components/ui/Icons';
import styles from './PillarsSection.module.css';

interface PillarItem {
	readonly id: string;
	readonly title: string;
	readonly description: string;
	readonly linkLabel: string;
	readonly href: string;
}

export default function PillarsSection({
	kicker,
	title,
	note,
	items,
}: {
	kicker: string;
	title: string;
	note: string;
	items: readonly PillarItem[];
}) {
	return (
		<section className={`section section--cream ${styles.section}`} aria-labelledby="pillars-title">
			<div className="container">
				<div className={styles.header}>
					<div className={styles.headingCol}>
						<p className="kicker">{kicker}</p>
						<h2 id="pillars-title" className={`display ${styles.title}`}>
							{title}
						</h2>
					</div>
					<p className={styles.note}>{note}</p>
				</div>

				<div className={styles.grid}>
					{items.map((item, idx) => (
						<article key={item.id} className={styles.card}>
							<span className={`tabular ${styles.index}`}>0{idx + 1}</span>
							<h3 className={`display ${styles.cardTitle}`}>{item.title}</h3>
							<p className={styles.cardDesc}>{item.description}</p>
							<Link href={item.href} className={`link-underline ${styles.cardLink}`}>
								<span>{item.linkLabel}</span>
								<ArrowRight size={15} />
							</Link>
						</article>
					))}
				</div>
			</div>
		</section>
	);
}
