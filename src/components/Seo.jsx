import { useEffect } from 'react';
import { useLocation } from 'react-router-dom';

const pages = {
  '/': ['Обо мне', 'Артём Меньшиков — рост цифровых продуктов: стратегия, user acquisition, аналитика и креативы.'],
  '/work': ['Кейсы и экспертиза', 'Практическая работа с ростом цифровых продуктов: аудит, аналитика, user acquisition и SEO.'],
  '/career': ['Карьера', 'Открытые вакансии в команде роста: affiliate, UA, аналитика и креативы. Как откликнуться.'],
  '/startups': ['Стартапы', 'Подбор стартапа по вашему опыту: ответьте на вопросы и посмотрите подходящие идеи.'],
  '/course': ['Курс для маркетологов', 'Информация о программе курса. Условия участия предоставляются до оплаты.'],
  '/privacy': ['Политика конфиденциальности', 'Как adcparium обрабатывает персональные данные посетителей сайта.'],
  '/terms': ['Условия использования', 'Условия использования сайта adcparium.'],
  '/cookies': ['Файлы cookie и localStorage', 'Информация о технологиях хранения данных на сайте adcparium.'],
  '/requisites': ['Реквизиты', 'ИП Меньшиков Артём Геннадьевич: ИНН, ОГРНИП и контакты для связи.'],
};

const serviceMeta = {
  '/services/audit': ['Аудит приложения', 'Аудит мобильного приложения: разбор воронки, метрик и ошибок, которые мешают масштабированию.'],
  '/services/dev': ['Разработка сайтов и приложений', 'Разработка сайтов и приложений: быстрые адаптивные продукты, готовые к запуску и росту.'],
  '/services/analysis': ['Конкурентный анализ', 'Конкурентный анализ: стратегии, креативы и подходы конкурентов для выбора следующих шагов.'],
  '/services/appstore': ['Публикация в AppStore', 'Публикация в App Store и Google Play: подготовка, ASO и сопровождение ревью без реджектов.'],
  '/services/app-sales': ['Усиление продаж через приложение', 'Усиление продаж через приложение: UA-каналы, креативы и аналитика от клика до покупки.'],
  '/services/web-sales': ['Усиление через веб-сайт', 'Усиление через веб-сайт: аудит конверсии, посадочные страницы и привлечение целевого трафика.'],
  '/services/hr': ['HR / Поиск талантов', 'HR и поиск талантов: подбор UA-менеджеров, аналитиков и разработчиков для growth-команды.'],
};

const caseMeta = {
  'hfwl': ['Home Fitness — кейс', 'Кейс Home Fitness: 12 500+ подписок через iOS, Web2App и Web2Web.'],
  'fiton': ['FitOn — кейс', 'Кейс FitOn: работа над ростом фитнес-сообщества и вовлечения аудитории.'],
  'betterme': ['BetterMe — кейс', 'Кейс BetterMe: масштабирование UA и показатели IPM/CTR выше среднерыночных.'],
  'fitness30': ['30-Day Fitness — кейс', 'Кейс 30-Day Fitness: более $1 277 000 покупок по CPA-модели, весь мир кроме Азии.'],
  'joom': ['Joom — кейс', 'Кейс Joom: 450 000+ первых покупок в СНГ и Латинской Америке.'],
  'calm': ['Calm — кейс', 'Кейс Calm: привлечение осознанной аудитории для продукта о ментальном здоровье.'],
  'delivery': ['Delivery Club — кейс', 'Кейс Delivery Club: работа над лидерством на рынке доставки еды.'],
  'hustle-castle': ['Hustle Castle — кейс', 'Кейс Hustle Castle: креативные тесты fantasy-стратегии в США и Европе, около 3 месяцев.'],
  'tacticool': ['Tacticool — кейс', 'Кейс Tacticool: тесты креативов тактического шутера в США и Европе.'],
  'war-robots': ['War Robots — кейс', 'Кейс War Robots: подбор креативов для PvP-игры с роботами в США и Европе.'],
  'space-arena': ['Space Arena — кейс', 'Кейс Space Arena: тесты креативов космической стратегии в США и Европе.'],
};

const SITE_URL = 'https://adcarium.com';
// Эти адреса перенаправляют на другие страницы — им не нужен собственный canonical.
const redirectPaths = new Set(['/about', '/login', '/admin', '/course', '/course/login', '/course/dashboard']);

export default function Seo() {
  const { pathname } = useLocation();
  useEffect(() => {
    const caseId = pathname.match(/^\/cases\/([^/]+)$/)?.[1];
    const meta = pages[pathname]
      || (caseId && caseMeta[decodeURIComponent(caseId)])
      || serviceMeta[pathname]
      || ['adcparium — рост цифровых продуктов', 'Консалтинг и практическая работа с цифровыми продуктами.'];
    const [title, description] = meta;
    document.title = `${title} | adcparium`;
    const descriptionTag = document.querySelector('meta[name="description"]');
    if (descriptionTag) descriptionTag.setAttribute('content', description);
    document.documentElement.lang = 'ru';

    // /about и служебные адреса перенаправляют — собственного canonical у них нет.
    let canonical = document.querySelector('link[rel="canonical"]');
    if (redirectPaths.has(pathname)) {
      canonical?.remove();
    } else {
      if (!canonical) {
        canonical = document.createElement('link');
        canonical.rel = 'canonical';
        document.head.appendChild(canonical);
      }
      canonical.href = `${SITE_URL}${pathname}`;
    }
  }, [pathname]);
  return null;
}
