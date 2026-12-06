import type {LocalImage, Localized} from './cafe';

export type MenuCategoryId =
	| 'breakfasts'
	| 'sandwiches'
	| 'pizza'
	| 'mains'
	| 'bakery'
	| 'coffee'
	| 'seasonal';

export type MenuTag = 'signature' | 'seasonal' | 'bakery' | 'zeroProof' | 'altMilk' | 'fitness';

export interface MenuCategory {
	readonly id: MenuCategoryId;
	readonly title: Localized;
	readonly lead: Localized;
	readonly note?: Localized;
	readonly image: LocalImage;
}

export interface MenuItem {
	readonly id: string;
	readonly category: MenuCategoryId;
	readonly name: Localized;
	readonly description: Localized;
	readonly tags: readonly MenuTag[];
	readonly priceByn?: number;
	readonly image?: LocalImage;
}

export const menuCategories: readonly MenuCategory[] = [
	{
		id: 'breakfasts',
		title: {
			ru: 'Завтраки и бриошь',
			be: 'Сняданкі і брыёш',
			en: 'Breakfasts & Brioche',
		},
		lead: {
			ru: 'Утренние блюда из яиц, творожные сырники и пышные френч-тосты на бриоши из собственной пекарни.',
			be: 'Ранішнія стравы з яек, тварожныя сырнікі і пышныя фрэнч-тосты на брыёшы з уласнай пякарні.',
			en: 'Morning egg dishes, cottage-cheese syrniki, and fluffy French toast baked on our own bakery brioche.',
		},
		note: {
			ru: 'Для детей любое блюдо готовим без перца по вашей просьбе.',
			be: 'Для дзяцей любую страву гатуем без перцу па вашай просьбе.',
			en: 'Any dish can be prepared without pepper for children on request.',
		},
		image: {
			src: '/images/eggs-roastbeef.jpg',
			width: 1240,
			height: 1600,
			alt: {
				ru: 'Глазунья из трёх яиц с ростбифом и тостом на бриоши в кафе Централ Парк',
				be: 'Яечня з трох яек з ростбіфам і тостам на брыёшы ў кафэ Цэнтрал Парк',
				en: 'Three-egg fried eggs with roast beef and brioche toast at Central Park Café',
			},
		},
	},
	{
		id: 'sandwiches',
		title: {
			ru: 'Сэндвичи и панини',
			be: 'Сэндвічы і паніні',
			en: 'Brioche & Panini',
		},
		lead: {
			ru: 'Большие сэндвичи на свежей бриоши и хрустящие панини с пресс-гриля — в домике или с собой в парк.',
			be: 'Вялікія сэндвічы на свежай брыёшы і хрумсткія паніні з прэс-грыля — у доміку або з сабой у парк.',
			en: 'Generous sandwiches on house brioche and hot pressed panini — dine inside or carry out into the park.',
		},
		image: {
			src: '/images/brioche-breakfast.jpg',
			width: 1280,
			height: 1600,
			alt: {
				ru: 'Сэндвич на свежем хлебе бриошь с капучино и апельсиновым соком',
				be: 'Сэндвіч на свежым хлебе брыёш з капучына і апельсінавым сокам',
				en: 'Brioche sandwich served alongside cappuccino latte art and orange juice',
			},
		},
	},
	{
		id: 'pizza',
		title: {
			ru: 'Римская пицца',
			be: 'Рымская піца',
			en: 'Roman Pizza',
		},
		lead: {
			ru: 'Пышная хрустящая основа с авторскими мясными топпингами и проверенной классикой.',
			be: 'Пышная хрумсткая аснова з аўтарскімі мяснымі топінгамі і праверанай класікай.',
			en: 'Crisp, airy Roman crust topped with house-made signature meats and timeless classics.',
		},
		image: {
			src: '/images/roman-pizza-spread.jpg',
			width: 1200,
			height: 1600,
			alt: {
				ru: 'Несколько видов римской пиццы на крафтовой бумаге в Централ Парк',
				be: 'Некалькі відаў рымскай піцы на крафтавай паперы ў Цэнтрал Парк',
				en: 'Freshly baked Roman pizzas arranged on kraft paper at Central Park',
			},
		},
	},
	{
		id: 'mains',
		title: {
			ru: 'Кухня и салаты',
			be: 'Кухня і салаты',
			en: 'Mains & Salads',
		},
		lead: {
			ru: 'Продуманные сочетания с говяжьей вырезкой, закуски на компанию и сытные салаты к обеду или ужину.',
			be: 'Прадуманыя спалучэнні з ялавічнай выразкай, закускі на кампанію і сытныя салаты да абеду ці вячэры.',
			en: 'Thoughtful beef tenderloin plates, sharing starters, and hearty salads for lunch or dinner.',
		},
		image: {
			src: '/images/beef-medallion.jpg',
			width: 1240,
			height: 1600,
			alt: {
				ru: 'Медальон из говядины со спаржей, беби-морковью, пюре и соусом демигласс',
				be: 'Медальён з ялавічыны са спаржай, бэбі-морквай, пюрэ і соусам дэміглас',
				en: 'Beef tenderloin medallion with asparagus, baby carrots, purée, and demi-glace',
			},
		},
	},
	{
		id: 'bakery',
		title: {
			ru: 'Пекарня и десерты',
			be: 'Пякарня і дэсерты',
			en: 'Bakery & Desserts',
		},
		lead: {
			ru: 'Синнабоны, торты к кофе, пироги выходного дня и праздничные куличи собственной выпечки.',
			be: 'Сінабоны, тарты да кавы, пірагі выхаднога дня і святочныя кулічы ўласнай выпечкі.',
			en: 'Cinnabons, cakes, weekend savoury & sweet pies, and seasonal holiday kulichi from our bakery.',
		},
		image: {
			src: '/images/braided-pie.jpg',
			width: 1230,
			height: 1600,
			alt: {
				ru: 'Домашний плетёный пирог из пекарни Централ Парк',
				be: 'Хатні плецены пірог з пякарні Цэнтрал Парк',
				en: 'Artisanal braided pie baked in-house at Central Park',
			},
		},
	},
	{
		id: 'coffee',
		title: {
			ru: 'Кофе, матча и баланс',
			be: 'Кава, матча і баланс',
			en: 'Coffee, Matcha & Bar',
		},
		lead: {
			ru: 'Спешелти эспрессо, фруктовый фильтр, матча, аффогато и белковые напитки в коллаборации с Balance Gym.',
			be: 'Спешэлці эспрэса, фруктовы фільтр, матча, афагата і бялковыя напоі ў калабарацыі з Balance Gym.',
			en: 'Specialty espresso, fruity filter, matcha, affogato, and high-protein drinks with Balance Gym.',
		},
		note: {
			ru: 'Доступны альтернативное и безлактозное молоко, а также варианты без кофеина.',
			be: 'Даступныя альтэрнатыўнае і безлактознае малако, а таксама варыянты без кафеіну.',
			en: 'Alternative milk, lactose-free milk, and decaf options are available on request.',
		},
		image: {
			src: '/images/espresso-bar.jpg',
			width: 1200,
			height: 1600,
			alt: {
				ru: 'Кофейная станция на плитке с живыми розами в кафе Централ Парк',
				be: 'Кававая станцыя на плітцы з жывымі ружамі ў кафэ Цэнтрал Парк',
				en: 'Tiled espresso bar counter accented with red roses at Central Park Café',
			},
		},
	},
	{
		id: 'seasonal',
		title: {
			ru: 'Глинтвейны и коктейли',
			be: 'Глінтвейны і кактэйлі',
			en: 'Seasonal Drinks & Bar',
		},
		lead: {
			ru: 'Согревающие пряные пунши и глинтвейны для прохладных прогулок и вечерние авторские коктейли.',
			be: 'Сагравальныя праныя пуншы і глінтвейны для прахалодных прагулак і вячэрнія аўтарскія кактэйлі.',
			en: 'Warming spiced punches and mulled wine for park strolls alongside evening cocktails.',
		},
		image: {
			src: '/images/clothed-dinner.jpg',
			width: 1280,
			height: 1600,
			alt: {
				ru: 'Вечерний столик в Централ Парк, наряженный скатертью, с бокалами и ужином',
				be: 'Вячэрні столік у Цэнтрал Парк, накрыты абрусам, з келіхамі і вячэрай',
				en: 'Evening table dressed with a linen tablecloth, glasses, and dinner at Central Park',
			},
		},
	},
] as const;

export const menuItems: readonly MenuItem[] = [
	// Breakfasts & Brioche
	{
		id: 'eggs-roastbeef',
		category: 'breakfasts',
		name: {
			ru: 'Глазунья из трёх яиц с ростбифом',
			be: 'Яечня з трох яек з ростбіфам',
			en: 'Three-Egg Fried Eggs with Roast Beef',
		},
		description: {
			ru: 'С перечным соусом и тёплой гренкой — самое белковое начало дня.',
			be: 'З перачным соусам і цёплай грэнкай — самы бялковы пачатак дня.',
			en: 'Served with pepper sauce and warm toast for a protein-rich start to the morning.',
		},
		tags: ['signature'],
		image: {
			src: '/images/eggs-roastbeef.jpg',
			width: 1240,
			height: 1600,
			alt: {
				ru: 'Глазунья из трёх яиц с ростбифом и перечным соусом',
				be: 'Яечня з трох яек з ростбіфам і перачным соусам',
				en: 'Three-egg fried eggs with roast beef and pepper sauce',
			},
		},
	},
	{
		id: 'syrniki',
		category: 'breakfasts',
		name: {
			ru: 'Сырники с ванильной сметаной',
			be: 'Сырнікі з ванільнай смятанай',
			en: 'Syrniki with Vanilla Sour Cream',
		},
		description: {
			ru: 'Подаются с нежной ванильной сметаной и домашним клубничным джемом.',
			be: 'Падаюцца з пяшчотнай ванільнай смятанай і хатнім трускалкавым джэмам.',
			en: 'Cottage-cheese pancakes paired with vanilla sour cream and strawberry jam.',
		},
		tags: ['signature'],
	},
	{
		id: 'french-toast-pb',
		category: 'breakfasts',
		name: {
			ru: 'Френч-тост с арахисовой пастой и джемом',
			be: 'Фрэнч-тост з арахісавай пастай і джэмам',
			en: 'Peanut Butter & Jam French Toast',
		},
		description: {
			ru: 'На пушистом хлебе бриошь из нашей пекарни — «вкус детства» в меню.',
			be: 'На пышным хлебе брыёш з нашай пякарні — «смак дзяцінства» ў меню.',
			en: 'Baked on fluffy house-bakery brioche — one of our signature childhood-nostalgia plates.',
		},
		tags: ['bakery'],
	},
	{
		id: 'french-toast-bacon',
		category: 'breakfasts',
		name: {
			ru: 'Френч-тост карамельный или с беконом',
			be: 'Фрэнч-тост карамельны або з беконам',
			en: 'Caramelized or Bacon French Toast',
		},
		description: {
			ru: 'Хрустящая карамелизованная корочка на бриоши: сладкий или пикантный вариант с беконом.',
			be: 'Хрумсткая карамелізаваная скарынка на брыёшы: салодкі або пікантны варыянт з беконам.',
			en: 'Golden brioche finished with sweet caramel or crisp savoury bacon.',
		},
		tags: ['bakery'],
	},

	// Sandwiches & Panini
	{
		id: 'brioche-chorizo',
		category: 'sandwiches',
		name: {
			ru: 'Бриошь-сэндвич с чоризо, халапеньо и вишнёвым конфитюром',
			be: 'Брыёш-сэндвіч з чарыза, халапеньё і вішнёвым канфіцюрам',
			en: 'Chorizo, Jalapeño & Cherry Confit Brioche',
		},
		description: {
			ru: 'Яркое сочетание пряной колбаски, перца халапеньо и вишни на мягком хлебе бриошь.',
			be: 'Яркае спалучэнне пранай каўбаскі, перцу халапеньё і вішні на мяккім хлебе брыёш.',
			en: 'Bold pairing of spicy chorizo, jalapeño, and cherry confit on warm house brioche.',
		},
		tags: ['signature', 'bakery'],
		image: {
			src: '/images/brioche-breakfast.jpg',
			width: 1280,
			height: 1600,
			alt: {
				ru: 'Сэндвич на свежем хлебе бриошь',
				be: 'Сэндвіч на свежым хлебе брыёш',
				en: 'Freshly toasted house brioche sandwich',
			},
		},
	},
	{
		id: 'brioche-pesto-chicken',
		category: 'sandwiches',
		name: {
			ru: 'Бриошь с курицей и песто',
			be: 'Брыёш з курыцай і песта',
			en: 'Italian Chicken & Pesto Brioche',
		},
		description: {
			ru: 'Итальянская классика на нежной бриоши собственной выпечки.',
			be: 'Італьянская класіка на пяшчотнай брыёшы ўласнай выпечкі.',
			en: 'Italian-inspired chicken and aromatic basil pesto on house-baked brioche.',
		},
		tags: ['bakery'],
	},
	{
		id: 'brioche-salmon-yuzu',
		category: 'sandwiches',
		name: {
			ru: 'Бриошь с домашним лососем и соусом юдзу',
			be: 'Брыёш з хатнім ласосем і соусам юдзу',
			en: 'House-Cured Salmon & Yuzu Brioche',
		},
		description: {
			ru: 'Лосось собственного посола с цитрусовым акцентом соуса юдзу.',
			be: 'Ласось уласнага пасолу з цытрусавым акцэнтам соусу юдзу.',
			en: 'House-cured salmon balanced with bright citrus yuzu dressing.',
		},
		tags: ['signature'],
	},
	{
		id: 'panini-cubano',
		category: 'sandwiches',
		name: {
			ru: 'Панини Кубано и спешл-панини на гриле',
			be: 'Паніні Кубана і спешл-паніні на грылі',
			en: 'Grilled Cubano & Truffle Beef Panini',
		},
		description: {
			ru: 'Кубано с ветчиной, беконом, чеддером и чесночным айоли, чоризо с моцареллой и спешлы на вечеринках Бена.',
			be: 'Кубана з вяндлінай, беконам, чэдарам і часнаковым аёлі, чарыза з мацарэлай і спешлы на вечарынках Бена.',
			en: 'Pressed Cubano (ham, bacon, cheddar, garlic aioli), chorizo-mozzarella, and Ben’s special truffle beef panini.',
		},
		tags: ['seasonal'],
	},

	// Roman Pizza
	{
		id: 'pizza-roastbeef-marmalade',
		category: 'pizza',
		name: {
			ru: 'Римская пицца с ростбифом и луковым мармеладом',
			be: 'Рымская піца з ростбіфам і цыбульным мармеладам',
			en: 'Roast Beef & Onion Marmalade Roman Pizza',
		},
		description: {
			ru: 'Авторская позиция с джемом собственного приготовления, идеальным к нежному мясу.',
			be: 'Аўтарская пазіцыя з джэмам уласнага прыгатавання, ідэальным да пяшчотнага мяса.',
			en: 'Signature Roman pizza paired with house-cooked onion marmalade and fresh arugula.',
		},
		tags: ['signature'],
		image: {
			src: '/images/pizza-roastbeef.jpg',
			width: 1200,
			height: 1600,
			alt: {
				ru: 'Римская пицца с ростбифом и рукколой',
				be: 'Рымская піца з ростбіфам і руколай',
				en: 'Roman pizza with roast beef and arugula',
			},
		},
	},
	{
		id: 'pizza-truffle-tartare',
		category: 'pizza',
		name: {
			ru: 'Трюфельная римская пицца с тартаром из говядины',
			be: 'Труфельная рымская піца з тартарам з ялавічыны',
			en: 'Truffle & Beef Tartare Roman Pizza',
		},
		description: {
			ru: 'Свежий говяжий тартар, трюфельный аромат и руккола на воздушном тесте.',
			be: 'Свежы ялавічны тартар, труфельны водар і рукола на паветраным цесце.',
			en: 'Hand-cut beef tartare, truffle aroma, and peppery arugula over crisp Roman dough.',
		},
		tags: ['signature'],
		image: {
			src: '/images/pizza-truffle-tartare.jpg',
			width: 1200,
			height: 1600,
			alt: {
				ru: 'Трюфельная римская пицца с тартаром из говядины',
				be: 'Труфельная рымская піца з тартарам з ялавічыны',
				en: 'Truffle Roman pizza topped with beef tartare',
			},
		},
	},
	{
		id: 'pizza-classics',
		category: 'pizza',
		name: {
			ru: 'Классические римские: Сырный гриль, Пепперони, Маргарита',
			be: 'Класічныя рымскія: Сырны грыль, Пепероні, Маргарыта',
			en: 'Classic Roman Trio: Cheese Grill, Pepperoni, Margherita',
		},
		description: {
			ru: 'Топ заказов гостей — можно в зале на компанию или взять в коробке в парк.',
			be: 'Топ заказаў гасцей — можна ў зале на кампанію або ўзяць у скрынцы ў парк.',
			en: 'Guest favourites baked crisp — enjoy at a table or carry out into the park.',
		},
		tags: [],
		image: {
			src: '/images/pizza-margherita.jpg',
			width: 1200,
			height: 1600,
			alt: {
				ru: 'Классическая римская пицца с томатами черри и моцареллой',
				be: 'Класічная рымская піца з таматамі чэры і мацарэлай',
				en: 'Classic cherry tomato and mozzarella Roman pizza',
			},
		},
	},

	// Mains & Salads
	{
		id: 'beef-medallion',
		category: 'mains',
		name: {
			ru: 'Медальон из говяжьей вырезки',
			be: 'Медальён з ялавічнай выразкі',
			en: 'Beef Tenderloin Medallion',
		},
		description: {
			ru: 'С соусом демигласс, спаржей, беби-морковью и нежным пюре.',
			be: 'З соусам дэміглас, спаржай, бэбі-морквай і пяшчотным пюрэ.',
			en: 'Pan-seared tenderloin served with demi-glace, asparagus, baby carrots, and potato purée.',
		},
		tags: ['signature'],
		image: {
			src: '/images/beef-medallion.jpg',
			width: 1240,
			height: 1600,
			alt: {
				ru: 'Медальон из говядины со спаржей и беби-морковью',
				be: 'Медальён з ялавічыны са спаржай і бэбі-морквай',
				en: 'Beef medallion with asparagus and baby carrots',
			},
		},
	},
	{
		id: 'vitello-tonnato',
		category: 'mains',
		name: {
			ru: 'Вителло Тоннато',
			be: 'Вітэла Таната',
			en: 'Vitello Tonnato',
		},
		description: {
			ru: 'Нежная говядина, сливочный соус из тунца с каперсами и свежая руккола.',
			be: 'Пяшчотная ялавічына, сметанковы соус з тунца з каперсамі і свежая рукола.',
			en: 'Chilled sliced beef under velvety tuna-caper sauce and wild arugula.',
		},
		tags: ['signature'],
		image: {
			src: '/images/vitello-tonnato.jpg',
			width: 1240,
			height: 1600,
			alt: {
				ru: 'Закуска с говядиной, каперсами и рукколой',
				be: 'Закуска з ялавічынай, каперсамі і руколай',
				en: 'Beef starter dressed with capers and arugula',
			},
		},
	},
	{
		id: 'roastbeef-salad',
		category: 'mains',
		name: {
			ru: 'Ростбиф-салат с соусом лемонграсс и тартар',
			be: 'Ростбіф-салат з соусам леманграс і тартар',
			en: 'Lemongrass Roast-Beef Salad & Beef Tartare',
		},
		description: {
			ru: 'Сочный салат под соусом лемонграсс и классический говяжий тартар.',
			be: 'Сакавіты салат пад соусам леманграс і класічны ялавічны тартар.',
			en: 'Bright lemongrass-dressed roast beef salad and classic hand-cut beef tartare.',
		},
		tags: [],
		image: {
			src: '/images/roastbeef-salad.jpg',
			width: 1244,
			height: 1600,
			alt: {
				ru: 'Свежий салат с ростбифом на столе у окна',
				be: 'Свежы салат з ростбіфам на стале каля акна',
				en: 'Fresh green roast-beef salad served in morning light',
			},
		},
	},
	{
		id: 'tuna-pasta-salad',
		category: 'mains',
		name: {
			ru: 'Салат-паста с тунцом и бутеры на ржаном краюшке',
			be: 'Салат-паста з тунцом і бутэрброды на жытнім краі',
			en: 'Tuna Pasta Salad & Rye-Crust Sharing Toasts',
		},
		description: {
			ru: 'Любимый сытный салат нашей команды на ланч и пара бутеров с ростбифом и анчоусом.',
			be: 'Любімы сытны салат нашай каманды на ланч і пара бутэрбродаў з ростбіфам і анчоўсам.',
			en: 'Our team’s go-to tuna pasta salad and a duo of rye-crust toasts with roast beef and anchovy.',
		},
		tags: [],
		image: {
			src: '/images/tuna-pasta-salad.jpg',
			width: 1280,
			height: 1600,
			alt: {
				ru: 'Салат-паста с тунцом, зеленью и яйцом',
				be: 'Салат-паста з тунцом, зелянінай і яйкам',
				en: 'Tuna pasta salad with soft-boiled eggs and greens',
			},
		},
	},

	// Bakery & Desserts
	{
		id: 'cinnabon',
		category: 'bakery',
		name: {
			ru: 'Классический синнабон',
			be: 'Класічны сінабон',
			en: 'Classic Cinnamon Roll',
		},
		description: {
			ru: 'Тёплая пряная булочка с корицей — идеальная пара к осеннему или утреннему кофе.',
			be: 'Цёплая праная булачка з карыцай — ідэальная пара да восеньскай або ранішняй кавы.',
			en: 'Warm spiced cinnamon roll — our favourite pairing with morning filter or seasonal latte.',
		},
		tags: ['bakery'],
		priceByn: 8,
	},
	{
		id: 'weekend-pie',
		category: 'bakery',
		name: {
			ru: 'Пироги выходного дня и «Красный бархат»',
			be: 'Пірагі выхаднога дня і «Чырвоны аксаміт»',
			en: 'Weekend Pies & Red Velvet Cake',
		},
		description: {
			ru: 'Киш с лососем и шпинатом, пирог с курицей и грибами, пушистый сметанник и «Красный бархат».',
			be: 'Кіш з ласосем і шпінатам, пірог з курыцай і грыбамі, пышны смятаннік і «Чырвоны аксаміт».',
			en: 'Salmon-spinach quiche, chicken-mushroom pie, fluffy smetannik, and Red Velvet cake.',
		},
		tags: ['bakery'],
		image: {
			src: '/images/braided-pie.jpg',
			width: 1230,
			height: 1600,
			alt: {
				ru: 'Свежий плетёный пирог из пекарни',
				be: 'Свежы плецены пірог з пякарні',
				en: 'Freshly baked braided pie',
			},
		},
	},
	{
		id: 'kulichi',
		category: 'bakery',
		name: {
			ru: 'Праздничные куличи (по предзаказу к Пасхе)',
			be: 'Святочныя кулічы (па перадзаказе да Вялікадня)',
			en: 'Seasonal Easter Kulichi (Pre-Order)',
		},
		description: {
			ru: 'Фисташка–малина (600 г, 24 BYN), апельсин и белый шоколад (520 г, 22 BYN), классический с цукатами (570 г, 17 BYN).',
			be: 'Фісташка–маліна (600 г, 24 BYN), апельсін і белы шакалад (520 г, 22 BYN), класічны з цукатамі (570 г, 17 BYN).',
			en: 'Pistachio-raspberry (24 BYN), orange & white chocolate (22 BYN), and classic candied-fruit (17 BYN).',
		},
		tags: ['bakery', 'seasonal'],
		priceByn: 17,
		image: {
			src: '/images/bakery-egg-mark.jpg',
			width: 1080,
			height: 1350,
			alt: {
				ru: 'Пекарня кафе Централ Парк',
				be: 'Пякарня кафэ Цэнтрал Парк',
				en: 'Central Park Café house bakery emblem',
			},
		},
	},

	// Coffee, Matcha & Balance Gym Bar
	{
		id: 'specialty-espresso',
		category: 'coffee',
		name: {
			ru: 'Спешелти эспрессо, капучино и фруктовый фильтр',
			be: 'Спешэлці эспрэса, капучына і фруктовы фільтр',
			en: 'Specialty Espresso, Cappuccino & Fruit Filter',
		},
		description: {
			ru: 'Классика эспрессо-бара, флэт-уайт, латте и яркий дневной фильтр-кофе.',
			be: 'Класіка эспрэса-бара, флэт-уайт, латэ і яркая дзённая фільтр-кава.',
			en: 'Classic espresso bar staples alongside bright daytime fruit filter coffee.',
		},
		tags: ['altMilk'],
		image: {
			src: '/images/espresso-bar.jpg',
			width: 1200,
			height: 1600,
			alt: {
				ru: 'Кофемашина на барной стойке Централ Парк',
				be: 'Кавамашына на барнай стойцы Цэнтрал Парк',
				en: 'Espresso machine on the bar counter at Central Park',
			},
		},
	},
	{
		id: 'affogato',
		category: 'coffee',
		name: {
			ru: 'Аффогато',
			be: 'Афагата',
			en: 'Affogato',
		},
		description: {
			ru: 'Классический итальянский кофейный десерт: шарик ванильного мороженого в горячем эспрессо.',
			be: 'Класічны італьянскі кававы дэсерт: шарык ванільнага марозіва ў гарачым эспрэса.',
			en: 'Classic Italian coffee dessert: vanilla ice cream drowned in a fresh shot of hot espresso.',
		},
		tags: ['signature'],
		priceByn: 8.5,
	},
	{
		id: 'pumpkin-latte',
		category: 'coffee',
		name: {
			ru: 'Тыквенный латте',
			be: 'Гарбузовы латэ',
			en: 'Spiced Pumpkin Latte',
		},
		description: {
			ru: 'Пряная сезонная позиция; готовим также на безлактозном молоке или без кофеина.',
			be: 'Праная сезонная пазіцыя; гатуем таксама на безлактозным малацэ або без кафеіну.',
			en: 'Warm spiced seasonal latte, also available lactose-free or decaf.',
		},
		tags: ['seasonal', 'altMilk'],
		priceByn: 9,
	},
	{
		id: 'summer-matcha',
		category: 'coffee',
		name: {
			ru: 'Летний матча: на апельсиновом или айс-альтернативном',
			be: 'Летні матча: на апельсінавым або айс-альтэрнатыўным',
			en: 'Summer Matcha: Orange Juice or Iced Alt-Milk',
		},
		description: {
			ru: 'Освежающий церемониальный зелёный чай со льдом и соком или растительным молоком.',
			be: 'Асвяжальны цырыманіяльны зялёны чай з лёдам і сокам або раслінным малаком.',
			en: 'Vibrant chilled matcha poured over fresh orange juice or iced plant milk.',
		},
		tags: ['seasonal', 'altMilk'],
		priceByn: 10,
		image: {
			src: '/images/summer-matcha.jpg',
			width: 1280,
			height: 1600,
			alt: {
				ru: 'Два стакана летнего чая матча с апельсиновым соком и альтернативным молоком',
				be: 'Дзве шклянкі летняга чаю матча з апельсінавым сокам і альтэрнатыўным малаком',
				en: 'Two sunlit glasses of iced matcha with orange juice and plant milk',
			},
		},
	},
	{
		id: 'balance-gym-protein',
		category: 'coffee',
		name: {
			ru: 'Протеиновые напитки Balance Gym × Central Park',
			be: 'Пратэінавыя напоі Balance Gym × Central Park',
			en: 'Balance Gym × Central Park Protein Drinks',
		},
		description: {
			ru: '18–33 г белка в стакане — без сахара, глютена, красителей и ГМО; можно без лактозы и без кофеина.',
			be: '18–33 г бялку ў шклянцы — без цукру, глютэна, фарбавальнікаў і ГМА; можна без лактозы і без кафеіну.',
			en: '18–33 g protein per cup — zero added sugar, gluten, dyes, or GMOs, with lactose-free & decaf options.',
		},
		tags: ['fitness', 'altMilk'],
		image: {
			src: '/images/protein-coffee.jpg',
			width: 1200,
			height: 1600,
			alt: {
				ru: 'Стаканчики протеиновых напитков коллаборации Balance Gym и Central Park',
				be: 'Шкляначкі пратэінавых напояў калабарацыі Balance Gym і Central Park',
				en: 'Balance Gym × Central Park branded protein coffee cups',
			},
		},
	},

	// Seasonal Drinks & Cocktails
	{
		id: 'mulled-wine',
		category: 'seasonal',
		name: {
			ru: 'Глинтвейн (классический и безалкогольный)',
			be: 'Глінтвейн (класічны і безалкагольны)',
			en: 'Mulled Wine (Classic & Zero-Proof)',
		},
		description: {
			ru: 'Горячий пряный напиток для неспешных прогулок по городскому парку.',
			be: 'Гарачы праны напой для няспешных прагулак па гарадскім парку.',
			en: 'Steaming spiced mulled wine crafted in both classic and alcohol-free versions.',
		},
		tags: ['seasonal', 'zeroProof'],
		priceByn: 9,
	},
	{
		id: 'becherovka-punch',
		category: 'seasonal',
		name: {
			ru: 'Пунш малиново-чешский на Бехеровке',
			be: 'Пунш малінава-чэшскі на Бехераўцы',
			en: 'Raspberry-Czech Becherovka Punch',
		},
		description: {
			ru: 'Согревающий авторский пунш с ягодами малины и травяным акцентом.',
			be: 'Сагравальны аўтарскі пунш з ягадамі маліны і травяным акцэнтам.',
			en: 'Warming signature winter punch infused with raspberry and Czech herbal bitters.',
		},
		tags: ['seasonal'],
		priceByn: 12,
	},
	{
		id: 'ginger-lemongrass-punch',
		category: 'seasonal',
		name: {
			ru: 'Горячие пунши: имбирь–лемонграсс, облепиха–апельсин, смородина–мята',
			be: 'Гарачыя пуншы: імбір–леманграс, абляпіха–апельсін, парэчка–мята',
			en: 'Hot Fruit Punches: Ginger-Lemongrass, Sea Buckthorn & Currant',
		},
		description: {
			ru: 'Безалкогольные витаминные напитки от 6 BYN — спрашивайте у бариста.',
			be: 'Безалкагольныя вітамінныя напоі ад 6 BYN — пытайцеся ў барыста.',
			en: 'Caffeine-free, alcohol-free hot fruit infusions starting at 6 BYN at the bar.',
		},
		tags: ['seasonal', 'zeroProof'],
		priceByn: 6,
	},
	{
		id: 'winter-cocktails',
		category: 'seasonal',
		name: {
			ru: 'Коктейльная карта: Негрони, Вишнёвый Апероль, Беллини, Виски Сауэр 0%',
			be: 'Кактэйльная карта: Негроні, Вішнёвы Апероль, Беліні, Віскі Саўэр 0%',
			en: 'Signature Cocktails: Negroni, Cherry Spritz, Pear Bellini & 0% Sour',
		},
		description: {
			ru: 'Вечерние коктейли и безалкогольные пары к ужину под свечами.',
			be: 'Вячэрнія кактэйлі і безалкагольныя пары да вячэры пры свечках.',
			en: 'Evening bar favourites plus zero-proof pairings for candlelit park dinners.',
		},
		tags: ['zeroProof'],
		image: {
			src: '/images/clothed-dinner.jpg',
			width: 1280,
			height: 1600,
			alt: {
				ru: 'Ужин с бокалами за столиком со скатертью в Централ Парк',
				be: 'Вячэра з келіхамі за столікам з абрусам у Цэнтрал Парк',
				en: 'Candlelit evening drinks and dinner at Central Park',
			},
		},
	},
] as const;
