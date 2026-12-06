import type {LocalImage, Localized} from './cafe';

export interface TravelRoute {
	readonly id: string;
	readonly title: Localized;
	readonly route: Localized;
	readonly description: Localized;
	readonly priceByn?: number;
	readonly duration: Localized;
	readonly image?: LocalImage;
}

export interface CityEventFormat {
	readonly id: string;
	readonly title: Localized;
	readonly description: Localized;
	readonly priceByn?: number;
	readonly scheduleNote: Localized;
	readonly image?: LocalImage;
}

export const travelRoutes: readonly TravelRoute[] = [
	{
		id: 'minsk-kommunarka',
		title: {
			ru: 'Минск и фабрика «Коммунарка»',
			be: 'Мінск і фабрыка «Камунарка»',
			en: 'Minsk & Kommunarka Confectionery',
		},
		route: {
			ru: 'Волковыск → Минск → БелЭкспо',
			be: 'Ваўкавыск → Мінск → БелЭкспа',
			en: 'Volkovysk → Minsk → BelExpo',
		},
		description: {
			ru: 'Обзорная экскурсия по двум проспектам и Троицкому предместью, цеха «Коммунарки» с дегустацией и выставка «Моя Беларусь».',
			be: 'Аглядная экскурсія па двух праспектах і Траецкім прадмесці, цэхі «Камунаркі» з дэгустацыяй і выстава «Мая Беларусь».',
			en: 'Guided tour of Minsk’s avenues and Trinity Suburb, Kommunarka factory tasting, and the My Belarus exhibition.',
		},
		priceByn: 159,
		duration: {
			ru: '1 день · выезд из Волковыска',
			be: '1 дзень · выезд з Ваўкавыска',
			en: '1 day · from Volkovysk',
		},
	},
	{
		id: 'mir-nesvizh',
		title: {
			ru: 'Замковое кольцо: Мир и Несвиж',
			be: 'Замкавае кальцо: Мір і Нясвіж',
			en: 'Castle Ring: Mir & Nesvizh',
		},
		route: {
			ru: 'Волковыск → Мир → Несвиж → Жировичи',
			be: 'Ваўкавыск → Мір → Нясвіж → Жыровічы',
			en: 'Volkovysk → Mir → Nesvizh → Zhirovichi',
		},
		description: {
			ru: 'Проезд по маршруту, экскурсии с входными билетами в два замка ЮНЕСКО и заезд в Жировичский монастырь.',
			be: 'Праезд па маршруце, экскурсіі з уваходнымі квіткамі ў два замкі ЮНЕСКА і заезд у Жыровіцкі манастыр.',
			en: 'Round-trip transport and guided entry to both UNESCO castles plus a stop at Zhirovichi Monastery.',
		},
		priceByn: 120,
		duration: {
			ru: '1 день · до 18 мест',
			be: '1 дзень · да 18 месцаў',
			en: '1 day · small group',
		},
	},
	{
		id: 'lida-neman',
		title: {
			ru: 'Лида и стеклозавод «Неман»',
			be: 'Ліда і шклозавод «Нёман»',
			en: 'Lida Castle & Neman Glassworks',
		},
		route: {
			ru: 'Волковыск → Берёзовка → Лида',
			be: 'Ваўкавыск → Бярозаўка → Ліда',
			en: 'Volkovysk → Biarozauka → Lida',
		},
		description: {
			ru: 'Экскурсия на стеклозавод «Неман» с сувениром, Лидский замок и музей пивоварения «Лидский Бровар» с дегустацией.',
			be: 'Экскурсія на шклозавод «Нёман» з сувенірам, Лідскі замак і музей піваварства «Лідскі Бровар» з дэгустацыяй.',
			en: 'Glassworks tour in Biarozauka, medieval Lida Castle, and Lida Brewery museum tasting.',
		},
		priceByn: 120,
		duration: {
			ru: '1 день · до 19 мест',
			be: '1 дзень · да 19 месцаў',
			en: '1 day · up to 19 guests',
		},
	},
	{
		id: 'grodno-cidery',
		title: {
			ru: 'Гродно, сидрерия и театр',
			be: 'Гродна, сідрэрыя і тэатр',
			en: 'Grodno, Cidery & Drama Theater',
		},
		route: {
			ru: 'Волковыск → Вертелишки → Гродно',
			be: 'Ваўкавыск → Верцялішкі → Гродна',
			en: 'Volkovysk → Vertelishki → Grodno',
		},
		description: {
			ru: 'Крафтовый маршрут с дегустацией в Вертелишках, экскурсией по Бернардинскому костёлу и спектаклем в Гродненском драмтеатре.',
			be: 'Крафтавы маршрут з дэгустацыяй у Верцялішках, экскурсіяй па Бернардынскім касцёле і спектаклем у Гродзенскім драмтэатры.',
			en: 'Artisan cidery tasting in Vertelishki, Bernardine Church tour, and an evening play at Grodno Drama Theater.',
		},
		priceByn: 149,
		duration: {
			ru: '1 день · 16+',
			be: '1 дзень · 16+',
			en: '1 day · 16+',
		},
	},
	{
		id: 'synkovichi-zhirovichi',
		title: {
			ru: 'Сынковичи — Жировичи — Слоним',
			be: 'Сынкавічы — Жыровічы — Слонім',
			en: 'Synkovichi — Zhirovichi — Slonim',
		},
		route: {
			ru: 'Волковыск → Сынковичи → Жировичи → Слоним',
			be: 'Ваўкавыск → Сынкавічы → Жыровічы → Слонім',
			en: 'Volkovysk → Synkovichi → Zhirovichi → Slonim',
		},
		description: {
			ru: 'Культурный маршрут по знаковым святыням края и вечерний спектакль в Слонимском драматическом театре.',
			be: 'Культурны маршрут па знакавых святынях краю і вячэрні спектакль у Слонімскім драматычным тэатры.',
			en: 'Heritage route to Synkovichi fortified church and Zhirovichi Monastery, closing with Slonim Theater.',
		},
		priceByn: 90,
		duration: {
			ru: '1 день · выезд из Волковыска',
			be: '1 дзень · выезд з Ваўкавыска',
			en: '1 day · from Volkovysk',
		},
		image: {
			src: '/images/zhirovichi-trip.jpg',
			width: 1202,
			height: 1600,
			alt: {
				ru: 'Экскурсионная поездка Централ Парк в Жировичский монастырь',
				be: 'Экскурсійная паездка Цэнтрал Парк у Жыровіцкі манастыр',
				en: 'Central Park heritage excursion to Zhirovichi Monastery',
			},
		},
	},
	{
		id: 'kayaking-zelvyanka',
		title: {
			ru: 'Сплав на байдарках по Зельвянке и Неману',
			be: 'Сплаў на байдарках па Зальвянцы і Нёмане',
			en: 'Zelvyanka & Neman River Kayaking',
		},
		route: {
			ru: 'Волковыск → Красносельский / Россь → усадьба Рыбака',
			be: 'Ваўкавыск → Краснасельскі / Рось → сядзіба Рыбака',
			en: 'Volkovysk → Krasnaselski / Ros → Fisherman’s Estate',
		},
		description: {
			ru: 'Трансфер, 5-часовой сплав на двухместных байдарках с инструктором и сытный ужин в усадьбе Рыбака.',
			be: 'Трансфер, 5-гадзінны сплаў на двухмесных байдарках з інструктарам і сытная вячэра ў сядзібе Рыбака.',
			en: 'Round-trip transfer, 5-hour guided kayak float on local rivers, and dinner at Fisherman’s Estate.',
		},
		priceByn: 135,
		duration: {
			ru: 'Летний маршрут · ~09:00–19:00',
			be: 'Летні маршрут · ~09:00–19:00',
			en: 'Summer route · ~09:00–19:00',
		},
		image: {
			src: '/images/kayaking-river.jpg',
			width: 1200,
			height: 1600,
			alt: {
				ru: 'Участники сплава на байдарках Централ Парк на реке Зельвянка',
				be: 'Удзельнікі сплаву на байдарках Цэнтрал Парк на рацэ Зальвянка',
				en: 'Central Park kayaking group paddling down the Zelvyanka river',
			},
		},
	},
] as const;

export const cityEvents: readonly CityEventFormat[] = [
	{
		id: 'ceramics',
		title: {
			ru: 'Мастер-классы по керамике с Аллой',
			be: 'Майстар-класы па кераміцы з Алай',
			en: 'Sunday Ceramics Workshops',
		},
		description: {
			ru: 'Воскресные вечера творчества в уютной компании — лепим сезонные изделия и новогодние игрушки своими руками.',
			be: 'Нядзельныя вечары творчасці ва ўтульнай кампаніі — лепім сезонныя вырабы і навагоднія цацкі сваімі рукамі.',
			en: 'Sunday evening clay sessions in small company — crafting ceramic ornaments and keepsakes.',
		},
		priceByn: 55,
		scheduleNote: {
			ru: 'Воскресенья, 17:00 · запись через Direct',
			be: 'Нядзелі, 17:00 · запіс праз Direct',
			en: 'Sundays, 17:00 · sign up via Instagram DM',
		},
	},
	{
		id: 'literary-salon',
		title: {
			ru: 'Литературный салон и вечера поэзии',
			be: 'Літаратурны салон і вечары паэзіі',
			en: 'Literary Salon & Poetry Evenings',
		},
		description: {
			ru: 'Встречи за большим общим столом с «Меню поэтических смыслов» и стихотерапией без скучных лекций.',
			be: 'Сустрэчы за вялікім агульным сталом з «Меню паэтычных сэнсаў» і вершатэрапіяй без сумных лекцый.',
			en: 'Gatherings around a shared park table with poetic prompts, open readings, and warm conversation.',
		},
		scheduleNote: {
			ru: 'Афиша в Instagram',
			be: 'Афіша ў Instagram',
			en: 'Announced on Instagram',
		},
		image: {
			src: '/images/literary-salon.jpg',
			width: 1229,
			height: 1600,
			alt: {
				ru: 'Участники Литературного салона в Централ Парк за общим столом в парке',
				be: 'Удзельнікі Літаратурнага салона ў Цэнтрал Парк за агульным сталом у парку',
				en: 'Literary Salon guests gathered around a communal park table at Central Park',
			},
		},
	},
	{
		id: 'viachorki',
		title: {
			ru: 'Женские «Вячоркі» и арт-встречи',
			be: 'Жаночыя «Вячоркі» і арт-сустрэчы',
			en: '«Viachorki» Circles & Art Mornings',
		},
		description: {
			ru: 'Тёплые встречи с рисованием кофе, витражами, мандалами, игрой «Лила» и завтраками с приглашёнными спикерами.',
			be: 'Цёплыя сустрэчы з маляваннем кавай, вітражамі, мандаламі, гульнёй «Ліла» і сняданкамі з запрошанымі спікерамі.',
			en: 'Intimate circles blending coffee painting, stained glass, mandalas, and thoughtful weekend breakfasts.',
		},
		scheduleNote: {
			ru: 'Сезонная афиша «Что поделать»',
			be: 'Сезонная афіша «Што паспрабаваць»',
			en: 'Monthly community schedule',
		},
	},
	{
		id: 'quizzes',
		title: {
			ru: 'Музыкальные квизы и Музлото с Polimorf',
			be: 'Музычныя квізы і Музлато з Polimorf',
			en: 'Musical Quizzes & Muzloto',
		},
		description: {
			ru: 'Командные викторины до 6 человек в компании, любимые треки разных поколений и призы для победителей.',
			be: 'Камандныя віктарыны да 6 чалавек у кампаніі, любімыя трэкі розных пакаленняў і прызы для пераможцаў.',
			en: 'Team music trivia (up to 6 players per table), nostalgic tracks, and prizes in the park.',
		},
		priceByn: 10,
		scheduleNote: {
			ru: 'Вечерние игры · запись в Direct',
			be: 'Вячэрнія гульні · запіс у Direct',
			en: 'Evening games · register via DM',
		},
	},
	{
		id: 'cinema-nights',
		title: {
			ru: 'Пятничные кино-вечера со спешл-меню',
			be: 'Пятнічныя кінавечары са спешл-меню',
			en: 'Friday Cinema Nights & Special Menus',
		},
		description: {
			ru: 'Наряжаем круглые столы скатертями и готовим тематические блюда под настроение выбранного фильма.',
			be: 'Накрываем круглыя сталы абрусамі і гатуем тэматычныя стравы пад настрой абранага фільма.',
			en: 'Candlelit screenings where we dress round tables in linen and cook bespoke dishes inspired by the film.',
		},
		scheduleNote: {
			ru: 'Осень–зима · бронь столиков открыта',
			be: 'Восень–зіма · бронь столікаў адкрыта',
			en: 'Autumn–winter · table booking open',
		},
		image: {
			src: '/images/cinema-night.jpg',
			width: 1200,
			height: 1600,
			alt: {
				ru: 'Кино-вечер в зале Централ Парк со скатертями на круглых столах',
				be: 'Кінавечар у зале Цэнтрал Парк з абрусамі на круглых сталах',
				en: 'Evening film screening inside Central Park with linen-dressed round tables',
			},
		},
	},
	{
		id: 'dj-bbq-parties',
		title: {
			ru: 'Летние DJ-сеты, барбекю и частные праздники',
			be: 'Летнія DJ-сэты, барбекю і прыватныя святы',
			en: 'Summer DJ Sets, BBQ & Private Parties',
		},
		description: {
			ru: 'Виниловые сеты под открытым небом у Бена, дни рождения, корпоративы и детские праздники внутри и на улице.',
			be: 'Вінілавыя сэты пад адкрытым небам ля Бена, дні нараджэння, карпаратывы і дзіцячыя святы ўнутры і на вуліцы.',
			en: 'Open-air vinyl sets by Ben, summer BBQs, birthdays, corporate gatherings, and children’s parties.',
		},
		scheduleNote: {
			ru: 'Бронирование дат по телефону кафе',
			be: 'Браніраванне дат па тэлефоне кафэ',
			en: 'Book dates by café phone',
		},
	},
] as const;
