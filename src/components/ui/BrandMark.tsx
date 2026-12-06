import styles from './BrandMark.module.css';

export default function BrandMark({
	title,
	eyebrow,
	tone = 'auto',
}: {
	title: string;
	eyebrow: string;
	tone?: 'auto' | 'dark';
}) {
	return (
		<span className={`${styles.mark} ${tone === 'dark' ? styles.dark : ''}`}>
			<span className={styles.emblem} aria-hidden="true">
				<svg viewBox="0 0 44 44" className={styles.leaf}>
					<path d="M22 4c-6.8 6.4-12.1 13-12.1 21.4C9.9 33 15.2 39 22 39s12.1-6 12.1-13.6C34.1 17 28.8 10.4 22 4Z" />
					<path d="M22 11v23M22 22c-3.7-2.5-5.6-5.4-6.6-8.4M22 26c3.7-2.5 5.6-5.4 6.6-8.4" />
				</svg>
			</span>
			<span className={styles.text}>
				<span className={`display ${styles.title}`}>{title}</span>
				<span className={styles.eyebrow}>{eyebrow}</span>
			</span>
		</span>
	);
}
