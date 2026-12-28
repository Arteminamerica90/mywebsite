// Единый источник SEO-данных: заголовки, описания, canonical и sitemap.
// Его используют и React-приложение, и скрипт генерации sitemap.

import { serviceSeo } from './serviceSeo.js';

export { serviceSeo };

export const SITE_URL = 'https://adcparium.com';

export const pages = {
  '/': [
    'adcparium — агентство роста цифровых продуктов',
    'Стратегия, user acquisition, аналитика и креативы для приложений и онлайн-сервисов. Агентство разбирается, где продукт теряет деньги и пользователей.',
  ],
  '/cases': [
    'Кейсы роста приложений и сайтов',
    'Практические кейсы: подписки, покупки, масштабирование user acquisition и тесты креативов для цифровых продуктов.',
  ],
  '/services': [
    'Услуги для роста приложений и сайтов',
    'Стратегия, user acquisition, аналитика, креативы, публикации, платежи, партнёрские программы и оффлайн-продвижение: услуги с описанием, ценой и планом работ.',
  ],
  '/career': [
    'Карьера в growth-команде',
    'Открытые вакансии в команде роста: affiliate, user acquisition, аналитика и креативы. Как откликнуться и что происходит после отклика.',
  ],
  '/startups': [
    'Стартапы: подбор по вашему опыту',
    'Ответьте на вопросы о своём опыте и посмотрите стартапы, которые могут подойти. Подбор работает в браузере и не сохраняет ответы.',
  ],
  '/course': [
    'Курс для маркетологов',
    'Информация о программе курса для маркетологов: темы, формат и условия участия. Состав программы и стоимость предоставляются до оплаты.',
  ],
  '/privacy': [
    'Политика конфиденциальности',
    'Как adcparium обрабатывает персональные данные посетителей: какие данные собираются, зачем, где хранятся и как отозвать согласие.',
  ],
  '/terms': [
    'Условия использования сайта',
    'Условия использования сайта adcparium: статус материалов, права на контент и ограничения при использовании информации.',
  ],
  '/cookies': [
    'Файлы cookie и localStorage',
    'Какие технологии хранения данных использует adcparium, как работает согласие на аналитику и как изменить решение.',
  ],
  '/requisites': [
    'Реквизиты ИП Меньшиков',
    'ИП Меньшиков Артём Геннадьевич: ИНН, ОГРНИП, email и телефон для связи по вопросам работы сайта, заявок и договоров.',
  ],
};

export const caseMeta = {
  'home-fitness': [
    'Home Fitness — кейс роста',
    'Кейс Home Fitness: 12 500+ подписок через iOS, Web2App и Web2Web. Что делали с воронкой, каналами и креативами.',
  ],
  fiton: [
    'FitOn — кейс роста сообщества',
    'Кейс FitOn: работа над ростом фитнес-сообщества, вовлечением аудитории и каналами привлечения новых пользователей.',
  ],
  betterme: [
    'BetterMe — кейс роста',
    'Кейс BetterMe: +50 000 платящих, масштабирование Health & Fitness приложения через UA, креативы, воронки и аналитику.',
  ],
  '30-day-fitness': [
    '30-Day Fitness Challenge — кейс роста',
    'Кейс 30-Day Fitness Challenge: более $1 277 000 покупок по CPA-модели на рынках мира, кроме Азии. Каналы, креативы и аналитика.',
  ],
  joom: [
    'Joom — кейс первых покупок',
    'Кейс Joom: 450 000+ первых покупок в СНГ и Латинской Америке. Работа с воронкой, каналами и повторными покупками.',
  ],
  calm: [
    'Calm — кейс привлечения аудитории',
    'Кейс Calm: привлечение осознанной аудитории в Mental Health и +60 000 покупателей через релевантные каналы и креативы.',
  ],
  'delivery-club': [
    'Delivery Club — кейс роста',
    'Кейс Delivery Club: +50 000 покупателей для сервиса доставки еды, работа над лидерством на рынке и удержанием аудитории.',
  ],
  'hustle-castle': [
    'Hustle Castle — кейс креативов',
    'Кейс Hustle Castle: +90 000 покупателей через UGC-видео и playable ads в США и Европе. 100–150 креативов, CTR 0,5–4%, три месяца тестов.',
  ],
  tacticool: [
    'Tacticool — кейс креативов',
    'Кейс Tacticool: +50 000 покупателей через видео и playable ads для командного шутера в США и Европе. 100–150 креативов, CTR 0,5–4%, три месяца тестов.',
  ],
  'war-robots': [
    'War Robots — кейс креативов',
    'Кейс War Robots: +70 000 покупателей через видео-креативы для PvP-игры с роботами в США и Европе. 4 сценария, 3 гипотезы, три месяца тестов.',
  ],
  'space-arena': [
    'Space Arena — кейс ретаргетинга',
    'Кейс Space Arena: $5 000 на тест, 4 недели до выхода в плюс и ROAS 124% на возврате игроков в США и Европе. Ретаргетинг и deeplinks.',
  ],
  'iq-option': [
    'IQ Option — кейс Web2App',
    'Кейс IQ Option: Web2App-воронка для бинарных опционов — квиз, демо-счёт и первый депозит. За 4 недели +60 000 покупателей.',
  ],
  twinby: [
    'Twinby — кейс Web2App',
    'Кейс Twinby: Web2App-воронка с квизом психологической совместимости, первым сообщением и подпиской. За 4 недели +15 000 покупателей подписки.',
  ],
  flo: [
    'Flo — кейс Web2App для женского здоровья',
    'Кейс Flo: Web2App-воронка для женского здоровья — квиз, календарь и подписка. За 4 недели +30 000 покупателей подписки.',
  ],
  'evil-clicker': [
    'Evil Clicker — кейс Web2App',
    'Кейс Evil Clicker: Web2App-воронка с мини-кликером в браузере для idle-игры. За 4 недели воронка привела +15 000 покупателей.',
  ],
  'age-of-magic': [
    'Age of Magic — кейс Web2App',
    'Кейс Age of Magic: Web2App-воронка с интерактивной сборкой отряда для фэнтези-RPG. За 4 недели воронка привела +15 000 покупателей.',
  ],
  'shadow-fight-3': [
    'Shadow Fight 3 — кейс Web2App',
    'Кейс Shadow Fight 3: Web2App-воронка с выбором школы боя и мини-дуэлью для файтинга. За 4 недели воронка привела +25 000 покупателей.',
  ],
  radish: [
    'Radish — кейс Web2Web',
    'Кейс Radish: Web2Web-воронка для сервиса литературы — тизер, первая глава и подписка. За 4 недели +20 000 покупателей.',
  ],
};

export const serviceMeta = {
  '/services/audit': [
    'Аудит приложения: где теряются деньги',
    'Аудит мобильного приложения или сайта: находим узкие места в воронке, платежах, удержании и креативах. Отчёт с приоритетами и планом роста.',
  ],
  '/services/dev': [
    'Разработка сайтов и приложений под рост',
    'Разработка сайтов и мобильных приложений: проектируем, собираем и запускаем продукт с аналитикой и готовой воронкой монетизации.',
  ],
  '/services/analysis': [
    'Конкурентный анализ приложений и креативов',
    'Конкурентный анализ: разбираем воронки, каналы, креативы и монетизацию конкурентов. Показываем, что можно перенять и где их слабые места.',
  ],
  '/services/appstore': [
    'Публикация приложения в App Store',
    'Публикация приложения в App Store: проверка билда и метаданных, ASO, подача на ревью Apple и сопровождение до выхода в стор.',
  ],
  '/services/app-sales': [
    'Усиление продаж через мобильное приложение',
    'Усиление продаж через мобильное приложение: работаем с воронкой, paywall, ценами и удержанием, чтобы рост установок превращался в выручку.',
  ],
  '/services/web-sales': [
    'Усиление продаж через веб-сайт',
    'Усиление продаж через сайт: разбираем посадочные, офферы, аналитику и каналы трафика. Превращаем посетителей в заявки и оплаты.',
  ],
  '/services/hr': [
    'HR и поиск талантов в growth-команду',
    'HR и поиск талантов: помогаем собрать growth-команду, описать роли, настроить воронку найма и проверить кандидатов на реальных задачах.',
  ],
};

// Эти адреса перенаправляют на другие страницы — им не нужен собственный canonical.
export const redirectPaths = new Set([
  '/about', '/work', '/login', '/admin', '/course', '/course/login', '/course/dashboard',
]);

// Старые адреса кейсов с техническими id. Перенаправляем на читаемые slug,
// чтобы не терять закладки, внешние ссылки и индексацию.
export const caseRedirects = {
  hfwl: 'home-fitness',
  fitness30: '30-day-fitness',
  delivery: 'delivery-club',
  'idle-click': 'evil-clicker',
  dating: 'twinby',
};

export const caseIds = Object.keys(caseMeta);
export const serviceIds = Object.keys(serviceMeta);
export const servicePageIds = Object.keys(serviceSeo);
export const legalPaths = ['/requisites', '/privacy', '/terms', '/cookies'];

export const sitemapEntries = [
  { path: '/', changefreq: 'weekly', priority: '1.0' },
  { path: '/cases', changefreq: 'weekly', priority: '0.9' },
  { path: '/services', changefreq: 'weekly', priority: '0.9' },
  ...caseIds.map((id) => ({ path: `/cases/${id}`, changefreq: 'monthly', priority: '0.7' })),
  ...serviceIds.map((id) => ({ path: id, changefreq: 'monthly', priority: '0.7' })),
  ...servicePageIds.map((id) => ({ path: `/services/${id}`, changefreq: 'monthly', priority: '0.7' })),
  { path: '/career', changefreq: 'monthly', priority: '0.6' },
  { path: '/startups', changefreq: 'monthly', priority: '0.6' },
  ...legalPaths.map((path) => ({ path, changefreq: 'yearly', priority: '0.3' })),
];

export function getMeta(pathname) {
  const caseId = pathname.match(/^\/cases\/([^/]+)$/)?.[1];
  const serviceSlug = pathname.match(/^\/services\/([^/]+)$/)?.[1];
  const abVariant = pathname.match(/^\/ab\/(\d+)$/)?.[1];
  const isAbPage = pathname === '/ab' || Boolean(abVariant);
  const isKnown =
    pathname === '/' ||
    Boolean(pages[pathname]) ||
    Boolean(serviceMeta[pathname]) ||
    (serviceSlug && Boolean(serviceSeo[serviceSlug])) ||
    (caseId && Boolean(caseMeta[decodeURIComponent(caseId)])) ||
    isAbPage;

  if (isAbPage) {
    return {
      title: `A/B ${abVariant || 'тест'} главной`,
      description: 'Тестовая версия главной страницы adcparium.',
      isKnown,
      isAbPage,
      noindex: true,
    };
  }

  const [title, description] = pages[pathname]
    || serviceMeta[pathname]
    || (serviceSlug && serviceSeo[serviceSlug])
    || (caseId && caseMeta[decodeURIComponent(caseId)])
    || [
      'Страница не найдена',
      'Страница не найдена или была удалена. Перейдите на главную, в кейсы или в раздел услуг.',
    ];

  return { title, description, isKnown, isAbPage, noindex: !isKnown };
}
