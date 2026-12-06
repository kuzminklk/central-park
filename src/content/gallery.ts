import type {Localized} from './cafe';

export type GalleryCategory = 'food' | 'interior' | 'events' | 'travel' | 'merch';

export interface GalleryItem {
	readonly id: string;
	readonly category: GalleryCategory;
	readonly src: string;
	readonly width: number;
	readonly height: number;
	readonly alt: Localized;
	readonly caption: Localized;
	readonly postUrl: string;
	readonly dateLabel: string;
}

export const galleryItems: readonly GalleryItem[] = [
	{
		id: 'cabin-bright-room',
		category: 'interior',
		src: '/images/hero-cabin.jpg',
		width: 1200,
		height: 1600,
		alt: {
			ru: 'Зал кафе Централ Парк с панорамными окнами в парк',
			be: 'Зала кафэ Цэнтрал Парк з панарамнымі вокнамі ў парк',
			en: 'Bright dining room at Central Park Café overlooking the park',
		},
		caption: {
			ru: 'Уютный домик в Городском парке Волковыска',
			be: 'Утульны домік у Гарадскім парку Ваўкавыска',
			en: 'Our sunlit cabin inside Volkovysk City Park',
		},
		postUrl: 'https://www.instagram.com/p/DR9eybJiF7F/',
		dateLabel: '2025-12-07',
	},
	{
		id: 'pizza-spread',
		category: 'food',
		src: '/images/roman-pizza-spread.jpg',
		width: 1200,
		height: 1600,
		alt: {
			ru: 'Римские пиццы Централ Парк на крафтовой бумаге',
			be: 'Рымскія піцы Цэнтрал Парк на крафтавай паперы',
			en: 'Assorted Roman pizzas served on kraft paper',
		},
		caption: {
			ru: 'Римские пиццы с ростбифом, трюфельным тартаром и классикой',
			be: 'Рымскія піцы з ростбіфам, труфельным тартарам і класікай',
			en: 'Roman pizzas — roast beef marmalade, truffle tartare & classics',
		},
		postUrl: 'https://www.instagram.com/p/DW220kECJnk/',
		dateLabel: '2026-04-08',
	},
	{
		id: 'beef-medallion-plate',
		category: 'food',
		src: '/images/beef-medallion.jpg',
		width: 1240,
		height: 1600,
		alt: {
			ru: 'Медальон из говядины со спаржей и демиглассом',
			be: 'Медальён з ялавічыны са спаржай і дэмігласам',
			en: 'Beef tenderloin medallion with asparagus and demi-glace',
		},
		caption: {
			ru: 'Медальон из говяжьей вырезки со спаржей, беби-морковью и пюре',
			be: 'Медальён з ялавічнай выразкі са спаржай, бэбі-морквай і пюрэ',
			en: 'Beef medallion with asparagus, baby carrots, and potato purée',
		},
		postUrl: 'https://www.instagram.com/p/DQtXDqeiBHQ/',
		dateLabel: '2025-11-06',
	},
	{
		id: 'espresso-roses',
		category: 'interior',
		src: '/images/espresso-bar.jpg',
		width: 1200,
		height: 1600,
		alt: {
			ru: 'Кофемашина на барной стойке с красными розами',
			be: 'Кавамашына на барнай стойцы з чырвонымі ружамі',
			en: 'Espresso machine on tiled counter with red roses',
		},
		caption: {
			ru: 'Утренний эспрессо-бар и витрина выпечки',
			be: 'Ранішні эспрэса-бар і вітрына выпечкі',
			en: 'Morning espresso bar and pastry counter',
		},
		postUrl: 'https://www.instagram.com/p/DR9eybJiF7F/',
		dateLabel: '2025-12-07',
	},
	{
		id: 'brioche-morning',
		category: 'food',
		src: '/images/brioche-breakfast.jpg',
		width: 1280,
		height: 1600,
		alt: {
			ru: 'Сэндвич на бриоши с капучино и соком',
			be: 'Сэндвіч на брыёшы з капучына і сокам',
			en: 'Brioche sandwich paired with cappuccino and orange juice',
		},
		caption: {
			ru: 'Сэндвичи на свежей бриоши собственной пекарни',
			be: 'Сэндвічы на свежай брыёшы ўласнай пякарні',
			en: 'Big sandwiches baked on house bakery brioche',
		},
		postUrl: 'https://www.instagram.com/p/DJuNiysoEE3/',
		dateLabel: '2025-05-16',
	},
	{
		id: 'eggs-roastbeef-morning',
		category: 'food',
		src: '/images/eggs-roastbeef.jpg',
		width: 1240,
		height: 1600,
		alt: {
			ru: 'Глазунья из трёх яиц с ростбифом и перечным соусом',
			be: 'Яечня з трох яек з ростбіфам і перачным соусам',
			en: 'Three-egg fried eggs with roast beef and pepper sauce',
		},
		caption: {
			ru: 'Глазунья из трёх яиц с ростбифом и перечным соусом',
			be: 'Яечня з трох яек з ростбіфам і перачным соусам',
			en: 'High-protein breakfast: three eggs, roast beef, pepper sauce',
		},
		postUrl: 'https://www.instagram.com/p/DQtXDqeiBHQ/',
		dateLabel: '2025-11-06',
	},
	{
		id: 'summer-matcha-glass',
		category: 'food',
		src: '/images/summer-matcha.jpg',
		width: 1280,
		height: 1600,
		alt: {
			ru: 'Матча на апельсиновом соке и айс-матча на растительном молоке',
			be: 'Матча на апельсінавым соку і айс-матча на раслінным малацэ',
			en: 'Orange juice matcha and iced alternative-milk matcha',
		},
		caption: {
			ru: 'Матча на апельсиновом и айс-матча на альтернативном',
			be: 'Матча на апельсінавым і айс-матча на альтэрнатыўным',
			en: 'Sunlit orange matcha and iced plant-milk matcha',
		},
		postUrl: 'https://www.instagram.com/p/DIJbzoJoMKZ/',
		dateLabel: '2025-04-07',
	},
	{
		id: 'truffle-tartare-pizza',
		category: 'food',
		src: '/images/pizza-truffle-tartare.jpg',
		width: 1200,
		height: 1600,
		alt: {
			ru: 'Трюфельная римская пицца с говяжьим тартаром',
			be: 'Труфельная рымская піца з ялавічным тартарам',
			en: 'Truffle Roman pizza with beef tartare',
		},
		caption: {
			ru: 'Трюфельная пицца с тартаром из говядины',
			be: 'Труфельная піца з тартарам з ялавічыны',
			en: 'Signature truffle Roman pizza with beef tartare',
		},
		postUrl: 'https://www.instagram.com/p/DW220kECJnk/',
		dateLabel: '2026-04-08',
	},
	{
		id: 'ben-summer-terrace',
		category: 'interior',
		src: '/images/ben-terrace.jpg',
		width: 1200,
		height: 1600,
		alt: {
			ru: 'Гости на летней площадке возле фудтрака Бен',
			be: 'Госці на летняй пляцоўцы каля фудтрака Бэн',
			en: 'Guests dining outdoors beside the Ben street-food truck',
		},
		caption: {
			ru: 'Тёплые вечера на террасе рядом с фудтраком «Бен»',
			be: 'Цёплыя вечары на тэрасе побач з фудтракам «Бэн»',
			en: 'Summer evenings outdoors beside the Ben truck',
		},
		postUrl: 'https://www.instagram.com/p/DO5a4AKiHa5/',
		dateLabel: '2025-09-22',
	},
	{
		id: 'cabin-window-seat',
		category: 'interior',
		src: '/images/cabin-window.jpg',
		width: 1200,
		height: 1600,
		alt: {
			ru: 'Гостья у окна кафе с видом на Городской парк',
			be: 'Госця каля акна кафэ з выглядам на Гарадскі парк',
			en: 'Guest relaxing by the sunlit café window overlooking the park',
		},
		caption: {
			ru: 'Утренний свет и вид на аллеи парка из зала',
			be: 'Ранішняе святло і выгляд на алеі парку з залы',
			en: 'Morning window seats looking out over the park paths',
		},
		postUrl: 'https://www.instagram.com/p/DIWU7BMokhA/',
		dateLabel: '2025-04-12',
	},
	{
		id: 'bar-botanicals',
		category: 'interior',
		src: '/images/hero-bar.jpg',
		width: 1200,
		height: 1600,
		alt: {
			ru: 'Стойка бара, красные стулья и зелёные растения в интерьере',
			be: 'Стойка бара, чырвоныя крэслы і зялёныя расліны ў інтэр’еры',
			en: 'Bar counter, terracotta chairs, and indoor plants',
		},
		caption: {
			ru: 'Растения, керамическая плитка и живые разговоры',
			be: 'Расліны, керамічная плітка і жывыя размовы',
			en: 'Indoor botanicals, tiled bar, and unhurried mornings',
		},
		postUrl: 'https://www.instagram.com/p/DIk4lb2IGEF/',
		dateLabel: '2025-04-18',
	},
	{
		id: 'literary-salon-park',
		category: 'events',
		src: '/images/literary-salon.jpg',
		width: 1229,
		height: 1600,
		alt: {
			ru: 'Литературный салон за общим деревянным столом в парке',
			be: 'Літаратурны салон за агульным драўляным сталом у парку',
			en: 'Literary Salon gathered around a communal table under the trees',
		},
		caption: {
			ru: 'Литературный салон и «Меню поэтических смыслов» в парке',
			be: 'Літаратурны салон і «Меню паэтычных сэнсаў» у парку',
			en: 'Outdoor Literary Salon and poetry evening under the park canopy',
		},
		postUrl: 'https://www.instagram.com/p/Daz4rB9AiCY/',
		dateLabel: '2026-07-15',
	},
	{
		id: 'cinema-evening',
		category: 'events',
		src: '/images/cinema-night.jpg',
		width: 1200,
		height: 1600,
		alt: {
			ru: 'Вечерний кинопоказ со скатертями в Централ Парк',
			be: 'Вячэрні кінапаказ з абрусамі ў Цэнтрал Парк',
			en: 'Evening cinema gathering inside Central Park Café',
		},
		caption: {
			ru: 'Кино-вечера, дни рождения и нарядные круглые столы',
			be: 'Кінавечары, дні нараджэння і святочныя круглыя сталы',
			en: 'Cinema nights, anniversary evenings, and dressed round tables',
		},
		postUrl: 'https://www.instagram.com/p/DR4qW6LiJSd/',
		dateLabel: '2025-12-05',
	},
	{
		id: 'clothed-evening',
		category: 'events',
		src: '/images/clothed-dinner.jpg',
		width: 1280,
		height: 1600,
		alt: {
			ru: 'Романтический ужин за столиком в клетчатой скатерти',
			be: 'Рамантычная вячэра за столікам у клетчатым абрусе',
			en: 'Evening date table dressed with a pink gingham tablecloth',
		},
		caption: {
			ru: 'Нарядим ваш столик скатертью по предварительному заказу',
			be: 'Накрыем ваш столік абрусам па папярэдняй броні',
			en: 'We dress reserved tables with cotton tablecloths on request',
		},
		postUrl: 'https://www.instagram.com/p/DH_UncaIRP7/',
		dateLabel: '2025-04-03',
	},
	{
		id: 'zelvyanka-kayaks',
		category: 'travel',
		src: '/images/kayaking-river.jpg',
		width: 1200,
		height: 1600,
		alt: {
			ru: 'Сплав на байдарках по Зельвянке от Централ Парк',
			be: 'Сплаў на байдарках па Зальвянцы ад Цэнтрал Парк',
			en: 'Kayaking group on the Zelvyanka river organized by Central Park',
		},
		caption: {
			ru: 'Летние сплавы на байдарках по Зельвянке и Неману',
			be: 'Летнія сплавы на байдарках па Зальвянцы і Нёмане',
			en: 'Summer kayaking routes along the Zelvyanka and Neman rivers',
		},
		postUrl: 'https://www.instagram.com/p/DLt9PJMI1M5/',
		dateLabel: '2025-07-05',
	},
	{
		id: 'zhirovichi-heritage',
		category: 'travel',
		src: '/images/zhirovichi-trip.jpg',
		width: 1202,
		height: 1600,
		alt: {
			ru: 'Экскурсионный выезд из Волковыска в Жировичи',
			be: 'Экскурсійны выезд з Ваўкавыска ў Жыровічы',
			en: 'Heritage group trip from Volkovysk to Zhirovichi',
		},
		caption: {
			ru: 'Однодневные туры по Беларуси с выездом из Волковыска',
			be: 'Аднадзённыя туры па Беларусі з выездам з Ваўкавыска',
			en: 'One-day cultural excursions departing right from Volkovysk',
		},
		postUrl: 'https://www.instagram.com/p/DVIQ_W6iE-G/',
		dateLabel: '2026-02-24',
	},
	{
		id: 'artisan-keychains',
		category: 'merch',
		src: '/images/merch-keychains.jpg',
		width: 1200,
		height: 1600,
		alt: {
			ru: 'Вязаные брелоки-бутики от местных рукодельниц',
			be: 'Вязаныя бірулькі-бутэрброды ад мясцовых майстрыц',
			en: 'Handmade crochet sandwich keychains by local artisans',
		},
		caption: {
			ru: 'Вязаные брелоки-бутики ручной работы на полках кафе',
			be: 'Вязаныя бірулькі-бутэрброды ручной працы на паліцах кафэ',
			en: 'Handmade crochet sandwich keychains crafted by local makers',
		},
		postUrl: 'https://www.instagram.com/p/DJURde9IUs9/',
		dateLabel: '2025-05-06',
	},
	{
		id: 'cotton-tablecloths',
		category: 'merch',
		src: '/images/merch-tablecloths.jpg',
		width: 1200,
		height: 1600,
		alt: {
			ru: 'Скатерть из варёного хлопка с вышивкой cafe CENTRAL PARK',
			be: 'Абрус з варанай бавоўны з вышыўкай cafe CENTRAL PARK',
			en: 'Washed cotton tablecloth embroidered with cafe CENTRAL PARK',
		},
		caption: {
			ru: 'Скатерти из варёного хлопка 140 × 140 см с логотипом кафе',
			be: 'Абрусы з варанай бавоўны 140 × 140 см з лагатыпам кафэ',
			en: '140 × 140 cm washed-cotton gingham tablecloths with embroidered logo',
		},
		postUrl: 'https://www.instagram.com/p/DJURde9IUs9/',
		dateLabel: '2025-05-06',
	},
] as const;
