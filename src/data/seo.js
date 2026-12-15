// Единый источник SEO-данных: заголовки, описания, canonical и sitemap.
// Его используют и React-приложение, и скрипт генерации sitemap.

export const SITE_URL = 'https://adcparium.com';

export const pages = {
  '/': [
    'adcparium — агентство роста цифровых продуктов',
    'Стратегия, user acquisition, аналитика и креативы для приложений и онлайн-сервисов. Агентство разбирается, где продукт теряет деньги и пользователей.',
  ],
  '/work': [
    'Кейсы роста приложений и сайтов',
    'Практические кейсы: подписки, покупки, масштабирование user acquisition и тесты креативов для цифровых продуктов.',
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
  hfwl: [
    'Home Fitness — кейс роста',
    'Кейс Home Fitness: 12 500+ подписок через iOS, Web2App и Web2Web. Что делали с воронкой, каналами и креативами.',
  ],
  fiton: [
    'FitOn — кейс роста сообщества',
    'Кейс FitOn: работа над ростом фитнес-сообщества, вовлечением аудитории и каналами привлечения новых пользователей.',
  ],
  betterme: [
    'BetterMe — кейс роста',
    'Кейс BetterMe: масштабирование Health & Fitness приложения и работа с показателями IPM и CTR выше среднерыночных.',
  ],
  fitness30: [
    '30-Day Fitness — кейс роста',
    'Кейс 30-Day Fitness: более $1 277 000 покупок по CPA-модели на рынках мира кроме Азии. Каналы, креативы и аналитика.',
  ],
  joom: [
    'Joom — кейс первых покупок',
    'Кейс Joom: 450 000+ первых покупок в СНГ и Латинской Америке. Работа с воронкой, каналами и повторными покупками.',
  ],
  calm: [
    'Calm — кейс привлечения аудитории',
    'Кейс Calm: привлечение осознанной аудитории для продукта о ментальном здоровье через релевантные каналы и креативы.',
  ],
  delivery: [
    'Delivery Club — кейс роста',
    'Кейс Delivery Club: работа над лидерством на рынке доставки еды, привлечением пользователей и удержанием аудитории.',
  ],
  'hustle-castle': [
    'Hustle Castle — кейс креативов',
    'Кейс Hustle Castle: креативные тесты fantasy-стратегии в США и Европе, около трёх месяцев работы с аудиторией.',
  ],
  tacticool: [
    'Tacticool — кейс креативов',
    'Кейс Tacticool: тесты креативов тактического шутера в США и Европе. Подбор сообщений и визуальных форматов под игру.',
  ],
  'war-robots': [
    'War Robots — кейс креативов',
    'Кейс War Robots: подбор креативов для PvP-игры с роботами в США и Европе. Тесты форматов, сообщений и аудиторий.',
  ],
  'space-arena': [
    'Space Arena — кейс креативов',
    'Кейс Space Arena: тесты креативов космической стратегии в США и Европе. Что проверяли и как выбирали рабочие связки.',
  ],
};

// Эти адреса перенаправляют на другие страницы — им не нужен собственный canonical.
export const redirectPaths = new Set([
  '/about', '/login', '/admin', '/course', '/course/login', '/course/dashboard',
]);

export const caseIds = Object.keys(caseMeta);
export const legalPaths = ['/requisites', '/privacy', '/terms', '/cookies'];

export const sitemapEntries = [
  { path: '/', changefreq: 'weekly', priority: '1.0' },
  { path: '/work', changefreq: 'weekly', priority: '0.9' },
  ...caseIds.map((id) => ({ path: `/cases/${id}`, changefreq: 'monthly', priority: '0.7' })),
  { path: '/career', changefreq: 'monthly', priority: '0.6' },
  { path: '/startups', changefreq: 'monthly', priority: '0.6' },
  ...legalPaths.map((path) => ({ path, changefreq: 'yearly', priority: '0.3' })),
];

export function getMeta(pathname) {
  const caseId = pathname.match(/^\/cases\/([^/]+)$/)?.[1];
  const abVariant = pathname.match(/^\/ab\/(\d+)$/)?.[1];
  const isAbPage = pathname === '/ab' || Boolean(abVariant);
  const isKnown =
    pathname === '/' ||
    Boolean(pages[pathname]) ||
    Boolean(serviceMeta[pathname]) ||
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
    || (caseId && caseMeta[decodeURIComponent(caseId)])
    || [
      'Страница не найдена',
      'Страница не найдена или была удалена. Перейдите на главную, в кейсы или в раздел услуг.',
    ];

  return { title, description, isKnown, isAbPage, noindex: !isKnown };
}
