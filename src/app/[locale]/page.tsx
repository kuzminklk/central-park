import {hasLocale} from 'next-intl';
import {getTranslations, setRequestLocale} from 'next-intl/server';
import {notFound} from 'next/navigation';
import {routing, type Locale} from '@/i18n/routing';
import {
	getCafeInfo,
	getLocalizedGallery,
	getLocalizedMenu,
	getLocalizedTravelAndEvents,
} from '@/content';
import HeroSection from '@/components/sections/HeroSection/HeroSection';
import PillarsSection from '@/components/sections/PillarsSection/PillarsSection';
import MenuPreviewSection from '@/components/sections/MenuPreviewSection/MenuPreviewSection';
import TravelEventsSpotlight from '@/components/sections/TravelEventsSpotlight/TravelEventsSpotlight';
import SpacesAndMomentsSection from '@/components/sections/SpacesAndMomentsSection/SpacesAndMomentsSection';
import VisitBand from '@/components/sections/VisitBand/VisitBand';

export default async function HomePage({params}: {params: Promise<{locale: string}>}) {
	const {locale: requested} = await params;
	if (!hasLocale(routing.locales, requested)) notFound();
	const locale = requested as Locale;
	setRequestLocale(locale);

	const [tHome, tCommon] = await Promise.all([
		getTranslations({locale, namespace: 'home'}),
		getTranslations({locale, namespace: 'common'}),
	]);

	const info = getCafeInfo(locale);
	const {categories} = getLocalizedMenu(locale);
	const {routes, events} = getLocalizedTravelAndEvents(locale);
	const gallery = getLocalizedGallery(locale);

	const previewCategoryIds = new Set(['breakfasts', 'pizza', 'mains', 'coffee']);
	const previewCards = categories.filter((c) => previewCategoryIds.has(c.id));

	const featuredMoments = [gallery[0], gallery[8], gallery[11], gallery[16]].filter(Boolean);

	return (
		<>
			<HeroSection
				eyebrow={tHome('heroEyebrow')}
				titleLine1={tHome('heroTitleLine1')}
				titleEmphasis={tHome('heroTitleEmphasis')}
				lead={tHome('heroLead')}
				bookLabel={tCommon('bookTable')}
				phoneHref={info.phoneHref}
				phoneAria={tCommon('phoneAria')}
				menuLabel={tCommon('viewMenu')}
				cardLabel={tHome('heroCardLabel')}
				cardPlace={tHome('heroCardPlace')}
				cardHours={tHome('heroCardHours')}
				stampTop={tHome('heroStampTop')}
				stampBottom={tHome('heroStampBottom')}
				imageAlt={gallery[0].alt}
			/>

			<PillarsSection
				kicker={tHome('pillarsKicker')}
				title={tHome('pillarsTitle')}
				note={tHome('pillarsNote')}
				items={[
					{
						id: 'food',
						title: tHome('pillarFoodTitle'),
						description: tHome('pillarFoodDesc'),
						linkLabel: tHome('pillarFoodLink'),
						href: '/menu',
					},
					{
						id: 'travel',
						title: tHome('pillarTravelTitle'),
						description: tHome('pillarTravelDesc'),
						linkLabel: tHome('pillarTravelLink'),
						href: '/travel-events',
					},
					{
						id: 'events',
						title: tHome('pillarEventsTitle'),
						description: tHome('pillarEventsDesc'),
						linkLabel: tHome('pillarEventsLink'),
						href: '/travel-events#events',
					},
				]}
			/>

			<MenuPreviewSection
				kicker={tHome('menuKicker')}
				title={tHome('menuTitle')}
				subtitle={tHome('menuSubtitle')}
				ctaLabel={tCommon('viewMenu')}
				cards={previewCards}
			/>

			<TravelEventsSpotlight
				kicker={tHome('travelEventsKicker')}
				title={tHome('travelEventsTitle')}
				lead={tHome('travelEventsLead')}
				routes={routes.slice(0, 4)}
				events={events.slice(0, 4)}
				certificateBadge={tHome('certificateBadge')}
				certificateTitle={tHome('certificateTitle')}
				certificateDesc={tHome('certificateDesc')}
				ctaLabel={tCommon('viewTravelEvents')}
				travelImageAlt={routes[5]?.image?.alt ?? gallery[14].alt}
				eventsImageAlt={events[1]?.image?.alt ?? gallery[11].alt}
			/>

			<SpacesAndMomentsSection
				kicker={tHome('spacesKicker')}
				title={tHome('spacesTitle')}
				ctaLabel={tCommon('viewGallery')}
				photos={featuredMoments}
			/>

			<VisitBand
				kicker={tHome('visitKicker')}
				title={tHome('visitTitle')}
				description={tHome('visitDesc')}
				cafeLabel={tCommon('callCafe')}
				phone={info.phone}
				phoneHref={info.phoneHref}
				phoneAria={tCommon('phoneAria')}
				travelLabel={tCommon('callTravel')}
				travelPhone={info.travelPhone}
				travelPhoneHref={info.travelPhoneHref}
				travelPhoneAria={tCommon('travelPhoneAria')}
				address={info.addressFull}
				hours={info.hoursDisplay}
				contactsLabel={tCommon('clothNote')}
				imageAlt={gallery[13].alt}
			/>
		</>
	);
}
