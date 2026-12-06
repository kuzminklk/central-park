import {Suspense} from 'react';
import type {Metadata} from 'next';
import {hasLocale} from 'next-intl';
import {getTranslations, setRequestLocale} from 'next-intl/server';
import {notFound} from 'next/navigation';
import {routing, type Locale} from '@/i18n/routing';
import {pageMetadata} from '@/lib/metadata';
import {getLocalizedMenu} from '@/content';
import type {MenuTag} from '@/content/menu';
import MenuExplorer from '@/components/sections/MenuExplorer/MenuExplorer';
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
		path: 'menu',
		title: tSeo('menuTitle'),
		description: tSeo('menuDescription'),
	});
}

export default async function MenuPage({params}: {params: Promise<{locale: string}>}) {
	const {locale: requested} = await params;
	if (!hasLocale(routing.locales, requested)) notFound();
	const locale = requested as Locale;
	setRequestLocale(locale);

	const tMenu = await getTranslations({locale, namespace: 'menu'});
	const {categories, items} = getLocalizedMenu(locale);

	const tagLabels: Record<MenuTag, string> = {
		signature: tMenu('tags.signature'),
		seasonal: tMenu('tags.seasonal'),
		bakery: tMenu('tags.bakery'),
		zeroProof: tMenu('tags.zeroProof'),
		altMilk: tMenu('tags.altMilk'),
		fitness: tMenu('tags.fitness'),
	};

	return (
		<>
			<section className={shellStyles.headerBand}>
				<div className={`container ${shellStyles.headerInner}`}>
					<p className="kicker">{tMenu('kicker')}</p>
					<h1 className={`display ${shellStyles.title}`}>{tMenu('title')}</h1>
					<p className={shellStyles.lead}>{tMenu('lead')}</p>
				</div>
			</section>

			<section className="section">
				<div className="container">
					<Suspense fallback={null}>
						<MenuExplorer
							categories={categories}
							items={items}
							filterLabel={tMenu('filterLabel')}
							allLabel={tMenu('allCategories')}
							emptyLabel={tMenu('empty')}
							waiterNote={tMenu('waiterNote')}
							tagLabels={tagLabels}
						/>
					</Suspense>
				</div>
			</section>
		</>
	);
}
