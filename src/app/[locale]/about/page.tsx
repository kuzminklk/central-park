import type {Metadata} from 'next';
import Image from 'next/image';
import {hasLocale} from 'next-intl';
import {getTranslations, setRequestLocale} from 'next-intl/server';
import {notFound} from 'next/navigation';
import {routing, type Locale} from '@/i18n/routing';
import {pageMetadata} from '@/lib/metadata';
import {getLocalizedSpaces} from '@/content';
import shellStyles from '../page-shell.module.css';
import styles from './about.module.css';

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
		path: 'about',
		title: tSeo('aboutTitle'),
		description: tSeo('aboutDescription'),
	});
}

export default async function AboutPage({params}: {params: Promise<{locale: string}>}) {
	const {locale: requested} = await params;
	if (!hasLocale(routing.locales, requested)) notFound();
	const locale = requested as Locale;
	setRequestLocale(locale);

	const tAbout = await getTranslations({locale, namespace: 'about'});
	const spaces = getLocalizedSpaces(locale);

	return (
		<>
			<section className={shellStyles.headerBand}>
				<div className={`container ${shellStyles.headerInner}`}>
					<p className="kicker">{tAbout('kicker')}</p>
					<h1 className={`display ${shellStyles.title}`}>{tAbout('title')}</h1>
					<p className={shellStyles.lead}>{tAbout('lead')}</p>
				</div>
			</section>

			<section className="section" aria-labelledby="story-title">
				<div className={`container ${styles.storyGrid}`}>
					<div className={styles.storyFrame}>
						<Image
							src="/images/cabin-window.jpg"
							alt={spaces[0].image.alt}
							width={1200}
							height={1600}
							sizes="(max-width: 900px) 100vw, 480px"
							className={styles.storyImage}
						/>
					</div>

					<div className={styles.storyCopy}>
						<h2 id="story-title" className={`display ${styles.storyTitle}`}>
							{tAbout('storyTitle')}
						</h2>
						<p className={styles.paragraph}>{tAbout('storyParagraph1')}</p>
						<p className={styles.paragraph}>{tAbout('storyParagraph2')}</p>
						<p className={styles.note}>{tAbout('merchNote')}</p>
					</div>
				</div>
			</section>

			<section className="section section--cream" aria-labelledby="spaces-title">
				<div className="container">
					<div className={styles.spacesHead}>
						<p className="kicker">{tAbout('spacesKicker')}</p>
						<h2 id="spaces-title" className={`display ${styles.spacesTitle}`}>
							{tAbout('spacesTitle')}
						</h2>
					</div>

					<div className={styles.spacesGrid}>
						{spaces.map((space) => (
							<article key={space.id} className={styles.spaceCard}>
								<div className={styles.spaceFrame}>
									<Image
										src={space.image.src}
										alt={space.image.alt}
										width={space.image.width}
										height={space.image.height}
										sizes="(max-width: 720px) 100vw, 540px"
										className={styles.spaceImage}
									/>
								</div>
								<div className={styles.spaceBody}>
									<span className="label">{space.badge}</span>
									<h3 className={`display ${styles.spaceTitle}`}>{space.title}</h3>
									<p className={styles.spaceDesc}>{space.description}</p>
								</div>
							</article>
						))}
					</div>
				</div>
			</section>
		</>
	);
}
