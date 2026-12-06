import React from 'react';
import { Link, Navigate, useParams } from 'react-router-dom';
import ContactSection from '../components/ContactSection';
import { cases, games } from '../data/content';

// 20 отдельных структур одной и той же главной. Это не редиректы и не разные
// домены: каждый вариант живёт на своём адресе /ab/1 … /ab/20. Страницы
// закрыты от индексации в Seo.jsx, но остаются доступными для счётчика.
const VARIANTS = [
    {
        n: 1,
        name: 'Полная структура',
        kicker: 'Рост цифровых продуктов',
        title: 'Артём Меньшиков',
        accent: '',
        subtitle: 'Занимаюсь ростом цифровых продуктов — приложений и онлайн-сервисов. Разбираюсь, где продукт теряет деньги и пользователей, провожу оптимизацию и проверяю идеи на тестах.',
        cta: 'Написать мне',
        photo: true,
        blocks: ['proof', 'benefits', 'projects', 'services', 'process', 'cases'],
    },
    {
        n: 2,
        name: 'Одностраничник без бенефитов',
        kicker: 'Одностраничник',
        title: 'Помогаю продуктам расти',
        accent: '',
        subtitle: 'Разбираюсь, где продукт теряет деньги и пользователей, провожу оптимизацию и проверяю идеи на тестах.',
        cta: 'Обсудить задачу',
        photo: false,
        blocks: ['proof', 'services', 'cases'],
    },
    {
        n: 3,
        name: 'Проблема-first',
        kicker: 'Если рост остановился',
        title: 'Найдём, где ',
        accent: 'утекают деньги',
        subtitle: 'Разберу воронку, метрики и текущие решения. Предложу гипотезы, которые можно проверить.',
        cta: 'Разобрать мой случай',
        photo: false,
        blocks: ['proof', 'process', 'cases'],
    },
    {
        n: 4,
        name: 'Оффер-first',
        kicker: 'Что я делаю',
        title: 'Стратегия, UA, аналитика и ',
        accent: 'креативы',
        subtitle: 'Один собеседник от аудита до проверки гипотез.',
        cta: 'Написать мне',
        photo: true,
        blocks: ['services', 'projects', 'cases'],
    },
    {
        n: 5,
        name: 'Короткий лид',
        kicker: 'Коротко о главном',
        title: 'Проверю, где ваш продукт ',
        accent: 'теряет рост',
        subtitle: 'Без длинных презентаций: задача, данные, гипотеза, тест.',
        cta: 'Обсудить задачу',
        photo: false,
        blocks: ['proof', 'cases'],
    },
    {
        n: 6,
        name: 'Доверие-first',
        kicker: 'Опыт и доверие',
        title: 'Работаю с ',
        accent: 'Mail, Playrix, Verv',
        subtitle: 'Провожу консультации с партнёрами для крупных компаний и помогаю продуктам расти.',
        cta: 'Запросить консультацию',
        photo: true,
        blocks: ['proof', 'benefits', 'cases'],
    },
    {
        n: 7,
        name: 'Кейсы-first',
        kicker: 'Сначала результаты',
        title: 'Примеры, где рост ',
        accent: 'был измеримым',
        subtitle: 'Подборка кейсов: подписки, покупки, масштабирование UA и креативные тесты.',
        cta: 'Обсудить похожий результат',
        photo: false,
        blocks: ['cases', 'proof', 'services'],
    },
    {
        n: 8,
        name: 'Услуги-first',
        kicker: 'Услуги',
        title: 'Что можно ',
        accent: 'заказать',
        subtitle: 'Аудит, аналитика, UA, ASO, разработка и сопровождение — выбираем под задачу.',
        cta: 'Обсудить задачу',
        photo: false,
        blocks: ['services', 'process', 'cases'],
    },
    {
        n: 9,
        name: 'Вопрос вместо заголовка',
        kicker: 'Вопрос вместо заголовка',
        title: 'Упираетесь в ',
        accent: 'потолок роста?',
        subtitle: 'Разберём, что мешает: воронка, аналитика, креативы или канал привлечения.',
        cta: 'Разобрать ситуацию',
        photo: false,
        blocks: ['benefits', 'services'],
    },
    {
        n: 10,
        name: 'Без лишнего',
        kicker: 'Без лишнего',
        title: 'Рост продукта — это ',
        accent: 'решения и тесты',
        subtitle: 'Помогаю найти слабые места и проверить, что действительно работает.',
        cta: 'Написать мне',
        photo: true,
        blocks: ['proof', 'services', 'cases'],
    },
    {
        n: 11,
        name: 'Три шага',
        kicker: 'Три шага',
        title: 'От разбора до ',
        accent: 'проверки гипотез',
        subtitle: 'Сначала факты, затем гипотезы, затем тест. Никаких обещаний без данных.',
        cta: 'Начать с разбора',
        photo: false,
        blocks: ['process', 'proof'],
    },
    {
        n: 12,
        name: 'Цифры вместо слов',
        kicker: 'Цифры вместо слов',
        title: '12 500+ подписок. ',
        accent: '450 000+ покупок.',
        subtitle: 'Примеры из практики — откройте кейсы и посмотрите, как строилась работа.',
        cta: 'Обсудить мой кейс',
        photo: false,
        blocks: ['cases', 'proof'],
    },
    {
        n: 13,
        name: 'От аудита до масштаба',
        kicker: 'Что я делаю',
        title: 'От аудита до ',
        accent: 'масштабирования',
        subtitle: 'Смотрю на продукт целиком: метрики, воронка, каналы и креативы.',
        cta: 'Написать мне',
        photo: true,
        blocks: ['services', 'cases', 'benefits'],
    },
    {
        n: 14,
        name: 'Узкие места',
        kicker: 'Где теряются деньги',
        title: 'Проверяем ',
        accent: 'узкие места',
        subtitle: 'Находим места, где продукт теряет пользователей и выручку, и проверяем гипотезы.',
        cta: 'Проверить мой продукт',
        photo: false,
        blocks: ['services', 'process'],
    },
    {
        n: 15,
        name: 'Один следующий шаг',
        kicker: 'Один следующий шаг',
        title: 'Расскажите о задаче — ',
        accent: 'предложу шаг',
        subtitle: 'Короткая форма, без долгой переписки: обсуждаем задачу и решаем, что делать дальше.',
        cta: 'Заполнить форму',
        photo: false,
        blocks: ['proof', 'benefits', 'cases'],
    },
    {
        n: 16,
        name: 'Без бенефитов',
        kicker: 'Без бенефитов',
        title: 'Проекты, услуги и ',
        accent: 'контакт',
        subtitle: 'Никаких блоков «почему я» — только факты, примеры и способ связаться.',
        cta: 'Написать мне',
        photo: false,
        blocks: ['projects', 'process', 'cases'],
    },
    {
        n: 17,
        name: 'Было → стало',
        kicker: 'Было → стало',
        title: 'Как меняются ',
        accent: 'показатели',
        subtitle: 'Кейсы с измеримыми результатами: подписки, покупки и тесты креативов.',
        cta: 'Обсудить результат',
        photo: false,
        blocks: ['cases', 'proof', 'services'],
    },
    {
        n: 18,
        name: 'Консультация',
        kicker: 'Консультация',
        title: 'Получить ',
        accent: 'взгляд со стороны',
        subtitle: 'Разберу текущую ситуацию и предложу, какие гипотезы проверить первыми.',
        cta: 'Запросить консультацию',
        photo: true,
        blocks: ['benefits', 'process'],
    },
    {
        n: 19,
        name: 'Минимум блоков',
        kicker: 'Минимум блоков',
        title: 'Помогаю ',
        accent: 'расти',
        subtitle: 'Артём Меньшиков — рост цифровых продуктов, аудит, аналитика и проверка гипотез.',
        cta: 'Написать мне',
        photo: false,
        blocks: ['proof'],
    },
    {
        n: 20,
        name: 'Всё сразу',
        kicker: 'Всё сразу',
        title: 'Стратегия, практика и ',
        accent: 'проверка гипотез',
        subtitle: 'Полная структура: услуги, кейсы, опыт и контакт на одной странице.',
        cta: 'Обсудить задачу',
        photo: true,
        blocks: ['services', 'cases', 'benefits', 'proof', 'process'],
    },
];

const serviceLinks = [
    { title: 'Аудит приложения', href: '/services/audit', text: 'Где продукт теряет деньги и пользователей.' },
    { title: 'Разработка сайтов и приложений', href: '/services/dev', text: 'Быстрые адаптивные продукты, готовые к росту.' },
    { title: 'Конкурентный анализ', href: '/services/analysis', text: 'Стратегии, креативы и подходы конкурентов.' },
    { title: 'Публикация в AppStore', href: '/services/appstore', text: 'Подготовка, ASO и сопровождение ревью.' },
    { title: 'Усиление продаж через приложение', href: '/services/app-sales', text: 'UA-каналы, креативы и аналитика от клика до покупки.' },
    { title: 'Усиление через веб-сайт', href: '/services/web-sales', text: 'Аудит конверсии и посадочные страницы.' },
    { title: 'HR / Поиск талантов', href: '/services/hr', text: 'Подбор специалистов для growth-команды.' },
];

const benefitItems = [
    { title: 'Разбор воронки, а не только отчёты', text: 'Смотрю, где продукт теряет деньги и пользователей.' },
    { title: 'Проверка гипотез тестами', text: 'Предложения проверяются на тестах, а не остаются на бумаге.' },
    { title: 'От стратегии до креативов', text: 'Работаю с аудитом, аналитикой, UA и креативами.' },
    { title: 'Опыт с крупными продуктами', text: 'Mail, Playrix, Verv и другие компании.' },
];

const processSteps = [
    { title: 'Разбор', text: 'Собираем факты по воронке, метрикам и текущим точкам роста.' },
    { title: 'Гипотезы', text: 'Отбираем идеи, которые можно проверить на данных.' },
    { title: 'Тест', text: 'Проверяем и оставляем то, что действительно работает.' },
];

const caseItems = [
    { title: 'Home Fitness', text: '12 500+ подписок (iOS, Web2App, Web2Web)', href: '/cases/hfwl' },
    { title: '30-Day Fitness', text: 'Более $1 277 000 покупок, весь мир кроме Азии', href: '/cases/fitness30' },
    { title: 'Joom', text: '450 000+ первых покупок (СНГ, Латам)', href: '/cases/joom' },
    { title: 'War Robots', text: 'Тесты креативов в США и Европе, около 3 месяцев', href: '/cases/war-robots' },
];

function ProofBlock() {
    return (
        <section className="ab-section">
            <div className="container">
                <h2>С кем работаю</h2>
                <p className="ab-lead">Провожу консультации с партнёрами для крупных компаний: Mail, Playrix, Verv и др.</p>
                <div className="ab-pills">
                    <span>Mail</span><span>Playrix</span><span>Verv</span>
                </div>
            </div>
        </section>
    );
}

function BenefitsBlock() {
    return (
        <section className="ab-section">
            <div className="container">
                <h2>Почему со мной</h2>
                <div className="ab-grid">
                    {benefitItems.map((item) => (
                        <div className="ab-card" key={item.title}>
                            <h3>{item.title}</h3>
                            <p>{item.text}</p>
                        </div>
                    ))}
                </div>
            </div>
        </section>
    );
}

function ProjectsBlock() {
    const items = [...cases, ...games].slice(0, 8);
    return (
        <section className="ab-section">
            <div className="container">
                <h2>Примеры из практики</h2>
                <div className="ab-grid ab-grid-tight">
                    {items.map((item) => (
                        <Link className="ab-card ab-link-card" to={`/cases/${item.id}`} key={item.id}>
                            <strong>{item.title}</strong>
                            <span>{item.category}</span>
                        </Link>
                    ))}
                </div>
            </div>
        </section>
    );
}

function ServicesBlock() {
    return (
        <section className="ab-section">
            <div className="container">
                <h2>Услуги</h2>
                <div className="ab-grid">
                    {serviceLinks.map((item) => (
                        <Link className="ab-card ab-link-card" to={item.href} key={item.href}>
                            <strong>{item.title}</strong>
                            <span>{item.text}</span>
                        </Link>
                    ))}
                </div>
            </div>
        </section>
    );
}

function ProcessBlock() {
    return (
        <section className="ab-section">
            <div className="container">
                <h2>Как работаем</h2>
                <div className="ab-grid">
                    {processSteps.map((item, index) => (
                        <div className="ab-card" key={item.title}>
                            <span className="ab-step">{index + 1}</span>
                            <h3>{item.title}</h3>
                            <p>{item.text}</p>
                        </div>
                    ))}
                </div>
            </div>
        </section>
    );
}

function CasesBlock() {
    return (
        <section className="ab-section">
            <div className="container">
                <h2>Результаты</h2>
                <div className="ab-grid">
                    {caseItems.map((item) => (
                        <Link className="ab-card ab-link-card" to={item.href} key={item.href}>
                            <strong>{item.title}</strong>
                            <span>{item.text}</span>
                        </Link>
                    ))}
                </div>
            </div>
        </section>
    );
}

const BLOCKS = {
    proof: ProofBlock,
    benefits: BenefitsBlock,
    projects: ProjectsBlock,
    services: ServicesBlock,
    process: ProcessBlock,
    cases: CasesBlock,
};

export default function AbPage() {
    const { variant } = useParams();
    const number = Number(variant);
    const data = VARIANTS.find((item) => item.n === number);

    if (!data) return <Navigate to="/ab" replace />;

    return (
        <div className="ab-page">
            <section className="ab-hero" id="about">
                <div className="container">
                    {data.photo && <img className="ab-photo" src="/artem-menshikov.jpg" srcSet="/artem-menshikov-200.jpg 200w, /artem-menshikov.jpg 400w" sizes="160px" alt="Артём Меньшиков" width="160" height="160" />}
                    <p className="ab-kicker">{data.kicker}</p>
                    <h1>{data.title}{data.accent && <span className="gradient-text"> {data.accent}</span>}</h1>
                    <p className="ab-lead">{data.subtitle}</p>
                    <a className="about-btn about-btn-primary" href="#contact">{data.cta}</a>
                </div>
            </section>

            {data.blocks.map((name) => {
                const Block = BLOCKS[name];
                return Block ? <Block key={name} /> : null;
            })}

            <ContactSection />
        </div>
    );
}

export function AbIndex() {
    return (
        <div className="ab-index">
            <div className="container">
                <h1>20 вариантов главной</h1>
                <p className="ab-lead">Каждый вариант — отдельный адрес без редиректа. Страницы скрыты от индексации. Заявки из формы попадают в цель CONTACT_SUBMIT с параметром ab_variant.</p>
                <div className="ab-grid">
                    {VARIANTS.map((item) => (
                        <Link className="ab-card ab-link-card" to={`/ab/${item.n}`} key={item.n}>
                            <strong>{item.n}. {item.name}</strong>
                            <span>{item.subtitle}</span>
                        </Link>
                    ))}
                </div>
            </div>
        </div>
    );
}
