// Preloaded real-studio presets + default catalog for instant personalized demos
// Supports both RUB (₽) and KZT (₸) markets out of the box

window.DEFAULT_SERVICES = [
  {
    id: 'polish',
    category: 'Кузов и блеск',
    name: 'Восстановительная полировка',
    desc: 'Удаление до 95% царапин, голограмм и помутнений лака',
    basePrice: 18000,
    hours: 8,
    badge: 'Хит'
  },
  {
    id: 'ceramic',
    category: 'Кузов и блеск',
    name: 'Керамика 2 слоя (9H)',
    desc: 'Глубокий гидрофоб, насыщенный цвет и защита от реагентов на 2 года',
    basePrice: 24000,
    hours: 10,
    badge: 'Топ'
  },
  {
    id: 'ppf_front',
    category: 'Бронеплёнка PPF',
    name: 'Оклейка зон риска (полиуретан)',
    desc: 'Бампер, капот, фары, передние крылья, зеркала, стойки и полоса на крышу',
    basePrice: 68000,
    hours: 16,
    badge: 'Защита'
  },
  {
    id: 'ppf_full',
    category: 'Бронеплёнка PPF',
    name: 'Полная оклейка кузова PPF',
    desc: 'Максимальная защита всего авто полиуретановой плёнкой с гарантией 5 лет',
    basePrice: 185000,
    hours: 48,
    badge: 'Премиум'
  },
  {
    id: 'interior',
    category: 'Салон и комфорт',
    name: 'Детейлинг-химчистка салона',
    desc: 'Глубокая чистка кожи/текстиля, потолка, пластика + озонация',
    basePrice: 14000,
    hours: 8,
    badge: ''
  },
  {
    id: 'antichrome',
    category: 'Стайлинг и оптика',
    name: 'Антихром молдингов и решётки',
    desc: 'Чёрный глянец / сатин плёнкой или покраска элементов',
    basePrice: 16000,
    hours: 6,
    badge: ''
  },
  {
    id: 'tint',
    category: 'Стайлинг и оптика',
    name: 'Тонировка / Атермальная плёнка',
    desc: 'Задняя полусфера или атермальная защита от жары по ГОСТу',
    basePrice: 9500,
    hours: 3,
    badge: ''
  },
  {
    id: 'antidogd',
    category: 'Стайлинг и оптика',
    name: 'Антидождь на все стёкла',
    desc: 'Сверхчистый обзор в ливень и лёгкая очистка наледи зимой',
    basePrice: 4500,
    hours: 1,
    badge: 'Быстро'
  }
];

window.CAR_CLASSES = [
  {
    id: 'sedan',
    label: 'Седан / Хэтчбек',
    examples: 'Camry, BMW 3, Polo, Rio',
    multiplier: 1.0,
    svg: `<svg viewBox="0 0 120 44" fill="none" xmlns="http://www.w3.org/2000/svg"><path d="M12 29L18 21L35 19L49 11H77L93 19L108 22L111 29H100C99 24.5 95 22 90.5 22C86 22 82 24.5 81 29H40C39 24.5 35 22 30.5 22C26 22 22 24.5 21 29H12Z" stroke="currentColor" stroke-width="2" stroke-linejoin="round"/><circle cx="30.5" cy="30" r="6.5" stroke="currentColor" stroke-width="2"/><circle cx="90.5" cy="30" r="6.5" stroke="currentColor" stroke-width="2"/><path d="M48 14H74L84 20H39L48 14Z" fill="currentColor" fill-opacity="0.18"/></svg>`
  },
  {
    id: 'crossover',
    label: 'Кроссовер',
    examples: 'RAV4, Tiguan, Geely Monjaro, X3',
    multiplier: 1.15,
    svg: `<svg viewBox="0 0 120 44" fill="none" xmlns="http://www.w3.org/2000/svg"><path d="M11 29L16 19L34 17L46 9H84L98 18L109 21L111 29H100C99 24 95 21.5 90 21.5C85 21.5 81 24 80 29H41C40 24 36 21.5 31 21.5C26 21.5 22 24 21 29H11Z" stroke="currentColor" stroke-width="2" stroke-linejoin="round"/><circle cx="31" cy="30" r="7" stroke="currentColor" stroke-width="2"/><circle cx="90" cy="30" r="7" stroke="currentColor" stroke-width="2"/><path d="M47 12H81L90 18H39L47 12Z" fill="currentColor" fill-opacity="0.18"/></svg>`
  },
  {
    id: 'suv',
    label: 'Внедорожник / Минивэн',
    examples: 'Land Cruiser, X5/X7, Li L9, G-Class',
    multiplier: 1.32,
    svg: `<svg viewBox="0 0 120 44" fill="none" xmlns="http://www.w3.org/2000/svg"><path d="M10 29L13 18L31 16L40 7H94L104 17L111 20V29H100C99 23.5 95 21 89.5 21C84 21 80 23.5 79 29H42C41 23.5 37 21 31.5 21C26 21 22 23.5 21 29H10Z" stroke="currentColor" stroke-width="2" stroke-linejoin="round"/><circle cx="31.5" cy="30" r="7.5" stroke="currentColor" stroke-width="2"/><circle cx="89.5" cy="30" r="7.5" stroke="currentColor" stroke-width="2"/><path d="M42 10H90L96 17H36L42 10Z" fill="currentColor" fill-opacity="0.18"/></svg>`
  },
  {
    id: 'coupe',
    label: 'Бизнес / Премиум',
    examples: 'Mercedes E/S, Porsche, Audi A6/Q8',
    multiplier: 1.25,
    svg: `<svg viewBox="0 0 120 44" fill="none" xmlns="http://www.w3.org/2000/svg"><path d="M10 30L19 21L38 19L54 12H81L96 20L111 23L112 30H101C100 25 96 22.5 91 22.5C86 22.5 82 25 81 30H39C38 25 34 22.5 29 22.5C24 22.5 20 25 19 30H10Z" stroke="currentColor" stroke-width="2" stroke-linejoin="round"/><circle cx="29" cy="30.5" r="6.5" stroke="currentColor" stroke-width="2"/><circle cx="91" cy="30.5" r="6.5" stroke="currentColor" stroke-width="2"/><path d="M53 15H78L88 20H43L53 15Z" fill="currentColor" fill-opacity="0.18"/></svg>`
  }
];

window.BUNDLES = [
  {
    id: 'new_car',
    name: 'Защита нового авто',
    desc: 'Зоны риска PPF + Керамика + Антидождь',
    serviceIds: ['ppf_front', 'ceramic', 'antidogd'],
    tag: 'Выбор 65% клиентов'
  },
  {
    id: 'shine',
    name: 'Максимум блеска',
    desc: 'Полировка + Керамика 2 слоя + Химчистка',
    serviceIds: ['polish', 'ceramic', 'interior'],
    tag: 'Скидка 10%'
  },
  {
    id: 'resale',
    name: 'Перед продажей',
    desc: 'Полировка + Химчистка салона',
    serviceIds: ['polish', 'interior'],
    tag: '+15% к цене авто'
  }
];

// Default studio config (can be overridden by ?studio=... preset or URL query params)
window.STUDIO_PRESETS = {
  default: {
    name: 'APEX DETAILING',
    city: 'Москва',
    address: 'ул. Примерная, 15 • Ежедневно 09:00–21:00',
    phone: '+7 (999) 000-00-00',
    whatsapp: '79990000000',
    telegram: 'apex_detailing_demo',
    accent: '#f59e0b',
    currency: 'RUB',
    rateMultiplier: 1,
    bundleDiscountPct: 10,
    giftText: 'Антидождь лобового стекла в подарок при записи сегодня',
    botToken: '',
    chatId: '',
    isDemoBanner: true
  },
  'k1-ekb': {
    name: 'K1 Detailing',
    city: 'Екатеринбург',
    address: 'пер. Базовый, 43А',
    phone: '+7 (912) 271-70-01',
    whatsapp: '79122717001',
    telegram: '',
    accent: '#f59e0b',
    currency: 'RUB',
    rateMultiplier: 0.95,
    bundleDiscountPct: 10,
    giftText: 'Осмотр ЛКП толщиномером + антидождь лобового в подарок',
    botToken: '',
    chatId: '',
    isDemoBanner: true
  },
  'omega-nsk': {
    name: 'OMEGA Detail',
    city: 'Новосибирск',
    address: 'ул. Федосеева, 4',
    phone: '+7 (953) 799-42-32',
    whatsapp: '79537994232',
    telegram: '',
    accent: '#ef4444',
    currency: 'RUB',
    rateMultiplier: 0.9,
    bundleDiscountPct: 10,
    giftText: 'Бесплатная диагностика ЛКП и расчёт сметы за 10 минут',
    botToken: '',
    chatId: '',
    isDemoBanner: true
  },
  'detailing1-kzn': {
    name: 'Детейлинг студия №1',
    city: 'Казань',
    address: 'ул. Мусина, 29Б',
    phone: '+7 (962) 556-42-06',
    whatsapp: '79625564206',
    telegram: '',
    accent: '#3b82f6',
    currency: 'RUB',
    rateMultiplier: 0.95,
    bundleDiscountPct: 10,
    giftText: 'Подарок при записи онлайн: защита фар или антидождь',
    botToken: '',
    chatId: '',
    isDemoBanner: true
  },
  'syndicate-krd': {
    name: 'SYNDICATE Detailing',
    city: 'Краснодар',
    address: '2-й Лиговский проезд, 1',
    phone: '+7 (989) 828-88-18',
    whatsapp: '79898288818',
    telegram: '',
    accent: '#eab308',
    currency: 'RUB',
    rateMultiplier: 0.95,
    bundleDiscountPct: 10,
    giftText: 'Фиксация цены на плёнку и скидка 10% на комплекс',
    botToken: '',
    chatId: '',
    isDemoBanner: true
  },
  'fz-almaty': {
    name: 'FZ Detailing Studio',
    city: 'Алматы',
    address: 'пр. Райымбека, 540/2',
    phone: '+7 (708) 231-64-19',
    whatsapp: '77082316419',
    telegram: '',
    accent: '#f97316',
    currency: 'KZT',
    rateMultiplier: 5.5,
    bundleDiscountPct: 10,
    giftText: 'Антидождь лобового стекла в подарок при онлайн-записи',
    botToken: '',
    chatId: '',
    isDemoBanner: true
  }
};
