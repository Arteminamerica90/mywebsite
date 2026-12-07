import React from 'react';
import { Link, Navigate, useParams } from 'react-router-dom';
import ContactSection from '../components/ContactSection';
import {
    HeroBlock,
    ServicesBlock,
    CasesBlock,
    StatsBlock,
    GeoBlock,
} from './AboutPage';

// 20 вариантов главной. Каждый вариант — это подбор и порядок блоков с
// главной страницы (src/pages/AboutPage.jsx): герой, услуги, кейсы,
// статистика, гео. Нет своих упрощённых блоков — используются те же
// компоненты, что и на главной, чтобы A/B-тест проверял реальную структуру.
// Страницы закрыты от индексации в Seo.jsx, но доступны для счётчика.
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
        blocks: ['hero', 'services', 'cases', 'stats', 'geo'],
    },
    {
        n: 2,
        name: 'Услуги и кейсы',
        kicker: 'Одностраничник',
        title: 'Помогаю продуктам расти',
        accent: '',
        subtitle: 'Разбираюсь, где продукт теряет деньги и пользователей, провожу оптимизацию и проверяю идеи на тестах.',
        cta: 'Обсудить задачу',
        photo: false,
        blocks: ['hero', 'services', 'cases'],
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
        blocks: ['hero', 'services', 'cases'],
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
        blocks: ['hero', 'services', 'cases'],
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
        blocks: ['hero', 'cases'],
    },
    {
        n: 6,
        name: 'Доверие-first',
        kicker: 'Опыт и доверие',
        title: 'Работаю с ',
        accent: 'цифровыми продуктами',
        subtitle: 'Провожу консультации и помогаю продуктам расти.',
        cta: 'Запросить консультацию',
        photo: true,
        blocks: ['hero', 'stats', 'cases'],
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
        blocks: ['hero', 'cases', 'services'],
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
        blocks: ['hero', 'services', 'cases'],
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
        blocks: ['hero', 'services'],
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
        blocks: ['hero', 'services', 'cases'],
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
        blocks: ['hero', 'services'],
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
        blocks: ['hero', 'stats', 'cases'],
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
        blocks: ['hero', 'services', 'cases', 'stats'],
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
        blocks: ['hero', 'services'],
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
        blocks: ['hero', 'stats', 'cases'],
    },
    {
        n: 16,
        name: 'Услуги, кейсы, контакт',
        kicker: 'Услуги, кейсы и ',
        accent: 'контакт',
        subtitle: 'Только факты, примеры и способ связаться.',
        cta: 'Написать мне',
        photo: false,
        blocks: ['hero', 'services', 'cases'],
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
        blocks: ['hero', 'cases', 'services'],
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
        blocks: ['hero', 'services', 'stats'],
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
        blocks: ['hero', 'stats'],
    },
    {
        n: 20,
        name: 'Всё сразу',
        kicker: 'Всё сразу',
        title: 'Стратегия, практика и ',
        accent: 'проверка гипотез',
        subtitle: 'Услуги, кейсы, статистика, гео и контакт на одной странице.',
        cta: 'Обсудить задачу',
        photo: true,
        blocks: ['hero', 'services', 'cases', 'stats', 'geo'],
    },
];

const BLOCKS = {
    hero: HeroBlock,
    services: ServicesBlock,
    cases: CasesBlock,
    stats: StatsBlock,
    geo: GeoBlock,
};

export default function AbPage() {
    const { variant } = useParams();
    const number = Number(variant);
    const data = VARIANTS.find((item) => item.n === number);

    if (!data) return <Navigate to="/ab" replace />;

    return (
        <div className="ab-page">
            {data.blocks.map((name) => {
                const Block = BLOCKS[name];
                if (!Block) return null;
                if (name === 'hero') {
                    return (
                        <Block
                            key={name}
                            photo={data.photo}
                            kicker={data.kicker}
                            title={data.title}
                            accent={data.accent}
                            subtitle={data.subtitle}
                            cta={data.cta}
                        />
                    );
                }
                return <Block key={name} />;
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
                <p className="ab-lead">Каждый вариант — подбор и порядок блоков с главной страницы. Страницы скрыты от индексации. Заявки из формы попадают в цель CONTACT_SUBMIT с параметром ab_variant.</p>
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
