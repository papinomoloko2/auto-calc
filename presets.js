// Универсальный каталог услуг, классов авто и комплексов
// Без привязки к конкретной студии — легко адаптируется под любой прайс

window.CALC_CONFIG = {
  defaultCurrency: 'RUB',
  kztRate: 5.5,
  bundleDiscountPct: 10,
  // Заполняется при установке конкретному клиенту после оплаты:
  botToken: '',
  chatId: ''
};

window.SERVICE_CATEGORIES = [
  { id: 'all', label: 'Все услуги' },
  { id: 'body', label: 'Кузов и блеск' },
  { id: 'ppf', label: 'Плёнка PPF' },
  { id: 'interior', label: 'Салон' },
  { id: 'styling', label: 'Стайлинг' }
];

window.DEFAULT_SERVICES = [
  {
    id: 'polish',
    category: 'body',
    name: 'Восстановительная полировка',
    desc: 'Удаление до 95% царапин, голограмм и помутнений лака',
    basePrice: 18000,
    hours: 8,
    tag: 'Популярное'
  },
  {
    id: 'ceramic',
    category: 'body',
    name: 'Керамическое покрытие (2 слоя 9H)',
    desc: 'Гидрофобный эффект, глубина цвета и защита от реагентов до 2 лет',
    basePrice: 24000,
    hours: 10,
    tag: 'Хит'
  },
  {
    id: 'ppf_front',
    category: 'ppf',
    name: 'Оклейка зон риска плёнкой PPF',
    desc: 'Бампер, капот, фары, передние крылья, зеркала, стойки и полоса крыши',
    basePrice: 68000,
    hours: 16,
    tag: 'Защита'
  },
  {
    id: 'ppf_full',
    category: 'ppf',
    name: 'Полная оклейка кузова полиуретаном',
    desc: 'Максимальная защита всего кузова от сколов и пескоструя, гарантия 5 лет',
    basePrice: 185000,
    hours: 48,
    tag: ''
  },
  {
    id: 'interior',
    category: 'interior',
    name: 'Детейлинг-химчистка салона',
    desc: 'Глубокая чистка кожи и текстиля, потолка, пластика и озонация',
    basePrice: 14000,
    hours: 8,
    tag: ''
  },
  {
    id: 'leather',
    category: 'interior',
    name: 'Защита кожи салона (керамика / крем)',
    desc: 'Предотвращает окрашивание от джинсов, пересыхание и трещины',
    basePrice: 8000,
    hours: 3,
    tag: ''
  },
  {
    id: 'antichrome',
    category: 'styling',
    name: 'Антихром молдингов и решётки',
    desc: 'Оклейка в чёрный глянец или сатин, либо покраска элементов',
    basePrice: 16000,
    hours: 6,
    tag: ''
  },
  {
    id: 'tint',
    category: 'styling',
    name: 'Тонировка / Атермальная плёнка',
    desc: 'Задняя полусфера или атермальная защита от жары по ГОСТу',
    basePrice: 9500,
    hours: 3,
    tag: ''
  },
  {
    id: 'antidogd',
    category: 'styling',
    name: 'Антидождь на все стёкла',
    desc: 'Чёткий обзор в дождь и быстрая очистка от наледи и насекомых',
    basePrice: 4500,
    hours: 1,
    tag: 'Быстро'
  }
];

window.CAR_CLASSES = [
  {
    id: 'sedan',
    label: 'Седан / Хэтчбек',
    examples: 'Camry, BMW 3, Polo, Octavia',
    multiplier: 1.0,
    svg: `<svg viewBox="0 0 120 42" fill="none" xmlns="http://www.w3.org/2000/svg"><path d="M12 28L18 20L35 18L49 10H77L93 18L108 21L111 28H100C99 23.5 95 21 90.5 21C86 21 82 23.5 81 28H40C39 23.5 35 21 30.5 21C26 21 22 23.5 21 28H12Z" stroke="currentColor" stroke-width="1.8" stroke-linejoin="round"/><circle cx="30.5" cy="29" r="6" stroke="currentColor" stroke-width="1.8"/><circle cx="90.5" cy="29" r="6" stroke="currentColor" stroke-width="1.8"/><path d="M48 13H74L84 19H39L48 13Z" fill="currentColor" fill-opacity="0.1"/></svg>`
  },
  {
    id: 'crossover',
    label: 'Кроссовер',
    examples: 'RAV4, Tiguan, Geely Monjaro, X3',
    multiplier: 1.15,
    svg: `<svg viewBox="0 0 120 42" fill="none" xmlns="http://www.w3.org/2000/svg"><path d="M11 28L16 18L34 16L46 8H84L98 17L109 20L111 28H100C99 23 95 20.5 90 20.5C85 20.5 81 23 80 28H41C40 23 36 20.5 31 20.5C26 20.5 22 23 21 28H11Z" stroke="currentColor" stroke-width="1.8" stroke-linejoin="round"/><circle cx="31" cy="29" r="6.5" stroke="currentColor" stroke-width="1.8"/><circle cx="90" cy="29" r="6.5" stroke="currentColor" stroke-width="1.8"/><path d="M47 11H81L90 17H39L47 11Z" fill="currentColor" fill-opacity="0.1"/></svg>`
  },
  {
    id: 'suv',
    label: 'Внедорожник / Минивэн',
    examples: 'Land Cruiser, X5/X7, Li L9, G-Class',
    multiplier: 1.32,
    svg: `<svg viewBox="0 0 120 42" fill="none" xmlns="http://www.w3.org/2000/svg"><path d="M10 28L13 17L31 15L40 6H94L104 16L111 19V28H100C99 22.5 95 20 89.5 20C84 20 80 22.5 79 28H42C41 22.5 37 20 31.5 20C26 20 22 22.5 21 28H10Z" stroke="currentColor" stroke-width="1.8" stroke-linejoin="round"/><circle cx="31.5" cy="29" r="7" stroke="currentColor" stroke-width="1.8"/><circle cx="89.5" cy="29" r="7" stroke="currentColor" stroke-width="1.8"/><path d="M42 9H90L96 16H36L42 9Z" fill="currentColor" fill-opacity="0.1"/></svg>`
  },
  {
    id: 'premium',
    label: 'Бизнес / Премиум',
    examples: 'Mercedes E/S, Porsche, Audi A6/Q8',
    multiplier: 1.25,
    svg: `<svg viewBox="0 0 120 42" fill="none" xmlns="http://www.w3.org/2000/svg"><path d="M10 29L19 20L38 18L54 11H81L96 19L111 22L112 29H101C100 24 96 21.5 91 21.5C86 21.5 82 24 81 29H39C38 24 34 21.5 29 21.5C24 21.5 20 24 19 29H10Z" stroke="currentColor" stroke-width="1.8" stroke-linejoin="round"/><circle cx="29" cy="29.5" r="6" stroke="currentColor" stroke-width="1.8"/><circle cx="91" cy="29.5" r="6" stroke="currentColor" stroke-width="1.8"/><path d="M53 14H78L88 19H43L53 14Z" fill="currentColor" fill-opacity="0.1"/></svg>`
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
    desc: 'Полировка кузова + Химчистка салона',
    serviceIds: ['polish', 'interior'],
    tag: 'Быстрое обновление'
  }
];
