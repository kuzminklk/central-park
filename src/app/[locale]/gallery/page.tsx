import type {Metadata} from 'next';
import {hasLocale} from 'next-intl';
import {getTranslations, setRequestLocale} from 'next-intl/server';
import {notFound} from 'next/navigation';
import {routing, type Locale} from '@/i18n/routing';
import {pageMetadata} from '@/lib/metadata';
import {getLocalizedGallery} from '@/content';
import GalleryGrid from '@/components/sections/GalleryGrid/GalleryGrid';
import shellStyles from '../page-shell.module.css';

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
		path: 'gallery',
		title: tSeo('galleryTitle'),
		description: tSeo('galleryDescription'),
	});
}

export default async function GalleryPage({params}: {params: Promise<{locale: string}>}) {
	const {locale: requested} = await params;
	if (!hasLocale(routing.locales, requested)) notFound();
	const locale = requested as Locale;
	setRequestLocale(locale);

	const [tGallery, tA11y] = await Promise.all([
		getTranslations({locale, namespace: 'gallery'}),
		getTranslations({locale, namespace: 'a11y'}),
	]);

	const items = getLocalizedGallery(locale);

	return (
		<>
			<section className={shellStyles.headerBand}>
				<div className={`container ${shellStyles.headerInner}`}>
					<p className="kicker">{tGallery('kicker')}</p>
					<h1 className={`display ${shellStyles.title}`}>{tGallery('title')}</h1>
					<p className={shellStyles.lead}>{tGallery('lead')}</p>
				</div>
			</section>

			<section className="section">
				<div className="container">
					<GalleryGrid
						items={items}
						filterLabel={tGallery('filterLabel')}
						filters={{
							all: tGallery('filters.all'),
							food: tGallery('filters.food'),
							interior: tGallery('filters.interior'),
							events: tGallery('filters.events'),
							travel: tGallery('filters.travel'),
							merch: tGallery('filters.merch'),
						}}
						openPostLabel={tGallery('openPost')}
						externalLabel={tA11y('externalLink')}
						lightboxLabel={tA11y('lightbox')}
						closeLabel={tA11y('closeLightbox')}
						prevLabel={tA11y('prevPhoto')}
						nextLabel={tA11y('nextPhoto')}
					/>
				</div>
			</section>
		</>
	);
}
