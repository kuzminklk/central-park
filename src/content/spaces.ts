import type {LocalImage, Localized} from './cafe';

export interface CafeSpace {
	readonly id: string;
	readonly title: Localized;
	readonly description: Localized;
	readonly badge: Localized;
	readonly image: LocalImage;
}

export const cafeSpaces: readonly CafeSpace[] = [
	{
		id: 'cabin',
		title: {
			ru: 'Домик в парке',
			be: 'Домік у парку',
			en: 'The Park Cabin',
		},
		badge: {
			ru: 'Круглый год · с животными можно',
			be: 'Круглы год · з жывёламі можна',
			en: 'Year-round · pet-friendly',
		},
		description: {
			ru: 'Светлый зал среди деревьев городского парка: утренние завтраки, семейные обеды и нарядные ужины со скатертями по предзаказу.',
			be: 'Светлая зала сярод дрэў гарадскога парку: ранішнія сняданкі, сямейныя абеды і святочныя вячэры з абрусамі па перадзаказе.',
			en: 'A sunlit cabin tucked inside Volkovysk City Park for slow breakfasts, family lunches, and linen-dressed evening dinners.',
		},
		image: {
			src: '/images/hero-cabin.jpg',
			width: 1200,
			height: 1600,
			alt: {
				ru: 'Интерьер кафе Централ Парк в Городском парке Волковыска',
				be: 'Інтэр’ер кафэ Цэнтрал Парк у Гарадскім парку Ваўкавыска',
				en: 'Sunlit interior of Central Park Café in Volkovysk City Park',
			},
		},
	},
	{
		id: 'ben-terrace',
		title: {
			ru: 'Летняя веранда и уличная кухня «Бен»',
			be: 'Летняя веранда і вулічная кухня «Бэн»',
			en: 'Summer Terrace & Ben Street Kitchen',
		},
		badge: {
			ru: 'Тёплый сезон · гриль и музыка',
			be: 'Цёплы сезон · грыль і музыка',
			en: 'Warm season · grill & vinyl',
		},
		description: {
			ru: 'Наш уличный фудтрак «Бен» открывает лето в парке: рёбра на углях, смэш-бургеры, панини с собой и вечерние виниловые DJ-сеты.',
			be: 'Наш вулічны фудтрак «Бэн» адкрывае лета ў парку: рэбры на вуглях, смэш-бургеры, паніні з сабой і вячэрнія вінілавыя DJ-сэты.',
			en: 'Our outdoor street-food truck Ben anchors summer evenings with charcoal ribs, smash burgers, panini, and open-air vinyl sets.',
		},
		image: {
			src: '/images/ben-terrace.jpg',
			width: 1200,
			height: 1600,
			alt: {
				ru: 'Гости с римской пиццей на летней площадке возле фудтрака Бен',
				be: 'Госці з рымскай піцай на летняй пляцоўцы каля фудтрака Бэн',
				en: 'Guests enjoying Roman pizza on the outdoor terrace beside the Ben truck',
			},
		},
	},
	{
		id: 'travel-desk',
		title: {
			ru: 'Центр туризма Central Park',
			be: 'Цэнтр турызму Central Park',
			en: 'Central Park Travel Center',
		},
		badge: {
			ru: 'Пн–Пт 10:00–18:00 · +375 33 654-44-40',
			be: 'Пн–Пт 10:00–18:00 · +375 33 654-44-40',
			en: 'Mon–Fri 10:00–18:00 · +375 33 654-44-40',
		},
		description: {
			ru: 'Короткие авторские трипы из Волковыска по Беларуси, сплавы на байдарках, а также подбор туров в Турцию, ОАЭ, Грузию, на Шри-Ланку и Фукуок.',
			be: 'Кароткія аўтарскія трыпы з Ваўкавыска па Беларусі, сплавы на байдарках, а таксама падбор тураў у Турцыю, ААЭ, Грузію, на Шры-Ланку і Фукуок.',
			en: 'One-day cultural departures from Volkovysk across Belarus plus curated holiday packages to Turkey, UAE, Georgia, Sri Lanka, and Phu Quoc.',
		},
		image: {
			src: '/images/zhirovichi-trip.jpg',
			width: 1202,
			height: 1600,
			alt: {
				ru: 'Экскурсионный маршрут Централ Парк по Беларуси',
				be: 'Экскурсійны маршрут Цэнтрал Парк па Беларусі',
				en: 'Belarus heritage route organized by Central Park Travel Center',
			},
		},
	},
	{
		id: 'local-merch',
		title: {
			ru: 'Мерч от местных мастериц',
			be: 'Мерч ад мясцовых майстрыц',
			en: 'Local-Artisan Merch',
		},
		badge: {
			ru: 'Сделано вручную для гостей',
			be: 'Зроблена ўручную для гасцей',
			en: 'Handcrafted for guests',
		},
		description: {
			ru: 'Вязаные брелоки-бутики и скатерти из варёного хлопка 140 × 140 см с вышивкой, созданные местными рукодельницами специально для Централ Парк.',
			be: 'Вязаныя бірулькі-бутэрброды і абрусы з варанай бавоўны 140 × 140 см з вышыўкай, створаныя мясцовымі майстрыцамі спецыяльна для Цэнтрал Парк.',
			en: 'Handmade crochet sandwich keychains and 140 × 140 cm washed-cotton tablecloths crafted by local artisans for Central Park.',
		},
		image: {
			src: '/images/merch-keychains.jpg',
			width: 1200,
			height: 1600,
			alt: {
				ru: 'Вязаные брелоки-бутерброды от местных мастериц для Централ Парк',
				be: 'Вязаныя бірулькі-бутэрброды ад мясцовых майстрыц для Цэнтрал Парк',
				en: 'Handmade crochet sandwich keychains created by local artisans for Central Park',
			},
		},
	},
] as const;
